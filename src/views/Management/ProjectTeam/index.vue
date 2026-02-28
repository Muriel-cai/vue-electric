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
                  placeholder="请输入项目组名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-button type="primary" @click="getlist">查询</el-button>
                <el-button @click="reset">重置 </el-button>
              </el-form-item>
            </dd>
          </dl>
        </el-form>
      </div>
    </div>
    <div class="my-12px">
      <el-button type="primary" @click="handleEdit(1, null)">新增</el-button>
    </div>
    <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
      <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
        <ElTable
          :data="tableData"
          style="width: 100%; margin-bottom: 20px"
          :rowKey="(row) => `${row.rowIndex}-${row.parent_id || 0}-${row.id}`"
          element-loading-text="加载中"
          expand-row-keys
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
            minWidth="50"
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
                title="删除此项目组，是否继续？"
                @confirm="handleDelete(scope.row.id)"
              >
                <template #reference>
                  <el-button type="primary" link @click.stop="" perms="sys:menu:delete"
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
      :deviceId="deviceId"
      :paramData="infoList"
      @save="getlist"
      :editType="editLineType"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onUnmounted } from 'vue'
import DrawerEdit from './Drawer/edit.vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElButton,
  ElDatePicker,
  ElIcon,
  ElTable,
  ElTableColumn,
  ElPagination,
  ElDropdown,
  ElDropdownMenu,
  ElDropdownItem,
  ElPopconfirm
} from 'element-plus'
import {
  getProjectGroupsListApi,
  delProjectGroupsApi,
  getProjectGroupsTreeApi,
  getProjectGroupsSubtreeApi
} from '@/api/project'
import { SearchParams } from './type'
import { cloneDeep } from 'lodash-es'
const loading = ref(false)
const editLineType = ref<null | number>()
const RefEdit = ref(null)
const emit = defineEmits(['setview'])
const searchFilters = reactive({
  name: '',
  page: 1,
  page_size: 20
})
const infoList = reactive<ProjectInfo>({
  id: undefined,
  parent_id: undefined, //父级节点，根级为0
  name: '', //项目组名称
  sort_no: undefined //排序号
})
const listTable = ref()
const totalCount = ref()
const tableData = ref([])
onMounted(() => {
  getlist()
  // totalCount.value = listTable.length
})
const getProjectTree = async () => {
  await getProjectGroupsTreeApi().then((res) => {
    console.log('res', res.data)
    // totalCount.value = res.data.total
    // dataList.value = res.data.data
  })
}
const getlist = async () => {
  await getProjectGroupsListApi(searchFilters as SearchParams)
    .then((res) => {
      console.log('res', res.data)
      totalCount.value = res.data.total
      tableData.value = res.data.data
      tableData.value = res.data.data.map((item, index) => ({
        ...item,
        rowIndex: index
      }))
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 编辑线路信息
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
function handleDelete(Id) {
  delProjectGroupsApi({ id: Id })
    .then(() => {
      ElMessage.success('删除成功！')
      getlist()
    })
    .catch((err) => {
      // console.log(err, '--err', err.response.data)
      ElMessage.error(err.response.data.message)
    })
}
const getTime = async () => {
  loading.value = true
}
function handleSelectionChange(selection) {
  console.log(selection, '---handleSelectionChange')
}
const handleSizeChange = (val: number) => {
  searchFilters.page_size = val
  getlist()
}
const handleCurrentChange = (val: number) => {
  searchFilters.page = val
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

<style scoped lang="less">
.custom-dropdown {
  :deep(.el-dropdown-link) {
    border: none; /* 去除边框 */
    box-shadow: none; /* 去除阴影 */
    display: flex;
    color: var(--el-color-primary);
    cursor: pointer;
    align-items: center;
    margin: 5px 20px;
    &:hover {
      color: var(--el-color-primary);
      border: none !important;
      box-shadow: none; /* 去除阴影 */
    }
  }
}
</style>
