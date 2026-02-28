<script setup lang="ts">
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElTable,
  ElTableColumn,
  ElButton,
  ElDrawer,
  ElIcon,
  ElSelect,
  ElOption,
  ElTreeSelect,
  ElMessage,
  ElMessageBox,
  ElTag,
  ElInputNumber,
  ElPopconfirm
} from 'element-plus'
import { Search, Plus } from '@element-plus/icons-vue'
import { reactive, ref, onMounted } from 'vue'
import {
  getAuthCategoriesListApi,
  getAuthCategoriesAuthsApi,
  getAuthCategoriesTreeApi,
  saveAuthCategoriesTreeApi,
  addAuthCategoriesApi,
  updateAuthCategoriesApi,
  deleteAuthCategoriesApi
} from '@/api/role'
import { getDeptListApi, addDeptApi, delDeptApi, updateDeptApi } from '@/api/department'
import { SearchDeptType, DeptType } from '@/api/systemman/deptman/types'
import { extend, pick } from 'lodash-es'
const deptInfoDialogShow = ref(false)
const deptDialogTitle = ref('')
const deptDialogMode = ref(1) //1-新增 2-编辑
const tabledeptInfoTreeData = ref()

const deptInfo = reactive({
  deptId: undefined,
  parentId: 0,
  parentName: '',
  ancetors: '',
  level: 0,
  deptName: '',
  orderNum: 0,
  leader: '',
  phone: '',
  email: '',
  address: '',
  email: '',
  status: ''
})

const deptListDataDialog = ref()
const parentIdDialog = ref()

const searchFilter = reactive({
  deptName: '',
  pageIndex: 1,
  pageSize: 100
})

const defaultProps = {
  children: 'children',
  label: 'deptName',
  value: 'deptId'
}

const handleNodeClick = (data: any) => {
  console.log('nodeclick', data)
  deptInfo.level = data.level
  deptInfo.ancetors = data.ancetors
}
function AddAction() {
  console.log('add')
  deptDialogMode.value = 1
  deptDialogTitle.value = '新增目录'
  emptyDeptInfo()
  deptInfoDialogShow.value = true
}
function handleEdit(row) {
  deptDialogMode.value = 2
  deptDialogTitle.value = '修改目录'
  initDeptInfoData(row)
  parentIdDialog.value = deptInfo.parentId
  deptInfoDialogShow.value = true
  console.log('handleedit', row)
}
function handleAppendChild(row) {
  console.log('append child', row)
  emptyDeptInfo()
  parentIdDialog.value = row.deptId
  deptInfo.level = row.level + 1
  if (row.ancetors === '') {
    deptInfo.ancetors = row.deptId + ''
  } else {
    deptInfo.ancetors = row.ancetors + ',' + row.deptId
  }
  deptDialogMode.value = 1
  deptInfoDialogShow.value = true
}
// const disinfectionDeviceDel = async (data: any) => {
//   let param = {
//     Id: data.id
//   }
//   console.log('del data', data)
//   let res = await disinfectionDeviceDelApi(param)
//   console.log(res)
//   if (res.code === 0) {
//     ElMessage.success('删除成功')
//     getVechicleDevicelist()
//   }
// }
function handleDelete(row) {
  console.log(row)
  delDeptInfo(row as DeptType)
    .then(() => {
      ElMessage.success('删除成功！')
    })
    .catch((err) => {
      console.log(err)
    })
}

function savedeptInfoDialogShow() {
  console.log('saveDeptInfo')
  if (deptDialogMode.value === 1) {
    addDeptInfo()
  } else {
    updateDeptInfo()
  }
}
onMounted(() => {
  console.log(`the component is now mounted.`)
  getDeptlist()
})

const getDeptlist = async () => {
  await getDeptListApi(searchFilter as SearchDeptType)
    .then((res) => {
      console.log('getDeptlist', res)
      tabledeptInfoTreeData.value = res.data.dataList
      deptListDataDialog.value = res.data.dataList
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const addDeptInfo = async () => {
  let addInfo: DeptType = {
    deptId: deptInfo.deptId,
    parentId: parentIdDialog.value,
    parentName: deptInfo.parentName,
    ancetors: deptInfo.ancetors,
    level: deptInfo.level,
    deptName: deptInfo.deptName,
    orderNum: deptInfo.orderNum,
    leader: deptInfo.leader,
    phone: deptInfo.phone,
    email: deptInfo.email,
    status: deptInfo.status,
    delFlag: 0,
    createBy: '',
    createTime: '',
    updateBy: '',
    updateTime: ''
  }
  await addDeptApi(addInfo)
    .then((res) => {
      if (res.code === 200) {
        deptInfoDialogShow.value = false
        ElMessage.success('添加成功')
        getDeptlist()
      }
    })
    .catch((err) => {
      ElMessage.error('添加失败')
      console.log('err', err)
    })
}
const updateDeptInfo = async () => {
  let addInfo: DeptType = {
    deptId: deptInfo.deptId,
    parentId: parentIdDialog.value,
    ancetors: deptInfo.ancetors,
    deptName: deptInfo.deptName,
    level: deptInfo.level,
    orderNum: deptInfo.orderNum,
    leader: deptInfo.leader,
    phone: deptInfo.phone,
    email: deptInfo.email,
    status: deptInfo.status,
    delFlag: 0,
    createBy: '',
    createTime: '',
    updateBy: '',
    updateTime: ''
  }
  await updateDeptApi(addInfo)
    .then((res) => {
      if (res.code === 200) {
        deptInfoDialogShow.value = false
        ElMessage.success('修改成功')
        getDeptlist()
      }
    })
    .catch((err) => {
      console.log('err', err)
    })
}
const delDeptInfo = async (data: DeptType) => {
  await delDeptApi(data)
    .then((res) => {
      if (res.code === 200) {
        deptInfoDialogShow.value = false
        ElMessage.success('删除成功')
        getDeptlist()
      }
    })
    .catch((err) => {
      console.log('err', err)
    })
}
const initDeptInfoData = (data: any) => {
  deptInfo.deptId = data.deptId
  deptInfo.parentId = data.parentId
  deptInfo.parentName = data.parentName
  deptInfo.ancetors = data.ancetors
  deptInfo.deptName = data.deptName
  deptInfo.level = data.level
  deptInfo.leader = data.leader
  deptInfo.phone = data.phone
  deptInfo.status = data.status
}
function emptyDeptInfo() {
  deptInfo.deptId = 0
  deptInfo.parentId = 0
  deptInfo.parentName = ''
  deptInfo.ancetors = ''
  deptInfo.deptName = ''
  deptInfo.level = 0
  deptInfo.leader = ''
  deptInfo.phone = ''
  deptInfo.status = 0
}
function SearchDeptList() {
  getDeptlist()
}
/**重置*/
function reset() {
  searchFilter.deptName = ''
}
</script>

<template>
  <div>
    <!--工具栏-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <ElForm :inline="true" :model="searchFilter">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <ElFormItem>
                <ElInput
                  v-model="searchFilter.deptName"
                  @keyup.enter="SearchDeptList"
                  placeholder="名称"
                  clearable
                />
              </ElFormItem>
              <ElFormItem>
                <ElButton label="查询" perms="sys:menu:view" type="primary" @click="SearchDeptList">
                  <ElIcon><Search /></ElIcon>查询
                </ElButton>
              </ElFormItem>
              <ElFormItem> <el-button @click="reset">重置 </el-button> </ElFormItem>
            </dd>
          </dl>
        </ElForm>
      </div>
    </div>
    <!--表格树内容栏-->
    <div class="my-12px">
      <el-button type="primary" @click="AddAction">新增</el-button>
    </div>

    <div class="tableBox mb-12px">
      <div class="RadiusButtom">
        <ElTable
          style="width: 100%"
          rowKey="deptId"
          :data="tabledeptInfoTreeData"
          element-loading-text="加载中"
          :header-cell-style="{
            background: '#292D37  !important'
          }"
          :cell-style="{
            background: '#1F2229 !important'
          }"
          ref="multipleTable"
          v-setTableHei
        >
          <ElTableColumn
            prop="deptId"
            label="目录名称"
            minWidth="150"
            show-overflow-tooltip
            header-align="center"
            align="center"
          />
          <ElTableColumn
            prop="deptName"
            label="目录ID"
            minWidth="150"
            show-overflow-tooltip
            header-align="center"
            align="center"
          />
          <ElTableColumn
            fixed="right"
            header-align="center"
            align="center"
            width="255"
            label="操作"
          >
            <template #default="scope">
              <ElButton
                link
                size="small"
                label="编辑"
                perms="sys:menu:edit"
                type="primary"
                @click="handleAppendChild(scope.row)"
                >添加子目录</ElButton
              >
              <ElButton
                link
                size="small"
                label="编辑"
                type="primary"
                perms="sys:menu:edit"
                @click="handleEdit(scope.row)"
                >编辑</ElButton
              >
              <el-popconfirm
                width="200"
                title="删除此目录，是否继续？"
                @confirm="handleDelete(scope.row)"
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

    <ElDrawer v-model="deptInfoDialogShow" draggable width="500px">
      <template #header>
        <span>{{ deptDialogTitle }}</span>
      </template>
      <ElForm
        ref="ruleFormRef"
        label-width="100px"
        class="demo-ruleForm"
        size="default"
        status-icon
      >
        <!-- <ElFormItem v-if="deptDialogMode === 2" label="机构编码" prop="deptId">
          <ElInput v-model="deptInfo.deptId" readonly />
        </ElFormItem> -->

        <ElFormItem label="目录ID" prop="deptName">
          <ElInput v-model="deptInfo.deptName" />
        </ElFormItem>
        <ElFormItem label="目录名称" prop="">
          <ElInput v-model="deptInfo.leader" />
        </ElFormItem>
        <ElFormItem label="父级目录" prop="">
          <ElTreeSelect
            v-model="parentIdDialog"
            :data="deptListDataDialog"
            check-strictly
            :props="defaultProps"
            @node-click="handleNodeClick"
            :render-after-expand="false"
          />
        </ElFormItem>
        <ElFormItem label="父级ID" prop="">
          <ElInput v-model="deptInfo.phone" />
        </ElFormItem>
        <ElFormItem label="层级" prop="level" type=" number">
          <ElInputNumber v-model="deptInfo.level" />
        </ElFormItem>
        <ElFormItem label="描述信息" prop="remark">
          <ElInput v-model="deptInfo.remark" type="textarea" />
        </ElFormItem>
        <!-- <ElFormItem label="状态" prop="">
          <ElSelect v-model.number="deptInfo.status">
            <ElOption label="正常" :value="0" />
            <ElOption label="停用" :value="1" />
          </ElSelect>
        </ElFormItem> -->
      </ElForm>

      <template #footer>
        <span class="dialog-footer text-center">
          <el-button @click="deptInfoDialogShow = false">关闭</el-button>
          <el-button type="primary" @click="savedeptInfoDialogShow"> 保存 </el-button>
        </span>
      </template>
    </ElDrawer>
  </div>
</template>

<style lang="less" scoped></style>
