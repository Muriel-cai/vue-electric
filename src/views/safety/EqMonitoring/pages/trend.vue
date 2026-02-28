<template>
  <div class="">
    <el-row :gutter="12">
      <el-col :sm="6" :md="6" :lg="5" :xl="4">
        <div class="relative p-10px bg-[var(--conteng-bg-color)] leftBox">
          <p class="mb-20px"> 线路列表</p>
          <div v-if="policeList && policeList.length > 0">
            <div class="pl-10px" v-for="(item, index) in policeList" :key="index">
              <p
                class="text-14px mb-10px cursor-pointer"
                :style="{
                  color:
                    item.channel_addr == searchFilters.channel_addr
                      ? 'var(--el-color-primary)'
                      : 'var(--el-color-info)'
                }"
                @click="checkLine(item.channel_addr)"
                >{{ item.channel_name }}
              </p>
            </div>
          </div>
          <div v-else>
            <p class="text-14px text-[var(--el-color-info)]">暂无线路数据</p>
          </div>
        </div>
      </el-col>
      <el-col :sm="18" :md="18" :lg="19" :xl="20">
        <el-scrollbar noresize="true">
          <div v-set-table-hei="{ bottom: 60 }">
            <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]">
              <p class="boxTitle p-10px text-12px flex justify-between items-center">基本信息</p>
              <div class="p-20px bg-[var(--conteng-bg-color)] RadiusButtom">
                <el-row :gutter="20">
                  <el-col :span="8">
                    <div>
                      <p class="mb-10px"
                        ><span class="text-14px mr-5px text-[var(--el-color-white)]"
                          >线路名称：</span
                        >
                        <span class="text-14px text-[var(--el-color-info)]">{{
                          lineTrendData.channel_name
                        }}</span>
                      </p>
                      <p class="mb-10px"
                        ><span class="text-14px mr-5px text-[var(--el-color-white)]"
                          >型号名称：</span
                        >
                        <span class="text-14px text-[var(--el-color-info)]">{{
                          lineTrendData.model_name
                        }}</span>
                      </p>
                      <p class="mb-10px"
                        ><span class="text-14px mr-5px text-[var(--el-color-white)]"
                          >线路状态：</span
                        >
                        <span class="text-14px text-[var(--el-color-info)]">
                          <el-tag
                            :type="lineTrendData.switch_status == 1 ? 'success' : 'warning'"
                            >{{ lineTrendData.switch_status == 1 ? '已合闸' : '已分闸' }}</el-tag
                          >
                        </span>
                      </p>
                      <p class="mb-10px">
                        <span class="text-14px mr-5px text-[var(--el-color-white)]"
                          >能否远程控制：</span
                        >
                        <span class="text-14px text-[var(--el-color-info)]">
                          <el-tag
                            :type="lineTrendData.enable_remote_ctrl == 1 ? 'success' : 'danger'"
                            >{{
                              lineTrendData.enable_remote_ctrl == 1 ? '可远程' : '不可远程'
                            }}</el-tag
                          >
                        </span>
                      </p>
                      <p class="mb-10px">
                        <span class="text-14px mr-5px text-[var(--el-color-white)]"
                          >锁定状态：</span
                        >
                        <span class="text-14px text-[var(--el-color-info)]">
                          <el-tag :type="lineTrendData.remote_lock == 1 ? 'success' : 'warning'">{{
                            lineTrendData.remote_lock == 1 ? '已锁定' : '未锁定'
                          }}</el-tag>
                        </span>
                      </p>
                      <p class="mb-10px">
                        <span class="text-14px mr-5px text-[var(--el-color-white)]">总电量：</span>
                        <span class="text-14px text-[var(--el-color-info)]">
                          {{ lineTrendData.power / 1000 }} kWh</span
                        >
                      </p>
                    </div>
                  </el-col>
                  <el-col :span="16">
                    <div v-if="channelType > 1">
                      <el-table
                        style="width: 100%"
                        :data="channelList"
                        element-loading-text="加载中"
                        v-loading="loading"
                        class="listTable"
                        :header-cell-style="{
                          background: '#1F2220  !important'
                        }"
                        :cell-style="{
                          background: '#1F2229 !important'
                        }"
                        ref="multipleTable"
                      >
                        <el-table-column prop="name" label="实时数据" />
                        <el-table-column prop="volt" label="电压(V)" />
                        <el-table-column prop="curr" label="电流(A)" />
                        <el-table-column prop="tempUp" label="温度上端(°C)">
                          <template #default="scope">
                            {{ scope.row.tempUp == -300 ? '--' : scope.row.tempUp }}
                          </template>
                        </el-table-column>
                        <el-table-column prop="temp" label="温度下端(°C)" />
                        <el-table-column prop="pf" label="功率因数" />
                        <!--<ElTableColumn
                          prop="channel_name"
                          label="A相"
                          header-align="center"
                          align="center"
                          minWidth="180"
                          show-overflow-tooltip
                        /> -->
                      </el-table>
                    </div>
                    <div class="boxTem" v-else>
                      <div class="boxTem-row">
                        <span class="boxTem-row-cell"
                          >温度(°C)：<i>{{ lineTrendData.g_temp }}</i></span
                        >
                        <span class="boxTem-row-cell"
                          >电流(A): <i>{{ lineTrendData.g_curr }}</i></span
                        >
                        <span class="boxTem-row-cell"
                          >漏电流(mA)：<i>{{ lineTrendData.g_ld }}</i></span
                        >
                      </div>
                      <div class="boxTem-row">
                        <span class="boxTem-row-cell"
                          >电压(V)：<i>{{ lineTrendData.g_volt }}</i></span
                        >
                        <span class="boxTem-row-cell"
                          >功率和值：<i>{{ lineTrendData.g_wp }}</i></span
                        >
                        <span class="boxTem-row-cell"></span>
                      </div>
                    </div>
                  </el-col>
                </el-row>
              </div>
            </div>
            <div class="gettrend relative">
              <p class="boxTitle p-10px text-16px flex justify-between items-center">
                <span>运行趋势 </span>
                <span>
                  <el-date-picker
                    v-model="searchFilters.run_date"
                    type="date"
                    value-format="YYYY-MM-DD"
                    format="YYYY-MM-DD"
                    placeholder="选择查询日期"
                    @change="getLineInfo"
                  />
                </span>
              </p>
              <el-row>
                <el-col :span="24" class="borderRadius5">
                  <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
                    <div class="charts-box" style="height: 240px" v-if="has24">
                      <line-chart
                        :option="leakageDataOptions"
                        :lineColor="lineColor"
                        yAxisName="漏电流(mA)"
                        :id="'leakageData'"
                        :xAxisData="xAxisData"
                        :legendShow="true"
                        @parent-method="parentMethod"
                      />
                    </div>
                  </div>
                </el-col>
                <el-col :span="24">
                  <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
                    <div class="charts-box" style="height: 240px" v-if="has24">
                      <line-chart
                        :boxType="channelType"
                        :option="voltDataOptions"
                        :lineColor="lineColor"
                        :xAxisData="xAxisData"
                        yAxisName="电压（V）"
                        :id="'volData'"
                        :legendShow="true"
                        @parent-method="parentMethod"
                        :series="
                          channelType > 1 ? voltDataOptions.series : [voltDataOptions.series[0]]
                        "
                      />
                    </div>
                    <div v-else style="height: 240px; line-height: 240px; text-align: center">
                      <div
                        v-if="loadStatus"
                        v-loading="loadStatus"
                        style="height: 300px; width: 100%"
                      ></div>
                      <p class="text-[var(--el-color-info)]">暂无24小时数据 </p>
                    </div>
                  </div>
                </el-col>
                <el-col :span="24" class="borderRadius5">
                  <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
                    <div class="charts-box" style="height: 240px" v-if="has24">
                      <line-chart
                        :option="pwrDataOptions"
                        :lineColor="lineColor"
                        yAxisName="功率（W）"
                        :id="'pwrDom'"
                        :xAxisData="xAxisData"
                        :legendShow="true"
                        @parent-method="parentMethod"
                      />
                    </div>
                    <div v-else style="height: 240px; line-height: 240px; text-align: center">
                      <div
                        v-if="loadStatus"
                        v-loading="loadStatus"
                        style="height: 300px; width: 100%"
                      ></div>
                      <p class="text-[var(--el-color-info)]">暂无24小时数据 </p>
                    </div>
                  </div>
                </el-col>
                <el-col :span="24" class="borderRadius5">
                  <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
                    <div class="charts-box" style="height: 240px" v-if="has24">
                      <line-chart
                        :boxType="channelType"
                        :option="curDataOptions"
                        :lineColor="lineColor"
                        yAxisName="电流(A)"
                        :id="'curData'"
                        :xAxisData="xAxisData"
                        :legendShow="true"
                        @parent-method="parentMethod"
                        :series="
                          channelType > 1 ? curDataOptions.series : [curDataOptions.series[0]]
                        "
                      />
                    </div>
                    <div v-else style="height: 240px; line-height: 240px; text-align: center">
                      <div
                        v-if="loadStatus"
                        v-loading="loadStatus"
                        style="height: 300px; width: 100%"
                      ></div>
                      <p class="text-[var(--el-color-info)]">暂无24小时数据 </p>
                    </div>
                  </div>
                </el-col>
                <el-col :span="24" class="borderRadius5">
                  <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
                    <div class="charts-box" style="height: 240px" v-if="has24">
                      <line-chart
                        :boxType="channelType"
                        :option="tmpDataOptions"
                        :lineColor="lineColor"
                        yAxisName="温度（℃）"
                        :id="'tmpDom'"
                        :xAxisData="xAxisData"
                        :legendShow="true"
                        @parent-method="parentMethod"
                        :series="
                          channelType > 1 ? tmpDataOptions.series : [tmpDataOptions.series[0]]
                        "
                      />
                    </div>
                    <div v-else style="height: 240px; line-height: 240px; text-align: center">
                      <div
                        v-if="loadStatus"
                        v-loading="loadStatus"
                        style="height: 300px; width: 100%"
                      ></div>
                      <p class="text-[var(--el-color-info)]">暂无24小时数据 </p>
                    </div>
                  </div>
                </el-col>
              </el-row>
            </div>
          </div>
        </el-scrollbar>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, defineProps, nextTick, onUnmounted } from 'vue'
import {
  ElDatePicker,
  ElForm,
  ElFormItem,
  ElRow,
  ElCol,
  ElButton,
  ElTag,
  ElTable,
  ElTableColumn,
  ElScrollbar,
  ElMessage
} from 'element-plus'
import { deviceoverGettrendApi, deviceoverLinedetaillApi } from '@/api/device'
import { getLinelistApi, getTrendApi, getLineTrendApi } from '@/api/safety/device.ts'
import { formatTime } from '@/utils'
import lineChart from '../../../Components/Charts/lineChart.vue'
// import barChart from '../../../Components/Charts/barChart.vue'
// import { lineColor, distributionOption } from './echartsData'
const props = defineProps({
  boxCode: {
    type: String,
    default: () => ''
  },
  gwCode: {
    type: String,
    default: () => ''
  }
})
const searchFilters = reactive({
  box_code: undefined, //设备ID
  channel_addr: undefined, //线路ID
  run_date: formatTime(new Date(), 'yyyy-MM-dd') //查询日期 格式YYYY-MM-DD
})
// trendDate: formatTime(new Date(), 'yyyy-MM-dd') //查询日期 格式YYYY-MM-DD
const channelType = ref() //根据channel_type 判断380为3相  3相需要显示A相B相C相
const policeList = ref()
const channelList = ref()
const loading = ref(false)
const loadStatus = ref(false)
const has24 = ref(false)
let timerId = null
// const emit = defineEmits(['setview'])
// const barColor = ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
const lineColor = ['rgba(24,144,255,0.3)', 'rgba(24,144,255,0.1)']
let xAxisData = ref([])
const voltDataOptions = reactive({
  color: ['#1890FF', '#d4fc79', '#fda085', '#d57eeb'],
  series: [
    {
      name: '电压(V)',
      data: []
    },
    {
      name: 'A相电压(V)',
      data: []
    },
    {
      name: 'B相电压(V)',
      data: []
    },
    {
      name: 'C相电压(V)',
      data: []
    }
  ]
})
const leakageDataOptions = reactive({
  grid: {
    top: '12%',
    bottom: 35,
    left: 55,
    right: '2%'
  },
  color: ['#0ad1af', '#fe9e23'],
  series: [
    {
      name: '漏电流(mA)',
      data: [],
      color: '#fe9e23'
    }
  ]
})
const curDataOptions = reactive({
  color: ['#1890FF', '#d4fc79', '#fda085', '#d57eeb'],
  series: [
    {
      name: '电流(mA)',
      data: []
    },
    {
      name: 'A相电流(mA)',
      data: []
    },
    {
      name: 'B相电流(mA)',
      data: []
    },
    {
      name: 'C相电流(mA)',
      data: []
    }
  ]
})
const pwrDataOptions = reactive({
  color: ['#1890FF', '#1890FF'],
  series: [
    {
      name: '功率(W)',
      data: []
    }
  ]
})

const tmpDataOptions = reactive({
  color: ['#1890FF', '#d4fc79', '#fda085', '#d57eeb'],
  series: [
    {
      name: '温度(℃)',
      data: []
    },
    {
      name: 'A相温度(℃)',
      data: []
    },
    {
      name: 'B相温度(℃)',
      data: []
    },
    {
      name: 'C相温度(℃)',
      data: []
    }
  ]
})
onMounted(() => {
  searchFilters.box_code = props.boxCode
  getlist()
})
// 获取线路信息
const getlist = async () => {
  loading.value = true
  await getLinelistApi({ box_code: props.boxCode })
    .then((res) => {
      // totalCount.value = res.data.totalCount
      policeList.value = res.data
      loading.value = false
      if (policeList.value.length > 0) {
        searchFilters.channel_addr = policeList.value[0].channel_addr
        getLineInfo()
      }
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const lineTrendData = ref([])
const getLineInfo = async () => {
  const data = {
    channel_addr: searchFilters.channel_addr,
    box_code: props.boxCode
  }
  await getTrendApi(searchFilters)
    .then((res) => {
      console.log(res, 'res')
      if (res.data.channel_type === '380') {
        lineTrendData.value = res.data
        channelType.value = 3
        channelList.value = formatTableData(res.data)
      } else {
        channelType.value = 1
        lineTrendData.value = res.data
      }
      getTrendInfo()
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 获取线路24小时数据
const getTrendInfo = async () => {
  voltDataOptions.series[0].data = []
  voltDataOptions.series[1].data = []
  voltDataOptions.series[2].data = []
  voltDataOptions.series[3].data = []
  leakageDataOptions.series[0].data = []
  curDataOptions.series[0].data = []
  curDataOptions.series[1].data = []
  curDataOptions.series[2].data = []
  curDataOptions.series[3].data = []
  pwrDataOptions.series[0].data = []
  tmpDataOptions.series[0].data = []
  xAxisData.value = []
  await getLineTrendApi(searchFilters)
    .then((res) => {
      has24.value = true
      console.log(res.data, 'res.data24小时数据')
      res.data.volt_list.forEach((item) => {
        const fullTime = item.d_time // 完整时间：2016-01-16 10:05:01
        const shortTime = formatTime(fullTime, 'MM-dd HH:mm') // 短时间：01-16 10:05
        xAxisData.value.push(shortTime)
        voltDataOptions.series[0].data.push(item.value)
      })
      res.data.current_list.forEach((item) => {
        curDataOptions.series[0].data.push(item.value)
      })
      res.data.temp_list.forEach((item) => {
        tmpDataOptions.series[0].data.push(item.value)
      })
      res.data.power_list.forEach((item) => {
        pwrDataOptions.series[0].data.push(item.value)
      })
      res.data.leakage_list.forEach((item) => {
        leakageDataOptions.series[0].data.push(item.value)
      })
      console.log(channelType.value, 'channelType.value')
      if (channelType.value === 3) {
        res.data.a_volt_list.forEach((item) => {
          voltDataOptions.series[1].data.push(item.value)
        })
        res.data.b_volt_list.forEach((item) => {
          voltDataOptions.series[2].data.push(item.value)
        })
        res.data.c_volt_list.forEach((item) => {
          voltDataOptions.series[3].data.push(item.value)
        })
        res.data.a_current_list.forEach((item) => {
          curDataOptions.series[1].data.push(item.value)
        })
        res.data.b_current_list.forEach((item) => {
          curDataOptions.series[2].data.push(item.value)
        })
        res.data.c_current_list.forEach((item) => {
          curDataOptions.series[3].data.push(item.value)
        })
        res.data.a_temp_list.forEach((item) => {
          tmpDataOptions.series[1].data.push(item.value)
        })
        res.data.b_temp_list.forEach((item) => {
          tmpDataOptions.series[2].data.push(item.value)
        })
        res.data.c_temp_list.forEach((item) => {
          tmpDataOptions.series[3].data.push(item.value)
        })
      }
      console.log(xAxisData, 'res.data.curr_list', voltDataOptions)
    })
    .catch((err) => {
      console.log(err)
    })
}
const checkLine = (id) => {
  searchFilters.channel_addr = id
  getLineInfo()
  getTrendInfo()
}
const parentMethod = () => {}
// 数据转换函数
const formatTableData = (rawData) => {
  const { box_code, ...channelData } = rawData
  // boxCode.value = box_code
  const channels = ['a', 'b', 'c']
  const tableData = channels.map((channel) => ({
    name: channel.toUpperCase() + '相',
    curr: channelData[`${channel}_curr`] + 'A',
    pf: channelData[`${channel}_pf`],
    temp: channelData[`${channel}_temp`] + '℃',
    volt: channelData[`${channel}_volt`] + 'V',
    tempUp: channelData[`${channel}_temp_up`] + '℃',
    wp: channelData[`${channel}_wp`] + 'W'
    // tempUp:
    //   channelData[`${channel}_temp_up`] < 0 ? defaultTempUp : channelData[`${channel}_temp_up`],
    //
    // wp: channelData[`${channel}_wp`]
  }))
  console.log(tableData, 'tableData')
  return tableData
}
onUnmounted(() => {
  if (timerId) {
    clearInterval(timerId)
  }
})
</script>

<style lang="less" scoped>
.leftBox {
  height: calc(100vh - 240px);
}
.gettrend {
  height: 100%;
  width: 100%;
  .charts-box {
    height: 350px;
  }
}
.borderRadius5 {
  border-radius: 5px;
}
.boxTem {
  position: relative;
  width: 95%;
  display: table;
  background: #191c22;
  &-row {
    display: table-row;
    &-cell {
      display: table-cell;
      border: 1px solid #2d2f37;
      padding: 10px 15px;
      font-size: 14px;
      i {
        font-style: normal;
        color: #919299;
      }
    }
  }
}
</style>
