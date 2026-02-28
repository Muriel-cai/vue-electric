<template>
  <div class="p-10px bg-[var(--conteng-bg-color)]">
    <!--设备列表-->
    <div class="mb-12px text-right flex justify-between">
      <span class="text-18px">线路列表</span>
      <span>
        <el-button :disabled="isBatchLoading" @click="switchBatch(0)">一键分闸</el-button>
        <el-button :disabled="isBatchLoading" type="primary" @click="switchBatch(1)"
          >一键合闸</el-button
        >
        <el-button type="primary" @click="getlist" class="ml-12px">
          <i class="iconfont icon-a-15-01"></i>
        </el-button>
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
            minWidth="180"
          >
            <template #default="scope">
              <div v-if="scope.row.isEditing === true" class="edit-row">
                <el-input
                  v-model="scope.row.channel_name"
                  ref="editInput"
                  size="small"
                  @keyup.enter="handleSave(scope.row)"
                  placeholder="请输入线路名称"
                />
                <!-- <el-button size="mini" @click="handleCancel(scope.row)">取消</el-button> -->
              </div>
              <!-- 非编辑状态：显示文本 + 编辑按钮 -->
              <div v-else class="view-row">{{ scope.row.channel_name }}</div>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="model_name"
            label="型号名称"
            header-align="center"
            align="center"
            minWidth="180"
            show-overflow-tooltip
          >
            <template #default="scope">
              <div v-if="scope.row.isEditing === true" class="edit-row">
                <el-input
                  v-model="scope.row.model_name"
                  ref="editInput"
                  size="small"
                  @keyup.enter="handleSave(scope.row)"
                  placeholder="请输入型号名称"
                />
                <!-- <el-button size="mini" @click="handleCancel(scope.row)">取消</el-button> -->
              </div>
              <!-- 非编辑状态：显示文本 + 编辑按钮 -->
              <div v-else class="view-row">{{ scope.row.model_name }}</div>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="channel_addr"
            label="线路地址"
            header-align="center"
            align="center"
            minWidth="150"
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
            width="160"
            label="操作"
          >
            <template #default="scope">
              <el-button
                size="small"
                type="primary"
                link
                @click.stop="handleEdit(scope.row)"
                perms="sys:menu:edit"
                v-if="!scope.row.isEditing"
                >编辑
              </el-button>
              <span class="editBtn" v-else>
                <el-popconfirm title="确定修改并保存?">
                  <template #reference>
                    <el-tooltip
                      class="box-item"
                      effect="dark"
                      content="保存修改"
                      placement="top-start"
                    >
                      <i
                        class="iconfont icon-duigou text-[var(--el-color-primary)]"
                        @click="handleSave(scope.row)"
                      ></i>
                    </el-tooltip>
                  </template>
                </el-popconfirm>

                <el-tooltip class="box-item" effect="dark" content="取消修改" placement="top-start">
                  <i
                    class="iconfont icon-guanbi text-[var(--el-color-danger)]"
                    @click="handleCancel(scope.row)"
                  ></i>
                </el-tooltip>
              </span>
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
              <el-popconfirm
                width="200"
                title="确认删除吗这条线路吗？"
                @confirm="handleDelete(scope.row.id)"
              >
                <template #reference>
                  <el-button size="small" link @click.stop="" perms="sys:menu:delete"
                    >删除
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
    <DialogLineEdit
      ref="RefLineEdit"
      :deviceId="deviceId"
      :paramData="paramLineData"
      @save="getlist"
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
  ElInput,
  ElTableColumn,
  ElPopconfirm,
  ElMessage,
  ElTooltip,
  ElPagination
} from 'element-plus'
// import { Back } from '@element-plus/icons-vue'
// import {
//   deviceoverLinedetaillApi,
//   deviceoverSwitchonApi,
//   deviceoverSwitchoffApi
// } from '@/api/device'
import {
  getLinelistApi,
  setLineOpenOrCloseApi,
  updateLineNameAndModelApi
} from '@/api/safety/device.ts'
import { delDeviceApi } from '@/api/spsDevices'
import DialogLineEdit from '../Dialog/dialogLineEdit.vue'
import DialogeditInfo from '../Dialog/DialogeditInfo.vue'
const loading = ref(false)
const remoteLockMap = [
  { type: 'info', text: '不支持' },
  { type: 'danger', text: '未锁' },
  { type: 'success', text: '锁定' }
]
const isBatchLoading = ref(false)
const editLineType = ref()
const editInput = ref()
const paramLineData = reactive({})
const batchTimerIds = ref<number[]>([])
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
  getlist()
})
const getlist = async () => {
  loading.value = true
  await getLinelistApi({ box_code: props.boxCode })
    .then((res) => {
      lineList.value = res.data
      lineList.value = res.data.map((item) => ({
        ...item, // 解构保留原有字段
        isEditing: false, // 初始化编辑状态为false
        oldModelName: item.model_name || '', // 缓存原始的model_name值
        oldChannelName: item.channel_name || ''
      }))
      console.log(lineList.value, 'lineList.value')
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
    arr.push(item.channel_addr)
  })
  arr = new Set(arr)
  gateObj.node_list = [...arr]
  // console.log(arr, '---', gateObj)
}
const switchBatch = async (type: number) => {
  const { node_list } = gateObj
  // 校验：无选中节点时提示
  if (node_list.length < 1) {
    ElMessage.warning('请先选择线路')
    return
  }
  isBatchLoading.value = true
  ElMessage.info(`开始分批执行，共${node_list.length}个节点`)
  // 清空历史定时器（防止重复执行）
  batchTimerIds.value.forEach((id) => clearTimeout(id))
  batchTimerIds.value = []

  // 4. 拆分node_list为单元素数组（每次执行1个节点）
  const batchNodes = node_list.map((node) => [node]) // 如 [1,2,3] → [[1],[2],[3]]

  // 5. 按1000ms间隔依次执行每个节点的接口请求
  batchNodes.forEach((singleNode, index) => {
    const timerId = setTimeout(async () => {
      try {
        // 每次请求仅传当前单个节点
        const batchGateObj = {
          ...gateObj,
          node_list: singleNode, // 单个节点数组
          op_code: type
        }
        // 执行接口请求
        const res = await setLineOpenOrCloseApi(batchGateObj)
        if (res.code === 200) {
          ElMessage.success(
            `第${index + 1}个节点${type === 0 ? '分闸' : '合闸'}成功（节点：${singleNode[0]}）`
          )
        }

        // 6. 最后一个节点执行完后：刷新列表、重置状态
        if (index === batchNodes.length - 1) {
          ElMessage.success(`所有${node_list.length}个节点执行完成！`)
          // 延迟300ms刷新列表（等待后端数据同步）
          timerId = setTimeout(() => {
            getlist()
            // 重置状态
            gateObj.node_list = []
            isBatchLoading.value = false
          }, 300)
        }
      } catch (err) {
        ElMessage.error(`第${index + 1}个节点执行失败（节点：${singleNode[0]}）：${err.message}`)
        // 失败后仍继续执行下一个节点，也可根据需求中断
        if (index === batchNodes.length - 1) {
          isBatchLoading.value = false
        }
      }
    }, index * 2200) // 间隔1000ms：第1个0ms执行，第2个1000ms，第3个2000ms...

    // 存储定时器ID，用于后续清除
    batchTimerIds.value.push(timerId)
  })
}
const handleSwitch = async (row) => {
  // 清空分批定时器（防止与一键操作冲突）
  batchTimerIds.value.forEach((id) => clearTimeout(id))
  batchTimerIds.value = []
  gateObj.node_list = [row.channel_addr] // 单个节点
  gateObj.op_code = row.switch_status === 1 ? 0 : 1 // 反向操作
  await setLineOpenOrCloseApi(gateObj)
    .then((res) => {
      // console.log('res', res)
      ElMessage.success(gateObj.op_code === 0 ? '分闸成功' : '合闸成功')
      gateObj.node_list = []
      loading.value = true
      timerId = setTimeout(() => {
        getlist()
      }, 2000)
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 删除
const handleDelete = async (id) => {
  // console.log(id, 'row')
  await delDeviceApi({ id: id })
    .then((res) => {
      ElMessage.success('删除成功')
      getlist()
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 编辑
const handleEdit = (row) => {
  console.log(row, '===编辑')
  row.isEditing = true
  nextTick(() => {
    editInput.value?.focus()
  })
}
// 取消编辑
const handleCancel = (row) => {
  row.channel_name = row.channel_name
  row.model_name = row.oldModelName
  row.isEditing = false
}
// 保存修改
const handleSave = async (row) => {
  console.log(row, 'row')
  await updateLineNameAndModelApi({
    box_code: row.box_code,
    channel_addr: row.channel_addr,
    line_name: row.channel_name,
    model_name: row.model_name
  })
    .then((res) => {
      ElMessage.success('修改成功')
      // getlist()
      row.isEditing = false
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
onUnmounted(() => {
  if (timerId) clearTimeout(timerId)
  // 清除所有分批定时器
  batchTimerIds.value.forEach((id) => clearTimeout(id))
})
</script>

<style scoped lang="less">
.editBtn {
  display: inline-block;
  position: relative;
  i {
    display: inline-block;
    margin: 0 3px;
    cursor: pointer;
  }
}
</style>
