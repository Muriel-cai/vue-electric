<script setup lang="ts">
import {
  ElCol,
  ElRow,
  ElForm,
  ElFormItem,
  ElInput,
  ElTable,
  ElRadioGroup,
  ElRadio,
  ElTableColumn,
  ElButton,
  ElDialog,
  ElIcon,
  ElSelect,
  ElOption,
  ElTreeSelect,
  ElMessage,
  ElMessageBox,
  ElTag,
  ElTree,
  ElPopconfirm,
  ElInputNumber,
  ElTabs,
  ElTabPane
} from 'element-plus'
import { Search, Plus } from '@element-plus/icons-vue'
import { reactive, ref, onMounted } from 'vue'
import {
  getDeptListApi,
  addDeptApi,
  delDeptApi,
  updateDeptApi,
  getDeptTreeApi
} from '@/api/department'
import { SearchDeptType, DeptType } from '@/api/systemman/deptman/types'
import { extend, pick } from 'lodash-es'
import DepInfo from './pages/DepInfo.vue'
const deptInfoDialogShow = ref(false)
const deptDialogTitle = ref('')
const deptDialogMode = ref(1) //1-新增 2-编辑
const deptInfoData = ref()
const popoverVisible = ref(false)
const deptInfo = reactive({
  dept_id: undefined,
  name: '',
  parent_id: 0,
  sort_no: 48,
  address: '',
  email: '',
  add_sub: undefined,
  can_delete: undefined,
  remark: ''
})
const organizeInfo = reactive({
  code: '',
  name: '',
  sort: 0,
  level: 0,
  id: undefined,
  address: '',
  email: '',
  child: true
})
const activeName = ref('depInfo')
const deptListDataDialog = ref()
const parentIdDialog = ref()
const roleList = ref()
const ruleFormRef = ref<FormInstance>()
const userRules = reactive<FormRules>({
  userName: [
    { required: true, message: '请输入用户账号', trigger: 'blur' },
    { min: 1, max: 30, message: '账号长度1到30', trigger: 'blur' }
  ]
})

const searchFilter = reactive({
  deptName: '',
  pageIndex: 1,
  pageSize: 100
})

const defaultProps = {
  children: 'children',
  label: 'name',
  value: 'dept_id'
}
onMounted(() => {
  console.log(`the component is now mounted.`)
  getDeptlist()
})
const handleNodeClick = (data: any) => {
  console.log('nodeclick', data)
  deptInfo.level = data.level
  deptInfo.ancetors = data.ancetors
}
function AddAction() {
  console.log('add')
  deptDialogMode.value = 1
  deptDialogTitle.value = '添加机构'
  emptyDeptInfo()
  deptInfoDialogShow.value = true
}
function handleEdit(row) {
  deptDialogMode.value = 2
  deptDialogTitle.value = '修改机构'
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
function handleNodeContextmenu(event: any, node: any) {
  console.log('鼠标悬浮或右键点击', node)
}
const getDeptlist = async () => {
  await getDeptListApi(searchFilter as SearchDeptType)
    .then((res) => {
      deptInfoData.value = res.data.data
      // deptListDataDialog.value = res.data.dataList
      console.log('getDeptlist===', deptInfoData.value)
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const addDeptInfo = async () => {
  let addInfo: DeptType = {
    dept_id: deptInfo.dept_id,
    parent_id: parentIdDialog.value,
    parentName: deptInfo.parentName,
    ancetors: deptInfo.ancetors,
    level: deptInfo.level,
    deptName: deptInfo.deptName,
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
  deptInfo.email = data.email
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
  deptInfo.email = ''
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
                  placeholder="请输入组织名称"
                  clearable
                />
              </ElFormItem>
              <ElFormItem>
                <ElButton label="查询" perms="sys:menu:view" type="primary" @click="SearchDeptList">
                  <ElIcon><Search /></ElIcon>查询</ElButton
                >
              </ElFormItem>
              <ElFormItem> <el-button @click="reset">重置 </el-button> </ElFormItem>
            </dd>
          </dl>
        </ElForm>
      </div>
    </div>
    <!--表格树内容栏-->
    <el-row :gutter="12">
      <el-col :sm="7" :md="7" :lg="6" :xl="4">
        <div class="relative bg-[var(--conteng-bg-color)] heiBox">
          <div class="text-14px flex items-center p-12px mb-12px">
            <el-button type="primary" @click="AddAction">新增</el-button>
            <el-button type="primary" @click="handleAppendChild">添加下级</el-button>
          </div>
          <div v-if="deptInfoData && deptInfoData.length > 0">
            <el-tree
              :data="deptInfoData"
              node-key="dept_id"
              :props="defaultProps"
              default-expand-all
              :expand-on-click-node="false"
              :render-content="renderContent"
              @node-contextmenu="handleNodeContextmenu"
            >
              <template #default="{ node }">
                <p class="px-10px flex justify-between items-center" style="width: 100%">
                  <span>{{ node.label }}</span>
                  <span>
                    <i class="iconfont icon-delete deleteIcon"></i>
                  </span>
                </p>
              </template>
            </el-tree>
          </div>
          <div v-else>
            <p class="text-14px text-[var(--el-color-info)]">暂无组织信息</p>
          </div>
        </div>
      </el-col>
      <el-col :sm="17" :md="17" :lg="18" :xl="20">
        <div class="relative p-10px bg-[var(--conteng-bg-color)] heiBox">
          <el-tabs class="details-tabs" v-model="activeName" style="padding-top: 0px">
            <el-tab-pane label="组织信息" name="depInfo" lazy>
              <ElForm
                ref="ruleFormRef"
                :rules="organizeRules"
                size="default"
                class="demo-ruleForm"
                :model="organizeInfo"
                label-width="160px"
                label-position="right"
              >
                <ElFormItem label="组织名称" prop="name">
                  <ElInput v-model="organizeInfo.name" />
                </ElFormItem>
                <ElFormItem label="排序" prop="sort_no" type="number">
                  <ElInputNumber
                    v-model="organizeInfo.sort"
                    controls-position="right"
                    :min="1"
                    :max="900"
                  />
                </ElFormItem>
                <ElFormItem label="层级" prop="level" type="number">
                  <ElInputNumber
                    v-model="organizeInfo.level"
                    controls-position="right"
                    :min="1"
                    :max="900"
                  />
                </ElFormItem>
                <ElFormItem label="父级ID" prop="parent_id">
                  <ElTreeSelect
                    v-model="parentIdDialog"
                    :data="deptInfoData"
                    check-strictly
                    :props="defaultProps"
                    @node-click="handleNodeClick"
                    :render-after-expand="false"
                  />
                </ElFormItem>
                <ElFormItem label="组织地址" prop="address">
                  <ElInput v-model="organizeInfo.address" />
                </ElFormItem>
                <ElFormItem label="组织邮件" prop="email">
                  <ElInput v-model="organizeInfo.email" />
                </ElFormItem>
                <ElFormItem label="是否可以创建子集" prop="add_sub">
                  <el-radio-group v-model="organizeInfo.add_sub">
                    <el-radio :value="true">是</el-radio>
                    <el-radio :value="false">否</el-radio>
                  </el-radio-group>
                </ElFormItem>
                <div class="dialog-footer pl-100px">
                  <el-button type="primary" @click="saveUserInfo(ruleFormRef)"> 保存 </el-button>
                  <el-button @click="resetInfo(ruleFormRef)">重置</el-button>
                </div>
              </ElForm>
            </el-tab-pane>
          </el-tabs>
        </div>
      </el-col>
    </el-row>
    <ElDialog v-model="deptInfoDialogShow" draggable width="600px">
      <template #header>
        <span>{{ deptDialogTitle }}</span>
      </template>
      <ElForm
        ref="ruleFormRef"
        label-width="130px"
        class="demo-ruleForm"
        size="default"
        status-icon
      >
        <ElFormItem label="组织名称" prop="name">
          <ElInput v-model="deptInfo.name" />
        </ElFormItem>
        <ElFormItem label="上级名称" prop="">
          <ElTreeSelect
            v-model="parentIdDialog"
            :data="deptInfoData"
            check-strictly
            :props="defaultProps"
            @node-click="handleNodeClick"
            :render-after-expand="false"
          />
        </ElFormItem>
        <ElFormItem label="排序" prop="sort_no" type="number">
          <ElInputNumber
            v-model="organizeInfo.sort_no"
            controls-position="right"
            :min="1"
            :max="900"
          />
        </ElFormItem>
        <ElFormItem label="层级" prop="level" type="number">
          <ElInputNumber
            v-model="organizeInfo.level"
            controls-position="right"
            :min="1"
            :max="900"
          />
        </ElFormItem>
        <ElFormItem label="父级ID" prop="parent_id">
          <ElInput v-model="organizeInfo.parent_id" />
        </ElFormItem>
        <ElFormItem label="组织地址" prop="address">
          <ElInput v-model="organizeInfo.address" />
        </ElFormItem>
        <ElFormItem label="组织邮件" prop="email">
          <ElInput v-model="organizeInfo.email" />
        </ElFormItem>
        <ElFormItem label="是否可以创建子集" prop="add_sub">
          <el-radio-group v-model="organizeInfo.add_sub">
            <el-radio :value="1">是</el-radio>
            <el-radio :value="0">否</el-radio>
          </el-radio-group>
        </ElFormItem>
      </ElForm>

      <template #footer>
        <span class="dialog-footer text-center">
          <el-button @click="deptInfoDialogShow = false">关闭</el-button>
          <el-button type="primary" @click="savedeptInfoDialogShow"> 保存 </el-button>
        </span>
      </template>
    </ElDialog>
  </div>
</template>

<style lang="less" scoped>
.heiBox {
  height: calc(100vh - 210px);
}
.deleteIcon {
  display: none;
}
:deep {
  .el-tabs__nav-wrap:after {
    height: 0;
  }
  .el-tree .el-tree-node__content:hover {
    background-color: rgba(15, 195, 209, 0.19); /* 示例背景色 */
    .el-tree-node__expand-icon {
      color: rgba(15, 195, 209);
    }
    .icon-delete {
      display: block;
      color: rgba(15, 195, 209);
    }
  }
}
</style>
