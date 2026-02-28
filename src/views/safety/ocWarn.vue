<template>
  <div class="application">
    <!--分合闸警示-->
    <!--筛选条件-->
    <div class="relative pl-18px p-1px mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <el-form ref="form" :model="searchFilters">
          <div class="flex items-center flex-wrap pt-18px">
            <el-form-item class="mr-12px">
              <el-select
                v-model="searchFilters.project_code"
                clearable
                filterable
                style="width: 160px"
                placeholder="请选择项目"
                @change="getBox"
              >
                <el-option
                  v-for="item in projectOption"
                  :key="item.code"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-select
                v-model="searchFilters.box_code"
                clearable
                filterable
                style="width: 160px"
                placeholder="请选择电箱"
                @change="getChannel"
              >
                <el-option
                  v-for="item in boxOption"
                  :key="item.code"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-select
                v-model="searchFilters.channel_addr"
                clearable
                filterable
                style="width: 160px"
                placeholder="请选择线路号"
              >
                <el-option
                  v-for="item in channelOption"
                  :key="item.code"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-date-picker
                v-model="searchFilters.range"
                type="daterange"
                value-format="YYYY-MM-DD"
                range-separator="至"
                :start-placeholder="rangeNum > 0 ? '开始日期' : searchFilters.startDate"
                :end-placeholder="rangeNum > 0 ? '结束日期' : searchFilters.endDate"
                :default-value="[new Date(2023, 1, 1), new Date(2023, 12, 1)]"
                style="width: 250px"
                @change="changeDate"
              />
            </el-form-item>
            <el-form-item label="" class="mr-12px">
              <el-input
                v-model="searchFilters.No"
                clearable
                @keyup.enter="search"
                placeholder="请输入设备号"
                style="width: 132px"
              />
            </el-form-item>
            <el-form-item class="mr-12px">
              <el-button type="primary" @click="search">查询</el-button>
              <el-button @click="reset">重置 </el-button>
            </el-form-item>
          </div>
        </el-form>
      </div>
    </div>
    <!--表格树内容栏-->
    <div class="tableBox bg-[var(--conteng-bg-color)]">
      <div class="">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="policeList"
          element-loading-text="加载中"
          class="listTable"
          :header-cell-style="{
            background: '#28313f !important'
          }"
          :cell-style="{
            background: '#1a202e !important'
          }"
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
            prop="project_name"
            label="项目名称"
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
          >
            <template #default="scope">
              {{ scope.row.first_addr }}
              {{ scope.row.second_addr }}
              {{ scope.row.third_addr }}
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="alarm_name"
            label="告警名称"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="alarm_time"
            label="告警时间"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          >
            <template #default="scope">
              {{ formatUtcTime(scope.row.alarm_time, 'yyyy-MM-dd HH:mm:ss') }}
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="alarm_desc"
            label="告警描述"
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

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import lineChart from './Components/lineChart.vue'
import { getOpenCloseAlarmApi } from '@/api/safety/allAlarms'
import { formatTime, formatUtcTime } from '@/utils'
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
  ElPagination,
  ElTag
} from 'element-plus'
import { getProjectListApi } from '@/api/project'
import { getSpsBoxsListApi, getSpsBoxsGetlinesApi } from '@/api/spsBoxs'
// import { ALERT_TYPE, getAlertNameByCode } from '@/utils/alarmType'
// import { getDeviceListApi } from '@/api/spsDevices'
const policeList = ref()
const projectOption = ref()
const boxOption = ref()
const channelOption = ref()
const totalCount = ref(0)
const searchFilters = reactive({
  channel_addr: '', //线路号
  box_code: '',
  project_code: '',
  start_time: '',
  end_time: '',
  range: [],
  page: 1,
  page_size: 20
})
onMounted(() => {
  const end = new Date()
  const start = new Date()
  start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
  searchFilters.end_time = formatTime(end.getTime(), 'yyyy-MM-dd')
  searchFilters.start_time = formatTime(end.getTime() - 3600 * 1000 * 24 * 30, 'yyyy-MM-dd')
  searchFilters.range = [searchFilters.start_time, searchFilters.end_time]
  // defaultTime.value = [searchFilters.start_time, searchFilters.end_time]
  console.log(searchFilters, '===defaultTime.value')
  getProject()
  // getBox()
  // getChannel()
  getlist()
})
const getlist = async () => {
  const res = await getOpenCloseAlarmApi(searchFilters)
  if (res.code === 200) {
    policeList.value = res.data.data
    totalCount.value = res.data.total
    console.log(res.data, '===res.data')
  }
}
const getProject = () => {
  getProjectListApi({}).then((res) => {
    console.log(res.data.data, 'res---getProject')
    projectOption.value = res.data.data
  })
}
const getBox = () => {
  if (searchFilters.project_code == '' || searchFilters.project_code == null) {
    searchFilters.box_code = ''
    boxOption.value = []
    searchFilters.channel_addr = ''
    channelOption.value = []
    return
  }
  getSpsBoxsListApi({
    project_code: searchFilters.project_code,
    szie: 1000,
    page_size: 1
  }).then((res) => {
    console.log(res, 'res---getProject')
    boxOption.value = res.data.data
  })
}
const getChannel = () => {
  if (searchFilters.box_code == '' || searchFilters.box_code == null) {
    searchFilters.channel_addr = ''
    channelOption.value = []
    return
  }
  getSpsBoxsGetlinesApi({ box_code: searchFilters.box_code }).then((res) => {
    console.log(res, 'res---getChannel')
    channelOption.value = res.data
  })
}
const changeDate = (val) => {
  console.log(val, 'val---changeDate')
  if (val.length > 0) {
    searchFilters.start_time = val[0]
    searchFilters.end_time = val[1]
  }
}
const search = async () => {
  searchFilters.page = 1
  getlist()
}
const reset = () => {
  searchFilters.channel_addr = ''
  channelOption.value = []
  searchFilters.box_code = ''
  boxOption.value = []
  searchFilters.project_code = ''
  projectOption.value = []
}
const handleSizeChange = (val) => {
  searchFilters.page_size = val
  getlist()
}
const handleCurrentChange = (val) => {
  searchFilters.page = val
  getlist()
}
</script>

<style lang="less" scoped>
.listTable {
  background-color: transparent !important;
  min-height: 200px;
}
</style>
