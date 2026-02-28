<template>
  <div class="">
    <el-row :gutter="12">
      <el-col :sm="5" :md="5" :lg="4" :xl="3">
        <div class="relative p-10px bg-[var(--conteng-bg-color)] leftBox">
          <p class="mb-20px"> 线路列表</p>
          <div v-if="policeList && policeList.length > 0">
            <div class="pl-10px" v-for="(item, index) in policeList" :key="index">
              <p
                class="text-14px mb-10px cursor-pointer"
                :style="{
                  color:
                    item.lineId == searchFilters.lineId
                      ? 'var(--el-color-primary)'
                      : 'var(--el-color-info)'
                }"
                @click="checkLine(item.lineId)"
                >{{ item.lineName }}
              </p>
            </div>
          </div>
          <div v-else>
            <p class="text-14px text-[var(--el-color-info)]">暂无线路数据</p>
          </div>
        </div>
      </el-col>
      <el-col :sm="19" :md="19" :lg="20" :xl="21">
        <div>
          <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
            <div class="boxTitle p-10px text-16px flex justify-between items-center"
              >阈值配置
              <p>
                <el-button type="primary" size="small" plain @click="alarmEdit()"
                  >报警使能配置</el-button
                >
                <el-button type="primary" size="small" plain @click="tripEdit"
                  >脱扣使能配置</el-button
                ><el-button type="primary" size="small" plain @click="sensorEdit"
                  >传感器使能配置</el-button
                ></p
              >
            </div>
          </div>
          <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
            <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
              <ElTable
                style="width: 100%"
                rowKey="id"
                :data="thresholdList"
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
              >
                <ElTableColumn
                  prop="name"
                  label="参数类型"
                  header-align="center"
                  align="center"
                  width="100"
                >
                  <template #default="scope">
                    <span class="text-[var(--el-color-white)]"> {{ scope.row.name }}</span>
                  </template>
                </ElTableColumn>
                <ElTableColumn prop="upAlarm" label="上限告警" header-align="center" align="center">
                  <template #default="scope">
                    <el-input
                      size="small"
                      v-if="editType === scope.row.type"
                      v-model="scope.row.upAlarm"
                      class="input-with-btn"
                    >
                      <template #append><span class="cursor-pointer">写入默认参数</span> </template>
                    </el-input>
                    <span v-else>
                      {{ scope.row.upAlarm ? scope.row.upAlarm + unit[scope.row.type] : '-' }}</span
                    >
                  </template>
                </ElTableColumn>
                <ElTableColumn
                  prop="lowAlarm"
                  label="下限告警"
                  header-align="center"
                  align="center"
                >
                  <template #default="scope">
                    <el-input
                      size="small"
                      v-if="editType === scope.row.type"
                      v-model="scope.row.lowAlarm"
                      placeholder="点击修改参数"
                    />
                    <span v-else>
                      {{ scope.row.lowAlarm ? scope.row.lowAlarm + unit[scope.row.type] : '-' }}
                    </span>
                  </template>
                </ElTableColumn>
                <ElTableColumn
                  prop="upWarning"
                  label="上限预警"
                  header-align="center"
                  align="center"
                >
                  <template #default="scope">
                    <el-input
                      size="small"
                      v-if="editType === scope.row.type"
                      v-model="scope.row.upWarning"
                      placeholder="点击修改参数"
                      width="100"
                    />
                    <span v-else>
                      {{
                        scope.row.upWarning ? scope.row.upWarning + unit[scope.row.type] : '-'
                      }}</span
                    >
                  </template>
                </ElTableColumn>
                <ElTableColumn
                  prop="lowWaring"
                  label="下限预警"
                  header-align="center"
                  align="center"
                >
                  <template #default="scope">
                    <el-input
                      size="small"
                      v-if="editType === scope.row.type"
                      v-model="scope.row.lowWaring"
                      placeholder="点击修改参数"
                    />
                    <span v-else>
                      {{
                        scope.row.lowWaring ? scope.row.lowWaring + unit[scope.row.type] : '-'
                      }}</span
                    >
                  </template>
                </ElTableColumn>
                <ElTableColumn
                  fixed="right"
                  header-align="center"
                  align="center"
                  width="125"
                  label="操作"
                >
                  <template #default="scope">
                    <el-button
                      type="primary"
                      link
                      perms="sys:menu:edit"
                      v-if="isEdit === false"
                      size="small"
                      @click="handleEdit(scope.row.type)"
                      class="editBtn"
                    >
                      阈值配置
                    </el-button>
                    <div v-else-if="editType === scope.row.type">
                      <el-button
                        type="primary"
                        link
                        perms="sys:menu:edit"
                        size="small"
                        @click="save(scope.row)"
                        class="editBtn"
                      >
                        保存
                      </el-button>
                      <el-button
                        type="danger"
                        link
                        size="small"
                        @click="cancle(scope.row)"
                        class="editBtn"
                      >
                        取消
                      </el-button>
                    </div>
                    <el-button
                      type="primary"
                      link
                      perms="sys:menu:edit"
                      v-else
                      size="small"
                      @click="handleEdit(scope.row.type)"
                      class="editBtn"
                    >
                      阈值配置
                    </el-button>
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
        </div>
      </el-col>
    </el-row>
    <DialogConfig
      ref="RefDialogConfig"
      :paramData="eqInfoList"
      :editType="editDeviceType"
      @save="getInfo"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, defineProps, nextTick, onUnmounted } from 'vue'
import { ElInput, ElTable, ElTableColumn, ElRow, ElCol, ElButton } from 'element-plus'
// import { deviceoverLinedetaillApi } from '@/api/device'
import DialogConfig from '../Dialog/DialogConfig.vue'
import { formatTime } from '@/utils'
const props = defineProps({
  deviceId: {
    type: Number,
    default: () => 1
  }
})
const searchFilters = reactive({
  deviceId: undefined, //设备ID
  lineId: undefined, //线路ID
  trendDate: formatTime(new Date(), 'yyyy-MM-dd') //查询日期 格式YYYY-MM-DD
})
const loading = ref(false)
const deviceIds = ref()
const editType = ref()
const isEdit = ref(false)
const RefDialogConfig = ref(null)
const policeList = ref()
let unit = {
  voltage: 'V',
  temp: '℃',
  electric: 'A',
  leakage: 'mA'
}
const thresholdList = reactive([
  {
    name: '电压',
    type: 'voltage',
    upAlarm: 240.0,
    lowAlarm: 0,
    upWarning: 0,
    lowWaring: 0
  },
  {
    name: '温度',
    type: 'temp',
    upAlarm: 0,
    lowAlarm: 0,
    upWarning: 0,
    lowWaring: 0
  },
  {
    name: '电流',
    type: 'electric',
    upAlarm: 0,
    lowAlarm: 0,
    upWarning: 0,
    lowWaring: 0
  },
  {
    name: '漏电流',
    type: 'leakage',
    upAlarm: 0,
    lowAlarm: 0,
    upWarning: 0,
    lowWaring: 0
  }
])

onMounted(() => {
  deviceIds.value = props.deviceId
  // getlist()
})
// 获取线路信息
const getlist = async () => {
  loading.value = true
  await deviceoverLinedetaillApi({ deviceId: deviceIds.value })
    .then((res) => {
      // console.log('res8888', res)
      // totalCount.value = res.data.totalCount
      policeList.value = res.data
      // console.log(policeList.value, '===policeList')
      loading.value = false
      searchFilters.deviceId = deviceIds.value
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 获取线路24小时数据
const handleEdit = async (type) => {
  editType.value = type
  isEdit.value = true
}
const checkLine = (id) => {
  searchFilters.lineId = id
}
// 保存
const save = (row) => {
  console.log(row, '单行数据')
  isEdit.value = false
  editType.value = null
}
// 取消
const cancle = () => {
  isEdit.value = false
  editType.value = null
}
// 警情配置 ---
const alarmEdit = () => {
  nextTick(() => {
    RefDialogConfig.value.setDialog()
  })
}
// 脱扣使能配置
const tripEdit = () => {
  nextTick(() => {})
}
// 传感器使能配置
const sensorEdit = () => {
  nextTick(() => {})
}
/**
 */
onUnmounted(() => {})
</script>

<style lang="less" scoped>
.leftBox {
  height: calc(100vh - 240px);
}
// .input-with-btn .el-input-group__prepend {
//   background-color: pink; //var(--el-fill-color-blank)
//   font-size: 24px; //
//   font-family: ''; //微软雅黑--
// }
</style>
