<template>
  <div class="application">
    <div class="relative p-10px bg-[var(--conteng-bg-color)] mb-12px">
      <div class="charts-box"> 24小时过欠压情况 </div>
    </div>
    <!--表格树内容栏-->
    <div class="tableBox bg-[var(--conteng-bg-color)] p-20px">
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
            prop="id"
            label="事件ID"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="address"
            label="地点"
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
            label="报警类型"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="time"
            label="报警时间"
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

<script setup>
import { ref, reactive } from 'vue'
import lineChart from './Components/lineChart.vue'
import { ElButton, ElTable, ElTableColumn, ElTag } from 'element-plus'
const policeList = reactive({
  data: [],
  success: true,
  code: '0'
})
const chartData = []
const xAxisData = [
  '短路报警',
  '漏电监测报警',
  '过载过流',
  '过压报警',
  '欠压报警',
  '温度报警',
  '浪涌报警',
  '电弧报警',
  '三相报警',
  '漏电保护报警'
]
const position = { top: 50, bottom: 30, left: 50, right: 50 }
const color = [
  ['#0095FF', 'rgba(0,146,252,0.2)'],
  ['#0DD667', 'rgba(12,214,103,0.2)']
]
const series = [
  {
    name: '处理率',
    smooth: true,
    type: 'line',
    data: [100, 120, 161, 134, 105, 160, 165, 114, 163, 52],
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
  }
]
const parentMethod = (data) => {
  console.log('data', data)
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
</style>
