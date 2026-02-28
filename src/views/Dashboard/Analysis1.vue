<script setup lang="ts">
import {
  ElRow,
  ElCol,
  ElCard,
  ElSkeleton,
  ElButton,
  ElProgress,
  ElTable,
  ElTableColumn,
  ElTag,
  ElImage
} from 'element-plus'
import { Echart } from '@/components/Echart'
import {
  pieOptions,
  barOptions,
  lineOptions,
  trendDayOptions,
  trendWeekOptions,
  trendYearOptions,
  maintenanceTrendOptions
} from './echarts-data'
import { ref, reactive } from 'vue'
import { set } from 'lodash-es'
import * as echarts from 'echarts'
import { EChartsOption } from 'echarts'
import EqMap from './components/EqMap.vue'

const isMode = 'intelligent'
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
    },
    {
      address: '1栋,1单元,B813322F82A8',
      channelTitle: '总路',
      chnlAddr: 1,
      classify: -100,
      createTime: '2023-11-21 15:36:40',
      equipmentType: 1,
      id: 233051702,
      info: '过压报警(A级)',
      linkman: '',
      linkmanTel: '',
      mac: 'B813322F82A8',
      macName: 'B813322F82A8',
      oc: true,
      onlineStatus: 1,
      passTime: '0',
      progress: 0.07,
      projectAddress: '广东省,深圳市,宝安区',
      projectCode: 'P00000069272',
      projectName: '曼顿石岩展厅',
      resId: 423468,
      stage: 0,
      status: true,
      time: '2023-11-21 15:36:34',
      typeNumber: 1007,
      valueDescribe: {
        unit: 'V',
        elecType: 5,
        threshold: '260',
        value: '288'
      }
    },
    {
      address: '1栋,1单元,B813322F82A8',
      channelTitle: '总路',
      chnlAddr: 1,
      classify: -100,
      createTime: '2023-11-21 15:35:32',
      equipmentType: 1,
      id: 233051823,
      info: '异常分闸',
      linkman: '',
      linkmanTel: '',
      mac: 'B813322F82A8',
      macName: 'B813322F82A8',
      oc: true,
      onlineStatus: 1,
      passTime: '0.1',
      progress: 0.1,
      projectAddress: '广东省,深圳市,宝安区',
      projectCode: 'P00000069272',
      projectName: '曼顿石岩展厅',
      resId: 423468,
      stage: 0,
      status: true,
      time: '2023-11-21 15:35:25',
      typeNumber: 1005,
      valueDescribe: ''
    }
  ],
  success: true,
  code: '0'
})
const timeList = reactive([
  {
    url: new URL('@/assets/imgs/projectNum.png', import.meta.url).href,
    num: 755100,
    text: '项目数'
  },
  {
    url: new URL('@/assets/imgs/deviceNum.png', import.meta.url).href,
    num: 9850,
    text: '设备数'
  },
  {
    url: new URL('@/assets/imgs/onLineNum.png', import.meta.url).href,
    num: 7562,
    text: '在线数'
  },
  {
    url: new URL('@/assets/imgs/offLineNum.png', import.meta.url).href,
    num: 5850,
    text: '离线数'
  },
  {
    url: new URL('@/assets/imgs/alarmsNum.png', import.meta.url).href,
    num: 5850,
    text: '告警数'
  },
  {
    url: new URL('@/assets/imgs/processedNum.png', import.meta.url).href,
    num: 5850,
    text: '已处理'
  }
])
const tasksList = reactive({
  data: [
    {
      action: '分闸',
      actionType: 0,
      macInfos: [
        {
          boxAddress: '',
          mac: '98CC4D117CCC',
          name: '计划部',
          others: {}
        }
      ],
      nextExecTime: '2023-11-22 15:20:00',
      sceneId: '',
      status: '有效',
      statusValue: 1,
      taskId: 292179,
      taskName: '98CC4D117CCC',
      taskType: 1,
      taskTypeDesc: '内置定时',
      time: '15:20:00',
      totalMac: 1,
      weekday: '一二三四五六'
    }
  ],
  success: true,
  code: '0'
})
const loading = ref(true)
const isEdit = ref(false)

const lineOptionsData = reactive<EChartsOption>(lineOptions) as EChartsOption
const trendDayData = reactive<EChartsOption>(trendDayOptions) as EChartsOption
const trendWeekData = reactive<EChartsOption>(trendWeekOptions) as EChartsOption
const trendYearData = reactive<EChartsOption>(trendYearOptions) as EChartsOption
const maintenanceTrendData = reactive<EChartsOption>(maintenanceTrendOptions) as EChartsOption
// 用电警情趋势及处理率---
const getMonthlySales = async () => {
  // const res = await getMonthlySalesApi().catch(() => {})
  set(lineOptionsData, 'color', ['#F24E4C', '#0FB45C'])
  set(lineOptionsData, 'yAxis', [
    {
      name: '报警率 ',
      nameTextStyle: {
        color: '#ddd'
      },
      type: 'value',
      splitNumber: 4,
      axisLabel: {
        show: true,
        textStyle: {
          color: '#DDD',
          fontStyle: 'normal',
          fontSize: 12
        }
      },
      axisLine: {
        show: true
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(250, 250, 250, 0.5)',
          type: 'dashed'
        }
      }
    },
    {
      name: '处理率',
      nameTextStyle: {
        color: '#DDD'
      },
      type: 'value',
      position: 'right',
      min: 0,
      max: 100,
      splitNumber: 4,
      axisLabel: {
        show: true,
        textStyle: {
          color: '#ddd',
          fontStyle: 'normal',
          fontSize: 12
        }
      },
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: false
      }
    }
  ])

  set(lineOptionsData, 'series', [
    {
      name: '处理率',
      smooth: true,
      type: 'line',
      data: [100, 120, 161, 134, 105, 160, 165, 114, 163, 185, 118, 123],
      areaStyle: { opacity: 1, color: 'rgba(242, 78, 76,0.2)' },
      emphasis: {
        focus: 'series'
      },
      markPoint: {
        symbol: 'roundRect',
        symbolSize: [50, 38],
        symbolOffset: ['0', '-50%'],
        symbolRadius: 0,
        itemStyle: {
          color: 'rgba(242, 78, 76,0.4)',
          borderRadius: 0,
          borderColor: '#F24E4C',
          borderWidth: 1
        },
        data: [
          {
            type: 'max',
            name: '最大值',
            label: {
              show: true,
              formatter: function (params) {
                return ['{a|' + params.value + '}' + '\n 最大值 '].join('\n')
              },
              align: 'center',
              distance: [0, -60],
              fontSize: 12,
              rich: {
                a: { width: 20, height: 18 }
              }
            }
          },
          {
            type: 'min',
            name: '最小值',
            label: {
              show: true,
              formatter: function (params) {
                return ['{a|' + params.value + '}' + '\n 最小值 '].join('\n')
              },
              align: 'center',
              distance: [0, -60],
              fontSize: 12,
              rich: {
                a: { width: 20, height: 20 }
              }
            }
          }
        ]
      }
    },
    {
      name: '报警率',
      smooth: true,
      type: 'line',
      itemStyle: {},
      data: [120, 82, 91, 154, 162, 140, 145, 250, 134, 56, 99, 123],
      animationDuration: 2800,
      animationEasing: 'quadraticOut',
      areaStyle: { opacity: 1, color: 'rgba(15, 180, 92,0.2)' },
      emphasis: {
        focus: 'series'
      },
      markPoint: {
        symbol: 'roundRect',
        symbolOffset: [0, '-50%'],
        itemStyle: {
          color: 'rgba(15, 180, 92,0.2)'
        },
        data: [
          {
            type: 'max',
            name: '最大值',
            label: {
              show: true,
              formatter: function (params) {
                return ['{a|' + params.value + '}' + '\n 最大值 '].join('\n')
              },
              align: 'center',
              distance: [0, -60],
              fontSize: 12,
              rich: {
                a: { width: 20, height: 20 }
              }
            }
          },
          {
            type: 'min',
            name: '最小值',
            label: {
              show: true,
              formatter: function (params) {
                return ['{a|' + params.value + '}' + '\n 最小值 '].join('\n')
              },
              align: 'center',
              distance: [0, -60],
              fontSize: 12,
              rich: {
                a: { width: 20, height: 20 }
              }
            }
          }
        ]
      }
    }
  ])
}
// 前两天负载用电趋势
const getTrendDay = async () => {
  set(trendDayData, 'color', ['#0373E6', '#0DD667'])
  set(trendDayData, 'yAxis', [
    {
      name: '电量(kw·h) ',
      nameTextStyle: {
        color: '#ddd'
      },
      type: 'value',
      splitNumber: 4,
      axisLabel: {
        show: true,
        textStyle: {
          color: '#DDD',
          fontStyle: 'normal',
          fontSize: 12
        }
      },
      axisLine: {
        show: true
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(250, 250, 250, 0.5)',
          type: 'dashed'
        }
      }
    }
  ])
  set(trendDayData, 'series', [
    {
      name: '前天',
      smooth: true,
      type: 'line',
      data: [20, 28, 61, 34, 35, 60, 51, 14, 63, 85, 18, 23],
      animationDuration: 2800,
      animationEasing: 'cubicInOut',
      areaStyle: { opacity: 1, color: 'rgba(3, 115, 230,0.2)' },
      emphasis: {
        focus: 'series'
      }
    },
    {
      name: '昨天',
      smooth: true,
      type: 'line',
      itemStyle: {},
      data: [82, 70, 91, 54, 62, 40, 15, 50, 34, 56, 99, 23],
      animationDuration: 2800,
      animationEasing: 'quadraticOut',
      areaStyle: { opacity: 1, color: 'rgba(13, 214, 103,0.2)' },
      emphasis: {
        focus: 'series'
      }
    }
  ])
}
// 近两周负载用电趋势
const getTrendWeek = async () => {
  set(trendWeekData, 'color', ['#0373E6', '#0DD667'])
  set(trendWeekData, 'yAxis', [
    {
      name: '电量(kw·h) ',
      nameTextStyle: {
        color: '#ddd'
      },
      type: 'value',
      splitNumber: 4,
      axisLabel: {
        show: true,
        textStyle: {
          color: '#DDD',
          fontStyle: 'normal',
          fontSize: 12
        }
      },
      axisLine: {
        show: true
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(250, 250, 250, 0.5)',
          type: 'dashed'
        }
      }
    }
  ])
  set(trendWeekData, 'series', [
    {
      name: '上周',
      smooth: true,
      type: 'line',
      data: [20, 28, 61, 34, 35, 60, 51, 14, 63, 85, 18, 23],
      animationDuration: 2800,
      animationEasing: 'cubicInOut',
      areaStyle: { opacity: 1, color: 'rgba(3, 115, 230,0.2)' },
      emphasis: {
        focus: 'series'
      }
    },
    {
      name: '本周',
      smooth: true,
      type: 'line',
      itemStyle: {},
      data: [82, 70, 91, 54, 62, 40, 15, 50, 34, 56, 99, 23],
      animationDuration: 2800,
      animationEasing: 'quadraticOut',
      areaStyle: { opacity: 1, color: 'rgba(13, 214, 103,0.2)' },
      emphasis: {
        focus: 'series'
      }
    }
  ])
}

// 近两年负载用电趋势
const getTrendYear = async () => {
  set(trendYearOptions, 'color', ['#0373E6', '#0DD667'])
  set(trendYearOptions, 'yAxis', [
    {
      name: '电量(kw·h) ',
      nameTextStyle: {
        color: '#ddd'
      },
      type: 'value',
      splitNumber: 4,
      axisLabel: {
        show: true,
        textStyle: {
          color: '#DDD',
          fontStyle: 'normal',
          fontSize: 12
        }
      },
      axisLine: {
        show: true
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(250, 250, 250, 0.5)',
          type: 'dashed'
        }
      }
    }
  ])
  set(trendYearOptions, 'series', [
    {
      name: '去年',
      smooth: true,
      type: 'line',
      data: [20, 28, 61, 34, 35, 60, 51, 14, 63, 85, 18, 23],
      animationDuration: 2800,
      animationEasing: 'cubicInOut',
      areaStyle: { opacity: 1, color: 'rgba(3, 115, 230,0.2)' },
      emphasis: {
        focus: 'series'
      }
    },
    {
      name: '本年',
      smooth: true,
      type: 'line',
      itemStyle: {},
      data: [82, 70, 91, 54, 62, 40, 15, 50, 34, 56, 99, 23],
      animationDuration: 2800,
      animationEasing: 'quadraticOut',
      areaStyle: { opacity: 1, color: 'rgba(13, 214, 103,0.2)' },
      emphasis: {
        focus: 'series'
      }
    }
  ])
}

const getTrendMaintenance = async () => {
  set(maintenanceTrendData, 'color', ['#0373E6', '#0DD667'])
  set(maintenanceTrendData, 'yAxis', [
    {
      name: '次数 ',
      nameTextStyle: {
        color: '#ddd'
      },
      type: 'value',
      splitNumber: 4,
      axisLabel: {
        show: true,
        textStyle: {
          color: '#DDD',
          fontStyle: 'normal',
          fontSize: 12
        }
      },
      axisLine: {
        show: true
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(250, 250, 250, 0.5)',
          type: 'dashed'
        }
      }
    }
  ])
  set(maintenanceTrendData, 'series', [
    {
      name: '维保次数',
      smooth: true,
      type: 'line',
      data: [20, 28, 61, 34, 35, 60, 51, 14, 63, 85, 18, 23],
      animationDuration: 2800,
      animationEasing: 'cubicInOut',
      areaStyle: { opacity: 1, color: 'rgba(3, 115, 230,0.2)' },
      emphasis: {
        focus: 'series'
      }
    }
  ])
}
const getAllApi = async () => {
  await Promise.all([
    getMonthlySales(),
    getTrendDay(),
    getTrendWeek(),
    getTrendYear(),
    getTrendMaintenance()
  ])
  loading.value = false
}

getAllApi()
</script>

<template>
  <div>
    <!--常用功能-->
    <!-- <div class="commonUse p-10px mb-12px bg-[var(--conteng-bg-color)]">
      <p class="title text-16px">常用功能</p>
      <div class="flex justify-space-between flex-row-reverse mb-4 pl-10">
        <el-button v-if="!isEdit" type="primary" link @click="isEdit = true">编辑</el-button>
        <p v-if="isEdit">
          <el-button type="danger" link mini @click="isEdit = false">取消</el-button>
          <el-button type="primary" plain mini @click="isEdit = true">保存</el-button>
        </p>
      </div>
    </div> -->
    <!--设备总体数据-->
    <div class="timeBox mb-12px">
      <el-row :gutter="16" justify="space-between">
        <el-col
          :xs="8"
          :sm="8"
          :md="8"
          :lg="4"
          v-for="(item, index) in timeList"
          :key="index"
          :command="item"
          class=""
        >
          <div class="timeItem mb-4 p-24px bg-[var(--conteng-bg-color)]">
            <div class="timeTitel mr-12px">
              <el-image style="width: 40px; height: 40px" :src="item.url" :fit="fit" />
            </div>
            <div>
              <p class="timeText text-14px color-[var(--color-ddd)]">{{ item.text }}</p>
              <p class="timeNum text-18px font-bold">{{ item.num }}</p>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <!--设备概况-->
    <EqMap />
    <div class=" ">
      <el-row :gutter="12" justify="space-between">
        <el-col :xl="8" :lg="8" :md="12" :sm="12" :xs="12">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center justify-space-around">
              <div class="eqBox">
                <h1>32</h1>
                <p>设备总数</p>
              </div>
              <div class="eqBox">
                <h1>31</h1>
                <p>在线设备数</p>
              </div>
              <div class="eqBox">
                <h1>2</h1>
                <p>离线设备数</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="8" :lg="8" :md="12" :sm="12" :xs="12">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center justify-space-around">
              <div class="eqBox">
                <h1>162</h1>
                <p>线路总数</p>
              </div>
              <div class="eqBox">
                <h1>152</h1>
                <p>在线线路数</p>
              </div>
              <div class="eqBox">
                <h1>5</h1>
                <p>离线线路数</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="4" :lg="4" :md="8" :sm="8" :xs="8">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center">
              <div class="eqBox ml-[30px]">
                <h1>1625</h1>
                <p>报警总数（本月）</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="4" :lg="4" :md="8" :sm="8" :xs="8">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center">
              <div class="eqBox ml-[30px]">
                <h1>625</h1>
                <p>预警总数（本月）</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="4" :lg="4" :md="8" :sm="8" :xs="8">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center">
              <div class="eqBox ml-[30px]">
                <h1>13</h1>
                <p>今日报警设备数</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="8" :lg="8" :md="8" :sm="8" :xs="8">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center justify-space-around">
              <div class="eqBox">
                <h1>62</h1>
                <p>今日报警总数</p>
              </div>
              <div class="eqBox">
                <h1>122</h1>
                <p>昨日报警总数</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="6" :lg="6" :md="8" :sm="8" :xs="8">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center justify-space-around">
              <div class="eqBox">
                <h1>222</h1>
                <p>本月已处理报警数</p>
              </div>
              <div class="eqBox">
                <el-progress type="circle" :width="60" :stroke-width="4" :percentage="80" />
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="6" :lg="6" :md="8" :sm="8" :xs="8">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center justify-space-around">
              <div class="eqBox">
                <h1>2</h1>
                <p>本月未处理报警数</p>
              </div>
              <div class="eqBox">
                <el-progress type="circle" :width="60" :stroke-width="4" :percentage="10" />
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <!--警情列表-->
    <div class="policeList p-10px mb-12px bg-[var(--conteng-bg-color)]">
      <p class="title text-16px">警情列表</p>
      <div class="overview pl-10px mb-12px bg-[var(--conteng-bg-color)]">
        <p class="flex justify-space-between items-center">
          <span class="text-14px textTab" :class="isMode == 'intelligent' ? `active` : ''"
            >智能空开</span
          >
        </p>
      </div>
      <!--表格树内容栏-->
      <div class="bg-[var(--conteng-bg-color)]">
        <div class="">
          <ElTable
            style="width: 100%"
            rowKey="id"
            :data="policeList.data"
            element-loading-text="加载中"
            class="listTable"
            :header-cell-style="{
              background: '#28313f !important'
            }"
            :cell-style="{
              background: '#1a202e !important'
            }"
          >
            <ElTableColumn
              prop="id"
              label="事件ID"
              header-align="center"
              align="center"
              minWidth="130"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="macName"
              label="设备别名"
              header-align="center"
              align="center"
              minWidth="110"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="mac"
              label="设备号"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="channelTitle"
              label="线路"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="info"
              label="报警/预警类型"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="info"
              label="报警/预警类型"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="info"
              label="报警预警值(红色)阈值(蓝色)"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="passTime"
              label="耗时"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="time"
              label="报警/预警时间"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="time"
              label="报警/预警时间"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              fixed="right"
              header-align="center"
              align="center"
              width="65"
              label="操作"
            >
              <template #default="scope">
                <ElButton
                  link
                  label="处理"
                  size="small"
                  perms="sys:menu:delete"
                  type="primary"
                  @click="handle(scope.row)"
                  >处理
                </ElButton>
              </template>
            </ElTableColumn>
          </ElTable>
        </div>
      </div>
    </div>
    <!--用电警情趋势及处理率-->
    <div class="policeList p-10px mb-12px bg-[var(--conteng-bg-color)]">
      <p class="title text-16px">用电警情趋势及处理率</p>
      <div>
        <el-row>
          <el-col :span="24">
            <ElSkeleton :loading="loading" animated :rows="4">
              <Echart :options="lineOptionsData" :height="350" />
            </ElSkeleton>
          </el-col>
        </el-row>
      </div>
    </div>

    <!--负载用电趋势-->
    <div class="trendBox mb-12px">
      <el-row :gutter="12" justify="space-between">
        <el-col :span="12">
          <div class="bg-[var(--conteng-bg-color)] p-10px">
            <p class="title text-16px">前两天负载用电趋势</p>
            <ElSkeleton :loading="loading" animated>
              <Echart :options="trendDayData" :height="240" />
            </ElSkeleton>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="bg-[var(--conteng-bg-color)] p-10px">
            <p class="title text-16px">近两周负载用电趋势</p>
            <ElSkeleton :loading="loading" animated>
              <Echart :options="trendWeekData" :height="240" />
            </ElSkeleton>
          </div>
        </el-col>
        <el-col :span="24">
          <div class="bg-[var(--conteng-bg-color)] p-10px mt-12px">
            <ElSkeleton :loading="loading" animated>
              <Echart :options="trendYearData" :height="300" />
            </ElSkeleton>
          </div>
        </el-col>
      </el-row>
    </div>
    <!--计费概况-->
    <div class="billingBox mb-12px">
      <el-row :gutter="12" justify="space-between">
        <el-col :xl="8" :lg="8" :md="12" :sm="12" :xs="12">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center justify-space-around">
              <div class="eqBox">
                <p>时段结算余额(元)</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="8" :lg="8" :md="12" :sm="12" :xs="12">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center justify-space-around">
              <div class="eqBox">
                <p>时段电量(kw·h)</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="8" :lg="8" :md="8" :sm="8" :xs="8">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center">
              <div class="eqBox ml-[30px]">
                <p>时段电费(元)</p>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="12" justify="space-between">
        <el-col :xl="4" :lg="4" :md="8" :sm="8" :xs="8">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center">
              <div class="eqBox ml-[30px]">
                <h1>5</h1>
                <p>用户总数</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="5" :lg="5" :md="6" :sm="6" :xs="6">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center">
              <div class="eqBox ml-[30px]">
                <h1>13</h1>
                <p>任务总数</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="5" :lg="5" :md="6" :sm="6" :xs="6">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center justify-space-around">
              <div class="eqBox">
                <h1>62</h1>
                <p>待执行任务总数(本月)</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="5" :lg="5" :md="6" :sm="6" :xs="6">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center justify-space-around">
              <div class="eqBox">
                <h1>2</h1>
                <p>巡检总数(本月)</p>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="5" :lg="5" :md="6" :sm="6" :xs="6">
          <div class="relative flex items-center p-10px bg-[var(--conteng-bg-color)] mb-12px">
            <div class=""><img src="@/assets/imgs/allNum.png" /></div>
            <div class="relative flex h-50px flex-1 items-center justify-space-around">
              <div class="eqBox">
                <h1>6</h1>
                <p>维保总数(本月)</p>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <!--控制任务列表(近一个周)-->
    <div class="tasksList p-10px mb-12px bg-[var(--conteng-bg-color)]">
      <p class="title text-16px">控制任务列表</p>
      <!--表格树内容栏-->
      <div class="bg-[var(--conteng-bg-color)] mt-12px">
        <div class="">
          <ElTable
            style="width: 100%"
            rowKey="id"
            :data="tasksList.data"
            element-loading-text="加载中"
            class="listTable"
            :header-cell-style="{
              background: '#28313f !important'
            }"
            :cell-style="{
              background: '#1a202e !important'
            }"
          >
            <ElTableColumn
              prop="taskName"
              label="任务名称"
              header-align="center"
              align="center"
              minWidth="130"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="taskTypeDesc"
              label="任务类型"
              header-align="center"
              align="center"
              minWidth="110"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="totalMac"
              label="控制设备数"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="action"
              label="动作"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            >
              <template #default="scope">
                <el-tag class="ml-2" type="success"> {{ scope.row.action }}</el-tag>
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="status"
              label="状态"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            >
              <template #default="scope">
                <el-tag class="ml-2" type="success"> {{ scope.row.status }}</el-tag>
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="nextExecTime"
              label="下次执行时间"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
          </ElTable>
        </div>
      </div>
    </div>
    <!--维保趋势(近一个月)-->
    <div class="maintenance p-10px mb-12px bg-[var(--conteng-bg-color)]">
      <p class="title text-16px">维保趋势</p>
      <div>
        <el-row>
          <el-col :span="24">
            <div class="bg-[var(--conteng-bg-color)] p-10px mt-12px">
              <ElSkeleton :loading="loading" animated>
                <Echart :options="maintenanceTrendData" :height="300" />
              </ElSkeleton>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
  </div>
</template>
<style scoped lang="less">
.title {
  position: relative;
  padding-left: 15px;
  margin: 0;
  &::before {
    position: absolute;
    content: '';
    width: 3px;
    height: 20px;
    background: var(--el-color-primary);
    top: 2px;
    left: 0;
  }
}

.justify-space-around {
  justify-content: space-around;
}
.eqBox {
  h1 {
    font-size: 24px;
    font-weight: 700;
    color: #fff;
  }
  p {
    color: #ddd;
    font-size: 14px;
  }
}

.timeBox {
  .timeItem {
    display: flex;
    .timeTitel {
      p {
        padding: 8px;
        color: #2d91f8;
        font-size: 28px;
        font-weight: 700;
        background: rgba(46, 149, 255, 0.2);
        border-radius: 10px;
        text-align: center;
        min-width: 60px;
        max-width: 100px;
      }
    }
  }
}
.listTable {
  background-color: transparent !important;
  min-height: 200px;
  max-height: 400px;
}
</style>
