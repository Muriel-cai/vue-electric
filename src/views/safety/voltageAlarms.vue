<template>
  <div class="topBox">
    <!--筛选条件-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)] borderRadius2">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item label="" class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="项目名称"
                  style="width: 170px"
                />
              </el-form-item>
              <el-form-item label="" class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="设备码"
                  style="width: 170px"
                />
              </el-form-item>
              <!-- <el-form-item label="日期：" class="mr-12px">
              <el-radio-group v-model="searchFilters.type" @change="changeType">
                <el-radio :label="1"> 日</el-radio>
                <el-radio :label="2"> 月</el-radio>
              </el-radio-group>
            </el-form-item> -->
              <el-form-item class="mr-12px">
                <el-date-picker
                  v-model="searchFilters.range"
                  type="dates"
                  size="small"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  :default-value="formatTime(new Date().getTime(), 'yyyy-MM-dd')"
                  style="width: 200px"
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
    <div class="relative bg-[var(--conteng-bg-color)] mb-12px borderRadius2">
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
    </div>
    <!--表格树内容栏-->
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <div class="bg-[var(--conteng-bg-color)] borderRadius2">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="policeList.data"
          element-loading-text="加载中"
          class="listTable"
          :header-cell-style="{
            background: '#292D37  !important'
          }"
          :cell-style="{
            background: '#1F2229 !important'
          }"
        >
          <ElTableColumn
            prop="macName"
            label="事件ID"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="mac"
            label="告警类型"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="id"
            label="告警时间"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="address"
            label="告警信息"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="channelTitle"
            label="告警设备"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="channelTitle"
            label="配电箱"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="info"
            label="项目名称"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="time"
            label="公司名称"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="progress"
            label="处理状态"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="state"
            label="处理时间"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
        </ElTable>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import barChart from '../components/Charts/barChart.vue'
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
  ElRadioGroup
} from 'element-plus'
import { formatTime } from '@/utils'
import * as echarts from 'echarts'
import { EChartsOption } from 'echarts'
import { allAlarmOption, barColor } from './echartsData'
const allAlarmOptions = reactive<EChartsOption>(allAlarmOption) as EChartsOption
const policeList = reactive({
  data: [
    {
      address: '1栋,1单元,B813322F82A8',
      channelTitle: '总路',
      chnlAddr: 1,
      classify: -100,
      createTime: '2023-11-21 15:37:30',
      equipmentType: 1,
      id: 233051891,
      info: '漏电报警',
      linkman: '',
      linkmanTel: '',
      mac: 'B813322F82A8',
      macName: 'B813322F82A8',
      oc: true,
      onlineStatus: 1,
      passTime: '0',
      progress: 0.03,
      projectAddress: '广东省,深圳市,宝安区',
      projectCode: 'P00000069272',
      projectName: '曼顿石岩展厅',
      resId: 423468,
      stage: 0,
      status: true,
      time: '2023-11-21 15:37:25',
      typeNumber: 2,
      valueDescribe: ''
    },
    {
      address: '1栋,1单元,B813322F82A8',
      channelTitle: '总路',
      chnlAddr: 1,
      classify: -200,
      createTime: '2023-11-21 15:37:27',
      equipmentType: 1,
      id: 233051504,
      info: '漏电预警',
      linkman: '',
      linkmanTel: '',
      mac: 'B813322F82A8',
      macName: 'B813322F82A8',
      oc: true,
      onlineStatus: 1,
      passTime: '0',
      progress: 0.0,
      projectAddress: '广东省,深圳市,宝安区',
      projectCode: 'P00000069272',
      projectName: '曼顿石岩展厅',
      resId: 423468,
      stage: 2,
      status: true,
      time: '2023-11-21 15:37:20',
      typeNumber: 12,
      valueDescribe: {
        unit: 'mA',
        elecType: 3,
        threshold: '15',
        value: '17.6'
      }
    },
    {
      address: '1栋,1单元,B813322F82A8',
      channelTitle: '总路',
      chnlAddr: 1,
      classify: -200,
      createTime: '2023-11-21 15:36:40',
      equipmentType: 1,
      id: 233051701,
      info: '过压预警',
      linkman: '',
      linkmanTel: '',
      mac: 'B813322F82A8',
      macName: 'B813322F82A8',
      oc: true,
      onlineStatus: 1,
      passTime: '0',
      progress: 0.0,
      projectAddress: '广东省,深圳市,宝安区',
      projectCode: 'P00000069272',
      projectName: '曼顿石岩展厅',
      resId: 423468,
      stage: 2,
      status: true,
      time: '2023-11-21 15:36:34',
      typeNumber: 14,
      valueDescribe: {
        unit: 'V',
        elecType: 5,
        threshold: '250',
        value: '288'
      }
    }
  ],
  success: true,
  code: '0'
})

const searchFilters = reactive({
  groupType: '',
  group: '',
  build: '',
  unit: ' ',
  state: '',
  No: '',
  position: '',
  sort: '',
  range: '',
  month: '',
  type: 1
})
const isMode = ref('1')
onMounted(() => {
  const now = new Date()
  console.log(
    new Date().getDate(),
    '===new Date().getDate()',
    formatTime(now.getTime(), 'yyyy-MM-dd')
  )
  // searchFilters.range = formatTime(now.getTime(), 'yyyy-MM-dd')
  console.log(searchFilters, '===searchFilters')
  // searchFilters.month = formatTime(now, 'yyyy-MM')
})

const parentMethod = (data) => {
  console.log('data', data)
}
/**搜索/筛选 */
const search = async () => {}
/**重置 */
const reset = async () => {}
/**日期切换 */

const changeType = async (val) => {
  console.log(val, '===日期')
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
// .tableBox {
//   min-height: 200px;
// }

.listTable {
  background-color: transparent !important;
  max-height: 400px;
}

.RadiusButtom {
  border-radius: 0px 0px 2px 2px;
}
</style>
