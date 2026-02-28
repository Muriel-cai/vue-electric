<template>
  <div class="application">
    <!--筛选条件-->
    <div class="relative p-1px mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <el-form ref="form" :model="searchFilters">
          <div class="flex items-center pt-18px">
            <el-form-item class="mr-12px">
              <el-date-picker
                v-model="searchFilters.range"
                type="daterange"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                size="small"
                :default-value="[new Date(2023, 1, 1), new Date(2023, 12, 1)]"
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
    <!--表格树内容栏-->
    <div class="tableBox bg-[var(--conteng-bg-color)] p-20px">
      <div class="">
        <div class="flex justify-between items-center mb-12px">
          <span>电费单价明细</span>
          <el-button size="small" type="primary">导出</el-button>
        </div>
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
            label="#"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="mac"
            label="时段"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="id"
            label="阶梯"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="address"
            label="尖时单价（元）"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="channelTitle"
            label="峰时单价（元）"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="time"
            label="平时单价（元）"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="time"
            label="谷时单价（元）"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
        </ElTable>
      </div>
    </div>
    <div class="tableBox bg-[var(--conteng-bg-color)] p-20px">
      <div class="">
        <div class="flex justify-between items-center mb-12px">
          <span>电费单价明细</span>
          <el-button size="small" type="primary">导出</el-button>
        </div>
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
            label="#"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          />
        </ElTable>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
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
  ElTag
} from 'element-plus'
const policeList = reactive({
  data: [],
  success: true,
  code: '0'
})
const searchFilters = reactive({
  range: ''
})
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
  min-height: 150px;
}
.listTable {
  background-color: transparent !important;
  min-height: 200px;
  max-height: 400px;
}
</style>
