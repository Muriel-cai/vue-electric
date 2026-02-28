<script setup lang="tsx">
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn, Pagination, TableSlotDefault } from '@/components/Table'
import { useTable } from '@/hooks/web/useTable'
import { formatTime } from '@/utils'
import { getTableListApi } from '@/api/table'
import { TableData } from '@/api/table/types'
import { ref, reactive, unref, onMounted } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElRow,
  ElCol,
  ElEmpty,
  ElSelect,
  ElOption,
  ElTreeSelect,
  ElTag,
  ElButton,
  ElTable,
  ElTableColumn,
  ElInput,
  ElCheckboxGroup,
  ElCheckbox,
  ElRadioGroup,
  ElRadio,
  ElRadioButton,
  ElDatePicker
} from 'element-plus'

interface Params {
  pageIndex?: number
  pageSize?: number
}
const rangeType = ref()
const rangeNum = ref()
// const defaultProps = {
//   children: 'children',
//   label: 'deptName',
//   value: 'deptId'
// }
// const defaultProProps = {
//   children: 'children',
//   label: 'projectName',
//   value: 'projectId'
// }
const searchFilters = reactive({
  deptId: undefined,
  projectId: undefined,
  deviceName: '',
  deviceNo: '',
  type: 1,
  range: '',
  start: '',
  end: '',
  startDate: '',
  endDate: '',
  startYear: '',
  endYear: '',
  pageIndex: 1,
  pageSize: 20
})
const defaultTime = ref<[Date, Date]>([new Date(), new Date()])
const columns = reactive<TableColumn[]>([
  {
    field: 'index',
    label: '序号',
    type: 'index',
    flex: 'left'
  },
  {
    field: 'eqInfo',
    label: '设备信息',
    flex: 'left'
  },
  {
    field: 'lineInfo',
    label: '线路情况',
    flex: 'left'
  },
  {
    field: 'content',
    label: '2024-10-22电量(KWh)',
    align: 'center',
    children: [
      {
        field: 'topPeakPower',
        label: '尖'
      },
      {
        field: 'flatPower',
        label: '峰'
      },
      {
        field: 'valleyPower',
        label: '平'
      },
      {
        field: 'peakPower',
        label: '谷'
      },
      {
        field: 'value1',
        label: '合计'
      }
    ]
  },
  {
    field: 'content',
    label: '2024-10-23电量(KWh)',
    children: [
      {
        field: 'topPeakPower',
        label: '尖'
      },
      {
        field: 'flatPower',
        label: '峰'
      },
      {
        field: 'valleyPower',
        label: '平'
      },
      {
        field: 'peakPower',
        label: '谷'
      },
      {
        field: 'value1',
        label: '合计'
      }
    ]
  },
  {
    field: 'content',
    label: '2024-10-24电量(KWh)',
    children: [
      {
        field: 'topPeakPower',
        label: '尖'
      },
      {
        field: 'flatPower',
        label: '峰'
      },
      {
        field: 'valleyPower',
        label: '平'
      },
      {
        field: 'peakPower',
        label: '谷'
      },
      {
        field: 'value1',
        label: '合计'
      }
    ]
  }
])
// Object.assign(dataObject, {
//   anotherKey: 'anotherValue',
//   lastKey: 'lastValue'
// });
onMounted(() => {
  changeType()
})
const loading = ref(true)
// 表格数据-- 数据结构 表格数据

let tableDataList = ref<TableData[]>([])

const getTableList = async (params?: Params) => {
  const res = await getTableListApi(
    params || {
      pageIndex: 1,
      pageSize: 10
    }
  )
    .catch(() => {})
    .finally(() => {
      loading.value = false
    })
  if (res) {
    tableDataList.value = res.data.list
  }
}

getTableList()
const changeType = () => {
  const end = new Date()
  const start = new Date()
  switch (searchFilters.type) {
    case 1:
      rangeType.value = 'daterange'
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
      searchFilters.endDate = formatTime(end.getTime(), 'yyyy-MM-dd')
      searchFilters.startDate = formatTime(end.getTime() - 3600 * 1000 * 24 * 30, 'yyyy-MM-dd')
      defaultTime.value = [searchFilters.startDate, searchFilters.endDate]
      // getDeviceList()
      break
    case 2:
      rangeType.value = 'monthrange'
      searchFilters.endDate = formatTime(start, 'yyyy-MM')
      searchFilters.startDate = formatTime(new Date(end.getFullYear(), 0), 'yyyy-MM')
      defaultTime.value = [searchFilters.startDate, searchFilters.endDate]
      break
    case 3:
      // rangeType.value = 'yearrange'
      searchFilters.startYear = formatTime(
        new Date(new Date().setFullYear(new Date().getFullYear() - 1)),
        'yyyy'
      )
      searchFilters.endYear = formatTime(new Date(new Date()), 'yyyy')
      break
  }
}
function search() {
  rangeNum.value += 1
  if (searchFilters.type < 3) {
    searchFilters.startDate = searchFilters.range[0]
    searchFilters.endDate = searchFilters.range[1]
  }
  switch (searchFilters.type) {
    case 1:
      console.log('日')
      // getDeviceList()
      break
    case 2:
      console.log('月')
      break
    case 3:
      console.log('年')
      //   searchFilters.endDate = searchFilters.endYear
      //   searchFilters.startDate = searchFilters.startYear
      break
  }
}
//
const getEndYear = (val) => {
  // console.log(searchFilters.startYear, '==searchFilters.startYear', searchFilters.endYear)
  if (!searchFilters.startYear) {
    searchFilters.endYear = ''
    ElMessage.error('请先选择开始时间')
  }
  if (searchFilters.endYear < searchFilters.startYear) {
    searchFilters.endYear = ''
    ElMessage.error('结束时间不能早于开始时间')
  }
}
</script>

<template>
  <div>
    <!--筛选条件-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.deviceName"
                  clearable
                  @keyup.enter="search"
                  placeholder="设备名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.deviceNo"
                  clearable
                  @keyup.enter="search"
                  placeholder="线路名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-tree-select
                  size="small"
                  v-model="searchFilters.projectId"
                  :data="proListDataSearch"
                  filterable
                  clearable
                  check-strictly
                  :props="defaultProProps"
                  placeholder="项目名称"
                  :render-after-expand="false"
                />
              </el-form-item>
              <el-form-item label="" class="mr-12px">
                <el-radio-group v-model="searchFilters.type" @change="changeType" size="small">
                  <el-radio-button :label="1"> 日</el-radio-button>
                  <el-radio-button :label="2"> 月</el-radio-button>
                  <el-radio-button :label="3"> 年</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item class="mr-12px" style="width: 200px" v-if="searchFilters.type < 3">
                <el-date-picker
                  v-model="searchFilters.range"
                  :type="rangeType"
                  value-format="YYYY-MM-DD"
                  range-separator="至"
                  :start-placeholder="rangeNum > 0 ? '开始日期' : searchFilters.startDate"
                  :end-placeholder="rangeNum > 0 ? '结束日期' : searchFilters.endDate"
                  size="small"
                  :default-time="defaultTime"
                />
              </el-form-item>
              <el-form-item label="" v-else>
                <el-date-picker
                  v-model="searchFilters.startYear"
                  type="year"
                  value-format="YYYY"
                  placeholder="开始年份"
                  style="width: 100px"
                  size="small"
                />
                <span style="display: inline-block; margin: 0 10px 0 7px">至</span>
                <el-date-picker
                  v-model="searchFilters.endYear"
                  type="year"
                  value-format="YYYY"
                  placeholder="结束年份"
                  @change="getEndYear"
                  style="width: 100px; margin-right: 12px"
                  size="small"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-button type="primary" size="small" @click="search">查询</el-button>
                <el-button size="small" @click="reset">重置 </el-button>
              </el-form-item>
            </dd>
          </dl>
        </el-form>
      </div>
    </div>
    <div>
      <Table
        :columns="columns"
        :data="tableDataList"
        :loading="loading"
        header-align="center"
        align="center"
        :defaultSort="{ prop: 'display_time', order: 'descending' }"
        :header-cell-style="{
          background: '#28313f !important'
        }"
        :cell-style="{
          background: '#1a202e !important'
        }"
      />
    </div>
  </div>
</template>
