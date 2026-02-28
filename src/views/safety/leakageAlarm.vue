<template>
  <div class="topBox">
    <!--筛选条件-->
    <div class="relative pl-18px p-1px mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <el-form ref="form" :model="searchFilters">
          <div class="flex items-center flex-wrap pt-18px">
            <el-form-item class="mr-12px">
              <el-select
                v-model="searchFilters.project_code"
                clearable
                filterable
                style="width: 160px"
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
                filterable
                style="width: 160px"
                placeholder="请选择电箱"
                @change="getChannel"
              >
                <el-option
                  v-for="item in boxOption"
                  :key="item.code"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-select
                v-model="searchFilters.channel_addr"
                clearable
                filterable
                style="width: 160px"
                placeholder="请选择线路号"
              >
                <el-option
                  v-for="item in channelOption"
                  :key="item.code"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
            <el-form-item class="mr-12px flex-left-item">
              <el-radio-group v-model="searchFilters.type" @change="changeType">
                <el-radio-button :label="1"> 日 </el-radio-button>
                <el-radio-button :label="2"> 月 </el-radio-button>
              </el-radio-group>
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-date-picker
                v-if="searchFilters.type == 1"
                v-model="searchFilters.day"
                type="date"
                value-format="YYYYMMDD"
                :default-value="formatTime(new Date().getTime(), 'yyyyMMdd')"
                style="width: 150px"
                @change="changeDay"
              />
              <el-date-picker
                v-if="searchFilters.type == 2"
                v-model="searchFilters.month"
                type="month"
                value-format="YYYYMM"
                :default-value="formatTime(new Date().getTime(), 'yyyy-MM')"
                style="width: 150px"
                @change="changeMonth"
              />
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-button type="primary" @click="search">查询</el-button>
              <el-button @click="reset">重置 </el-button>
            </el-form-item>
          </div>
        </el-form>
      </div>
    </div>
    <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
      <p class="boxTitle p-10px text-16px">
        {{ searchFilters.type == 1 ? '24小时' : searchFilters.month + '月每日' }}漏电流告警显示情况
      </p>
      <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
        <div class="charts-box chart-container">
          <div ref="chartRef" class="chart" style="width: 100%; height: 300px"></div>
        </div>
      </div>
    </div>
    <!--表格树内容栏-->
    <div class="tableBox bg-[var(--conteng-bg-color)] p-20px">
      <div class="">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="alarmList"
          element-loading-text="加载中"
          class="listTable"
          :header-cell-style="{
            background: '#28313f !important'
          }"
          :cell-style="{
            background: '#1a202e !important'
          }"
          ref="multipleTable"
          v-setTableHei
        >
          <ElTableColumn
            prop="box_name"
            label="电箱名称"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="box_code"
            label="电箱设备号"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="alarm_name"
            label="告警名称"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="alarm_desc"
            label="告警描述"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="first_addr"
            label="告警地点"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          >
            <template #default="scope">
              {{ scope.row.first_addr }}{{ scope.row.second_addr }}
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="alarm_time"
            label="告警时间"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          >
            <template #default="scope">
              {{ formatUtcTime(scope.row.alarm_time, 'yyyy-MM-dd HH:mm:ss') }}
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="channel_name"
            label="线路名称"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="channel_addr"
            label="线路地址"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          >
            <template #default="scope">
              {{ scope.row.first_addr }}
              {{ scope.row.second_addr }}
              {{ scope.row.third_addr }}
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="project_name"
            label="项目名称"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
        </ElTable>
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
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElButton,
  ElTable,
  ElTableColumn,
  ElTag,
  ElSelect,
  ElOption,
  ElCheckbox,
  ElCheckboxGroup,
  ElInput,
  ElDatePicker,
  ElRadio,
  ElRadioGroup,
  ElRadioButton,
  ElPagination,
  ElMessage
} from 'element-plus'
import { formatTime, formatUtcTime } from '@/utils'
import * as echarts from 'echarts'
import { EChartsOption } from 'echarts'
import { getProjectListApi } from '@/api/project'
import { getSpsBoxsListApi, getSpsBoxsGetlinesApi } from '@/api/spsBoxs'
// import { getDeviceListApi } from '@/api/spsDevices'
import {
  initMonthChartData,
  fillMonthAlarmData,
  initHourlyChartData,
  fillHourlyAlarmData,
  updateChartData,
  chartColors,
  defaultChartOption
} from './chartHelper'
import {
  getOverLeakAlarmApi,
  getOverLeakAlarmDailyApi,
  getOverLeakAlarmHourlyApi
} from '@/api/safety/allAlarms'
import { DateHelper } from '@/views/safety/DateHelper'
const chartRef = ref<HTMLDivElement>(null)
let chartInstance: echarts.ECharts | null = null
const position = { top: 60, bottom: 10, left: 20, right: 10 }
const color = [
  ['#0095FF', 'rgba(0,146,252,0.2)'],
  ['#0DD667', 'rgba(12,214,103,0.2)']
]
const projectOption = ref()
const boxOption = ref()
const channelOption = ref()
const alarmList = ref()
const totalCount = ref()
const searchFilters = reactive({
  channel_addr: '', //线路号
  box_code: '',
  project_code: '',
  type: 2, //1:日 2:月
  day: '',
  start_time: '',
  end_time: '',
  month: '',
  page: 1,
  page_size: 20
})
onMounted(() => {
  // 生成当前月的 YYYYMM 格式（如 "202511"）
  const currentMonth = DateHelper.formatDateToYyyymm(new Date())
  searchFilters.day = formatTime(new Date().getTime(), 'yyyy-MM-dd')
  searchFilters.month = currentMonth
  // 调用工具更新月份时间范围
  DateHelper.updateFilterTimeRange(currentMonth, searchFilters)
  console.log(searchFilters.month, '===searchFilters.month')
  // 初始化图表
  chartInstance = echarts.init(chartRef.value!)
  // 使用默认配置作为基础
  let chartOption = { ...defaultChartOption }
  // 初始化数据（月每天模式）
  const initialData = initMonthChartData(searchFilters.month)
  // 更新图表数据（月每天模式）
  chartOption = updateChartData(chartOption, initialData, false, 'bar', '漏电流告警次数')
  // 渲染图表
  chartInstance.setOption(chartOption)
  // 同步月份选择器的值
  getProject()
  // getBox()
  // getChannel()
  getlist()
  getDailyList()
})
/*漏电流告警记录*/
const getlist = async () => {
  // searchFilters.start_time = '2025-08-01' //
  const res = await getOverLeakAlarmApi(searchFilters)
  alarmList.value = Array.isArray(res.data.data) ? res.data.data : []
  totalCount.value = res.data.total
  console.log(res.data, '===res.data')
}
/*漏电流告警统计按月每日*/
const getDailyList = async () => {
  const res = await getOverLeakAlarmDailyApi(searchFilters)
  res.data = res.data ? res.data : []
  const monthData = fillMonthAlarmData(res.data, searchFilters.month)
  const updatedOption = updateChartData(
    defaultChartOption,
    monthData,
    false,
    'bar',
    '漏电流告警次数'
  )
  chartInstance?.setOption(updatedOption)
}
/*漏电流告警统计按日每小时*/
const getHourlyList = async () => {
  const res = await getOverLeakAlarmHourlyApi(searchFilters)
  res.data = res.data ? res.data : []
  const dayData = fillHourlyAlarmData(res.data, searchFilters.day)
  const updatedOption = updateChartData(defaultChartOption, dayData, true, 'line', '漏电流告警次数')
  chartInstance?.setOption(updatedOption)
}
const getProject = () => {
  getProjectListApi({}).then((res) => {
    console.log(res.data.data, 'res---getProject')
    projectOption.value = res.data.data
  })
}
const getBox = () => {
  if (searchFilters.project_code === '' || searchFilters.project_code === null) {
    searchFilters.channel_addr = ''
    searchFilters.box_code = ''
    boxOption.value = []
    channelOption.value = []
    return
  }
  getSpsBoxsListApi({
    project_code: searchFilters.project_code,
    page_size: 1000,
    page: 1
  }).then((res) => {
    console.log(res, 'res---getProject')
    boxOption.value = res.data.data
  })
}
const getChannel = () => {
  if (searchFilters.box_code === '' || searchFilters.box_code === null) {
    searchFilters.channel_addr = ''
    channelOption.value = []
    return
  }
  getSpsBoxsGetlinesApi({ box_code: searchFilters.box_code }).then((res) => {
    console.log(res, 'res---getChannel')
    channelOption.value = res.data
  })
}
const parentMethod = (data) => {
  console.log('data', data)
}
function changeType(type) {
  searchFilters.type = type
}
function changeDay(value) {
  DateHelper.updateFilterDayTime(value, searchFilters)
}
function changeMonth(value) {
  DateHelper.updateFilterTimeRange(value, searchFilters)
  // generateAlarmCountByMonth(searchFilters.month)
}

/**搜索/筛选 */
const search = async () => {
  if (searchFilters.type === 1) {
    const yyyymmddReg = /^\d{8}$/
    if (!yyyymmddReg.test(searchFilters.day)) {
      searchFilters.day = DateHelper.convertYmdToYyyymmdd(searchFilters.day)
    }
    searchFilters.start_time = DateHelper.getDayYmdFormat(searchFilters.day)
    searchFilters.end_time = DateHelper.getDayYmdFormat(searchFilters.day)
    getHourlyList()
    getlist()
  } else if (searchFilters.type === 2) {
    DateHelper.updateFilterTimeRange(searchFilters.month, searchFilters)
    getDailyList()
    getlist()
  }
}
/**重置 */
const reset = async () => {
  searchFilters.channel_addr = ''
  searchFilters.box_code = ''
  searchFilters.project_code = ''
  searchFilters.type = 2
  searchFilters.day = formatTime(new Date().getTime(), 'yyyy-MM-dd')
  searchFilters.month = DateHelper.formatDateToYyyymm(new Date())
  DateHelper.updateFilterTimeRange(searchFilters.month, searchFilters)
  getlist()
  getDailyList()
}
const handleSizeChange = (val: number) => {
  searchFilters.page_size = val
  getlist()
}
const handleCurrentChange = (val: number) => {
  searchFilters.page = val
  getlist()
}
</script>

<style lang="less" scoped>
.application {
  height: 100%;
  width: 100%;
  .charts-box {
    height: 350px;
  }
}

.listTable {
  background-color: transparent !important;
  max-height: 400px;
}

.RadiusButtom {
  border-radius: 0px 0px 2px 2px;
}
</style>
