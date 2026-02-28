<template>
  <div>
    <!--工具栏-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <ElForm ref="from" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <ElFormItem style="min-width: 160px" class="mr-12px">
                <ElTreeSelect
                  v-model="searchFilters.dept_id"
                  :data="deptListData"
                  check-strictly
                  :props="defaultProps"
                  clearable
                  @node-click="handleNodeClick"
                  :render-after-expand="false"
                  placeholder="所属机构"
                />
              </ElFormItem>
              <ElFormItem class="mr-12px">
                <ElInput v-model="searchFilters.real_name" clearable placeholder="用户名称" />
              </ElFormItem>
              <ElFormItem class="mr-12px">
                <ElInput v-model="searchFilters.login_name" clearable placeholder="登录名称" />
              </ElFormItem>
              <ElFormItem style="min-width: 160px" class="mr-12px">
                <ElSelect v-model="searchFilters.status" placeholder="请选择状态">
                  <ElOption
                    v-for="item in stateOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </ElSelect>
              </ElFormItem>
              <ElFormItem>
                <ElButton
                  perms="sys:menu:view"
                  type="primary"
                  class="mr-12px"
                  @click="searchUserList"
                  ><ElIcon><Search /></ElIcon>查询</ElButton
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
          <p class="text-14px flex justify-between items-center p-10px">
            <span class="mx-10px">用户列表</span>
            <span @click="HandleAdd">
              <i class="iconfont mr-8px icon-jiahao cursor-pointer color-primary"></i>
            </span>
          </p>
          <div v-if="userList && userList.length > 0">
            <div class="pl-10px userName" v-for="(item, index) in userList" :key="index">
              <p
                class="text-14px flex justify-between items-center"
                :style="{
                  color: item.id == checkId ? 'var(--el-color-primary)' : 'var(--el-color-info)'
                }"
                @click="handleCheck(item.id)"
              >
                <span class="cursor-pointer">{{ item.login_name }}</span
                ><span>
                  <!-- <el-popover placement="bottom" width="160" trigger="click" :visible="lockVisible">
                    <P class="mb-10px">你确定要锁定吗?</P>
                    <div style="text-align: right; margin: 0">
                      <el-button type="text" size="small" @click="lockVisible = false">
                        取消
                      </el-button>
                      <el-button type="primary" size="small" @click="lockVisible = false">
                        确定
                      </el-button>
                    </div>
                    <template #reference>
                      <i
                        class="iconfont icon-lock cursor-pointer mr-5px"
                        @click="lockVisible = true"
                      >
                      </i>
                    </template>
                  </el-popover> -->
                  <el-popconfirm
                    placement="bottom"
                    title="你确定要删除吗？"
                    @confirm="handleDelete(item.id)"
                    @cancel="() => {}"
                  >
                    <template #reference>
                      <i class="iconfont icon-delete cursor-pointer mr-5px"></i>
                    </template>
                  </el-popconfirm>
                  <!-- <el-popover
                    placement="bottom"
                    width="160"
                    trigger="click"
                    :visible="popoverVisibleMap[item.id]"
                    @visible-change="(visible) => (popoverVisibleMap[item.id] = visible)"
                  >
                    <P class="mb-10px">你确定要删除吗?</P>
                    <div style="text-align: right; margin: 0">
                      <el-button
                        type="text"
                        size="small"
                        @click="popoverVisibleMap[item.id] = false"
                      >
                        取消
                      </el-button>
                      <el-button type="primary" size="small" @click="handleDelete(item.id)">
                        确定
                      </el-button>
                    </div>
                    <template #reference>
                      <i
                        class="iconfont icon-delete cursor-pointer mr-5px"
                        @click="popoverVisibleMap[item.id] = !popoverVisibleMap[item.id]"
                      >
                      </i>
                    </template>
                  </el-popover> -->
                  <!-- <i class="iconfont icon-delete cursor-pointer" @click="handleDelete"></i> -->
                </span>
              </p>
            </div>
          </div>
          <div v-else>
            <p class="text-14px text-[var(--el-color-info)]">暂无用户信息</p>
          </div>
        </div>
      </el-col>
      <el-col :sm="17" :md="17" :lg="18" :xl="20">
        <div class="relative p-10px bg-[var(--conteng-bg-color)] heiBox">
          <el-tabs
            class="details-tabs"
            v-model="activeName"
            style="padding-top: 0px"
            @tab-change="handleTabChange"
          >
            <el-tab-pane label="用户信息" name="userDetail" lazy>
              <UserInformation ref="UserInfoRef" :userId="checkId" @save="getUserList" />
            </el-tab-pane>
            <el-tab-pane label="角色列表" name="roleList" lazy>
              <RoleList ref="roleListRef" :userId="checkId" />
            </el-tab-pane>
            <el-tab-pane label="项目信息" name="projectInfo" lazy>
              <ProjectInfo ref="projectInfoRef" :userId="checkId" />
            </el-tab-pane>
            <el-tab-pane label="项目组" name="projectTeam" lazy>
              <ProjectTeam ref="projectTeamRef" :userId="checkId" />
            </el-tab-pane>
            <el-tab-pane label="电箱设备" name="electricEq" lazy>
              <ElectricEq ref="ElectricEqRef" :userId="checkId" />
            </el-tab-pane>
          </el-tabs>
        </div>
      </el-col>
    </el-row>
    <DialogAdd ref="DialogAddRef" @save="getUserList" />
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted, nextTick } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElTable,
  ElCol,
  ElRow,
  ElTableColumn,
  ElButton,
  ElMessage,
  ElDialog,
  ElRadioGroup,
  ElRadio,
  ElTag,
  ElSelect,
  ElOption,
  ElIcon,
  ElPagination,
  ElTreeSelect,
  FormRules,
  FormInstance,
  ElPopconfirm,
  ElPopover,
  ElTabs,
  ElTabPane
} from 'element-plus'
import { Search, Plus } from '@element-plus/icons-vue'
import UserInformation from './pages/UserInformation.vue'
import RoleList from './pages/RoleList.vue'
import ProjectInfo from './pages/ProjectInfo.vue'
import ProjectTeam from './pages/ProjectTeam.vue'
import ElectricEq from './pages/ElectricEq.vue'
import DialogAdd from './Dialog/DialogAdd.vue'
import { getUserListApi, getUserApi, delUserApi, resetUserPasswordApi } from '@/api/user'
import { getDeptTreeApi } from '@/api/department'
import { getRoleListApi } from '@/api/role'
import { userSearchType } from '@/api/role/types'
import { SearchUserType, ResetUserPasswordType } from '@/api/systemman/userman/types'
import { validPassword, validphone } from '@/utils/validate'
import { extend, pick } from 'lodash-es'
const userInfo = reactive({
  userId: '',
  roleId: 0,
  userName: '',
  password: '',
  userAcct: '',
  userType: 1,
  email: '',
  mobile: '',
  status: 0,
  dept_id: undefined,
  remark: '',
  userType: ''
})
const totalCount = ref(0)
const userInfoDialogMode = ref(1) // 1-新增 2-修改
const userList = ref([])
const checkId = ref()
const deptListData = ref([])
const defaultProps = {
  children: 'children',
  label: 'name',
  value: 'id'
}
const props = defineProps({
  userId: {
    type: Number,
    default: () => 1
  },
  paramData: {
    type: Object,
    default: () => {}
  }
})
const activeName = ref('userDetail')
const detailTabs = reactive([])
// const deviceDetail = ref(null)
// const lines = ref(null)
const emit = defineEmits(['setview'])
const roleList = ref()
const firstId = ref()
const UserInfoRef = ref()
const projectInfoRef = ref()
const projectTeamRef = ref()
const roleListRef = ref()
const ElectricEqRef = ref()
const DialogAddRef = ref()
let stateOptions = [
  {
    value: 1,
    label: '正常'
  },
  {
    value: 0,
    label: '异常'
  }
]
const searchFilters = reactive<userSearchType>({
  real_name: '',
  login_name: '',
  status: undefined,
  dept_id: undefined,
  page: 1,
  page_size: 20
})
const popoverVisible = ref(false)
const lockVisible = ref(false)
const ruleFormRef = ref<FormInstance>()
const userRules = reactive<FormRules>({
  userName: [
    { required: true, message: '请输入用户账号', trigger: 'blur' },
    { min: 1, max: 30, message: '账号长度1到30', trigger: 'blur' }
  ]
})

onMounted(() => {
  // searchFilters.page = 1
  getUserList()
  getDeptSimpleList()
})

const handleNodeClick = (data: any) => {
  console.log('nodeclick', data)
}

const searchUserList = async () => {
  searchFilters.page = 1
  if (searchFilters.id) {
    checkId.value = searchFilters.id
  }
  getUserList()
}

const getUserList = async () => {
  await getUserListApi(searchFilters)
    .then((res) => {
      totalCount.value = res.data.total
      userList.value = res.data.data
      checkId.value = userList.value[0]?.id || ''
      firstId.value = userList.value[0]?.id || ''
      UserInfoRef.value.getUserInfo(checkId.value)
      // getUserRole(checkId.value)
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
/*获取用户信息*/
const handleCheck = async (userId: number) => {
  checkId.value = userId
  await nextTick() // 等待DOM更新（确保子组件已接收到新的userId）
  switch (activeName.value) {
    case 'userDetail':
      UserInfoRef.value?.getUserInfo(userId)
      break
    case 'roleList':
      roleListRef.value?.getRoleList(userId)
      break
    case 'projectInfo':
      projectInfoRef.value?.getProList(userId)
      break
    case 'projectTeam':
      projectTeamRef.value?.getList(userId)
      break
    case 'electricEq':
      ElectricEqRef.value?.getList(userId)
      break
    default:
      UserInfoRef.value?.getUserInfo(userId)
  }
}

function HandleAdd() {
  nextTick(() => {
    if (DialogAddRef.value) {
      DialogAddRef.value.setDialog()
    }
  })
}
const handleDelete = async (userId) => {
  try {
    await delUserApi({ id: userId })
    ElMessage.success('删除成功！')
    getUserList() // 刷新用户列表
  } catch (err) {
    console.log(err)
    ElMessage.error('删除失败，请重试！')
  }
}
const getDeptSimpleList = async () => {
  await getDeptTreeApi()
    .then((res) => {
      // deptListDataSearch.push(...res.data)
      deptListData.value = res.data
    })
    .catch((err) => {
      console.log(err)
    })
}
const getRoleSimpleList = async () => {
  let paramsData = {
    roleName: '',
    page: 1,
    page_size: 100
  }
  await getRoleListApi(paramsData)
    .then((res) => {
      roleList.value = res.data.dataList
      console.log(roleList.value, '== roleList.value ')
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 处理标签切换事件
const handleTabChange = (tabName: string) => {
  // 根据当前标签名调用对应接口
  checkId.value = firstId.value
  console.log(checkId.value, '== checkId.value ')
  switch (tabName) {
    case 'userDetail':
      if (UserInfoRef.value) {
        UserInfoRef.value.getUserInfo(checkId.value)
      }
      break
    case 'roleList':
      if (roleListRef.value) {
        roleListRef.value.getRoleList(checkId.value)
      }
      break
    case 'projectInfo':
      if (projectInfoRef.value) {
        projectInfoRef.value.getProList(checkId.value)
      }
      break
    case 'projectTeam':
      projectTeamRef.value.getList(checkId.value)
      break
    case 'electricEq':
      ElectricEqRef.value.getList(checkId.value)
      break
  }
}
/**重置*/
function reset() {
  searchFilters.real_name = ''
  searchFilters.dept_id = undefined
  searchFilters.login_name = ''
  searchFilters.status = undefined
}
const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`)
  searchFilters.page_size = val
  getUserList()
}
const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`)
  searchFilters.page = val
  getUserList()
}
</script>
<style lang="less" scoped>
.heiBox {
  height: calc(100vh - 210px);
}
:deep {
  .el-tabs__nav-wrap:after {
    height: 0;
  }
}
.userName {
  padding: 5px 10px;
  line-height: 20px;
  &:hover {
    background: var(--el-color-primary);
    opacity: 0.5;
    cursor: pointer;
    span {
      color: #fff;
    }
  }
}
</style>
