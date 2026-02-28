<template>
  <div class="">
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-input
                  v-model="searchFilters.systemModule"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入系统模块"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-date-picker
                  v-model="searchFilters.time"
                  is-range
                  arrow-control
                  type="daterange"
                  range-separator="-"
                  start-placeholder="绑定开始时间"
                  end-placeholder="绑定结束时间"
                  style="width: 260px; margin-right: 10px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置 </el-button>
              </el-form-item>
            </dd>
          </dl>
        </el-form>
      </div>
    </div>
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="waringList"
          element-loading-text="加载中"
          v-loading="loading"
          class="listTable"
          :header-cell-style="{
            background: '#292D37  !important'
          }"
          :cell-style="{
            background: '#1F2229 !important'
          }"
          ref="multipleTable"
          v-setTableHei
        >
          <ElTableColumn
            prop="code"
            label="ID"
            header-align="center"
            align="center"
            minWidth="50"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="num"
            label="操作账号"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="code"
            label="操作时间"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="name"
            label="系统模块"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="num"
            label="操作内容"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="num"
            label="操作IP"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <template #empty>
            <div class="empty-text">
              <img src="@/assets/imgs/noData.png" />
              <p>暂无数据</p>
            </div>
          </template>
        </ElTable>
      </div>
    </div>
    <div class="mb-10px mt-15px flex justify-end paginationBox">
      <ElPagination
        v-model:current-page="searchFilters.page"
        v-model:page-size="searchFilters.page_size"
        :page-sizes="[10, 20, 100, 200, 500, 1000]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="totalCount"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElButton,
  ElDatePicker,
  ElIcon,
  ElTable,
  ElTableColumn,
  ElPagination
} from 'element-plus'

const loading = ref(false)
const editLineType = ref<null | number>()
const searchFilters = reactive({
  systemModule: '',
  time: '',
  startTime: '',
  endTime: '',
  pageIndex: 1,
  pageSize: 20
})
const listTable = ref()
const totalCount = ref()

onMounted(() => {
  // getlist()
  // totalCount.value = listTable.length
  // const start = new Date();
  // searchFilters.endTime = new Date();
  // searchFilters.startTime = start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
  // picker.$emit('pick', [start, end]);
})

const getList = async () => {
  loading.value = true
}
const getTime = async () => {
  loading.value = true
}

onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less"></style>
