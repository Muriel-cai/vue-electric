<script setup lang="ts">
import { ElRow, ElCol, ElTable, ElTableColumn, ElTag, ElImage } from 'element-plus'
import { Echart } from '@/components/Echart'

import { alarm7Option, trendAlarmOption, barColor } from './echartsData'
import { deviceList, policeList } from './defaultData'
import { ref, reactive } from 'vue'
import { set } from 'lodash-es'
import * as echarts from 'echarts'
import { EChartsOption } from 'echarts'
import EqMap from './components/EqMap.vue'
import pieChart from '../Components/Charts/pieChart.vue'
import barChart from '../Components/Charts/barChart.vue'
import { relative } from 'path'
const isMode = 'intelligent'

const loading = ref(true)
const isEdit = ref(false)
const alarm7Options = reactive<EChartsOption>(alarm7Option) as EChartsOption
const trendAlarmOptions = reactive<EChartsOption>(trendAlarmOption) as EChartsOption
const deviceLists = reactive(deviceList)
const policeLists = reactive(policeList)
// 用电警情趋势及处理率---

// const color: Array<string> = ['#00BA8A', '#C04345']
// const barColor = [['rgba(132,202,131,1)', 'rgba(132,202,131,0)']]
// const seriesData: any = [
//   {
//     data: [
//       30,
//       50,
//       70,
//       25,
//       21,
//       10,
//       56,
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       '',
//       ''
//     ],
//     barWidth: '40%',
//     gradientColor: ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
//   }
// ]
const parentMethod = (data) => {
  console.log('data', data)
}
//
const alarm7Method = (data) => {
  console.log('data', data)
}
</script>

<template>
  <div>
    <!--设备总体数据-->
    <div class="timeBox mb-12px">
      <el-row :gutter="16" justify="space-between">
        <el-col
          :xs="8"
          :sm="8"
          :md="8"
          :lg="4"
          v-for="(item, index) in deviceLists"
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
    <!--负载用电趋势-->
    <div class="trendBox mb-16px">
      <el-row :gutter="16" justify="space-between">
        <el-col :span="12">
          <p class="boxTitle p-10px text-16px">近7日告警分类</p>
          <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
            <div class="charts-box" style="height: 240px">
              <pie-chart :option="alarm7Options" @parent-method="alarm7Method" id="'alarmChart'" />
            </div>
          </div>
        </el-col>
        <el-col :span="12" class="borderRadius5">
          <p class="boxTitle p-10px text-16px">近30日告警趋势</p>
          <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
            <div class="charts-box" style="height: 240px">
              <bar-chart
                :option="trendAlarmOptions"
                :barColor="barColor"
                :id="'trendAlarm'"
                @parent-method="parentMethod"
              />
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <!--警情列表-->
    <div class="policeList mb-12px bg-[var(--conteng-bg-color)]">
      <p class="boxTitle p-10px text-16px">警情列表</p>
      <!--表格树内容栏-->
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <div class="">
          <ElTable
            style="width: 100%"
            rowKey="id"
            :data="policeLists.data"
            element-loading-text="加载中"
            class="listTable"
            :header-cell-style="{
              background: '#1F2229 !important'
            }"
            :cell-style="{
              background: '#1F2229 !important'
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
              label="项目名称"
              header-align="center"
              align="center"
              minWidth="110"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="mac"
              label="配电箱名称"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="channelTitle"
              label="地址"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="info"
              label="告警事项"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="info"
              label="处理状态"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="info"
              label="告警时间"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="passTime"
              label="处理时间 "
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
          </ElTable>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped lang="less">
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

.RadiusButtom {
  border-radius: 0px 0px 2px 2px;
}
</style>
