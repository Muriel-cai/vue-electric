<template>
  <div class="p-10px bg-[var(--conteng-bg-color)]">
    <!--设备列表-->
    <div class="mb-12px text-right flex justify-between">
      <span class="text-18px">线路列表</span>
      <span>
        <el-button @click="switchOff">一键分闸</el-button>
        <el-button type="primary" @click="switchOn">一键合闸</el-button>
      </span>
    </div>
    <div class="tableBox mb-12px">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="lineList"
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
            prop="channel_type"
            label="线路类型"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="channel_valid"
            label="线路是否有效"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          />

          <ElTableColumn
            prop="box_code"
            label="电箱编码"
            header-align="center"
            align="center"
            minWidth="120"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="switch_status"
            label="状态"
            header-align="center"
            align="center"
            minWidth="100"
            show-overflow-tooltip
          >
            <template #default="scope">
              <ElTag :type="scope.row.switch_status === 1 ? 'success' : 'warning'" size="small">{{
                scope.row.switch_status === 1 ? '合闸' : '分闸'
              }}</ElTag>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="remote_lock"
            label="锁定状态"
            header-align="center"
            align="center"
            minWidth="100"
            show-overflow-tooltip
          >
            <template #default="scope">
              <ElTag :type="remoteLockMap[scope.row.remote_lock].type" size="small">{{
                remoteLockMap[scope.row.remote_lock].text
              }}</ElTag>
            </template>
          </ElTableColumn>
          <ElTableColumn
            label="电压(V)"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          >
            <template #default="scope">
              <span>{{ scope.row.g_volt ? scope.row.g_volt + 'V' : '--' }}</span>
            </template>
          </ElTableColumn>
          <ElTableColumn
            label="温度(℃)"
            header-align="center"
            align="center"
            minWidth="120"
            show-overflow-tooltip
          >
            <template #default="scope">
              <span>{{ scope.row.g_temp ? scope.row.g_temp + '℃' : '--' }}</span>
            </template>
          </ElTableColumn>
          <ElTableColumn
            label="电流（A）"
            header-align="center"
            align="center"
            minWidth="120"
            show-overflow-tooltip
          >
            <template #default="scope">
              <span>{{ scope.row.g_curr ? scope.row.g_curr + 'A' : '--' }}</span>
            </template>
          </ElTableColumn>
          <ElTableColumn
            label="漏电流(mA)"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          >
            <template #default="scope">
              <span>{{ scope.row.g_ld ? scope.row.g_ld + 'mA' : '--' }}</span>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="power"
            label="总电量"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="gw_code"
            label="网关标识"
            header-align="center"
            align="center"
            minWidth="120"
            show-overflow-tooltip
          />
          <!-- <ElTableColumn label="A相">
          
          </ElTableColumn> -->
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
                :title="scope.row.switch_status === 1 ? '确认分闸？' : '确认合闸？'"
                @confirm="handleSwitch(scope.row)"
              >
                <template #reference>
                  <el-button
                    :type="scope.row.switch_status === 1 ? 'warning' : 'primary'"
                    size="small"
                    link
                    @click.stop=""
                    perms="sys:menu:delete"
                    >{{ scope.row.switch_status === 1 ? '分闸' : '合闸' }}
                  </el-button>
                </template>
              </el-popconfirm>
              <el-button
                size="small"
                link
                @click.stop="handleDelete(scope.row)"
                perms="sys:menu:delete"
                >删除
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
    <DialogLineEdit
      ref="RefLineEdit"
      :deviceId="deviceId"
      :paramData="paramLineData"
      @save="getlist"
      :editType="editLineType"
    />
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
import { getLinelistApi, setLineOpenOrCloseApi } from '@/api/safety/device.ts'
import DialogLineEdit from '../Dialog/dialogLineEdit.vue'
import DialogeditInfo from '../Dialog/DialogeditInfo.vue'
const loading = ref(false)
const remoteLockMap = [
  { type: 'info', text: '不支持' },
  { type: 'danger', text: '未锁' },
  { type: 'success', text: '锁定' }
]
// const RefEqInfo = ref(null)
const props = defineProps({
  deviceId: {
    type: Number,
    default: () => 1
  },
  boxCode: {
    type: String,
    default: () => '' // 测试用例
  },
  gwCode: {
    type: String,
    default: () => ''
  }
})
const RefLineEdit = ref(null)
const emit = defineEmits(['setview'])
const gwCode = ref(props.gwCode)
const gateObj = reactive({
  gw_code: undefined,
  box_code: '',
  node_list: []
})
const lineList = ref()
// const totalCount = ref<number>()
let timerId = null
onMounted(() => {
  console.log(props.boxCode, 'props.boxCode')
  gateObj.box_code = props.boxCode
  gateObj.gw_code = props.gwCode
  // getInfo()
  getlist()
})
const getlist = async () => {
  loading.value = true
  await getLinelistApi({ box_code: props.boxCode })
    .then((res) => {
      // console.log('res', res)
      // totalCount.value = res.data.totalCount
      lineList.value = res.data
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
  gateObj.node_list = [...arr]
  // console.log(arr, '---', gateObj)
}
//合闸
const switchOn = async () => {
  if (gateObj.node_list.length < 1) {
    ElMessage.warning('请先选择线路')
    return
  }
  await deviceoverSwitchonApi(gateObj)
    .then((res) => {
      // console.log('res', res)
      ElMessage.success('合闸成功')
      gateObj.node_list = []
      loading.value = true
      timerId = setTimeout(() => {
        getlist()
      }, 500)
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const handleDelete = async (row) => {
  // await deleteLineApi({ nodeNo: row.nodeNo })
  //   .then((res) => {
  //     // console.log('res', res)
  //     ElMessage.success('删除成功')
  //     loading.value = true
  //     timerId = setTimeout(() => {
  //       getlist()
  //     }, 500)
  //   })
  //   .catch((err) => {
  //     console.log(err, 'err')
  //   })
}
// 分闸
const switchOff = async () => {
  if (gateObj.node_list.length < 1) {
    ElMessage.warning('请先选择线路')
    return
  }
  await deviceoverSwitchoffApi(gateObj)
    .then((res) => {
      // console.log('res', res)
      ElMessage.success('分闸成功')
      gateObj.node_list = []
      loading.value = true
      timerId = setTimeout(() => {
        getlist()
      }, 500)
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const handleSwitch = async (row) => {
  console.log(row, '==switchStatus----------')
  gateObj.node_list = []
  gateObj.node_list.push(row.channel_addr)
  if (row.switch_status === 1) {
    // switchOff()
    gateObj.op_code = 0
  } else {
    gateObj.op_code = 1
    // switchOn()
  }
  await setLineOpenOrCloseApi(gateObj)
    .then((res) => {
      // console.log('res', res)
      ElMessage.success(gateObj.op_code === 0 ? '分闸成功' : '合闸成功')
      gateObj.node_list = []
      loading.value = true
      timerId = setTimeout(() => {
        getlist()
      }, 3000)
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
onUnmounted(() => {
  if (timerId) {
    clearInterval(timerId)
  }
})
</script>

<style scoped lang="less"></style>
