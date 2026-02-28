<template>
  <div class="">
    <!--筛选条件-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
        <p class="boxTitle p-10px text-16px flex justify-between items-center">基本信息 </p>
        <div class="p-20px bg-[var(--conteng-bg-color)] RadiusButtom">
          <el-row :gutter="20" justify="space-between">
            <el-col :md="12" :lg="8">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备名称：</span>
                <span class="text-14px text-[var(--el-color-info)] mr-10px">
                  {{ eqInfoList.deviceName }}</span
                >
                <ElTag
                  :type="eqInfoList.onlineStatus === true ? 'success' : 'warning'"
                  size="small"
                  >{{ eqInfoList.onlineStatus === true ? '在线' : '离线' }}</ElTag
                >
              </p>
            </el-col>
            <el-col :md="12" :lg="8">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备编码：</span>
                <span class="text-14px text-[var(--el-color-info)]">
                  {{ eqInfoList.deviceCode }}</span
                >
              </p>
            </el-col>
            <el-col :md="12" :lg="8">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备型号：</span>
                <span class="text-14px text-[var(--el-color-info)]">
                  {{ eqInfoList.deviceModel }}</span
                >
              </p>
            </el-col>
            <el-col :md="12" :lg="8">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">SIM 号：</span>
                <span class="text-14px text-[var(--el-color-info)]">{{ eqInfoList.simNo }}</span>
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
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">安装时间：</span>
                <span class="text-14px text-[var(--el-color-info)]">
                  {{ eqInfoList.installTime }}</span
                >
              </p>
            </el-col>
            <el-col :md="12" :lg="8">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属项目：</span>
                <span class="text-14px text-[var(--el-color-info)]">
                  {{ eqInfoList.projectName }}</span
                >
              </p>
            </el-col>
            <el-col :md="12" :lg="8">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属机构：</span>
                <span class="text-14px text-[var(--el-color-info)]">
                  {{ eqInfoList.deptName }}</span
                >
              </p>
            </el-col>
            <el-col :md="12" :lg="8">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属区域：</span>
                <span class="text-14px text-[var(--el-color-info)]">{{
                  eqInfoList.provinceName + eqInfoList.cityName + eqInfoList.districtName
                }}</span>
              </p>
            </el-col>
            <el-col :md="12" :lg="8">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备详细地址：</span>
                <span class="text-14px text-[var(--el-color-info)]"
                  >{{ eqInfoList.addr1 }}{{ eqInfoList.addr2 }}{{ eqInfoList.addr3 }}</span
                >
              </p>
            </el-col>
            <el-col :md="12" :lg="8">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备GPS坐标：</span>
                <span class="text-14px text-[var(--el-color-info)]"
                  >[{{ eqInfoList.gpsAddr }}]</span
                >
              </p>
            </el-col>
            <el-col :md="12" :lg="8">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">备注：</span>
                <span class="text-14px text-[var(--el-color-info)]">{{ eqInfoList.remark }}</span>
              </p>
            </el-col>
          </el-row>
        </div>
      </div>
    </div>
    <!--设备列表-->
    <div class="my-12px text-right">
      <el-button type="primary" size="small" @click="switchOff">一键分闸</el-button>
      <el-button type="primary" size="small" @click="switchOn">一键合闸</el-button>
    </div>
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="policeList"
          element-loading-text="加载中"
          v-loading="loading"
          class="listTable"
          @selection-change="handleSelectionChange"
          :header-cell-style="{
            background: '#292D37  !important'
          }"
          :cell-style="{
            background: '#1F2229 !important'
          }"
          ref="multipleTable"
          v-setTableHei
        >
          <ElTableColumn type="selection" width="40" />
          <ElTableColumn
            prop="lineName"
            label="线路名称"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="nodeNo"
            label="节点号"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          />
          <ElTableColumn
            label="电压(V)"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          >
            <template #default="scope">
              <span>{{ scope.row.data.VOL ? scope.row.data.VOL + 'V' : '--' }}</span>
            </template>
          </ElTableColumn>
          <ElTableColumn
            label="内部温度(℃)"
            header-align="center"
            align="center"
            minWidth="120"
            show-overflow-tooltip
          >
            <template #default="scope">
              <span>{{ scope.row.data.TMP ? scope.row.data.TMP + '℃' : '--' }}</span>
            </template>
          </ElTableColumn>
          <ElTableColumn
            label="下端温度(℃)"
            header-align="center"
            align="center"
            minWidth="120"
            show-overflow-tooltip
          >
            <template #default="scope">
              <span>{{ scope.row.data.TMPN_dw ? scope.row.data.TMPN_dw + '℃' : '--' }}</span>
            </template>
          </ElTableColumn>
          <ElTableColumn
            label="功率因数"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          >
            <template #default="scope">
              <span>{{ scope.row.data.PF ? scope.row.data.PF : '--' }}</span>
            </template>
          </ElTableColumn>
          <ElTableColumn
            label="累计功率(W)"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          >
            <template #default="scope">
              <span>{{ scope.row.data.ENERGE ? scope.row.data.ENERGE + 'W' : '--' }}</span>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="switchStatus"
            label="断路器状态"
            header-align="center"
            align="center"
            minWidth="100"
            show-overflow-tooltip
          >
            <template #default="scope">
              <ElTag :type="scope.row.switchStatus === 1 ? 'success' : 'warning'" size="small">{{
                scope.row.switchStatus === 1 ? '合闸' : '分闸'
              }}</ElTag>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="alarmDesc"
            label="告警描述"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="deviceInfo"
            label="设备描述"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="remark"
            label="备注"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="deviceInfo"
            label="操作记录"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          >
            <template #default="scope">
              <el-button
                type="primary"
                link
                perms="sys:menu:edit"
                size="small"
                @click="handleEditInfo(scope.row)"
                class="editBtn"
              >
                查看
              </el-button>
            </template>
          </ElTableColumn>
          <ElTableColumn
            fixed="right"
            header-align="center"
            align="center"
            width="110"
            label="操作"
          >
            <template #default="scope">
              <el-popconfirm
                width="200"
                :title="scope.row.switchStatus === 1 ? '确认分闸？' : '确认合闸？'"
                @confirm="handleSwitch(scope.row)"
              >
                <template #reference>
                  <el-button
                    :type="scope.row.switchStatus === 1 ? 'warning' : 'primary'"
                    size="small"
                    link
                    @click.stop=""
                    perms="sys:menu:delete"
                    >{{ scope.row.switchStatus === 1 ? '分闸' : '合闸' }}
                  </el-button>
                </template>
              </el-popconfirm>
            </template>
          </ElTableColumn>
          <template #empty>
            <div class="empty-text">
              <img src="@/assets/imgs/noData.png" />
              <p>暂无数据</p>
            </div>
          </template>
        </ElTable>
      </div>
    </div>
    <DialogeditInfo ref="RefEqEdit" :paramData="paramData" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted } from 'vue'
import {
  ElButton,
  ElRow,
  ElCol,
  ElTable,
  ElTag,
  ElTableColumn,
  ElPopconfirm,
  ElMessage,
  ElPagination
} from 'element-plus'
// import { Back } from '@element-plus/icons-vue'
// import {
//   deviceoverLinedetaillApi,
//   deviceoverSwitchonApi,
//   deviceoverSwitchoffApi
// } from '@/api/device'
import DialogeditInfo from '../Dialog/DialogeditInfo.vue'
const loading = ref(false)

// const RefEqInfo = ref(null)
const props = defineProps({
  deviceId: {
    type: Number,
    default: () => 1
  },
  paramData: {
    type: Object,
    default: () => {}
  }
})
const emit = defineEmits(['setview'])
const RefEqEdit = ref(null)
const eqInfoList = reactive({
  deviceId: undefined,
  deviceCode: '',
  projectId: undefined,
  projectName: '',
  deptId: undefined,
  deptName: '',
  deviceName: '',
  deviceModel: '',
  simNo: '',
  addr1: '',
  addr2: '',
  addr3: '',
  gpsAddr: '',
  lineCount: undefined,
  installTime: '',
  remark: '',
  createTime: '',
  provinceName: '',
  cityName: '',
  onlineStatus: true,
  districtName: ''
})
const searchFilters = reactive({
  deviceId: undefined
})
const gateObj = reactive({
  deviceId: undefined,
  deviceNo: '',
  nodeList: []
})
const policeList = ref()
// const totalCount = ref<number>()
let timerId = null
onMounted(() => {
  // console.log(props.deviceId, '==props.deviceId', props.paramData)
  searchFilters.deviceId = props.deviceId
  Object.assign(eqInfoList, props.paramData)
  gateObj.deviceId = eqInfoList.deviceId
  // getInfo()
  getlist()
})

const getlist = async () => {
  loading.value = true
  await deviceoverLinedetaillApi(searchFilters)
    .then((res) => {
      // console.log('res', res)
      // totalCount.value = res.data.totalCount
      policeList.value = res.data
      if (res.data.length > 0) {
        gateObj.deviceNo = res.data[0].deviceNo
      }
      // console.log(policeList.value, '===policeList')
      loading.value = false
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 多选
function handleSelectionChange(val) {
  // console.log(val, '多选结果')
  let arr: Array<number> = []
  val.forEach((item) => {
    arr.push(item.nodeNo)
  })
  arr = new Set(arr)
  gateObj.nodeList = [...arr]
  // console.log(arr, '---', gateObj)
}
//合闸
const switchOn = async () => {
  if (gateObj.nodeList.length < 1) {
    ElMessage.warning('请先选择线路')
    return
  }
  await deviceoverSwitchonApi(gateObj)
    .then((res) => {
      // console.log('res', res)
      ElMessage.success('合闸成功')
      gateObj.nodeList = []
      loading.value = true
      timerId = setTimeout(() => {
        getlist()
      }, 500)
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 分闸
const switchOff = async () => {
  if (gateObj.nodeList.length < 1) {
    ElMessage.warning('请先选择线路')
    return
  }
  await deviceoverSwitchoffApi(gateObj)
    .then((res) => {
      // console.log('res', res)
      ElMessage.success('分闸成功')
      gateObj.nodeList = []
      loading.value = true
      timerId = setTimeout(() => {
        getlist()
      }, 500)
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const handleSwitch = (row) => {
  // console.log(row.switchStatus, '==switchStatus', row.nodeNo)
  gateObj.nodeList.push(row.nodeNo)
  if (row.switchStatus === 1) {
    switchOff()
  } else {
    switchOn()
  }
}
const handleEditInfo = (row) => {
  nextTick(() => {
    RefEqEdit.value.setDialog()
  })
}
onUnmounted(() => {
  if (timerId) {
    clearInterval(timerId)
  }
})
// 查看详情
// const handleInfo = (row) => {
//   console.log(row)
// }
// const handleSizeChange = (val: number) => {
//   searchFilters.pageSize = val
//   // getList()
// }
// const handleCurrentChange = (val: number) => {
//   searchFilters.pageIndex = val
//   // getList()
// }
// defineExpose({})
</script>

<style scoped lang="less"></style>
