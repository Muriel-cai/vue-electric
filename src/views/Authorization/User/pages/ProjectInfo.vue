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
            label="项目编码"
            header-align="center"
            align="center"
            minWidth="120"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="name"
            label="项目名称"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="status"
            label="状态"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="prj_manager"
            label="项目负责人"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="prj_tel"
            label="项目负责人电话"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="address"
            label="所属区域"
            header-align="center"
            align="center"
            minWidth="180"
            show-overflow-tooltip
          >
            <template #default="scope">
              {{ scope.row.province_name }} {{ scope.row.city_name }} {{ scope.row.district_name }}
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="date"
            label="创建日期"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn fixed="right" header-align="center" align="center" width="85" label="操作">
            <template #default="scope">
              <el-popconfirm
                width="200"
                title="删除此项目，是否继续？"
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
    <AddProject
      ref="addProjectRef"
      :userId="user_id"
      @save="getProList"
      :projectCodes="eqInfo.project_codes"
    />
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
import {
  getUserProjectsApi,
  addUserProjectsApi,
  deleteUserProjectsApi,
  getRolesApi
} from '@/api/user'
import AddProject from '../Drawer/addProject.vue'
const loading = ref(false)
const emit = defineEmits(['setview'])
const user_id = ref()
const listTable = ref()
const totalCount = ref()
const selectdArr = ref([])
const eqInfo = reactive({
  user_id: '',
  project_codes: []
})
const addProjectRef = ref(null)
const props = defineProps({
  userId: {
    type: [String, Number],
    default: ''
  }
})
// 监听 props.userId 的变化，以便在父组件中的 userId 改变时能同步更新
watch(
  () => props.userId,
  (newUserId) => {
    console.log(newUserId, '== newUs-ProjectInfo----erId')
    if (newUserId) {
      user_id.value = props.userId
      // 如果需要，可以根据新的 userId 获取用户详情
      // getProList(user_id.value)
    }
  }
)
onMounted(() => {
  user_id.value = props.userId
  getProList()
})
// 获取用户项目信息
const getProList = async (id) => {
  let data = {
    user_id: user_id.value
  }
  console.log(data, '== data88888')
  await getUserProjectsApi(data)
    .then((res) => {
      console.log('res', res.data)
      // getUserList()
      listTable.value = res.data
      totalCount.value = res.data.length
      let projectCodes = res.data.map((item) => item.code)
      eqInfo.project_codes = projectCodes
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
  eqInfo.project_codes = [...arr]
  // selectdArr.value = arr
  console.log(arr, '---', eqInfo.project_codes)
}
// 删除
const handleDelete = async (type, code) => {
  eqInfo.user_id = user_id.value
  if (type == 2) {
    eqInfo.project_codes = [code]
  }
  await deleteUserProjectsApi(eqInfo)
    .then((res) => {
      console.log('res', res.data)
      ElMessage.success('删除成功')
      getProList()
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 新增
const handleAdd = async () => {
  nextTick(() => {
    addProjectRef.value.setDialog()
  })
}
// const handleSizeChange = (val: number) => {
//   searchFilters.page_size = val
//   getProList()
// }
// const handleCurrentChange = (val: number) => {
//   searchFilters.page = val
//   getProList()
// }
defineExpose({
  getProList
  // 可以暴露更多需要被父组件调用的方法
})
onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less"></style>
