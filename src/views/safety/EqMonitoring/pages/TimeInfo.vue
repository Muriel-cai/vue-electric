<template>
  <div class="">
    <div style="margin-bottom: 12px">
      <el-button type="primary" @click="handleAdd()">新增</el-button>
      <el-button type="primary" @click="replaceTimer">更新</el-button>
      <el-button type="primary" @click="getTimeList">刷新</el-button>
    </div>
    <div class="tableBox mb-12px">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="timeList"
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
          <!-- <ElTableColumn type="selection" width="40" /> -->
          <ElTableColumn
            prop="exe_time"
            label="执行时间"
            header-align="center"
            align="center"
            minWidth="100"
          />
          <ElTableColumn
            prop="repeatArr"
            label="执行日期"
            header-align="center"
            align="center"
            minWidth="120"
          >
            <template #default="scope">
              <span class="weekSpan" v-for="(item, index) in scope.row.repeatArr" :key="item">
                {{ item }}
                <span v-if="index < scope.row.repeatArr.length - 1">, </span>
              </span>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="node_list"
            label="节点列表"
            header-align="center"
            align="center"
            minWidth="180"
          />
          <ElTableColumn
            prop="op_code"
            label="操作动作"
            header-align="center"
            align="center"
            minWidth="100"
          >
            <template #default="scope">
              <el-tag :type="scope.row.op_code == '1' ? 'success' : 'warning'" size="small">{{
                scope.row.op_code == '1' ? '合闸' : '开闸'
              }}</el-tag>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="valid_flag"
            label="是否有效"
            header-align="center"
            align="center"
            minWidth="100"
          >
            <template #default="scope">
              <el-tag :type="scope.row.valid_flag === 1 ? 'success' : 'danger'" size="small">{{
                scope.row.valid_flag === 1 ? '有效' : '无效'
              }}</el-tag>
            </template>
          </ElTableColumn>
          <ElTableColumn
            fixed="right"
            header-align="center"
            align="center"
            width="120"
            label="操作"
          >
            <template #default="scope">
              <ElButton
                link
                size="small"
                type="primary"
                perms="sys:menu:edit"
                @click="handleEdit(scope.row)"
                >编辑</ElButton
              >
              <el-popconfirm
                width="200"
                title="删除此定时任务，是否继续？"
                @confirm="deleteTimer(scope.row.cid)"
              >
                <template #reference>
                  <el-button type="primary" size="small" link perms="sys:menu:delete"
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
    <DrawerEdit
      ref="editDrawerRef"
      :paramData="paramData"
      @save="getTimeList"
      :editType="editType"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, defineProps, nextTick, onUnmounted, watch } from 'vue'
import {
  ElButton,
  ElIcon,
  ElTable,
  ElTableColumn,
  ElPopconfirm,
  ElMessage,
  ElTag
} from 'element-plus'
import {
  getBoxListApi,
  getTimerListApi,
  deleteTimerApi,
  replaceTimerApi
} from '@/api/safety/device'
import { formatTime } from '@/utils'
import DrawerEdit from '../Drawer/editTimer.vue'
import { extend, pick } from 'lodash-es'
const props = defineProps({
  gwCode: {
    type: String,
    default: () => ''
  },
  boxCode: {
    type: String,
    default: () => ''
  }
})
const paramData = reactive({
  box_code: props.boxCode,
  gw_code: props.gwCode,
  cid: '',
  repeat: '',
  exe_time: '',
  last_exe_time: '',
  node_list: [],
  op_code: '',
  valid_flag: ''
})
const searchFilters = reactive({
  box_code: '' //电箱code
})
const editType = ref('add')
const dataList = ref()
const timeList = ref([])
const loading = ref(false)
const editDrawerRef = ref<DialogEdit>()
const gwCode = ref(props.gwCode)
onMounted(() => {
  searchFilters.box_code = props.boxCode
  getTimeList()
})
/**获取电箱定时任务列表 */
const getTimeList = async () => {
  loading.value = true
  await getTimerListApi(searchFilters)
    .then((res) => {
      res.data.forEach((item) => {
        if (item.repeat && typeof item.repeat === 'string' && item.repeat.length === 8) {
          item.repeatArr = parseSpecialWeekStr(item.repeat)
        } else {
          item.repeatArr = { valid: false, enableWeeks: [], message: 'repeat格式错误' }
        }
      })
      console.log(res.data, 'res.data')
      timeList.value = res.data
      loading.value = false
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const handleAdd = () => {
  editType.value = 'add'
  // editDrawerRef.value?.show()
  nextTick(() => {
    editDrawerRef.value?.setDialog()
  })
}
const handleEdit = (row) => {
  editType.value = 'edit'
  row.cid = Number(row.cid)
  row.op_code = Number(row.op_code)
  row.repeatNum = row.repeat.slice(1)
  row.nodeList = row.node_list.split(',')
  console.log(row.repeat, 'row.repeat')
  extend(
    paramData, // 目标对象：要赋值的线路编辑参数
    pick(
      row, // 源对象：设备基础信息（如设备ID、设备编码）
      'cid',
      'repeat',
      'exe_time',
      'last_exe_time',
      'op_code',
      'repeatNum',
      'nodeList'
    )
  )
  console.log(paramData, '===dkslkdsld')
  // editDrawerRef.value?.show(row)
  nextTick(() => {
    editDrawerRef.value?.setDialog(row)
  })
}
const replaceTimer = async (data) => {
  loading.value = true
  await replaceTimerApi({
    gw_code: props.gwCode,
    box_code: props.boxCode
  })
    .then((res) => {
      // console.log('res', res.data)
      getTimeList()
      loading.value = false
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const deleteTimer = async (id) => {
  loading.value = true
  let data = {
    gw_code: props.gwCode,
    box_code: props.boxCode,
    cid_list: [Number(id)]
  }
  await deleteTimerApi(data)
    .then((res) => {
      // console.log('res', res.data)
      getTimeList()
      loading.value = false
      ElMessage.success('删除成功')
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const parseSpecialWeekStr = (weekStr: string) => {
  if (weekStr.length !== 8) {
    return { valid: false, enableWeeks: [], message: '字符串必须为8位' }
  }
  const indexToWeek = ['', '周六', '周五', '周四', '周三', '周二', '周一', '周日']
  const enableWeeks: string[] = []
  for (let i = 1; i <= 7; i++) {
    if (weekStr[i] === '1') enableWeeks.push(indexToWeek[i])
  }
  return enableWeeks
}
onUnmounted(() => {})
</script>

<style lang="less" scoped>
.leftBox {
  height: calc(100vh - 240px);
}
.gettrend {
  height: 100%;
  width: 100%;
  .charts-box {
    height: 350px;
  }
}
.borderRadius5 {
  border-radius: 5px;
}
.infoBox {
  position: relative;
  background: #191c22;
  border: 1px solid #3f444f;
  border-radius: 2px;
  font-size: 14px;
  padding: 10px 16px;
  margin-bottom: 16px;
  /* width: 200px; */
  height: 156px;
  &-warning {
    color: #d89614;
    margin-bottom: 28px;
    .num {
      font-size: 22px;
      color: #fff;
      margin-left: 10px;
    }
  }
  &-alarm {
    color: #a61d24;
    .num {
      font-size: 22px;
      color: #fff;
      margin-left: 10px;
    }
  }
}
.pointer {
  cursor: pointer;
}
</style>
