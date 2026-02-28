<template>
  <div class="topBox">
    <!--筛选条件-->
    <div class="relative p-1px pl-18px mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <el-form ref="form" :model="searchFilters">
          <div class="flex items-center flex-wrap pt-18px">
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
                v-model="searchFilters.channel_name"
                clearable
                placeholder="请选择线路"
                style="width: 132px"
              >
                <el-option
                  v-for="item in lineOptions"
                  :key="item.box_code"
                  :label="item.name"
                  :value="item.box_code"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="" class="mr-12px">
              <el-radio-group v-model="searchFilters.type" @change="changeType">
                <el-radio-button :label="3"> 日</el-radio-button>
                <el-radio-button :label="2"> 月</el-radio-button>
                <el-radio-button :label="1"> 年</el-radio-button>
              </el-radio-group>
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-date-picker
                v-if="searchFilters.type == 3"
                v-model="searchFilters.dayArray"
                type="daterange"
                value-format="YYYY-MM-DD"
                format="YYYY-MM-DD"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 220px"
                @change="changeDay"
              />
              <el-date-picker
                v-if="searchFilters.type == 2"
                v-model="searchFilters.month"
                type="monthrange"
                range-separator="至"
                start-placeholder="开始月份"
                end-placeholder="结束月份"
                value-format="YYYY-MM"
                format="YYYY-MM"
                style="width: 220px"
                @change="changeMonth"
              />
              <el-date-picker
                v-if="searchFilters.type == 1"
                v-model="searchFilters.start_year"
                type="year"
                value-format="YYYY"
                placeholder="请选择开始年份"
                style="width: 100px"
              />
              <span v-if="searchFilters.type == 1" class="spaceSpan">至</span>
              <el-date-picker
                v-if="searchFilters.type == 1"
                v-model="searchFilters.end_year"
                type="year"
                value-format="YYYY"
                placeholder="请选择结束年份"
                style="width: 100px"
              />
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-button type="primary" @click="search">查询</el-button>
              <el-button @click="reset">重置 </el-button>
              <el-button type="primary">导出</el-button>
            </el-form-item>
          </div>
        </el-form>
      </div>
    </div>
    <div class="relative p-10px bg-[var(--conteng-bg-color)] mb-12px">
      <div class="charts-box chart-container">
        <bar-chart
          :chartData="chartData"
          :seriesData="seriesData"
          :xAxisData="xAxisData"
          :yAxisData="yAxisData"
          :color="color"
          :id="'temperature'"
          :position="position"
          :barColor="barColor"
          title="电量"
          @parent-method="parentMethod"
          style="width: 100%; height: 300px"
        />
      </div>
    </div>
    <!--表格树内容栏-->
    <div class="tableBox bg-[var(--conteng-bg-color)] p-20px">
      <div class="">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="statData"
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
            v-if="dataType == 'day'"
            prop="stat_day"
            label="开始日期"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          />
          <ElTableColumn
            v-if="dataType == 'month'"
            prop="stat_month"
            label="开始月份"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          />
          <ElTableColumn
            v-if="dataType == 'year'"
            prop="stat_year"
            label="开始年份"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="total"
            label="电量(kwh)"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          >
            <template #default="scope">
              {{ scope.row.total / 1000 }}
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
  </div>
</template>

<script setup>
import { ref, reactive, unref, onMounted, computed } from 'vue'
import barChart from '@/views/safety/Components/barChart.vue'
import { formatTime } from '@/utils'
import { Warning } from '@element-plus/icons-vue'
import {
  ElForm,
  ElFormItem,
  ElSelect,
  ElOption,
  ElButton,
  ElInput,
  ElDatePicker,
  ElRadioGroup,
  ElRadio,
  ElRadioButton,
  ElTable,
  ElTableColumn,
  ElTag,
  ElTooltip,
  ElIcon,
  ElMessage
} from 'element-plus'
import { getProjectListApi } from '@/api/project'
import { getPowerYearStatApi, getPowerMonthStatApi, getPowerDayStatApi } from '@/api/datastat'
import { getSpsBoxsListApi, getSpsBoxsGetlinesApi } from '@/api/spsBoxs'
import { useAppStore } from '@/store/modules/app'
import { DateHelper } from '@/views/safety/DateHelper'
const appStore = useAppStore()
const policeList = reactive({
  data: [],
  success: true,
  code: '0'
})
const chartData = ref({})
const statData = ref()
const searchFilters = reactive({
  project_code: '',
  box_code: '',
  channel_addr: '',
  start_date: '',
  end_date: '',
  start_month: '',
  end_month: '',
  start_year: '',
  end_year: '',
  type: 3,
  dayArray: [],
  month: []
})
const projectOption = ref()
const boxOption = ref()
const lineOptions = ref()
const position = { top: 50, bottom: 30, left: 50, right: 50 }
const color = ['#00BA8A', '#C04345']
const barColor = [['rgba(64,158,255,1)', 'rgba(64,158,255,0)']]
const yearArray = reactive([])
const dayArray = reactive([])
let yearDatas = reactive([])
let xAxisData = ref([])
let dayDatas = reactive([])
const dataType = ref('day')
const yAxisData = ref({
  name: '电量(kwh)'
})
const seriesData = reactive([
  {
    data: [],
    barWidth: '20px',
    gradientColor: ['rgba(0,186,138,1)', 'rgba(0,186,138,0.1)']
  }
])

onMounted(() => {
  let data = DateHelper.getLastSevenDaysRange()
  console.log(data, new Date().getTime())
  let currentDay = formatTime(new Date().getTime(), 'yyyy-MM-dd')
  searchFilters.dayArray = [
    DateHelper.getDayYmdFormat(data[0]),
    DateHelper.getDayYmdFormat(data[1])
  ]
  getProject()
  getPowerDay()
})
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
const getChannel = () => {
  if (searchFilters.box_code == '' || searchFilters.box_code === null) {
    searchFilters.channel_addr = ''
    channelOption.value = []
    return
  }
  getSpsBoxsGetlinesApi({ box_code: searchFilters.box_code }).then((res) => {
    console.log(res, 'res---getChannel')
    channelOption.value = res.data
  })
}
const getPowerDay = () => {
  xAxisData.value = []
  seriesData[0].data = []
  searchFilters.start_date = DateHelper.convertYmdToYyyymmdd(searchFilters.dayArray[0])
  searchFilters.end_date = DateHelper.convertYmdToYyyymmdd(searchFilters.dayArray[1])
  getPowerDayStatApi(searchFilters).then((res) => {
    dataType.value = 'day'
    if (res.data.length == 0) {
      ElMessage.warning('暂无数据')
      return
    }
    res.data.forEach((item) => {
      xAxisData.value.push(item.stat_day)
      seriesData[0].data.push(item.total / 1000)
    })
    // console.log(xAxisData.value, 'xAxisData---data--', seriesData, Array.isArray(xAxisData.value))
    statData.value = res.data
  })
}
const getPowerMonth = () => {
  xAxisData.value = []
  seriesData[0].data = []
  if (searchFilters.start_month === null && searchFilters.end_month === null) {
    ElMessage.warning('请选择开始月份和结束月份，不能为空！')
    return // 终止后续逻辑，避免无效请求
  }
  getPowerMonthStatApi(searchFilters).then((res) => {
    dataType.value = 'month'
    if (res.data.length == 0) {
      ElMessage.warning('暂无数据')
      return
    }
    res.data.forEach((item) => {
      xAxisData.value.push(item.stat_month)
      seriesData[0].data.push(item.total / 1000)
    })
    // console.log(xAxisData.value, 'xAxisData---data--', seriesData, Array.isArray(xAxisData.value))
    statData.value = res.data
  })
}
const getPowerYear = () => {
  xAxisData.value = []
  seriesData[0].data = []
  if (searchFilters.start_year === null && searchFilters.end_year === null) {
    ElMessage.warning('请选择开始年份和结束年份，不能为空！')
    return // 终止后续逻辑，避免无效请求
  }
  if (searchFilters.start_year > searchFilters.end_year === null) {
    ElMessage.warning(
      `开始年份（${searchFilters.start_year}）不能早于结束年份（${searchFilters.end_year}），已自动修正！`
    )
    // 自动修正：将开始年份同步为结束年份（或根据需求改为“结束年份同步为开始年份”）
    searchFilters.start_year = searchFilters.end_year
    return
  }
  getPowerYearStatApi(searchFilters).then((res) => {
    dataType.value = 'year'
    if (res.data.length == 0) {
      ElMessage.warning('暂无数据')
      return
    }
    res.data.forEach((item) => {
      xAxisData.value.push(item.stat_year)
      seriesData[0].data.push(item.total / 1000)
    })
    // console.log(xAxisData.value, 'xAxisData---data--', seriesData, Array.isArray(xAxisData.value))
    statData.value = res.data
  })
}
const changeType = (val) => {
  console.log(val, '====999999')
  searchFilters.type = val
  // seriesData[0].data = searchFilters.type == 2 ? dayDatas : yearDatas
}
const changeDay = (val) => {
  searchFilters.dayArray = val
  if (searchFilters.dayArray.length == 2) {
    searchFilters.start_date = searchFilters.dayArray[0].replace(/-/g, '')
    searchFilters.end_date = searchFilters.dayArray[1].replace(/-/g, '')
  }
}
const changeMonth = (val) => {
  searchFilters.month = val
  if (searchFilters.month.length == 2) {
    searchFilters.start_month = searchFilters.month[0].replace(/-/g, '')
    searchFilters.end_month = searchFilters.month[1].replace(/-/g, '')
  }
}
const parentMethod = (data) => {
  console.log('data-parentMethod--- haok', data)
}

const search = () => {
  if (searchFilters.type == 1) {
    getPowerYear()
  } else if (searchFilters.type == 2) {
    getPowerMonth()
  } else {
    getPowerDay()
  }
}
const reset = () => {
  searchFilters.project_code = ''
  searchFilters.box_code = ''
  searchFilters.channel_addr = ''
  searchFilters.type = 3
  searchFilters.page = 1
  searchFilters.page_size = 20
  getPowerDay()
  getPowerMonth()
  getPowerYear()
}
</script>

<style lang="less" scoped>
.listTable {
  background-color: transparent !important;
  min-height: 200px;
}

::v-deep {
  .el-tabs__header {
    margin: 0;
  }
  .el-tabs__nav {
    margin-left: 18px;
  }
  .el-tabs__nav-wrap::after {
    height: 0;
  }
}

.powerBox {
  padding: 24px 12px;
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 12px;
    background-color: var(--el-bg-color);
    z-index: var(--el-index-normal);
  }
}
.spaceSpan {
  display: inline-block;
  margin: 0 8px;
}
</style>
