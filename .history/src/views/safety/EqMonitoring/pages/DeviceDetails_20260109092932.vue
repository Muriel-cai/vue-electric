<template>
  <div class="">
    <!--筛选条件-->
    <div class="">
      <!--筛选条件-->
      <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
        <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
          <p class="boxTitle p-10px text-16px flex justify-between items-center">基本信息</p>
          <div class="p-20px bg-[var(--conteng-bg-color)] RadiusButtom">
            <el-row :gutter="20">
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备名称(编号)：</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{ eqInfoList.box_name }}({{ eqInfoList.box_code }})</span>
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备编码：</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{ eqInfoList.box_code }}</span>
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备类型:</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{
                    eqInfoList.device_type
                  }}</span>
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备型号：</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{ eqInfoList.model }}</span>
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">线路数：</span>
                  <span class="text-14px text-[var(--el-color-info)]">{{
                    eqInfoList.lineCount
                  }}</span>
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属项目：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.project_code }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">注册来源：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.register_source }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">安装时间：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ formatUtcToChinaTime(eqInfoList.create_time) }}</span
                  >
                </p>
              </el-col>
              <el-col :md="12" :lg="8">
                <p class="mb-16px"
                  ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属区域：</span>
                  <span class="text-14px text-[var(--el-color-info)]">
                    {{ eqInfoList.first_addr + eqInfoList.second_addr + (eqInfoList.third_addr ? eqInfoList.third_addr : '') }}
                  </span>
                </p>
              </el-col>
            </el-row>
          </div>
        </div>
      </div>
      <!--设备列表-->
      <!-- <div class="my-12px">
        <el-button type="primary" size="small" @click="handleEdit(1, null)">新增线路信息</el-button>
      </div> -->
      <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
        <p class="boxTitle p-10px text-16px flex justify-between items-center">
          <span>告警信息 </span>
          <span>
            <el-date-picker
              v-model="searchFilters.range"
              is-range
              arrow-control
              size="small"
              type="daterange"
              range-separator="-"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              style="width: 260px; margin-right: 10px"
            />
          </span>
        </p>
        <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
          <ElTable
            style="width: 100%"
            rowKey="id"
            :data="alarmList"
            element-loading-text="加载中"
            class="listTable"
            :header-cell-style="{
              background: '#28313f !important'
            }"
            :cell-style="{
              background: '#1a202e !important'
            }"
            ref="multipleTable"
            v-setTableHei
          >
            <ElTableColumn
              prop="box_name"
              label="电箱名称"
              header-align="center"
              align="center"
              minWidth="110"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="box_code"
              label="电箱设备号"
              header-align="center"
              align="center"
              minWidth="110"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="alarm_name"
              label="告警名称"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="alarm_desc"
              label="告警描述"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="first_addr"
              label="告警地点"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            >
              <template #default="scope">
                {{ scope.row.first_addr }}{{ scope.row.second_addr }}
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="alarm_time"
              label="告警时间"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            >
              <template #default="scope">
                {{ formatTime(scope.row.alarm_time, 'yyyy-MM-dd HH:mm:ss') }}
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="project_name"
              label="项目名称"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="project_code"
              label="项目编码"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="channel_name"
              label="线路名称"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="channel_addr"
              label="线路地址"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="start_time"
              label="开始时间"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="end_time"
              label="结束时间"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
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
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from 'vue'
import {
  ElButton,
  ElRow,
  ElCol,
  ElTable,
  ElDatePicker,
  ElTableColumn,
  ElPopconfirm,
  ElPagination
} from 'element-plus'
// import { Back } from '@element-plus/icons-vue'
import { getBoxListApi } from '@/api/safety/device'
import { getSpsBoxslApi, getSpsBoxsGetlinesApi } from '@/api/spsBoxs'
import { getAllTypeAlarmApi } from '@/api/safety/allAlarms'
import { extend, pick } from 'lodash-es'
import { DateHelper } from '@/views/safety/DateHelper'
import { formatTime, formatUtcToChinaTime } from '@/utils'
const loading = ref(false)
// const RefEqInfo = ref(null)
const props = defineProps({
  deviceId: {
    type: Number,
    default: () => 1
  },
  boxCode: {
    type: String,
    default: () => ''
  }
})
const emit = defineEmits(['setview'])
const eqInfoList = ref({})
const searchFilters = reactive({
  box_code: '',
  range: '',
  start_time: '',
  end_time: '',
  page: 1,
  page_size: 20
})
const alarmList = ref()
const totalCount = ref<number>()
// const editType = ref()
const editLineType = ref<null | number>()
const editDeviceType = ref()
const paramLineData = reactive({
  deviceId: undefined,
  nodeNo: undefined,
  lineName: '',
  deviceModel: '',
  deviceInfo: '',
  remark: ''
})

onMounted(() => {
  searchFilters.deviceId = props.deviceId
  searchFilters.box_code = props.boxCode
  getInfo()
  const range = DateHelper.getLastThreeMonthsRange()
  searchFilters.start_time = range.start
  searchFilters.end_time = range.end
  getlist()
})
const getInfo = async () => {
  let data = {
    box_code: searchFilters.box_code,
    page: 1,
    page_size: 1
  }
  await getBoxListApi(data)
    .then((res) => {
      eqInfoList.value = res.data?.data?.[0] || {}
      searchFilters.box_code = res.data.code
      getlist()
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 告警信息
const getlist = async (code) => {
  loading.value = true
  await getAllTypeAlarmApi(searchFilters)
    .then((res) => {
      console.log('res.data', res)
      alarmList.value = res.data.data
      loading.value = false
      totalCount.value = res.data.total
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const handleSizeChange = (val: number) => {
  searchFilters.page_size = val
  // getList()
}
const handleCurrentChange = (val: number) => {
  searchFilters.page = val
  // getList()
}
// defineExpose({})
</script>

<style scoped lang="less"></style>
