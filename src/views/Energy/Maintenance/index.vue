<template>
  <div class="application">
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
      <div class="charts-box">
        <bar-chart
          :chartData="chartData"
          :seriesData="seriesData"
          :xAxisData="xAxisData"
          :color="color"
          :id="'temperature'"
          :position="position"
          :barColor="barColor"
          title="维护统计"
          @parent-method="parentMethod"
        />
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
import {
  getMaintainYearStatApi,
  getMaintainMonthStatApi,
  getMaintainDayStatApi
} from '@/api/datastat'
import { getProjectListApi } from '@/api/project'
import { getSpsBoxsListApi } from '@/api/spsBoxs'
import { getDeviceListApi } from '@/api/spsDevices'
import { useAppStore } from '@/store/modules/app'
const appStore = useAppStore()
const policeList = reactive({
  data: [],
  success: true,
  code: '0'
})
const searchFilters = reactive({
  project_code: '',
  box_code: '',
  channel_addr: '',
  project_code: '',
  start_day: '',
  end_day: '',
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
const yearArray = reactive([
  '1月',
  '2月',
  '3月',
  '4月',
  '5月',
  '6月',
  '7月',
  '8月',
  '9月',
  '10月',
  '11月',
  '12月'
])
const dayArray = reactive([])
let yearDatas = reactive([])
let xAxisData = searchFilters.type == 2 ? dayArray : yearArray
let dayDatas = reactive([])
const seriesData = reactive([
  {
    data: yearDatas,
    barWidth: '20px',
    gradientColor: ['rgba(0,186,138,1)', 'rgba(0,186,138,0.1)']
  }
])
console.log(xAxisData, 'xAxisData---data--')
onMounted(() => {
  const endYear = new Date().getFullYear()
  const startYear = endYear - 5
  searchFilters.end_year = String(endYear)
  searchFilters.start_year = String(startYear)
  getProject()
  getBox()
  getLine()
  getPowerYear()
})
const getProject = () => {
  getProjectListApi({}).then((res) => {
    console.log(res.data.data, 'res---getProject')
    projectOption.value = res.data.data
  })
}
const getBox = () => {
  getSpsBoxsListApi({ page: 1, page_size: 1000 }).then((res) => {
    boxOption.value = res.data.data
  })
}
const getLine = () => {
  getDeviceListApi({ page: 1, page_size: 1000 }).then((res) => {
    lineOptions.value = res.data.data
  })
}
const getPowerDay = () => {
  getMaintainDayStatApi(searchFilters).then((res) => {
    console.log(res, 'res---getPowerDay')
    if (res.success) {
      xAxisData = dayArray
      seriesData[0].data = res.data || []
    }
  })
}
const getPowerMonth = () => {
  getMaintainMonthStatApi(searchFilters).then((res) => {
    console.log(res, 'res---getPowerMonth')
    if (res.success) {
      xAxisData = monthArray
      seriesData[0].data = res.data || []
    }
  })
}
const getPowerYear = () => {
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
  getMaintainYearStatApi(searchFilters).then((res) => {
    if (res.success) {
      xAxisData = yearArray
      seriesData[0].data = res.data || []
    }
  })
}
const changeType = (val) => {
  searchFilters.type = val
}
const changeDay = (val) => {
  searchFilters.dayArray = val
  if (searchFilters.dayArray.length == 2) {
    searchFilters.start_day = searchFilters.dayArray[0].replace(/-/g, '')
    searchFilters.end_day = searchFilters.dayArray[1].replace(/-/g, '')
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
</script>

<style lang="less" scoped>
.application {
  height: 100%;
  width: 100%;
  .charts-box {
    height: 350px;
  }
}
.tableBox {
  height: 500px;
}
.listTable {
  background-color: transparent !important;
  min-height: 200px;
  max-height: 400px;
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
