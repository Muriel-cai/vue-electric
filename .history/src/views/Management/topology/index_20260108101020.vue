<template>
  <div class="">
    <div
      class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)] p-1"
      style="border-radius: 2px; padding: 10px"
    >
      <div class="p-1 flex align-center justify-between">
        <div class="flex align-center">
          <p class="mr-10px">线路电气拓扑图</p>
          <p>
            <el-select
              v-model="project_code"
              placeholder="请选择项目"
              style="width: 160px"
              @change="getlist"
            >
              <el-option
                v-for="item in projectOptions"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
            <el-button type="primary" :icon="Refresh" @click="getlist" class="ml-12px" />
          </p>
        </div>
      </div>
    </div>
    <div
      class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)] p-1"
      style="border-radius: 2px"
    >
      <el-input
        v-model="filterText"
        class="w-60 mb-2"
        placeholder="输入关键词"
      />
      <el-tree
        style="max-width: 600px"
        class="custom-tree-node"
        ref="treeRef"
        draggable
        :data="listTable"
        :props="props"
        :load="loadNode"
        default-expand-all
        :filter-node-method="filterNode"
        @node-drop="handleDrop"
      >
        <template #default="{ node, data }">
          <div class="custom-tree-node">
            <span>{{ node.label }}</span>
            <div>
              <el-tooltip class="box-item" effect="dark" content="添加子集" placement="left-start">
                <el-button v-if="data.id != 0" type="primary" link @click="handleEdit(data)">
                  <i class="iconfont icon-jiahao"></i>
                </el-button>
              </el-tooltip>
              <el-tooltip class="box-item" effect="dark" content="更换父级" placement="right-start">
                <el-button
                  style="margin-left: 4px"
                  v-if="data.id != 0"
                  type="primary"
                  link
                  @click="editParent(node, data)"
                >
                  <i class="iconfont icon-a-11-01"></i>
                </el-button>
              </el-tooltip>
            </div>
          </div>
        </template>
      </el-tree>
    </div>
    <dialogLine
      ref="RefLine"
      :projectCode="project_code"
      :currentParentNode="currentParentNode"
      @save="getlist"
    />
    <div>
      <el-drawer v-model="editDrawerShow" width="50em" title="修改父级" draggable>
        <el-tree
          style="max-width: 600px"
          class="parentTree"
          :data="treeList"
          :props="props"
          :load="loadNode"
          default-expand-all
          :expand-on-click-node="false"
          @node-click="clickParent"
        />
        <template #footer>
          <span class="dialog-footer text-right">
            <el-button type="primary" @click="handleSaveInfo()"> 确定 </el-button>
            <el-button @click="closeDialog">取消</el-button>
          </span>
        </template>
      </el-drawer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted, watch } from 'vue'
import {
  ElIcon,
  ElTree,
  ElInput,
  ElSelect,
  ElOption,
  ElButton,
  ElTooltip,
  ElMessage,
  ElDrawer,
  ElPopconfirm
} from 'element-plus'
import type { FilterNodeMethodFunction } from 'element-plus'
import type { Tree } from 'element-plus/es/components/tree/src/tree.type'

import { getDeviceTopologyApi, saveDeviceTopologyApi } from '@/api/spsDevices'
import { getProjectListApi } from '@/api/project'
import { Refresh } from '@element-plus/icons-vue'
import { cloneDeep } from 'lodash-es'
import dialogLine from './Dialog/dialogLine.vue'
const loading = ref(false)
const RefLine = ref(null)
const filterText = ref('')
const treeRef = ref()
const editDrawerShow = ref(false)
const listTable = reactive([
  {
    id: 0,
    name: '全部',
    children: []
  }
])
const treeList = reactive([
  {
    id: 0,
    name: '全部',
    children: []
  }
])
const props = {
  children: 'children',
  label: 'name',
  value: 'id'
}
const project_code = ref('')
const currentParentNode = ref('')
const projectOptions = ref()
const checkId = ref('')
const clickParentId = ref('')
const saveData = reactive({
  project_code: '',
  device_list: []
})
watch(filterText, (val) => {
  treeRef.value!.filter(val)
})
const filterNode = (value: string, data: Tree) => {
  if (!value) return true
  return data.label.includes(value)
}
onMounted(() => {
  getProject()
  // totalCount.value = listTable.length
})
// 获取项目信息
const getProject = () => {
  getProjectListApi({}).then((res) => {
    projectOptions.value = res.data.data
    if (res.data.data && res.data.data.length) {
      project_code.value = res.data.data[0].code
      getlist()
    }
  })
}
const getlist = async () => {
  loading.value = true
  let res = await getDeviceTopologyApi({ project_code: project_code.value })
  if (res.code == 200) {
    listTable[0].children = []
    treeList[0].children = []
    if (res.data && res.data.length) {
      // console.log(res.data, 'listTable')
      // listTable.push(...res.data) // 展开数组追加，比forEach更高效
      // res.data.map((item) => {
      //   item.id = item.device_id
      //   item.name =
      //     item.channel_name +
      //     '(' +
      //     item.box_code +
      //     '-' +
      //     item.channel_addr +
      //     ') /' +
      //     item.box_name +
      //     '(' +
      //     item.box_code +
      //     ')'
      // })
      // listTable[0].children.push(...res.data)
      const formatTreeNode = (node) => {
        node.id = node.id
        node.name = `${node.channel_name || ''}(${node.box_code || ''}-${
          node.channel_addr || ''
        })/${node.box_name || ''}(${node.box_code || ''})`
        if (node.children && Array.isArray(node.children)) {
          node.children.forEach((child) => formatTreeNode(child))
        }
      }

      if (res.data && res.data.length) {
        res.data.forEach((item) => formatTreeNode(item))
        listTable[0].children.push(...res.data)
        treeList[0].children.push(...res.data)
      }
    }
    // console.log(listTable, 'listTable')
  }
  loading.value = false
}
const handleDrop = (node, dropNode, dropType) => {
  console.log(node.data.id, 'tree drop:', dropNode, dropType)
  saveData.device_list = [
    {
      id: node.data.id,
      parent_id: dropNode.data.id || 0
    }
  ]
  handleSaveInfo()
}
const handleEdit = (data) => {
  console.log(data)
  currentParentNode.value = data
  nextTick(() => {
    RefLine.value.setDialog()
  })
}
const handleSaveInfo = async () => {
  saveData.project_code = project_code.value
  if (clickParentId.value) {
    if (clickParentId.value == checkId.value) {
      ElMessage.error('不能将设备设置为自己的父级')
      return
    }
  }
  saveDeviceTopologyApi(saveData).then((res) => {
    console.log(res, 'res---saveDeviceTopologyApi')
    if (res.code == 200) {
      ElMessage.success(res.message)
      getlist()
      if (clickParentId.value) {
        editDrawerShow.value = false
      }
    }
  })
}
const editParent = async (node, data) => {
  console.log(node, data)
  editDrawerShow.value = true
  checkId.value = node.data.id
}
const clickParent = async (node) => {
  console.log(node.id, '==4444', checkId.value)
  clickParentId.value = node.id
  // currentParentNode.value = data
}
onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less">
:deep(.el-tree-node__content) {
  padding: 3px 0;
}
.parentTree {
  :deep(.el-tree-node:focus > .el-tree-node__content) {
    background-color: #14b0bc;
  }
}

.custom-tree-node {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  padding-right: 8px;
}
</style>
