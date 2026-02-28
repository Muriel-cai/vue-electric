<template>
  <div class="topBox">
    <!--筛选条件-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-tree-select
                  v-model="searchFilters.projectId"
                  :data="proListDataSearch"
                  filterable
                  clearable
                  check-strictly
                  :props="defaultProProps"
                  @node-click="handleProClick"
                  placeholder="项目名称"
                  :render-after-expand="false"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-input
                  v-model="searchFilters.deviceName"
                  clearable
                  @keyup.enter="search"
                  placeholder="设备名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置 </el-button>
              </el-form-item>
            </dd>
          </dl>
        </el-form>
      </div>
    </div>
    <!--设备列表-->
    <div class="eqList relative mb-12px">
      <div>
        <el-button type="primary" @click="handleEdit(1)">新增设备</el-button>
      </div>
    </div>
  </div>
  <dialogDeviceEdit ref="RefEqEdit" :paramData="paramData" @save="refresh" :editType="editType" />
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, unref, nextTick, defineEmits } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElRow,
  ElCol,
  ElEmpty,
  ElSelect,
  ElOption,
  ElTreeSelect,
  ElButton,
  ElTag,
  ElIcon,
  ElInput,
  ElMessage,
  ElTooltip,
  ElPopconfirm,
  ElPagination
} from 'element-plus'
import { DocumentCopy, WarningFilled } from '@element-plus/icons-vue'
import { getDeviceListApi, delDeviceApi, getDeviceInfoApi } from '@/api/spsDevices'
// import { getProjectSelectApi } from '@/api/project'
import { useClipboard } from '@vueuse/core'
import dialogDeviceEdit from '../Dialog/dialogDeviceEdit.vue'
import { extend, pick } from 'lodash-es'
const loading = ref<boolean>(false)
const dataList = ref()
const totalCount = ref<number>()
const RefEqInfo = ref()
const RefEqEdit = ref(null)
const editType = ref()
const emit = defineEmits(['setview'])
const proListDataSearch = reactive([])
const defaultProProps = {
  children: 'children',
  label: 'projectName',
  value: 'projectId'
}
const paramData = reactive({
  deviceId: '',
  deviceCode: '',
  projectId: undefined,
  deviceName: '',
  deviceModel: '',
  simNo: '',
  addr1: '',
  addr2: '',
  addr3: '',
  gpsAddr: '',
  lineCount: 0,
  installTime: '',
  remark: ''
})
const getDetails = (id) => {
  emit('setview', id)
}
const searchFilters = reactive({
  projectId: undefined,
  deviceCode: '',
  deviceName: '',
  addr1: '',
  addr2: '',
  Addr3: '',
  pageIndex: 1,
  pageSize: 20
})
onMounted(() => {
  // totalCount.value =
  // getProSimpleList()
  getlist()
})
// 获取项目信息
const getProSimpleList = async () => {
  await getProjectSelectApi()
    .then((res) => {
      proListDataSearch.push(...res.data)
    })
    .catch((err) => {
      console.log(err)
    })
}
const getlist = async () => {
  await getDeviceListApi(searchFilters as SearchUserType)
    .then((res) => {
      console.log('res', res.data)
      totalCount.value = res.data.totalCount
      dataList.value = res.data.dataList
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const refresh = () => {
  // 新增页面保存后需刷新列表
  getlist()
}
/**搜索/筛选 */
const search = async () => {
  searchFilters.pageIndex = 1
  getlist()
}

// 删除
const handleDelete = async (row) => {
  let data = {
    deviceId: row.deviceId
  }
  await delDeviceApi(data)
    .then((res) => {
      ElMessage.success('删除成功！')
      getlist()
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
/**复制 */

// 新增项目信息
const handleEdit = (type, row) => {
  editType.value = type
  if (type === 2) {
    extend(
      paramData,
      pick(
        row,
        'deviceId',
        'deviceCode',
        'projectId',
        'deptId',
        'deviceName',
        'deviceModel',
        'simNo',
        'addr1',
        'addr2',
        'addr3',
        'gpsAddr',
        'lineCount',
        'installTime',
        'remark'
      )
    )
  }
  nextTick(() => {
    RefEqEdit.value.setDialog()
  })
}

const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`)
  searchFilters.page_size = val
  getlist()
}

const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`)
  searchFilters.page = val
  getlist()
}
/**重置*/
function reset() {
  searchFilters.projectId = undefined
  searchFilters.deviceName = ''
}
</script>

<style scoped lang="less"></style>
