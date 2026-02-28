<template>
  <div class="application">
    <!--筛选条件-->
    <div class="relative mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <el-form ref="form" :model="searchFilters">
          <div class="flex items-center pt-18px pl-12px">
            <el-form-item label="" class="mr-12px">
              <el-input
                v-model="searchFilters.No"
                clearable
                @keyup.enter="search"
                placeholder="请输入项目名称"
                style="width: 132px"
              />
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-select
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
            <el-form-item class="mr-12px">
              <el-button type="primary" @click="search">查询</el-button>
              <el-button @click="reset">重置 </el-button>
            </el-form-item>
          </div>
        </el-form>
      </div>
    </div>
    <div class="relative">
      <el-row :gutter="12">
        <el-col :span="12">
          <div class="charts-box bg-[var(--conteng-bg-color)] p-10px mb-12px">
            <line-chart
              :series="daysSeries"
              :color="color"
              :id="'daysApplication'"
              :position="position"
              legendShow="true"
              title="近两天负载用电趋势"
              @parent-method="daysParentMethod"
            />
          </div>
        </el-col>
        <el-col :span="12">
          <div class="charts-box bg-[var(--conteng-bg-color)] p-10px mb-12px">
            <line-chart
              :series="weekSeries"
              :color="color"
              :id="'weekApplication'"
              legendShow="true"
              :position="position"
              title="近两周负载用电趋势"
              @parent-method="weekParentMethod"
            />
          </div>
        </el-col>
        <el-col :span="12">
          <div class="charts-box bg-[var(--conteng-bg-color)] p-10px mb-12px">
            <line-chart
              :series="monthSeries"
              :color="color"
              :id="'monthApplication'"
              legendShow="true"
              :position="position"
              title="近两月负载用电趋势"
              @parent-method="monthParentMethod"
            />
          </div>
        </el-col>
        <el-col :span="12">
          <div class="charts-box bg-[var(--conteng-bg-color)] p-10px mb-12px">
            <line-chart
              :series="yearSeries"
              :color="color"
              :id="'yearApplication'"
              legendShow="true"
              :position="position"
              title="近两年负载用电趋势"
              @parent-method="yearParentMethod"
            />
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import lineChart from '../safety/Components/lineChart.vue'
import {
  ElRow,
  ElCol,
  ElForm,
  ElFormItem,
  ElButton,
  ElTag,
  ElSelect,
  ElOption,
  ElCheckbox,
  ElCheckboxGroup,
  ElInput
} from 'element-plus'
import { formatTime } from '@/utils'
const searchFilters = reactive({
  groupType: '',
  group: '',
  No: ''
})
const isMode = ref('1')
onMounted(() => {
  const now = new Date()
  // console.log(
  //   new Date().getDate(),
  //   '===new Date().getDate()',
  //   formatTime(now.getTime(), 'yyyy-MM-dd')
  // )
  // searchFilters.range = formatTime(now.getTime(), 'yyyy-MM-dd')
  console.log(searchFilters, '===searchFilters')
  // searchFilters.month = formatTime(now, 'yyyy-MM')
})
const position = { top: 60, bottom: 10, left: 20, right: 10 }
const color = [
  ['#0095FF', 'rgba(0,146,252,0.2)'],
  ['#0DD667', 'rgba(12,214,103,0.2)']
]

const daysSeries = [
  {
    name: '前天',
    smooth: true,
    data: [0, 0, 1, 4, 0, 0, 0, 0, 0, 0, 0, 0, , , , , , , , , , , , ,],
    areaStyle: { opacity: 1, color: 'rgba(2, 112, 223,0.2)' },
    emphasis: {
      focus: 'series'
    }
  },
  {
    name: '昨天',
    smooth: true,
    data: [0, 0, , , 0, 0, 0, 0, 0, 0, 0, 0, , , , , , 0, 5, 1, 0, , , ,],

    areaStyle: { opacity: 1, color: 'rgba(13, 214, 103,0.2)' },
    emphasis: {
      focus: 'series'
    }
  }
]
const weekSeries = [
  {
    name: '上周',
    smooth: true,
    data: [1, 0, 1, , , , , ,],
    areaStyle: { opacity: 1, color: 'rgba(2, 112, 223,0.2)' },
    emphasis: {
      focus: 'series'
    }
  },
  {
    name: '本周',
    smooth: true,
    data: [1, 0, 0, , , 0.6, 0, ,],
    areaStyle: { opacity: 1, color: 'rgba(2, 112, 223,0.2)' },
    emphasis: {
      focus: 'series'
    }
  }
]
const monthSeries = [
  {
    name: '上月',
    smooth: true,
    data: [0, 0, 1, 4, 1, 1, 0, 0, 0, 0, 0, 0, , , , , , , , , , , , , , , , , , ,],
    areaStyle: { opacity: 1, color: 'rgba(2, 112, 223,0.2)' },
    emphasis: {
      focus: 'series'
    }
  },
  {
    name: '本月',
    smooth: true,
    data: [0, 0, 0, 0, , 1, 2, 0.6, 0, 0, 0, 0, , , , , , , , , , , , , , , , , , ,],
    areaStyle: { opacity: 1, color: 'rgba(2, 112, 223,0.2)' },
    emphasis: {
      focus: 'series'
    }
  }
]
const yearSeries = [
  {
    name: '上年',
    smooth: true,
    data: [0, 0, 1, 4, 0, 0, 0, 0, , , , ,],
    areaStyle: { opacity: 1, color: 'rgba(2, 112, 223,0.2)' },
    emphasis: {
      focus: 'series'
    }
  },
  {
    name: '本年',
    smooth: true,
    data: [0, 0, 1, 0, 1, 1.8, 2, 0, , , , ,],
    areaStyle: { opacity: 1, color: 'rgba(2, 112, 223,0.2)' },
    emphasis: {
      focus: 'series'
    }
  }
]
const daysParentMethod = (data) => {
  console.log('data', data)
}
const weekParentMethod = (data) => {
  console.log('data', data)
}
const monthParentMethod = (data) => {
  console.log('data', data)
}
const yearParentMethod = (data) => {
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
.tableBox {
  height: 500px;
}
.listTable {
  background-color: transparent !important;
  min-height: 200px;
  max-height: 400px;
}
</style>
