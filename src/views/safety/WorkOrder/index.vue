<template>
  <div class="">
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item class="mr-12px">
                <el-select
                  v-model="searchFilters.project_code"
                  clearable
                  style="width: 132px"
                  placeholder="请选择项目"
                  @change="getBox"
                >
                  <el-option
                    v-for="item in projectOption"
                    :key="item.code"
                    :label="item.name"
                    :value="item.code"
                  />
                </el-select>
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-select
                  v-model="searchFilters.box_code"
                  clearable
                  style="width: 132px"
                  placeholder="请选择电箱"
                >
                  <el-option
                    v-for="item in boxOption"
                    :key="item.code"
                    :label="item.name"
                    :value="item.code"
                  />
                </el-select>
              </el-form-item>
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-select
                  v-model="searchFilters.status"
                  clearable
                  style="width: 100%"
                  placeholder="请选择状态"
                >
                  <el-option
                    v-for="item in typeList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-date-picker
                  v-model="searchFilters.date_range"
                  is-range
                  arrow-control
                  type="daterange"
                  range-separator="-"
                  start-placeholder="开始时间"
                  end-placeholder="结束时间"
                  style="width: 260px; margin-right: 10px"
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
    <div class="my-12px">
      <el-button type="primary" @click="handleAdd()">新增</el-button>
    </div>
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="listTable"
          element-loading-text="加载中"
          v-loading="loading"
          class="listTable"
          :header-cell-style="{
            background: '#292D37  !important'
          }"
          :cell-style="{
            background: '#1F2229 !important'
          }"
          @selection-change="handleSelectionChange"
          ref="multipleTable"
          v-setTableHei
        >
          <!-- <ElTableColumn type="selection" width="40" /> -->
          <ElTableColumn
            prop="title"
            label="工单标题"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="order_no"
            label="工单号"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="mantenance_time"
            label="维保日期"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          >
            <template #default="scope">
              {{ formatUtcTime(scope.row.mantenance_time) }}
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="status"
            label="工单状态"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          >
            <template #default="scope">
              <ElTag :type="getStatusTagType(scope.row.status)" size="small">
                {{ getStatusText(scope.row.status) }}
              </ElTag>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="content"
            label="维护内容"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="result"
            label="处理结果"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="handel_name"
            label="处理人"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="handle_time"
            label="处理时间"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          >
            <template #default="scope">
              {{ formatUtcTime(scope.row.handle_time) }}
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="project_code"
            label="项目信息"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="box_code"
            label="设备信息"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            fixed="right"
            header-align="center"
            align="center"
            width="180"
            label="操作"
          >
            <template #default="scope">
              <ElButton
                link
                size="small"
                perms="sys:menu:edit"
                type="primary"
                @click="handleInfo(scope.row)"
                >详情</ElButton
              >
              <ElButton
                link
                size="small"
                label="编辑"
                type="primary"
                perms="sys:menu:edit"
                @click="handleEdit(scope.row)"
                >编辑</ElButton
              >
              <ElButton
                v-if="scope.row.status !== 2"
                link
                size="small"
                label="维护"
                type="primary"
                perms="sys:menu:edit"
                @click="handleMaintenance(scope.row)"
                >维护</ElButton
              >
              <el-popconfirm
                width="200"
                title="删除此角色，是否继续？"
                @confirm="handleDelete(scope.row)"
              >
                <template #reference>
                  <el-button type="primary" size="small" link @click.stop="" perms="sys:menu:delete"
                    >删除
                  </el-button>
                </template>
              </el-popconfirm>
            </template>
          </ElTableColumn>
          <template #empty>
            <div class="empty-text">
              <img src="@/assets/imgs/noData.png" />
              <p>暂无数据</p>
            </div>
          </template>
        </ElTable>
      </div>
    </div>
    <div class="mb-10px mt-15px flex justify-end paginationBox">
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
    <Draweradd ref="RefAdd" :paramData="infoList" @save="getlist" />
    <DrawerEdit ref="RefEdit" :paramData="infoList" @save="getlist" />
    <DialogInfo ref="RefInfo" :paramData="infoList" />
    <DrawerMaintenance ref="RefMaintenance" :paramData="infoList" @save="getlist" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElSelect,
  ElOption,
  ElButton,
  ElDatePicker,
  ElTable,
  ElLink,
  ElTag,
  ElPopconfirm,
  ElTableColumn,
  ElPagination,
  ElMessage
} from 'element-plus'
import {
  getWorkOrderListApi,
  deleteWorkOrderApi,
  getWorkOrderPhotoApi,
  uploadWorkOrderPhotoApi
} from '@/api/safety/workOrder'
import { getProjectListApi } from '@/api/project'
import { getSpsBoxsListApi } from '@/api/spsBoxs'
import { cloneDeep, extend, pick } from 'lodash-es'
import Draweradd from './Drawer/add.vue'
import DrawerEdit from './Drawer/edit.vue'
import DialogInfo from './Dialog/DialogInfo.vue'
import DrawerMaintenance from './Drawer/maintenance.vue'
import { formatUtcToChinaTime, formatUtcTime } from '@/utils'
const loading = ref(false)
const searchFilters = reactive({
  project_code: '',
  box_code: '',
  status: -1, //状态 -1全部状态 0-未处理 1-处理中 2-处理完成
  order_no: '',
  start_date: '',
  end_date: '',
  page: 1,
  page_size: 20,
  date_range: []
})
const projectOption = ref()
const boxOption = ref()
const listTable = ref()
const totalCount = ref()
const RefAdd = ref(null)
const RefEdit = ref(null)
const RefInfo = ref(null)
const RefMaintenance = ref(null)
const handleCode = ref()
const infoList = reactive({
  id: undefined,
  title: '', //工单标题
  order_no: undefined,
  status: '', //工单状态
  mantenance_time: '',
  result: '',
  handle_time: '', //处理时间
  fault_content: '', //工单编号
  content: '', //维护内容
  handel_name: '', //处理人
  project_code: '', //项目信息
  handle_code: '', //工单编号
  content: '', //工单编号
  suggest: '',
  img_list: '',
  fault_imglist: ''
})
const typeList = ref([
  {
    name: '全部',
    value: -1,
    type: 'info'
  },
  {
    name: '待处理',
    value: 0,
    type: 'error'
  },
  {
    name: '处理中',
    value: 1,
    type: 'warning'
  },
  {
    name: '处理完成',
    value: 2,
    type: 'success'
  }
])
onMounted(() => {
  getlist()
  getProject()
  // totalCount.value = listTable.length
})
const handleSelectionChange = async () => {}
const getlist = async () => {
  loading.value = true
  const res = await getWorkOrderListApi(searchFilters)
  if (res.code === 200) {
    listTable.value = res.data.data
    totalCount.value = res.data.total
  }
  loading.value = false
}
const getProject = () => {
  getProjectListApi({}).then((res) => {
    console.log(res.data.data, 'res---getProject')
    projectOption.value = res.data.data
  })
}
const getBox = () => {
  if (searchFilters.project_code == '' || searchFilters.project_code === null) {
    searchFilters.box_code = ''
    searchFilters.channel_addr = ''
    boxOption.value = []
    channelOption.value = []
    return
  }
  getSpsBoxsListApi({ project_code: searchFilters.project_code, page: 1000, page_size: 1 }).then(
    (res) => {
      console.log(res, 'res---getProject')
      boxOption.value = res.data.data
    }
  )
}
// 新增
const handleAdd = () => {
  nextTick(() => {
    RefAdd.value.setDialog()
  })
}
// 编辑信息
const handleEdit = (row) => {
  extend(
    infoList,
    pick(
      row,
      'id',
      'order_no',
      'status',
      'mantenance_time',
      'result',
      'title',
      'content',
      'img_list',
      'fault_imglist'
    )
  )
  infoList.mantenance_time = formatUtcTime(infoList.mantenance_time, 'yyyy-MM-dd')
  nextTick(() => {
    RefEdit.value.setDialog()
  })
}
function handleDelete(row) {
  let data = {
    id: row.id,
    order_no: row.order_no
  }
  deleteWorkOrderApi(data)
    .then(() => {
      ElMessage.success('删除成功！')
      getlist()
    })
    .catch((err) => {
      // console.log(err, '--err', err.response.data)
      ElMessage.error(err.response.data.message)
    })
}
// 查看详情
const handleInfo = (row) => {
  Object.assign(infoList, cloneDeep(row))
  nextTick(() => {
    RefInfo.value.setDialog()
  })
}
// 维护
const handleMaintenance = (row) => {
  extend(
    infoList,
    pick(
      row,
      'id',
      'order_no',
      'status',
      'mantenance_time',
      'result',
      'title',
      'content',
      'img_list',
      'fault_imglist'
    )
  )
  nextTick(() => {
    RefMaintenance.value.setDialog()
  })
}
const handleSizeChange = (val: number) => {
  searchFilters.page_size = val
  getlist()
}
const handleCurrentChange = (val: number) => {
  searchFilters.page = val
  getlist()
}
const reset = () => {
  searchFilters.project_code = ''
  searchFilters.box_code = ''
  searchFilters.status = ''
  getlist()
}
// 辅助方法：获取状态标签类型
const getStatusTagType = (status: number | string) => {
  const statusMap = {
    '-1': 'info',
    0: 'error',
    1: 'warning',
    2: 'success'
  }
  return statusMap[String(status)] || 'info'
}

// 辅助方法：获取状态文本
const getStatusText = (status: number | string) => {
  const textMap = {
    '-1': '全部',
    0: '待处理',
    1: '处理中',
    2: '处理完成'
  }
  return textMap[String(status)] || '未知状态'
}
onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less"></style>
