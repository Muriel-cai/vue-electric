<template>
  <div class="conCenter">
    <div class="conCenter-item">
      <div class="conCenter-item-title">
        <p><span>用电趋势</span></p>
      </div>
      <div class="conCenter-item-content">
        <div class="charts-box">
          <bar-chart
            :option="trendOptions"
            :barColor="barColor"
            :id="'trendAlarms'"
            @parent-method="parentMethod"
          />
        </div>
      </div>
    </div>
    <div class="conCenter-item">
      <div class="conCenter-item-title">
        <p><span>近7天警情趋势</span></p>
      </div>
      <div class="conCenter-item-content">
        <div class="charts-box">
          <line-chart
            :series="daysSeries"
            :color="color"
            :id="'daysApplication'"
            :xAxisData="xAxis"
            :position="position"
            legendShow="true"
          />
        </div>
      </div>
    </div>
    <div class="conCenter-item">
      <div class="conCenter-item-title">
        <p><span>近12个月警情趋势</span></p>
      </div>
      <div class="conCenter-item-content">
        <div class="charts-box">
          <line-chart
            :series="monthSeries"
            :color="color"
            :id="'monthApplication'"
            :position="position"
            legendShow="true"
          />
        </div>
      </div>
    </div>
    <div class="conCenter-item">
      <div class="conCenter-item-title title-alarm flex justify-between items-center">
        <p><span>报警统计</span></p>
        <!-- <p class="alarmType">
          <span :class="activeType === 'alarm' ? 'activeType' : ''" @click="changeType('alarm')">报警</span>
          <span :class="activeType === 'warning' ? 'activeType' : ''" @click="changeType('warning')">预警</span>
        </p> -->
      </div>
      <div class="conCenter-item-content">
        <div class="charts-box">
          <pie-chart :option="alarm7Options" @parent-method="alarm7Method" id="'alarmChart'" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref, computed, reactive } from 'vue'
import { ElTreeSelect, ElRow, ElCol } from 'element-plus'
import * as echarts from 'echarts'
import { EChartsOption } from 'echarts'
import { useAppStore } from '@/store/modules/app'
// import { getAllTypeAlarmApi } from '@/api/safety/allAlarms.ts'
import { getAllAlarmDailyApi } from '@/api/safety/allAlarms.ts'
import pieChart from '@/views/components/Charts/pieChart.vue'
import lineChart from '@/views/safety/Components/lineChart.vue'
import barChart from '@/views/components/Charts/barChart.vue'
import { aggregateAlarmData } from '@/views/safety/alarmData'
import {
  getAlarmTypeStatisticsApi,
  getPowerMonthStatisticsApi,
  getAlarmDayStatisticsApi,
  getProMonthPowerRankApi
} from '@/api/bigscreen'
import { formatTime } from '@/utils'
import { DateHelper } from '@/views/safety/DateHelper'
import { initRecent7DayAlarmData, updateRecent7DayChart } from '@/views/safety/chartHelper'
const totalAlarmCount = ref(0)
const alarmData = ref(0)
const activeType = ref('alarm')
const alarm7Options = reactive<EChartsOption>({
  // 颜色配置（可选）
  color: ['#5B8FF9', '#5AD8A6', '#E8684A', '#F6BD16', '#9270CA', '#FF99C3', '#EEA15D', '#6DC8EC'],
  // 图例配置（可选）
  legend: {
    show: true,
    orient: 'vertical',
    icon: 'circle',
    right: '5%',
    top: 'middle',
    itemHeight: 6,
    textStyle: {
      fontSize: 12,
      color: '#fff'
    },
    formatter: (name) => {
      let percentage = 0
      // console.log(alarmData.value, '==-----------------=')
      for (let i = 0; i < alarmData.value.length; i++) {
        percentage += parseInt(alarmData.value[i].value)
      }
      const item = alarmData.value.find((item) => item.name === name)
      return `${item.name} ${item.value} ${parseInt((item.value / percentage) * 100)} %`
      // return `${name}  ${item.value}`
    }
  },
  // 系列数据（必填）
  series: [
    {
      data: [],
      center: ['30%', '55%'],
      radius: ['48%', '65%'], // 环形图内外半径（可选，组件有默认值）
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
            fontSize: 16, // 文案字体稍小
            color: '#fff',
            lineHeight: 20
          }
        }
      }
    }
  ]
})
const color = [
  ['#0095FF', 'rgba(0,146,252,0.2)'],
  ['#0DD667', 'rgba(12,214,103,0.2)']
]
const position = { top: 60, bottom: 10, left: 20, right: 10 }
const xAxis = ref<string[]>([])
const daysSeries = [
  {
    name: '近7天警情趋势',
    smooth: true,
    data: [],
    areaStyle: { opacity: 1, color: 'rgba(2, 112, 223,0)' },
    emphasis: {
      focus: 'series'
    },
    lineStyle: { color: '#0095FF', width: 2 }, // 折线样式（匹配主题色）
    itemStyle: { color: '#0095FF', size: 6 } // 数据点样式（优化显示）
  }
]
const monthSeries = [
  {
    name: '近12个月警情趋势',
    smooth: true,
    data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    areaStyle: { opacity: 1, color: 'rgba(13, 214, 103,0)' },
    emphasis: {
      focus: 'series'
    }
  }
]
const barColor = ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
const trendOptions = {
  grid: {
    top: 40,
    bottom: 30,
    left: 50,
    right: 30
  },
  color: ['#0FC3D1', '#0FC3D1'],
  xAxisData: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  series: [
    {
      data: ['0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', ''],
      barWidth: '40%',
      gradientColor: ['rgba(24, 144, 255,1)', 'rgba(24, 144, 255,0)']
    }
  ]
}
onMounted(() => {
  getAlarmTypeMonth()
  getPowerMonthStatistics()
  getAlarmDayStatistics()
})
/*获取项目组信息*/
const getAlarmTypeMonth = async () => {
  let res = await getAllAlarmDailyApi({ month: '202511' })
  const alarmTypeData = aggregateAlarmData(res.data || [])
  alarm7Options.series[0].data = alarmTypeData.pieData
  alarmData.value = alarmTypeData.pieData
  totalAlarmCount.value = alarmTypeData.total
  // alarm7Options.series[0].name = alarmTypeData.map((item) => item.name)
  // console.log(alarmTypeData, '===getAlarmTypeMonth=---alarmTypeData')
}
const getAlarmTypeStatistics = async () => {
  const month = new Date().getFullYear() + '' + (new Date().getMonth() + 1)
  let res = await getAlarmTypeStatisticsApi({ month: month })
}
// 近12个月的报警趋势
const getPowerMonthStatistics = async () => {
  let data = DateHelper.getLastTwelveMonthsRange()
  // const month = new Date().getFullYear() + '' + (new Date().getMonth() + 1)
  let res = await getPowerMonthStatisticsApi(data)
  // 3. 数据处理：优先取接口返回值，null/undefined/非数组时补12个0
  let responseData = res?.data // 用可选链避免res为undefined的报错
  // 校验数据格式：必须是数组且长度为12（对应12个月），否则补全
  if (!Array.isArray(responseData)) {
    monthSeries[0].data = responseData
  }
}
// 近7天警情趋势
const getAlarmDayStatistics = async () => {
  let data = DateHelper.getLastSevenDaysRange('number')
  let res = await getAlarmDayStatisticsApi({ start_day: data[0], end_day: data[1] })
  const rawAlarmData = res?.data || []
  console.log(res?.data, '===getAlarmDayStatistics=---res?.data', !Array.isArray(res?.data))
  const recent7DayData = initRecent7DayAlarmData(rawAlarmData)
  xAxis.value = recent7DayData.map((item) => item.display_date)
  daysSeries[0].data = recent7DayData.map((item) => item.alarm_count || 0)
}
// const handleProClick = (node) => {}
const changeType = (type) => {
  activeType.value = type
  if (type === 'alarm') {
    getAlarmTypeMonth()
  } else {
    getAlarmTypeStatistics()
  }
}
</script>
<style lang="less" scoped>
@designWidth: 1920;
@designHeight: 1080;
.px2vw(@prop, @px) {
  @{prop}: (@px / @designWidth) * 100vw;
}
.px2vh(@prop, @px) {
  @{prop}: (@px / @designHeight) * 100vh;
}
.conCenter {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-gap: 2vh;
  &-item {
    width: 100%;
    height: 100%;
    &-title {
      /* width: 100%; */
      /* height: 3.7vh; */
      .px2vh(height, 40);
      background: url('@/assets/imgs/fullScreen/title_bg2.png') no-repeat left center;
      background-size: contain;
      /* padding-left: 5vh; */
      .px2vw(padding-left, 55);
      p {
        font-size: clamp(1.04166667vw, 1.85185185vh, calc(var(--ScreenScale) * 22px));
        line-height: 3.7vh;
        color: #fff;
        font-family: 'VisualTitleFont';
      }
    }
    &-title.title-alarm {
      .alarmType {
        font-family: '微软雅黑';
        font-size: 14px;
        span {
          display: inline-block;
          width: 40px;
          height: 25px;
          line-height: 25px;
          text-align: center;
          border: 1px solid rgba(96, 98, 102, 1);
        }
        span + span {
          border-left: none;
        }
        .activeType {
          background: rgba(0, 84, 106, 0.35);
          border-color: #02b6d9;
          color: #02b6d9;
        }
      }
    }
    &-content {
      width: 100%;
      height: calc(100% - 40px);
    }
  }
}
.process {
  width: 176px;
  height: 40px;
  margin: 10px;
  padding-left: 65px;
  line-height: 40px;
  span {
    display: inline-block;
    margin-right: 5px;
  }
}
.process-container {
  display: flex;
  flex-direction: column; /* 子元素垂直排列（因两个p是上下分布） */
  align-items: center; /* 核心：子元素（p标签）水平居中 */
  justify-content: center; /* 可选：垂直方向居中（若父容器有固定高度） */
  width: 100%; /* 占满父级宽度，确保水平居中生效 */
  height: 100%; /* 继承父容器高度（conTop-item-content 的剩余高度），配合垂直居中 */
  .process {
    margin-right: 0 !important; /* 覆盖原mr-8px，避免水平偏移 */
    /* 保留原有样式，只修改margin */
    width: 176px;
    height: 40px;
    margin: 10px 0; /* 上下留间距，替代原mr-8px的间距效果 */
    padding-left: 65px;
    line-height: 40px;
    span {
      display: inline-block;
      margin-right: 5px;
    }
  }
}
.unProcess {
  background: url('@/assets/imgs/fullScreen/unProcessed.png') no-repeat left center;
  background-size: contain;
}
.hasProcess {
  background: url('@/assets/imgs/fullScreen/hasProcess1.png') no-repeat left center;
  background-size: contain;
}
.right-content-item {
  width: 100%;
  height: auto;
  padding-bottom: 30px;
  background: url('@/assets/imgs/fullScreen/ring.png') no-repeat bottom center;
  background-size: contain;
}
.card-unit {
  font-size: 14px;
  line-height: 40px;
  color: #fff;
  font-family: 'VisualTitleFont';
  text-align: right;
}
.conTop-center {
  width: 50%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  padding: 16px;
  &-item {
    display: grid;
    grid-template-columns: 40px 1fr;
    padding: 12px;
    background: url('@/assets/imgs/fullScreen/numBg.png') no-repeat top center;
    background-size: cover;
    align-items: center;
    gap: 16px;
    &-img {
      width: 40px;
      height: 40px;
      /* display: flex;
      align-items: center;
      justify-content: center; */
      margin-right: 12px;
      img {
        width: 40px;
        height: 40px;
      }
    }
    &-text {
      flex: 1;
      color: #fff;
    }
  }
}
.charts-box {
  height: calc(100% - 0px);
  .px2vh(min-height, 240);
  /* min-height: 200px; */
}
</style>
