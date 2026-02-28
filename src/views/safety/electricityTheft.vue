<template>
  <div class="application">
    <!--筛选条件-->
    <div class="relative p-1px mb-12px pl-18px bg-[var(--conteng-bg-color)]">
      <div>
        <el-form ref="form" :model="searchFilters">
          <div class="flex items-center pt-18px">
            <el-form-item class="mr-12px">
              <el-select
                size="small"
                v-model="searchFilters.groupType"
                clearable
                style="width: 132px"
                placeholder="请选择设备线路"
              >
                <el-option
                  v-for="item in groupTypeList"
                  :key="item.value"
                  :label="item.name"
                  :value="item.groupType_id"
                />
              </el-select>
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-date-picker
                v-model="searchFilters.time"
                type="date"
                placeholder="请选择时间"
                size="small"
                :default-value="new Date(2023, 12, 1)"
                style="width: 250px"
              />
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-button type="primary" size="small" @click="search">查询</el-button>
              <el-button size="small" @click="reset">重置 </el-button>
            </el-form-item>
          </div>
        </el-form>
      </div>
    </div>
    <div class="relative p-10px bg-[var(--conteng-bg-color)] mb-12px">
      <div class=""> 窃电监测情况 </div>
      <el-empty
        image="https://v5cdn2.snd02.com/static/img/noDatas.127d7de5.png"
        description="暂无数据，请选择线路后查询窃电数据趋势"
      />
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
            prop="progress"
            label="报警值（W）"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="info"
            label="报警模式"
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
          <ElTableColumn fixed="right" header-align="center" align="center" width="65" label="操作">
            <template #default="scope">
              <ElButton
                link
                label="催促"
                size="small"
                perms="sys:menu:delete"
                type="primary"
                @click="handle(scope.row)"
                >催促
              </ElButton>
            </template>
          </ElTableColumn>
        </ElTable>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import lineChart from './Components/lineChart.vue'
import {
  ElForm,
  ElFormItem,
  ElSelect,
  ElOption,
  ElButton,
  ElInput,
  ElDatePicker,
  ElTable,
  ElTableColumn,
  ElTag,
  ElEmpty
} from 'element-plus'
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
  time: ''
})
const chartData = []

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
