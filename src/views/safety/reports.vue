<template>
  <div class="topBox">
    <!--筛选条件-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]">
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
                  placeholder="公司名称"
                  style="width: 170px"
                />
              </el-form-item>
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
                  placeholder="配电箱名称"
                  style="width: 170px"
                />
              </el-form-item>
              <el-form-item label="" class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="路线名称"
                  style="width: 170px"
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
    <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
      <p class="boxTitle p-10px text-16px">用电趋势</p>
      <div class="p-10px bg-[var(--conteng-bg-color)] RadiusButtom">
        <div class="charts-box" style="height: 240px">
          <line-chart
            :option="reportOptions"
            :lineColor="lineColor"
            :id="'reports'"
            @parent-method="parentMethod"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import lineChart from '../components/Charts/lineChart.vue'
import { ElForm, ElFormItem, ElButton, ElTable, ElTableColumn, ElTag, ElInput } from 'element-plus'
import { formatTime } from '@/utils'
import * as echarts from 'echarts'
import { EChartsOption } from 'echarts'
import { allAlarmOption, barColor } from './echartsData'
const allAlarmOptions = reactive<EChartsOption>(allAlarmOption) as EChartsOption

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

// 全部告警--告警趋势
const lineColor = ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
const reportOptions = {
  grid: {
    top: 40,
    bottom: 30,
    left: 50,
    right: 30
  },
  color: ['#0FC3D1', '#0FC3D1'],
  series: [
    {
      data: [
        30,
        50,
        70,
        25,
        21,
        10,
        56,
        29,
        22,
        35,
        18,
        28,
        39,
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
      ],
      barWidth: '40%',
      gradientColor: ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
    }
  ]
}

onMounted(() => {})

const parentMethod = (data) => {
  console.log('data', data)
}
/**搜索/筛选 */
const search = async () => {}
/**重置 */
const reset = async () => {}
</script>

<style lang="less" scoped>
.application {
  height: 100%;
  width: 100%;
  .charts-box {
    height: 350px;
  }
}

.listTable {
  background-color: transparent !important;
  max-height: 400px;
}

.RadiusButtom {
  border-radius: 0px 0px 2px 2px;
}
</style>
