<template>
  <div class="">
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-input
                  v-model="searchFilters.name"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入项目名称"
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
      <!-- <el-button @click="handleDel()">批量删除</el-button> -->
    </div>
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="dataList"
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
          <ElTableColumn
            prop="code"
            label="项目编码"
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
            minWidth="180"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="prj_manager"
            label="负责人电话"
            header-align="center"
            align="center"
            minWidth="180"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="status"
            label="状态"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          >
            <template #default="scope">
              <ElTag :type="scope.row.status === 1 ? 'success' : 'danger'" size="small">{{
                scope.row.status === 1 ? '正常' : '禁用'
              }}</ElTag>
            </template>
          </ElTableColumn>
          <ElTableColumn
            prop="lineNo"
            label="所属区域"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="prj_manager"
            label="address"
            header-align="center"
            align="center"
            minWidth="80"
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
            prop="time"
            label="创建日期"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            fixed="right"
            header-align="center"
            align="center"
            width="180"
            label="操作"
          >
            <template #default="scope">
              <ElButton
                link
                size="small"
                label="查看电箱"
                perms="sys:menu:edit"
                @click="checkBox(scope.row.code)"
                type="primary"
                >查看电箱</ElButton
              >
              <ElButton
                link
                size="small"
                label="编辑"
                perms="sys:menu:edit"
                @click="handleEdit(2, scope.row)"
                type="primary"
                >编辑</ElButton
              >
              <el-popconfirm
                width="200"
                title="删除此项目，是否继续？"
                @confirm="handleDelete(scope.row.id)"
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
    <DrawerEdit
      ref="RefEdit"
      :projectId="projectId"
      :paramData="infoList"
      @save="getlist"
      :editType="editLineType"
    />
    <DialogProBox ref="RefProBox" :projectCode="projectCode" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted } from 'vue'
import DrawerEdit from './Drawer/edit.vue'
import DialogProBox from './Dialog/DialogProBox.vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElSelect,
  ElOption,
  ElButton,
  ElTable,
  ElTableColumn,
  ElDatePicker,
  ElPagination,
  ElMessage,
  ElPopconfirm
} from 'element-plus'
import { getProjectListApi, delProjectApi } from '@/api/project'
import { extend, pick, cloneDeep } from 'lodash-es'
import { ProjectInfo, SearchParams } from './type'
const loading = ref(false)
const editLineType = ref<null | number>()
const listTable = ref()
const dataList = ref()
const totalCount = ref<number>()
const RefEdit = ref(null)
const RefProBox = ref(null)
const emit = defineEmits(['setview'])
const projectCode = ref('')
const searchFilters = reactive({
  name: '',
  page: 1,
  page_size: 50
})
const infoList = reactive<ProjectInfo>({
  name: '', // 项目名称
  status: '', // 项目状态
  prj_manager: '', // 项目负责人
  prj_tel: '', // 项目负责人电话
  province_code: 0, // 省份代码
  province_name: '', // 省份名称
  city_code: 0, // 市区代码
  city_name: '', // 市区名称
  district_code: 0, // 县区代码
  district_name: '', // 县区名称
  address: '', // 具体地址
  remark: '' // 备注
})
onMounted(() => {
  getlist()
  // totalCount.value = listTable.length
})
const getlist = async () => {
  await getProjectListApi(searchFilters as SearchUserType)
    .then((res) => {
      console.log('res', res.data)
      totalCount.value = res.data.total
      dataList.value = res.data.data
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 查看电箱
const checkBox = (code) => {
  console.log(code, 'project0000000_code')
  projectCode.value = code
  nextTick(() => {
    RefProBox.value.setDialog()
  })
}
// 编辑信息
const handleEdit = (type, row) => {
  editLineType.value = type
  console.log(row)
  // 重置表单数据
  Object.keys(infoList).forEach((key) => {
    if (key !== 'id') {
      infoList[key as keyof ProjectInfo] = '' as any
    }
  })
  if (type == 2) {
    Object.assign(infoList, cloneDeep(row))
  } else {
    infoList.status = 1
  }
  nextTick(() => {
    RefEdit.value.setDialog()
  })
}
// 批量导入
const handleImport = async () => {
  // loading.value = true
}
// 批量删除
// const handleDel = async () => {
//   if (multipleSelection.value.length === 0) {
//     ElMessage.warning('请选择需要删除的项目')
//     return
//   }

//   try {
//     const ids = multipleSelection.value.map((item) => item.id)
//     await handleDelete(ids) // 假设支持批量删除
//     ElMessage.success('批量删除成功')
//     getlist()
//   } catch (err) {
//     console.error('批量删除失败:', err)
//     ElMessage.error('批量删除失败')
//   }
// }
function handleDelete(Id) {
  deleteGatewaysApi({ id: Id })
    .then(() => {
      ElMessage.success('删除成功！')
      getList()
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
const search = async () => {
  searchFilters.page_index = 1
  getlist()
}
const reset = () => {
  searchFilters.name = ''
  searchFilters.page = 1
  searchFilters.page_size = 20
  getlist()
}
onUnmounted(() => {})
// 查看详情
</script>

<style scoped lang="less"></style>
