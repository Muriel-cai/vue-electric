<template>
  <div class="application">
    <!--筛选条件-->
    <div class="relative p-1px mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <el-form ref="form" :model="searchFilters">
          <div class="flex items-center pt-18px">
            <el-form-item class="mr-12px">
              <el-select
                size="small"
                v-model="searchFilters.groupType"
                clearable
                style="width: 132px"
                placeholder="请选择分组类型"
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
              <el-select
                size="small"
                v-model="searchFilters.group"
                clearable
                placeholder="请选择分组"
                style="width: 132px"
              >
                <el-option
                  v-for="(value, key) in groupOptions"
                  :key="key"
                  :label="value"
                  :value="key"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="日期：" class="mr-12px">
              <el-radio-group v-model="searchFilters.type" @change="changeType">
                <el-radio :label="1"> 日</el-radio>
                <el-radio :label="2"> 月</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-date-picker
                v-if="searchFilters.type == 1"
                v-model="searchFilters.range"
                type="dates"
                size="small"
                value-format="YYYY-MM-DD"
                :default-value="formatTime(new Date().getTime(), 'yyyy-MM-dd')"
                style="width: 150px"
              />
              <el-date-picker
                v-if="searchFilters.type == 2"
                v-model="searchFilters.month"
                type="month"
                size="small"
                value-format="YYYY-MM"
                style="width: 150px"
              />
            </el-form-item>
            <el-form-item label="" class="mr-12px">
              <el-input
                size="small"
                v-model="searchFilters.No"
                clearable
                @keyup.enter="search"
                placeholder="请输入设备号"
                style="width: 132px"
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
      <div class="charts-box">
        <line-chart
          :chartData="chartData"
          :series="series"
          :color="color"
          :id="'application'"
          :position="position"
          title="漏电流"
          @parent-method="parentMethod"
        />
      </div>
    </div>
    <!--表格树内容栏-->
    <div class="tableBox bg-[var(--conteng-bg-color)] p-20px">
      <div class="">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="policeList.datas"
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
            prop="boxName"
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
            class-name="text-[var(--el-color-primary)]"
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
            prop="number"
            label="漏电流(单位:毫安)"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />

          <ElTableColumn
            fixed="right"
            header-align="center"
            align="center"
            width="150"
            label="操作"
          >
            <template #default="scope">
              <ElButton
                link
                label="线路明细"
                size="small"
                perms="sys:menu:delete"
                type="primary"
                @click="handle(scope.row)"
                >线路明细
              </ElButton>
              <ElButton
                link
                label="历史趋势"
                size="small"
                perms="sys:menu:delete"
                type="primary"
                @click="handleList(scope.row)"
                >历史趋势
              </ElButton>
            </template>
          </ElTableColumn>
        </ElTable>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import lineChart from './Components/lineChart.vue'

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
const policeList = reactive({
  datas: [
    {
      number: '0.0',
      address: '奋达科技园,2期2号楼12层,1201',
      boxName: 'NB烟感119F32',
      mac: '868528043159418'
    },
    {
      number: '0.0',
      address: '奋达科技园,2期2号楼12层,1204',
      boxName: 'DM66演示箱119F32',
      mac: '98CC4D119F32'
    }
  ]
})
const chartData = []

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
const position = { top: 50, bottom: 30, left: 50, right: 50 }
const color = [
  ['#0095FF', 'rgba(0,146,252,0.2)'],
  ['#0DD667', 'rgba(12,214,103,0.2)']
]

const series = [
  {
    name: '漏电流',
    smooth: true,
    data: [10, 0, 11, 34, 0, 0, 0, 0, 0, 0, 0, 0, , , , , , , , , , , , , , , , , , ,],
    areaStyle: { opacity: 1, color: 'rgba(2, 112, 223,0.2)' },
    emphasis: {
      focus: 'series'
    }
  }
]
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
const setView = (val) => {
  isMode.value = val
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
