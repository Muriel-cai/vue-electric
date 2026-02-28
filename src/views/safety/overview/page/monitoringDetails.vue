<template>
  <div class="">
    <!--筛选条件-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
        <p class="boxTitle p-10px text-16px flex justify-between items-center">配电箱信息 </p>
        <div class="p-20px bg-[var(--conteng-bg-color)] RadiusButtom">
          <el-row :gutter="20" justify="space-between">
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">公司名称：</span>
                <span class="text-14px text-[var(--el-color-info)]"> 项目名称</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备状态：</span>
                <el-tag class="mr-5px" type="success">在线</el-tag>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">项目名称：</span>
                <span class="text-14px text-[var(--el-color-info)]">项目名称</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备码：</span>
                <span class="text-14px text-[var(--el-color-info)]">18756231478</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">配电箱编码：</span>
                <span class="text-14px text-[var(--el-color-info)]">13956184512</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备型号：</span>
                <span class="text-14px text-[var(--el-color-info)]">浙江物产中大科技有限公司</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">配电箱名称：</span>
                <span class="text-14px text-[var(--el-color-info)]">浙江物产中大科技有限公司</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">SIM卡号：</span>
                <span class="text-14px text-[var(--el-color-info)]">20155656</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">安装地址：</span>
                <span class="text-14px text-[var(--el-color-info)]"
                  >文艺路天顶大厦1栋1单元12层</span
                >
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">线路总数:</span>
                <span class="text-14px text-[var(--el-color-info)]">12</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">安装时间：</span>
                <span class="text-14px text-[var(--el-color-info)]">2021-12-20</span>
              </p>
            </el-col>
          </el-row>
        </div>
      </div>
    </div>
    <!--当日情况-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
        <div class="boxTitle p-10px text-16px flex justify-between items-center">
          <p>当日情况</p>
          <p class="detailsType"
            ><span @click="setType(1)" :class="elType == 1 ? 'active' : ''">温度</span>
            <span @click="setType(2)" :class="elType == 2 ? 'active' : ''">电流</span>
            <span @click="setType(3)" :class="elType == 3 ? ['active', 'borderR'] : ''">电压</span>
          </p>
        </div>
        <div class="p-20px bg-[var(--conteng-bg-color)] RadiusButtom">
          <div class="charts-box" style="height: 260px">
            <line-chart
              :option="distributionOptions"
              :lineColor="lineColor"
              :id="'distribution'"
              @parent-method="parentMethod"
            />
          </div>
        </div>
      </div>
    </div>
    <!--负载用电趋势-->
    <div class="trendBox mb-16px">
      <el-row :gutter="16" justify="space-between">
        <el-col :span="12">
          <p class="boxTitle p-10px text-16px">近7日告警趋势</p>
          <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
            <div class="charts-box" style="height: 240px">
              <bar-chart
                :option="trendMonitoringOptions"
                :barColor="barColor"
                :id="'trendMonitoring'"
                @parent-method="parentMethod"
              />
            </div>
          </div>
        </el-col>
        <el-col :span="12" class="borderRadius5">
          <p class="boxTitle p-10px text-16px">操作指令记录</p>
          <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
            <div class="charts-box" style="height: 240px"> </div>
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

<script setup lang="ts">
import { ref, reactive, onMounted, defineEmits } from 'vue'
import { ElRow, ElCol, ElTag, ElIcon, ElTable, ElTableColumn } from 'element-plus'

// import * as echarts from 'echarts'
import { EChartsOption } from 'echarts'
import lineChart from '../../../Components/Charts/lineChart.vue'
import barChart from '../../../Components/Charts/barChart.vue'
import {
  distributionOption,
  lineColor,
  policeList,
  trendMonitoringOption,
  barColor
} from './echartsData'

const distributionOptions = reactive<EChartsOption>(distributionOption) as EChartsOption
const trendMonitoringOptions = reactive<EChartsOption>(trendMonitoringOption) as EChartsOption
const elType = ref(3)
// const loading = ref(false)
// const RefEqInfo = ref(null)

const policeLists = reactive(policeList)
onMounted(() => {})

const parentMethod = () => {}
// defineExpose({})
const setType = (num) => {
  elType.value = num
}
</script>

<style scoped lang="less">
.detailsType {
  span {
    display: inline-block;
    width: 28px;
    height: 22px;
    font-family: PingFangSC-Regular;
    color: var(--el-color-info);
    font-size: 14px;
    line-height: 22px;
    font-weight: 400;
    padding: 5px 16px;
    border: 1px solid var(--el-color-info);
    border-right: none;
    cursor: pointer;
    &:last-child {
      border-right: 1px solid var(--el-color-info);
      border-radius: 0px 2px 2px 0px;
    }
    &:first-child {
      border-radius: 2px 0px 0px 2px;
    }
  }
  .active {
    border: 1px solid var(--el-color-primary);
    color: var(--el-color-primary);
    & + span {
      border-left: none;
    }
  }
  .borderR {
    border-right: 1px solid var(--el-color-primary) !important;
  }
}
</style>
