<template>
  <div class="application">
    <!--工具栏-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <ElForm :inline="true" :model="searchFilters">
          <dl class="flex justify-between">
            <dd class="flex flex-wrap" style="margin: 0 0 0 12px">
              <ElFormItem>
                <el-select
                  v-model="searchFilters.groupType"
                  clearable
                  style="width: 160px"
                  placeholder="请选择项目组名称"
                >
                  <el-option
                    v-for="item in groupTypeList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.groupType_id"
                  />
                </el-select>
              </ElFormItem>
              <ElFormItem>
                <el-input
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入项目名称"
                  style="width: 150px"
                />
              </ElFormItem>
              <ElFormItem style="min-width: 160px">
                <el-input
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入电箱设备号"
                  style="width: 150px"
                />
              </ElFormItem>
              <el-form-item label="日期：" class="mr-12px">
                <el-radio-group v-model="searchFilters.type" @change="changeType">
                  <el-radio-button :label="1"> 日</el-radio-button>
                  <el-radio-button :label="2"> 月</el-radio-button>
                  <el-radio-button :label="3"> 年</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item>
                <el-date-picker
                  v-if="searchFilters.type == 1"
                  v-model="searchFilters.date"
                  is-range
                  arrow-control
                  type="daterange"
                  range-separator="-"
                  start-placeholder="开始时间"
                  end-placeholder="结束时间"
                  style="width: 210px; margin-right: 10px"
                />
                <el-date-picker
                  v-if="searchFilters.type == 2"
                  v-model="searchFilters.month"
                  is-range
                  arrow-control
                  type="monthrange"
                  range-separator="-"
                  start-placeholder="开始月份"
                  end-placeholder="结束月份"
                  style="width: 210px; margin-right: 10px"
                />
                <el-date-picker
                  v-if="searchFilters.type == 3"
                  v-model="searchFilters.year"
                  type="year"
                  value-format="YYYY"
                  placeholder="请选择年份"
                  style="width: 150px"
                />
              </el-form-item>
              <ElFormItem>
                <ElButton perms="sys:menu:view" type="primary" @click="searchUserList"
                  ><ElIcon><Search /></ElIcon>查询</ElButton
                >
              </ElFormItem>
              <ElFormItem> <el-button @click="reset">重置 </el-button> </ElFormItem>
              <el-button @click="handleExport">导出 </el-button>
            </dd>
          </dl>
        </ElForm>
      </div>
    </div>
    <!-- <div class="relative bg-[var(--conteng-bg-color)] mb-12px borderRadius2">
      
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

    <div class="bg-[var(--conteng-bg-color)]">
      <div class="">
        <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
          <p class="boxTitle p-10px text-16px">告警统计</p>
          <div class="charts-box p-10px">
            <bar-chart
              :chartData="chartData"
              :seriesData="seriesData"
              :xAxisData="xAxisData"
              :color="color"
              :id="'temperature'"
              :position="position"
              :barColor="barColor"
              title="次"
              @parent-method="parentMethod"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, unref, onMounted } from 'vue'
import {
  getAllAlarmDailyApi,
  getAllAlarmHourlyApi,
  getAllAlarmMonthCategoryApi,
  getAllAlarmDayCategoryApi,
  getAllAlarmMonthlyApi,
  getAllTypeAlarmApi
} from '@/api/safety/allAlarms.ts'
// import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
import barChart from '../../safety/Components/barChart.vue'
// import { useTable } from '@/hooks/web/useTable'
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
  ElTimePicker,
  ElRadioGroup,
  ElRadio,
  ElRadioButton,
  ElTable,
  ElTableColumn,
  ElTag,
  ElTabs,
  ElTabPane,
  ElTooltip,
  ElIcon
} from 'element-plus'
const policeList = reactive({
  data: [],
  success: true,
  code: '0'
})
const searchFilters = reactive({
  month: '',
  box_code: '',
  project_code: '',
  channel_addr: '',
  type: 1
})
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
let yearDatas = reactive([1, 2, 0, 3, 0, 5, 1, 2, 0, 0, 1, 2])
let xAxisData = searchFilters.type == 2 ? dayArray : yearArray

let dayDatas = reactive([
  5,
  2,
  1,
  0.5,
  '1',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  ''
])
const seriesData = reactive([
  {
    data: yearDatas,
    barWidth: '20px',
    gradientColor: ['rgba(0,186,138,1)', 'rgba(0,186,138,0.1)']
  }
])
console.log(xAxisData, 'xAxisData---data--')
onMounted(() => {
  const currentMonth = new Date().getMonth()
  console.log(currentMonth, '1111111111111111') // 输出当前月份，例如 202411
})
const getAlarmList = async () => {
  let res = await getAllTypeAlarmApi({
    type: searchFilters.type,
    year: searchFilters.year,
    month: searchFilters.month
  })
}
const changeType = () => {
  seriesData[0].data = searchFilters.type == 2 ? dayDatas : yearDatas
}
const parentMethod = (data) => {
  console.log('data-parentMethod--- haok', data)
}
const getMonth = (val) => {
  let dataNum = val.split('-')

  var dates = new Date(dataNum[0], dataNum[1], 0).getDate()
  for (let i = 1; i < dates; i++) {
    let a = i + '日'
    dayArray.push(a)
  }
}
const search = () => {}
const handleExport = () => {}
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
  .el-form--inline .el-form-item {
    margin-right: 12px;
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
</style>
