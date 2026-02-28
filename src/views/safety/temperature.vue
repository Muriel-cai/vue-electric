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
                value-format="YYYY-MM-DD"
                size="small"
                :default-value="formatTime(new Date().getTime(), 'yyyy-MM-dd')"
                style="width: 150px"
              />
              <el-date-picker
                v-if="searchFilters.type == 2"
                v-model="searchFilters.month"
                type="month"
                value-format="YYYY-MM"
                size="small"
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
        <bar-chart
          :chartData="chartData"
          :seriesData="seriesData"
          :color="color"
          :id="'temperature'"
          :position="position"
          :barColor="barColor"
          title="温度"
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
            label="线路机身温度(℃)"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          >
            <template #default="scope">
              <ElTag :type="info" size="small" effect="plain"
                >电流演示：41.8℃ {{ scope.row.number }}</ElTag
              >
            </template>
          </ElTableColumn>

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
import barChart from './Components/barChart.vue'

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
  data: [
    {
      id: 233051891,
      mac: 'B813322F82A8',
      oc: true,
      address: '奋达科技园,2期2号楼12层,1201',
      boxName: 'NB烟感119F32',
      resId: 423468,
      stage: 0,
      status: true,
      typeNumber: 2,
      number: '0.0'
    }
  ],
  success: true,
  code: '0'
})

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
const position: any = { top: 50, bottom: 30, left: 50, right: 50 }
const color: Array<string> = ['#00BA8A', '#C04345']
const barColor = [['rgba(132,202,131,1)', 'rgba(132,202,131,0)']]
const seriesData: any = [
  {
    data: [
      30,
      50,
      70,
      25,
      21,
      10,
      56,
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
      '',
      '',
      '',
      '',
      '',
      '',
      ''
    ],
    barWidth: '20px',
    gradientColor: ['rgba(0,186,138,1)', 'rgba(0,186,138,0.1)']
  }
]
// const series = [
//   {
//     type: 'bar',
//     data: [300, 450, 770, 203, 255, 188, 156],
//     barWidth: '20px',
//     itemStyle: {},
//     // label: {
//     //   normal: {
//     //     show: true,
//     //     lineHeight: 20,
//     //     width: 50,
//     //     height: 40,
//     //     backgroundColor: 'rgba(0,160,221,0.1)',
//     //     borderRadius: 4,
//     //     borderColor: '#0373E6',
//     //     color: 'rgba(2, 112, 223,0.4)',
//     //     borderWidth: 1,
//     //     position: ['-15', '-60'],
//     //     distance: 1,
//     //     formatter: [' {a|{c}}   \n', '    {d|Min}  \n', ' {b|}'].join(','),
//     //     rich: {
//     //       d: {
//     //         color: '#3CDDCF',
//     //         height: 20,
//     //         lineHeight: 20,
//     //         textAlign: 'center'
//     //       },
//     //       a: {
//     //         color: '#fff',
//     //         align: 'center'
//     //       },
//     //       b: {
//     //         position: 'absolute ',
//     //         width: 1,
//     //         height: 20,
//     //         borderWidth: 1,
//     //         borderColor: '#234e6c',
//     //         borderType: 'dashed ',
//     //         align: 'center'
//     //       }
//     //     }
//     //   }
//     // }
//     markPoint: {
//       symbol: 'roundRect',
//       symbolSize: [50, 38],
//       symbolOffset: ['0', '-50%'],
//       symbolRadius: 0,
//       itemStyle: {
//         color: 'rgba(2, 112, 223,0.4)',
//         borderRadius: 0,
//         borderColor: '#0373E6',
//         borderWidth: 1
//       },
//       data: [
//         {
//           type: 'max',
//           name: '最大值',
//           label: {
//             show: true,
//             formatter: [' {a|{c}}   \n', '    {d|Min}  \n', ' {b|}'].join(''),
//             // formatter: function (params) {
//             //   return ['{a|' + params.value + '}' + '\n Max '].join('\n')
//             // },
//             align: 'center',
//             distance: [0, -60],
//             fontSize: 12,
//             rich: {
//               a: { width: 20, height: 18 }
//             }
//           }
//         },
//         {
//           type: 'min',
//           name: '最小值',
//           label: {
//             show: true,
//             formatter: function (params) {
//               return ['{a|' + params.value + '}' + '\n Min '].join('\n')
//             },
//             align: 'center',
//             distance: [0, -60],
//             fontSize: 12,
//             rich: {
//               a: { width: 20, height: 20 }
//             }
//           }
//         }
//       ]
//     }
//   }
// ]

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
