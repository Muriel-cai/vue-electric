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
                  v-model="searchFilters.deptId"
                  :data="deptListDataSearch"
                  filterable
                  clearable
                  check-strictly
                  :props="defaultProps"
                  @node-click="handleNodeClick"
                  placeholder="机构名称"
                  :render-after-expand="false"
                />
              </el-form-item>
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
                <el-button type="primary" @click="getlist">查询</el-button>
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
      <div v-if="dataList && dataList.length > 0">
        <div v-setTableHei>
          <el-row :gutter="16">
            <el-col
              :xl="6"
              :lg="6"
              :md="8"
              :sm="8"
              :xs="8"
              class="relative eqItemBox"
              style="padding: 6px"
              v-for="(item, $index) in dataList"
              :key="$index"
            >
              <div class="eqItem bg-[var(--conteng-bg-color)]">
                <div class="eqItem_title flex justify-between items-center">
                  <p class="cursor-pointer" @click="getDetails(item)">
                    {{ item.name }}
                  </p>
                  <p class="text-[var(--el-color-primary)]">
                    <span @click="handleEdit(2, item)">
                      <el-tooltip class="box-item" effect="dark" content="编辑" placement="top"
                        ><i class="iconfont mr-10px icon-edit cursor-pointer"></i></el-tooltip
                    ></span>
                    <el-popconfirm
                      width="200"
                      :icon="WarningFilled"
                      title="删除此电箱，是否继续？"
                      @confirm="handleDelete(item.id)"
                    >
                      <template #reference>
                        <i class="iconfont mr-10px icon-delete cursor-pointer"> </i>
                      </template>
                    </el-popconfirm>
                  </p>
                </div>
                <div class="eqItem_info">
                  <!-- <p> <el-tag class="" type="success"> 在线</el-tag></p> -->
                  <p class="text-12px dark:text-[var(--el-color-info)] my-5px">
                    <el-tooltip
                      class="box-item"
                      effect="dark"
                      content="设备名称"
                      placement="top-end"
                    >
                      <i class="iconfont mr-10px icon-detail"> </i>
                    </el-tooltip>
                    {{ item.name }}</p
                  >
                  <P class="flex item-center text-12px text-[var(--el-color-info)] my-5px">
                    <el-tooltip
                      class="box-item"
                      effect="dark"
                      content="设备编码"
                      placement="top-end"
                    >
                      <i class="iconfont mr-10px icon-file-text"> </i>
                    </el-tooltip>
                    {{ item.code }}</P
                  >
                  <P class="flex item-center text-12px text-[var(--el-color-info)] my-5px">
                    <el-tooltip
                      class="box-item"
                      effect="dark"
                      content="设备地址"
                      placement="top-end"
                    >
                      <i class="iconfont mr-10px icon-location"> </i>
                    </el-tooltip>
                    {{ item.first_addr + item.second_addr }}</P
                  >
                </div>
              </div>
            </el-col>
          </el-row>
        </div>
        <div class="mb-10px mt-15px flex justify-end">
          <ElPagination
            v-model:current-page="searchFilters.page"
            v-model:page-size="searchFilters.page_size"
            :page-sizes="[10, 20, 100, 200, 500, 1000]"
            layout="total, sizes, prev, pager, next, jumper"
            :total="totalCount"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </div>
      <div v-else>
        <el-empty description="暂无数据" />
      </div>
    </div>
  </div>
  <DrawerEdit ref="RefEqEdit" :paramData="infoList" @save="refresh" :editType="editType" />
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, unref, nextTick } from 'vue'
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
import { getSpsBoxsListApi, delSpsBoxsApi } from '@/api/spsBoxs'
// import { getDeptSimpleLisApi } from '@/api/department'
// import { getProjectSelectApi } from '@/api/project'
import { useClipboard } from '@vueuse/core'
import DrawerEdit from '../Drawer/edit.vue'
import { extend, pick, cloneDeep } from 'lodash-es'
const loading = ref<boolean>(false)
const dataList = ref()
const totalCount = ref<number>()
const RefEqInfo = ref()
const RefEqEdit = ref(null)
const editType = ref()
const emit = defineEmits(['setview'])
const deptListDataSearch = reactive([])
const proListDataSearch = reactive([])
const defaultProps = {
  children: 'children',
  label: 'deptName',
  value: 'deptId'
}
const defaultProProps = {
  children: 'children',
  label: 'projectName',
  value: 'projectId'
}
const infoList = reactive<boxInfo>({})
const paramData = reactive({
  id: undefined,
  code: '',
  contact_man: '',
  contact_tel: '',
  create_name: '',
  create_time: '',
  device_type: '',
  first_addr: '',
  img_url: '',
  model: '',
  name: '',
  project_code: '',
  register_source: '',
  second_addr: ''
})
const getDetails = (item) => {
  emit('setview', item)
}
const searchFilters = reactive({
  page: 1,
  page_size: 20
})
onMounted(() => {
  // totalCount.value =
  // getDeptSimpleList()
  getlist()
})
//获取机构信息
// const getDeptSimpleList = async () => {
//   await getDeptSimpleLisApi()
//     .then((res) => {
//       deptListDataSearch.push(...res.data)
//     })
//     .catch((err) => {
//       console.log(err)
//     })
// }

const getlist = async () => {
  await getSpsBoxsListApi(searchFilters as SearchUserType)
    .then((res) => {
      console.log('res-', res.data)
      totalCount.value = res.data.total
      dataList.value = res.data.data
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
// const search = async () => {
//   if (!searchFilters.deptId) {
//     searchFilters.deptId = undefined
//   }
//   searchFilters.pageIndex = 1
//   getlist()
// }

// 删除
const handleDelete = async (id) => {
  await delSpsBoxsApi({ id: id })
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
  console.log(row)
  editType.value = type
  // 重置表单数据
  // Object.keys(infoList).forEach((key) => {
  //   if (key !== 'id') {
  //     infoList[key as keyof ProjectInfo] = '' as any
  //   }
  // })
  if (type == 2) {
    Object.assign(infoList, cloneDeep(row))
  } else {
    infoList.status = 1
  }
  nextTick(() => {
    RefEqEdit.value.setDialog()
  })
}
const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`)
  searchFilters.page_size = val
  // getlist()
}

const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`)
  searchFilters.page = val
  // getlist()
}
/**重置*/
function reset() {
  searchFilters.projectId = undefined
  searchFilters.deptId = undefined
  searchFilters.deviceName = ''
}
</script>

<style scoped lang="less"></style>
