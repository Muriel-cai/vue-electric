<template>
  <div class="">
    <!--设备列表-->
    <div class="mb-12px">
      <el-button type="primary" size="small" @click="handleAdd()">新增</el-button>
      <el-button type="info" size="small" @click="handleDelete(1)">批量删除</el-button>
    </div>
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="listTable"
          element-loading-text="加载中"
          v-loading="loading"
          class="listTable"
          :header-cell-style="{
            background: '#292D37  !important'
          }"
          :cell-style="{
            background: '#1F2229 !important'
          }"
          @selection-change="handleSelectionChange"
          ref="multipleTable"
          v-setTableHei
        >
          <ElTableColumn type="selection" width="40" />
          <ElTableColumn
            prop="code"
            label="设备编码"
            header-align="center"
            align="center"
            minWidth="120"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="name"
            label="电箱设备名称"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="code"
            label="所属项目"
            header-align="center"
            align="center"
            minWidth="120"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="name"
            label="注册来源"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="code"
            label="场所一级地址"
            header-align="center"
            align="center"
            minWidth="120"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="name"
            label="场所二级地址"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="name"
            label="安装位置"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn fixed="right" header-align="center" align="center" width="85" label="操作">
            <template #default="scope">
              <el-popconfirm
                width="200"
                title="删除此电箱，是否继续？"
                @confirm="handleDelete(2, scope.row.code)"
              >
                <template #reference>
                  <el-button type="primary" size="small" link @click.stop="" perms="sys:menu:delete"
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
    <AddElBox ref="addElBoxRef" :userId="user_id" @save="getList" :codes="eqInfo.box_codes" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted, watch } from 'vue'
import {
  ElInput,
  ElButton,
  ElTable,
  ElTableColumn,
  ElDatePicker,
  ElPagination,
  ElMessage,
  ElPopconfirm
} from 'element-plus'
import { getUserBoxsApi, deleteUserBoxesApi } from '@/api/user'
import { getSpsBoxsListApi } from '@/api/spsBoxs'
import AddElBox from '../Drawer/addElBox.vue'
const loading = ref(false)
const emit = defineEmits(['setview'])
const listTable = ref()
const totalCount = ref()
const user_id = ref()
const eqInfo = reactive({
  user_id: '',
  box_codes: []
})
const addElBoxRef = ref()
const props = defineProps({
  userId: {
    type: [String, Number],
    default: ''
  }
})
// const searchFilters = reactive({
//   user_id: '',
//   page: 1,
//   page_size: 20
// })
// 监听 props.userId 的变化，以便在父组件中的 userId 改变时能同步更新
watch(
  () => props.userId,
  (newUserId) => {
    // console.log(newUserId, '== newUs-----erId')
    if (newUserId) {
      user_id.value = props.userId
      // 如果需要，可以根据新的 userId 获取用户详情
      getList()
    }
  }
)
onMounted(() => {
  user_id.value = props.userId
  getList()
})
const getList = async () => {
  let data = {
    user_id: user_id.value
  }
  await getUserBoxsApi(data)
    .then((res) => {
      console.log('res', res.data)
      // getUserList()
      listTable.value = res.data
      totalCount.value = res.data.length
      let boxCodes = res.data.map((item) => item.code)
      eqInfo.box_codes = boxCodes
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
function handleSelectionChange(val) {
  console.log(val, '多选结果')
  let arr: Array<number> = []
  val.forEach((item) => {
    arr.push(item.code)
  })
  arr = new Set(arr)
  eqInfo.box_codes = [...arr]
  // selectdArr.value = arr
  console.log(arr, '---', eqInfo.box_codes)
}
const handleAdd = async () => {
  nextTick(() => {
    addElBoxRef.value.setDialog()
  })
}
// 删除
const handleDelete = async (type, code) => {
  eqInfo.user_id = user_id.value
  if (type == 2) {
    eqInfo.box_codes = [code]
  }
  console.log(eqInfo, '-===eqInfo')
  // loading.value = true
  await deleteUserBoxesApi(eqInfo)
    .then((res) => {
      console.log('res', res.data)
      ElMessage.success('删除成功')
      getList()
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// const handleSizeChange = (val) => {
//   searchFilters.page_size = val
//   getList()
// }
// const handleCurrentChange = (val) => {
//   searchFilters.page = val
//   getList()
// }
defineExpose({
  getList
  // 可以暴露更多需要被父组件调用的方法
})
onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less"></style>
