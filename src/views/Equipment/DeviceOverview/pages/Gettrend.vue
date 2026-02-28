<template>
  <div class="">
    <el-row :gutter="12">
      <el-col :sm="5" :md="5" :lg="4" :xl="3">
        <div class="relative p-10px bg-[var(--conteng-bg-color)] leftBox">
          <p class="mb-20px"> 线路列表</p>
          <div v-if="policeList && policeList.length > 0">
            <div class="pl-10px" v-for="(item, index) in policeList" :key="index">
              <p
                class="text-14px mb-10px cursor-pointer"
                :style="{
                  color:
                    item.lineId == searchFilters.lineId
                      ? 'var(--el-color-primary)'
                      : 'var(--el-color-info)'
                }"
                @click="checkLine(item.lineId)"
                >{{ item.lineName }}
              </p>
            </div>
          </div>
          <div v-else>
            <p class="text-14px text-[var(--el-color-info)]">暂无线路数据</p>
          </div>
        </div>
      </el-col>
      <el-col :sm="19" :md="19" :lg="20" :xl="21">
        <div>
          <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]">
            <div>
              <el-form ref="form" :model="searchFilters">
                <dl class="flex justify-between items-center">
                  <dd class="flex flex-wrap" style="margin: 0 12px">
                    <el-form-item class="mr-12px">
                      <el-date-picker
                        v-model="searchFilters.trendDate"
                        type="date"
                        placeholder="请选择日期"
                        value-format="YYYY-MM-DD"
                        format="YYYY-MM-DD"
                        size="small"
                        @change="getInfo"
                      />
                    </el-form-item>
                    <el-form-item class="mr-12px">
                      <el-button type="primary" size="small" @click="getInfo">查询</el-button>
                    </el-form-item>
                  </dd>
                </dl>
              </el-form>
            </div>
          </div>
          <div class="gettrend relative">
            <el-row :gutter="12">
              <el-col :span="12">
                <p class="boxTitle p-10px text-16px flex justify-between items-center"
                  ><span>24小时电压概况 </span></p
                >
                <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom mb-12px">
                  <div class="charts-box" style="height: 240px" v-if="has24">
                    <line-chart
                      :option="volDataOptions"
                      :lineColor="lineColor"
                      yAxisName="电压（V）"
                      :id="'volData'"
                      :xAxisData="xAxisData"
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
              <el-col :span="12" class="borderRadius5">
                <p class="boxTitle p-10px text-16px flex justify-between items-center"
                  >24小时功率概况</p
                >
                <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
                  <div class="charts-box" style="height: 240px" v-if="has24">
                    <line-chart
                      :option="pwrDataOptions"
                      :lineColor="lineColor"
                      yAxisName="功率（W）"
                      :id="'pwrDom'"
                      :xAxisData="xAxisData"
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
              <el-col :span="12" class="borderRadius5">
                <p class="boxTitle p-10px text-16px flex justify-between items-center"
                  >24小时电流/漏电流概况</p
                >
                <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom mb-12px">
                  <div class="charts-box" style="height: 240px" v-if="has24">
                    <line-chart
                      :option="curDataOptions"
                      :lineColor="lineColor"
                      yAxisName="电流(A)漏电流(mA)"
                      :id="'curData'"
                      :xAxisData="xAxisData"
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

              <el-col :span="12" class="borderRadius5">
                <p class="boxTitle p-10px text-16px flex justify-between items-center"
                  >24小时温度概况</p
                >
                <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
                  <div class="charts-box" style="height: 240px" v-if="has24">
                    <line-chart
                      :option="tmpDataOptions"
                      :lineColor="lineColor"
                      yAxisName="温度（℃）"
                      :id="'tmpDom'"
                      :xAxisData="xAxisData"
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
            </el-row>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, defineProps, nextTick, onUnmounted } from 'vue'
import { ElDatePicker, ElForm, ElFormItem, ElRow, ElCol, ElButton } from 'element-plus'
// import { deviceoverGettrendApi, deviceoverLinedetaillApi } from '@/api/device'
import { formatTime } from '@/utils'
import lineChart from '../../../Components/Charts/lineChart.vue'
// import barChart from '../../../Components/Charts/barChart.vue'
// import { lineColor, distributionOption } from './echartsData'
const props = defineProps({
  deviceId: {
    type: Number,
    default: () => 1
  }
})
const searchFilters = reactive({
  deviceId: undefined, //设备ID
  lineId: undefined, //线路ID
  trendDate: formatTime(new Date(), 'yyyy-MM-dd') //查询日期 格式YYYY-MM-DD
})
const deviceIds = ref()
const policeList = ref()
const loading = ref(false)
const loadStatus = ref(false)
const has24 = ref(false)
let timerId = null
// const emit = defineEmits(['setview'])
// const barColor = ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
const lineColor = ['rgba(24,144,255,0.3)', 'rgba(24,144,255,0.1)']
let xAxisData = ref([])
const volDataOptions = reactive({
  color: ['#1890FF', '#1890FF'],
  series: [
    {
      name: '电压(V)',
      data: []
    }
  ]
})
const curDataOptions = reactive({
  grid: {
    top: '12%',
    bottom: 35,
    left: 55,
    right: '2%'
  },
  color: ['#1890FF', '#1890FF'],
  series: [
    {
      name: '电流(A)',
      data: [],
      color: '#FFEB3B'
    },
    {
      name: '漏电流(mA)',
      data: [],
      color: 'pink'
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
  color: ['#1890FF', '#1890FF'],
  series: [
    {
      name: '温度(℃)',
      data: []
    }
  ]
})
onMounted(() => {
  deviceIds.value = props.deviceId
  // getlist()
})
// 获取线路信息
const getlist = async () => {
  loading.value = true
  await deviceoverLinedetaillApi({ deviceId: deviceIds.value })
    .then((res) => {
      // totalCount.value = res.data.totalCount
      policeList.value = res.data
      loading.value = false
      if (policeList.value.length > 0) {
        searchFilters.deviceId = deviceIds.value
        searchFilters.lineId = policeList.value[0].lineId
        getInfo()
      } else {
        has24.value = false
      }
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 获取线路24小时数据
const getInfo = async () => {
  volDataOptions.series[0].data = []
  curDataOptions.series[0].data = []
  curDataOptions.series[1].data = []
  pwrDataOptions.series[0].data = []
  tmpDataOptions.series[0].data = []
  xAxisData.value = []
  await deviceoverGettrendApi(searchFilters)
    .then((res) => {
      nextTick(() => {
        if (res.data.length > 0) {
          has24.value = true
          res.data.map((item) => {
            xAxisData.value.push(item.timeSeq)
            volDataOptions.series[0].data.push(item.VOL)
            curDataOptions.series[0].data.push(item.CUR)
            curDataOptions.series[1].data.push(item.LKI)
            pwrDataOptions.series[0].data.push(item.PWR)
            tmpDataOptions.series[0].data.push(item.TMP)
          })
        } else {
          loadStatus.value = true
          timerId = setTimeout(() => {
            loadStatus.value = false
            has24.value = false
          }, 500)
        }
      })
      // console.log(volDataOptions, '----', curDataOptions)
    })
    .catch((err) => {
      console.log(err)
    })
}
const checkLine = (id) => {
  searchFilters.lineId = id
  getInfo()
}
const parentMethod = () => {}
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
</style>
