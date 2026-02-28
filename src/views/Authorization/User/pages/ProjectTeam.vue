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
            prop="name"
            label="项目名称"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn fixed="right" header-align="center" align="center" width="85" label="操作">
            <template #default="scope">
              <el-popconfirm
                width="200"
                title="删除此项目组，是否继续？"
                @confirm="handleDelete(2, scope.row.id)"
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
    <AddProTeam ref="addProTeamRef" @save="getList" :userId="user_id" :codes="eqInfo.group_ids" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted, watch } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElTreeSelect,
  ElButton,
  ElTable,
  ElTableColumn,
  ElDatePicker,
  ElPagination,
  ElMessage,
  ElPopconfirm,
  ElDialog
} from 'element-plus'
import { getUserProjectGroupsApi, deleteUserProjectGroupsApi } from '@/api/user'
import { getProjectGroupsTreeApi } from '@/api/project'
import AddProTeam from '../Drawer/addProTeam.vue'
const loading = ref(false)
const emit = defineEmits(['setview'])
const listTable = ref()
const totalCount = ref()
const user_id = ref()
const selectdArr = ref([])
const addProTeamRef = ref()
const eqInfo = reactive({
  user_id: '',
  group_ids: []
})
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
    console.log(newUserId, '== newUs-----erId')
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
  loading.value = true
  let data = {
    user_id: user_id.value
  }
  await getUserProjectGroupsApi(data)
    .then((res) => {
      console.log('res', res.data)
      // getUserList()
      listTable.value = res.data
      totalCount.value = res.data.length
      loading.value = false
      let projectIds = res.data.map((item) => item.id)
      eqInfo.group_ids = projectIds
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
function handleSelectionChange(val) {
  console.log(val, '多选结果')
  let arr: Array<number> = []
  val.forEach((item) => {
    arr.push(item.id)
  })
  arr = new Set(arr)
  eqInfo.group_ids = [...arr]
  // selectdArr.value = arr
  console.log(arr, '---', eqInfo.group_ids)
}
// 删除
const handleDelete = async (type, id) => {
  eqInfo.user_id = user_id.value
  if (type == 2) {
    eqInfo.group_ids = [id]
  }
  await deleteUserProjectGroupsApi(eqInfo)
    .then((res) => {
      console.log('res', res.data)
      ElMessage.success('删除成功')
      getList()
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 新增
const handleAdd = async () => {
  nextTick(() => {
    addProTeamRef.value.setDialog()
  })
}

defineExpose({
  getList
  // 可以暴露更多需要被父组件调用的方法
})
onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less"></style>
