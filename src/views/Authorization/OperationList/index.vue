<template>
  <div class="">
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-input
                  v-model="searchFilters.title"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-input
                  v-model="searchFilters.auth_key"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入权限KEY"
                  style="width: 160px"
                />
              </el-form-item>

              <el-form-item class="mr-12px">
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置 </el-button>
              </el-form-item>
            </dd>
          </dl>
        </el-form>
      </div>
    </div>
    <!--设备列表-->
    <div class="my-12px">
      <el-button type="primary" @click="handleEdit(1, null)">新增</el-button>
      <el-button type="primary" @click="handleImport()">批量导入</el-button>
    </div>
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="listData"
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
            label="权限类名称"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="parent_id"
            label="权限类父级"
            header-align="center"
            align="center"
            minWidth="80"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="remark"
            label="权限描述"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            fixed="right"
            header-align="center"
            align="center"
            width="185"
            label="操作"
          >
            <template #default="scope">
              <ElButton
                link
                label="编辑"
                perms="sys:menu:edit"
                @click="handleEdit(2, scope.row)"
                type="primary"
                >编辑</ElButton
              >
              <el-popconfirm
                width="200"
                title="删除此权限，是否继续？"
                @confirm="handleDelete(scope.row.id)"
              >
                <template #reference>
                  <el-button type="primary" size="small" link @click.stop="">删除</el-button>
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
    <DrawerEdit ref="RefEdit" :paramData="paramAuthData" @save="getlist" :editType="editType" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted } from 'vue'
import DrawerEdit from './Drawer/edit.vue'
import {
  getAuthCategoriesListApi,
  getAuthCategoriesAuthsApi,
  getAuthCategoriesTreeApi,
  saveAuthCategoriesTreeApi,
  deleteAuthCategoriesApi
} from '@/api/role'
import { extend, pick } from 'lodash-es'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElButton,
  ElTable,
  ElTableColumn,
  ElDatePicker,
  ElPagination,
  ElPopconfirm,
  ElMessage
} from 'element-plus'

const loading = ref(false)
const editType = ref<null | number>()
// const props = defineProps({})
const RefEdit = ref(null)
const paramAuthData = reactive({
  id: null,
  parent_id: null,
  name: '',
  remark: ''
})
const emit = defineEmits(['setview'])
const searchFilters = reactive({
  name: '',
  page: 1,
  page_size: 20
})
const listData = ref()
const totalCount = ref()

onMounted(() => {
  getlist()
})
// 获取权限列表
const getlist = async () => {
  loading.value = true
  await getAuthCategoriesListApi(searchFilters)
    .then((res) => {
      loading.value = false
      console.log('res', res.data)
      totalCount.value = res.data.total
      listData.value = res.data.data
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 编辑权限信息
const handleEdit = (type, row) => {
  editType.value = type
  if (type == 2) {
    extend(paramAuthData, pick(row, 'id', 'name', 'parent_id', 'remark'))
  } else {
    Object.assign(paramAuthData, {
      id: null,
      parent_id: 0,
      name: '',
      remark: ''
    })
  }
  nextTick(() => {
    RefEdit.value.setDialog()
  })
}
const handleImport = (type, row) => {}
function handleDelete(authId) {
  deleteAuthCategoriesApi({ id: authId })
    .then(() => {
      ElMessage.success('删除成功！')
      getlist()
    })
    .catch((err) => {
      // console.log(err, '--err', err.response.data)
      ElMessage.error(err.response.data.message)
    })
}
const handleSizeChange = (val: number) => {
  searchFilters.page_size = val
  getlist()
}
const handleCurrentChange = (val: number) => {
  searchFilters.page = val
  getlist()
}
// 查看详情
</script>

<style scoped lang="less"></style>
