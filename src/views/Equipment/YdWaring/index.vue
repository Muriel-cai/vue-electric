<template>
  <div class="">
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-input
                  size="small"
                  v-model="searchFilters.deviceName"
                  clearable
                  @keyup.enter="search"
                  placeholder="设备名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.lineName"
                  clearable
                  @keyup.enter="search"
                  placeholder="线路名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.type"
                  clearable
                  @keyup.enter="search"
                  placeholder="告警类型"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-date-picker
                  v-model="searchFilters.time"
                  type="date"
                  placeholder="告警时间"
                  value-format="YYYY-MM-DD"
                  format="YYYY-MM-DD"
                  size="small"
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
    <!--设备列表-->
    <div class="my-12px text-right">
      <!-- <el-button type="primary" size="small" @click="waringSeting">预警设置</el-button> -->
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
            label="设备编码"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="name"
            label="线路名称"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="lineNo"
            label="节点号"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="type"
            label="告警类型"
            header-align="center"
            align="center"
            minWidth="100"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="desc"
            label="告警描述"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />

          <ElTableColumn
            prop="time"
            label="告警时间"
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
  ElTable,
  ElTableColumn,
  ElDatePicker,
  ElPagination
} from 'element-plus'

const loading = ref(false)

// const props = defineProps({})
const emit = defineEmits(['setview'])
const searchFilters = reactive({
  deviceName: '',
  lineName: '',
  type: '',
  time: '',
  page: 1,
  page_size: 20
})
const waringList = reactive([
  {
    code: '4445454241254',
    lineNo: '1',
    name: '线路1',
    type: '过压预警',
    desc: '过压预警',
    time: '2024-10-05'
  },
  {
    code: '4445455442265',
    lineNo: '12',
    name: '线路11',
    type: '分闸警示',
    desc: '分闸警示',
    time: '2024-10-05'
  }
])

const totalCount = ref<number>()

onMounted(() => {
  // getlist()
  totalCount.value = waringList.length
})

const getlist = async () => {
  loading.value = true
  // await deviceoverLinedetaillApi(searchFilters)
  //   .then((res) => {

  //     loading.value = false
  //   })
  //   .catch((err) => {
  //     console.log(err, 'err')
  //   })
}
// 预警设置
// function waringSeting() {}
function handleSizeChange() {}
function handleCurrentChange() {}
onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less"></style>
