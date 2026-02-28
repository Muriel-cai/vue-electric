<template>
  <el-dialog v-model="editDialogShow" width="80%" top="10vh" draggable>
    <template #header>
      <span>{{ props.editType == '1' ? '新增' : '编辑' }}项目信息</span>
    </template>
    <div class="">
      <!--设备列表-->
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
            <ElTableColumn
              prop="name"
              label="电箱名称"
              header-align="center"
              align="center"
              minWidth="80"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="code"
              label="code"
              header-align="center"
              align="center"
              minWidth="80"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="device_type"
              label="电箱类型"
              header-align="center"
              align="center"
              minWidth="80"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="model"
              label="电箱型号"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="register_source"
              label="注册来源"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            >
              <template #default="scope">
                {{ groupOptions[scope.row.register_source] || '-' }}
              </template>
            </ElTableColumn>
            <ElTableColumn
              label="安装位置"
              header-align="center"
              align="center"
              minWidth="150"
              show-overflow-tooltip
            >
              <template #default="scope">
                <!-- 模板字符串拼接，scope.row 是当前行的完整数据对象 -->
                {{ `${scope.row.first_addr}(${scope.row.second_addr})` }}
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
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted } from 'vue'
import DrawerEdit from './Drawer/edit.vue'
import {
  ElDialog,
  ElButton,
  ElTable,
  ElTableColumn,
  ElPagination,
  ElMessage,
  ElPopconfirm
} from 'element-plus'
import { getProBoxsListApi } from '@/api/project'
const props = defineProps({
  projectCode: {
    default: () => ''
  }
})
const editDialogShow = ref(false)
const loading = ref(false)
const searchFilters = reactive({
  project_code: '',
  page: 1,
  page_size: 20
})
const listTable = ref()
const totalCount = ref()
//0-后管引入; 1-自动引入; 2-客户引入;3-批量引入
const groupOptions = ['后管引入', '自动引入', '客户引入', '批量引入']
onMounted(() => {})
const setDialog = async () => {
  console.log(props.projectCode, 'props.projectC--------ode')
  searchFilters.project_code = props.projectCode
  editDialogShow.value = true
  getlist()
}
const getlist = async () => {
  loading.value = true
  let res = await getProBoxsListApi(searchFilters)
  if (res.code == 200) {
    listTable.value = res.data
  }
  loading.value = false
}
defineExpose({ setDialog })
onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less"></style>
