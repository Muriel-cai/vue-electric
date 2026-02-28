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
                  :key="item.channel_addr"
                  :label="item.name"
                  :value="item.channel_addr"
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
                :default-value="formatTime(new Date().getTime(), 'yyyy-MM-dd')"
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
    <div class="trendBox mb-16px">
      <el-row :gutter="16" justify="space-between">
        <el-col :span="8">
          <p class="boxTitle p-10px text-16px">事件分类</p>
          <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
            <div class="charts-box" style="height: 240px">
              <pie-chart :option="alarm7Options" @parent-method="alarm7Method" id="'alarmChart'" />
            </div>
          </div>
        </el-col>
        <el-col :span="16" class="borderRadius5">
          <p class="boxTitle p-10px text-16px">警情趋势</p>
          <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
            <div class="charts-box" style="height: 240px">
              <line-chart
                :series="daysSeries"
                :color="color"
                :id="'daysApplication'"
                :position="position"
                :xAxisData="xAxisData"
                legendShow="true"
                @parent-method="daysParentMethod"
              />
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <!-- <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
      <p class="boxTitle p-10px text-16px">告警信息</p>
      <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
        <div class="charts-box" style="height: 240px">
          <bar-chart
            :option="allAlarmOptions"
            :barColor="barColor"
            :id="'allAlarms'"
            @parent-method="parentMethod"
          />
        </div>
      </div>
    </div> -->
    <!--表格树内容栏-->
    <div class="tableBox bg-[var(--conteng-bg-color)] p-20px">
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
          minWidth="120"
          show-overflow-tooltip
        />
        <ElTableColumn
          prop="channel_name"
          label="线路名称"
          header-align="center"
          align="center"
          minWidth="150"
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
        <!-- <ElTableColumn
          prop="alarm_type"
          label="告警类型"
          header-align="center"
          align="center"
          minWidth="150"
          show-overflow-tooltip
        >
          <template #default="scope">
            {{ getAlertNameByCode(scope.row.alarm_type) }}
          </template>
        </ElTableColumn> -->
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
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
// import lineChart from '../components/Charts/lineChart.vue'
import lineChart from '../safety/Components/lineChart.vue'
import pieChart from '../components/Charts/pieChart.vue'
import {
  ElCol,
  ElRow,
  ElMessage,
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
  ElPagination
} from 'element-plus'
import { formatTime, formatUtcTime } from '@/utils'
import * as echarts from 'echarts'
import { EChartsOption } from 'echarts'
import { getProjectListApi } from '@/api/project'
import { getSpsBoxsListApi, getSpsBoxsGetlinesApi } from '@/api/spsBoxs'
// import { getDeviceListApi } from '@/api/spsDevices'
import { allAlarmOption, barColor, alarmType } from './echartsData'
import {
  getAllAlarmDailyApi,
  getAllAlarmHourlyApi,
  getAllAlarmMonthCategoryApi,
  getAllAlarmDayCategoryApi,
  getAllAlarmMonthlyApi,
  getAllTypeAlarmApi
} from '@/api/safety/allAlarms.ts'
import { aggregateAlarmData } from './alarmData'
import { DateHelper } from '@/views/safety/dateHelper'
import { useAppStore } from '@/store/modules/app'
import {
  fillMonthAlarmData,
  fillHourlyAlarmData,
  updateChartData,
  chartColors,
  defaultChartOption
} from './chartHelper'
// import { ALERT_TYPE, getAlertNameByCode } from '@/utils/alarmType'
const appStore = useAppStore()
const alarmList = ref()
const xAxisData = ref([])
const totalCount = ref()
const totalAlarmCount = ref(0)
const projectOption = ref()
const boxOption = ref()
const channelOption = ref()
const allAlarmOptions = reactive<EChartsOption>(allAlarmOption) as EChartsOption
const alarm7Options = reactive<EChartsOption>({
  // 颜色配置（可选）
  color: [
    '#5B8FF9',
    '#5AD8A6',
    '#E8684A',
    '#F6BD16',
    '#9270CA',
    '#DEE8BE',
    '#FF99C3',
    '#E55D74',
    '#EEA15D',
    '#02667B',
    '#F7E14D',
    '#6DC8EC'
  ],
  title: {
    text: '单位（次）',
    textStyle: {
      color: '#ddd',
      fontSize: 12
    },
    top: 10,
    left: 10
  },
  // 图例配置（可选）
  legend: {
    show: true,
    orient: 'vertical',
    icon: 'circle',
    x: 'right',
    itemHeight: 6,
    textStyle: {
      fontSize: 12,
      fontFamily: '微软雅黑',
      color: '#fff'
    }
  },
  // 系列数据（必填）
  series: [
    {
      data: [],
      radius: ['45%', '58%'], // 环形图内外半径（可选，组件有默认值）
      // 其他饼图配置（如label、emphasis等）
      label: {
        show: true,
        position: 'center', // 文本放在饼图中心
        formatter: () => {
          return [`{value|${totalAlarmCount.value}}`, `{label|总告警数}`].join('\n')
        },
        textStyle: {
          lineHeight: 24 // 行高，确保换行后对齐
        },
        rich: {
          value: {
            fontSize: 24, // 告警数字体更大
            fontWeight: 'bold',
            color: '#18E0EF',
            lineHeight: 24
          },
          label: {
            fontSize: 14, // 文案字体稍小
            color: '#fff',
            lineHeight: 20
          }
        }
      }
    }
  ]
})
const searchFilters = reactive({
  project_code: '',
  box_code: '',
  channel_addr: '',
  type: 1, //1:日 2:月
  day: '',
  start_time: '',
  end_time: '',
  month: '',
  page: 1,
  page_size: 20
})
const color = [
  ['#0095FF', 'rgba(0,146,252,0.2)'],
  ['#0DD667', 'rgba(12,214,103,0.2)']
]
const position = { top: 30, bottom: 10, left: 20, right: 10 }
const daysSeries = [
  {
    name: '',
    smooth: true,
    data: [],
    areaStyle: { opacity: 1, color: 'rgba(2, 112, 223,0)' },
    emphasis: {
      focus: 'series'
    }
  },
  {
    name: '',
    smooth: true,
    data: [],
    areaStyle: { opacity: 1, color: 'rgba(13, 214, 103,0)' },
    emphasis: {
      focus: 'series'
    }
  }
]
const isMode = ref('1')
onMounted(() => {
  const currentMonth = DateHelper.formatDateToYyyymm(new Date())
  searchFilters.month = currentMonth
  // 调用工具更新月份时间范围
  const currentDay = formatTime(new Date().getTime(), 'yyyy-MM-dd')
  searchFilters.day = currentDay
  DateHelper.formatDateToYmd(new Date())
  searchFilters.start_time = searchFilters.day + ' 00:00:00'
  searchFilters.end_time = searchFilters.day + ' 23:59:59'
  // DateHelper.updateFilterDayTime(currentDay, searchFilters)
  getProject()
  getAlarmList()
  getHourlyList()
  getDayType()
  // searchFilters.month = formatTime(now, 'yyyy-MM')
})
const getAlarmList = async () => {
  const yyyymmddReg = /^\d{8}$/
  if (yyyymmddReg.test(searchFilters.day) && searchFilters.type === 1) {
    searchFilters.start_time = searchFilters.day
      ? `${DateHelper.getDayYmdFormat(searchFilters.day)} 00:00:00`
      : ''
    searchFilters.end_time = searchFilters.day
      ? `${DateHelper.getDayYmdFormat(searchFilters.day)} 23:59:59`
      : ''
  }
  let res = await getAllTypeAlarmApi(searchFilters)
  alarmList.value = Array.isArray(res.data.data) ? res.data.data : []
  totalCount.value = res.data.total
}
/** 告警统计按月每日类型 */
const getAlarmTypeMonth = async () => {
  let res = await getAllAlarmDailyApi(searchFilters)
  let dailyData = Array.isArray(res.data) ? res.data : []
  const monthData = fillMonthAlarmData(dailyData, searchFilters.month)
  // console.log(monthData, '===getAlarmTypeMonth=---monthOverData')
  daysSeries[0].data = monthData.map((item) => item.alarm_count)
  xAxisData.value = monthData.map((item) => item.stat_day)
}
/** 告警统计按日每小时 */
const getHourlyList = async () => {
  const yyyymmddReg = /^\d{8}$/
  if (!yyyymmddReg.test(searchFilters.day)) {
    searchFilters.day = DateHelper.convertYmdToYyyymmdd(searchFilters.day)
  }
  let res = await getAllAlarmHourlyApi(searchFilters)
  let hourlyData = Array.isArray(res.data) ? res.data : []
  const dayData = fillHourlyAlarmData(hourlyData, searchFilters.day)
  daysSeries[0].data = dayData.map((item) => item.alarm_count)
  xAxisData.value = dayData.map((item) => item.stat_hour)
}
/** 告警统计按日分类 */
const getDayType = async () => {
  const yyyymmddReg = /^\d{8}$/
  if (!yyyymmddReg.test(searchFilters.day)) {
    searchFilters.day = DateHelper.convertYmdToYyyymmdd(searchFilters.day)
  }
  let res = await getAllAlarmDayCategoryApi(searchFilters)
  let dailyData = Array.isArray(res.data) ? res.data : []
  alarm7Options.series[0].data = []
  dailyData.map((item) => {
    item.name = item.alarm_name
    item.value = item.alarm_count
    totalAlarmCount.value += item.alarm_count
  })
  alarm7Options.series[0].data = dailyData || []
}
/** 告警统计按月分类 */
const getMonthType = async () => {
  let res = await getAllAlarmMonthCategoryApi(searchFilters)
  let monthlyData = Array.isArray(res.data) ? res.data : []
  alarm7Options.series[0].data = []
  monthlyData.map((item) => {
    item.name = item.alarm_name
    item.value = item.alarm_count
    totalAlarmCount.value += item.alarm_count
  })
  console.log(monthlyData, '===getMonthType=---monthlyData')
  alarm7Options.series[0].data = monthlyData || []
}
const getProject = () => {
  getProjectListApi({}).then((res) => {
    console.log(res.data.data, 'res---getProject')
    projectOption.value = res.data.data
  })
}
const getBox = () => {
  if (searchFilters.project_code == '' || searchFilters.project_code == null) {
    searchFilters.box_code = ''
    searchFilters.channel_addr = ''
    boxOption.value = []
    channelOption.value = []
    return
  }
  getSpsBoxsListApi({
    project_code: searchFilters.project_code,
    size: 1,
    page_size: 1000
  }).then((res) => {
    console.log(res, 'res---getProject')
    boxOption.value = res.data.data
  })
}
const getChannel = () => {
  if (searchFilters.box_code == '' || searchFilters.box_code == null) {
    searchFilters.channel_addr = ''
    channelOption.value = []
    return
  }
  getSpsBoxsGetlinesApi({ box_code: searchFilters.box_code }).then((res) => {
    // console.log(res, 'res---getChannel')
    channelOption.value = res.data
  })
}
const handleSizeChange = (val: number) => {
  searchFilters.page_size = val
  getAlarmList()
}
const handleCurrentChange = (val: number) => {
  searchFilters.page = val
  getAlarmList()
}
const parentMethod = (data) => {
  console.log('data', data)
}
/**搜索/筛选 */
const search = async () => {
  if (searchFilters.type === 1) {
    getAlarmList()
    getHourlyList()
    getDayType()
  } else if (searchFilters.type === 2) {
    DateHelper.updateFilterTimeRange(searchFilters.month, searchFilters)
    getAlarmTypeMonth()
    getMonthType()
    getAlarmList()
  }
}
/**重置 */
const reset = async () => {
  searchFilters.project_code = ''
  searchFilters.box_code = ''
  searchFilters.channel_addr = ''
  searchFilters.type = 1
  searchFilters.page = 1
  searchFilters.page_size = 20
  getAlarmList()
  getAlarmTypeMonth()
}
/**日期切换 */

const changeType = async (val) => {
  console.log(val, '===日期--')
  // if (val === 1) {
  //   searchFilters.day = ''
  // } else if (val === 2) {
  //   getDailyList()
  // }
}
const daysParentMethod = (data) => {
  console.log('data', data)
}
const alarm7Method = (data) => {
  console.log('data', data)
}
// const setView = (val) => {
//   isMode.value = val
// }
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
