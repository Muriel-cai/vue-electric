<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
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
  ElMessageBox,
  ElTreeSelect,
  FormRules,
  FormInstance,
  ElPopconfirm
} from 'element-plus'

import { Search, Plus } from '@element-plus/icons-vue'
import {
  getDeptSimpleLisApi,
  getUserListApi,
  // getUserRoleListApi,
  addUserApi,
  updateUserApi,
  delUserApi,
  resetUserPasswordApi,
  enablestatusApi
} from '@/api/department'
import { getRoleListApi } from '@/api/role'
import { userSearchType } from '@/api/role/types'
// import { SearchUserType, ResetUserPasswordType } from '@/api/systemman/userman/types'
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
  deptId: undefined,
  remark: '',
  userType: ''
})
const tableUserDataList = ref()
const totalCount = ref(0)
const userInfoDialogShow = ref(false)
const userInfoDialogMode = ref(1) // 1-新增 2-修改

const deptListDataDialog = ref()
const deptListDataSearch = reactive([])
const defaultProps = {
  children: 'children',
  label: 'deptName',
  value: 'deptId'
}

const roleList = ref()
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
// let userTypeOption = [
//   {
//     name: '普通用户',
//     id: 1
//   },
//   {
//     name: '系统平台用户 ',
//     id: 2
//   }
// ]
const searchFilters = reactive<userSearchType>({
  userName: '',
  deptId: undefined,
  mobile: '',
  state: undefined,
  page: 1,
  page_size: 20
})

const ruleFormRef = ref<FormInstance>()
const userRules = reactive<FormRules>({
  userName: [
    { required: true, message: '请输入用户账号', trigger: 'blur' },
    { min: 1, max: 30, message: '账号长度1到30', trigger: 'blur' }
  ]
})

onMounted(() => {
  // searchFilters.pageIndex = 1
  getUserList()
  getDeptSimpleList()
})

const handleNodeClick = (data: any) => {
  console.log('nodeclick', data)
}

const searchUserList = async () => {
  searchFilters.pageIndex = 1
  getUserList()
}

const getUserList = async () => {
  // console.log(searchFilters, '=========SearchUserType')
  await getUserListApi(searchFilters)
    .then((res) => {
      // console.log('res', res.data)
      totalCount.value = res.data.totalCount
      tableUserDataList.value = res.data.dataList
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}

function HandleAdd() {
  console.log('add')
  userInfo.roleId = 0
  userInfo.userName = ''
  userInfo.deptId = undefined
  userInfo.email = ''
  userInfo.mobile = ''
  userInfo.userAcct = ''
  userInfo.remark = ''
  userInfo.status = 0
  userInfo.userType = 1
  userInfo.password = ''
  userInfo.userId = 0
  userInfoDialogMode.value = 1
  getRoleSimpleList()
  userInfoDialogShow.value = true
}
function handleEdit(row) {
  console.log(row)
  extend(
    userInfo,
    pick(
      row,
      'roleId',
      'userName',
      'deptId',
      'email',
      'mobile',
      'userAcct',
      'remark',
      'status',
      'userType',
      'password',
      'userId'
    )
  )
  getRoleSimpleList()
  // getUserRoleList()
  // userInfo.roleList = row.roleList
  userInfoDialogMode.value = 2
  userInfoDialogShow.value = true
}
function handleDelete(row) {
  extend(userInfo, pick(row, 'userId', 'userName', 'deptId', 'email', 'mobile', 'userId'))
  delUserInfo()
    .then(() => {
      ElMessage.success('删除成功！')
    })
    .catch((err) => {
      console.log(err)
    })
}
const enablestatus = async (row) => {
  console.log(row)
  let data = {
    userId: row.userId,
    status: row.status == 1 ? 0 : 1 //0-启用 1-禁用
  }
  await enablestatusApi(data)
    .then((res) => {
      console.log('res', res.data)
      ElMessage.success('重置成功')
      getUserList()
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
function handleResetPassword() {
  let param: ResetUserPasswordType = {
    userId: userInfo.userId,
    userPwd: userInfo.password
  }
  console.log(param, '重置密码----', userInfo)
  resetUserPassword(param)
}
const resetUserPassword = async (data: ResetUserPasswordType) => {
  await resetUserPasswordApi(data)
    .then((res) => {
      console.log('res', res.data)
      ElMessage.success('重置成功')
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const saveUserInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      console.log('submit!')
      if (userInfoDialogMode.value === 1) {
        addUserInfo()
      } else {
        updateUserInfo()
      }
      getUserList()
    } else {
      console.log('error submit!', fields)
    }
  })
}
const updateUserInfo = async () => {
  await updateUserApi(userInfo)
    .then((res) => {
      console.log('res', res.data)
      ElMessage.success('修改成功')
      getUserList()
      userInfoDialogShow.value = false
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}

const addUserInfo = async () => {
  await addUserApi(userInfo)
    .then((res) => {
      console.log('res', res.data)
      ElMessage.success('添加成功')
      getUserList()
      userInfoDialogShow.value = false
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}

const delUserInfo = async () => {
  await delUserApi(userInfo)
    .then((res) => {
      console.log('res', res.data)
      ElMessage.success('删除成功')
      getUserList()
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}

const getDeptSimpleList = async () => {
  await getDeptSimpleLisApi()
    .then((res) => {
      deptListDataSearch.push(...res.data)
      deptListDataDialog.value = res.data
    })
    .catch((err) => {
      console.log(err)
    })
}

const getRoleSimpleList = async () => {
  let paramsData = {
    roleName: '',
    pageIndex: 1,
    pageSize: 100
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
const handleFileChange = (uploadFile: any, uploadFiles: FileItem[]) => {
  // debugger
  // 限制只保留最新选择的一个文件
  fileList.value = uploadFiles.slice(-1)
  console.log(fileList.value)
  // 预览图片
  if (fileList.value.length > 0) {
    const file = fileList.value[0].raw
    const reader = new FileReader()
    reader.onload = (e) => {
      userInfo.img_url = e.target?.result as string
    }
    reader.readAsDataURL(file)
    upAvatar()
  }
}
const upAvatar = async () => {
  const formData = new FormData()
  console.log(fileList.value, '=====')
  formData.append('file', fileList.value)
  // try {
  //   // 无需传 headersType，封装函数自动判断
  //   const uploadRes = await request({
  //     url: '/api/v1/auth/avatar',
  //     method: 'post',
  //     data: formData // 传 FormData，触发自动设置 Content-Type
  //   })
  //   userInfo.img_url = uploadRes.data.url
  // } catch (err) {
  //   console.error('头像上传失败:', err)
  // }
  try {
    // 关键：用 FormData 封装文件（不能用普通对象）
    const formData = new FormData()
    // 第一个参数 "avatar"：需与后端接口的参数名一致（如后端用 @RequestParam("avatar")）
    // 第二个参数：原生 File 对象（selectedFile.value）
    // 第三个参数（可选）：自定义文件名（如不填则用原文件名）
    formData.append('file', fileList.value[0].raw)
    // 发送 Axios 请求
    const response = await axios.post(
      'http://116.62.111.149:15080/api/v1/auth/avatar', // 你的上传接口地址
      formData, // 请求体：直接传 FormData 对象（无需 JSON.stringify）
      {
        // 关键：无需手动设置 Content-Type！Axios 会自动识别 FormData 并添加正确头（含 boundary）
        headers: {
          // 仅添加 Token 等自定义头（如无则省略）
          Authorization: `Bearer ${getStorage('token')}`
          // 错误做法：手动设置 Content-Type，会导致丢失 boundary
          // 'Content-Type': 'multipart/form-data'
        }
        // 可选：添加进度监听（如显示上传进度）
        // onUploadProgress: (progressEvent) => {
        //   const progress = (progressEvent.loaded / progressEvent.total) * 100;
        //   console.log(`上传进度：${progress.toFixed(2)}%`);
        // }
      }
    )

    // 上传成功后的处理（如更新头像地址）
    console.log('头像上传成功！')
    console.log('新头像地址：', response.data.data.img_url)
  } catch (error) {
    // 错误处理（如格式错误、后端异常）
    console.error('上传失败：', error.response?.data || error.message)
    alert('头像上传失败，请检查文件格式或网络！')
  }
}
const getUserRoleList = async () => {
  let param = {
    userId: userInfo.userId
  }
  await getRoleListApi(param)
    .then((res) => {
      if (res.code === 200) {
        userInfo.roleList = res.data
      }
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
/**重置*/
function reset() {
  searchFilters.userName = ''
  searchFilters.deptId = undefined
  searchFilters.mobile = ''
}
const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`)
  searchFilters.pageSize = val
  getUserList()
}
const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`)
  searchFilters.pageIndex = val
  getUserList()
}
</script>

<template>
  <div>
    <!--工具栏-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]">
      <div>
        <ElForm :inline="true" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <ElFormItem style="min-width: 160px">
                <ElTreeSelect
                  v-model="searchFilters.deptId"
                  :data="deptListDataSearch"
                  check-strictly
                  :props="defaultProps"
                  clearable
                  @node-click="handleNodeClick"
                  :render-after-expand="false"
                  placeholder="所属机构"
                  size="small"
                />
              </ElFormItem>
              <ElFormItem>
                <ElInput
                  v-model="searchFilters.userName"
                  size="small"
                  clearable
                  placeholder="用户名称"
                />
              </ElFormItem>
              <ElFormItem>
                <ElInput
                  v-model="searchFilters.mobile"
                  size="small"
                  clearable
                  placeholder="联系电话"
                />
              </ElFormItem>
              <ElFormItem style="min-width: 160px">
                <ElSelect v-model="searchFilters.state" size="small" placeholder="请选择状态">
                  <ElOption
                    v-for="item in stateOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </ElSelect>
              </ElFormItem>
              <ElFormItem>
                <ElButton perms="sys:menu:view" type="primary" size="small" @click="searchUserList"
                  ><ElIcon><Search /></ElIcon>查询</ElButton
                >
              </ElFormItem>
              <ElFormItem> <el-button size="small" @click="reset">重置 </el-button> </ElFormItem>
            </dd>
          </dl>
        </ElForm>
      </div>
    </div>
    <!--表格树内容栏-->
    <el-row :gutter="12">
      <el-col :sm="5" :md="5" :lg="4" :xl="3">
        <div class="relative p-10px bg-[var(--conteng-bg-color)] leftBox">
          <p class="mb-20px"> 线路列表</p>
          <div v-if="policeList && policeList.length > 0">
            <div class="pl-10px" v-for="(item, index) in policeList" :key="index">
              <p
                class="text-14px mb-10px cursor-pointer"
                :style="{
                  color:
                    item.lineId == searchFilters.lineId
                      ? 'var(--el-color-primary)'
                      : 'var(--el-color-info)'
                }"
                @click="checkLine(item.lineId)"
                >{{ item.lineName }}
              </p>
            </div>
          </div>
          <div v-else>
            <p class="text-14px text-[var(--el-color-info)]">暂无线路数据</p>
          </div>
        </div>
      </el-col>
      <el-col :sm="19" :md="19" :lg="20" :xl="21">
        <div></div>
      </el-col>
    </el-row>
    <!-- <div class="my-12px">
      <ElButton type="primary" size="small" @click="HandleAdd">新增</ElButton>
    </div>
    <div class="tableBox mb-12px">
      <div class="RadiusButtom">
        <ElTable
          :data="tableUserDataList"
          style="width: 100%"
          rowKey="id"
          element-loading-text="加载中"
          class="listTable"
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
            prop="id"
            header-align="center"
            align="center"
            width="80"
            label="序号"
            type="index"
          />
          <ElTableColumn
            prop="userId"
            label="用户编"
            minWidth="120"
            show-overflow-tooltip
            header-align="center"
            align="center"
          /> 
          <ElTableColumn
            prop="userName"
            label="用户账号"
            minWidth="150"
            show-overflow-tooltip
            header-align="center"
            align="center"
          />
          <ElTableColumn
            prop="userAcct"
            label="用户名称"
            minWidth="120"
            show-overflow-tooltip
            header-align="center"
            align="center"
          />
          <ElTableColumn
            prop="deptName"
            label="所属部门"
            minWidth="120"
            show-overflow-tooltip
            header-align="center"
            align="center"
          />
          <ElTableColumn
            prop="status"
            header-align="center"
            align="center"
            width="120"
            label="状态"
          >
            <template #default="scope">
              <ElTag :type="scope.row.status === 0 ? 'success' : 'danger'" size="small">{{
                scope.row.status === 0 ? '正常' : '禁用'
              }}</ElTag>
            </template>
          </ElTableColumn>

          <ElTableColumn
            prop="createTime"
            label="创建时间"
            minWidth="120"
            show-overflow-tooltip
            header-align="center"
            align="center"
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
                size="small"
                label="编辑"
                type="primary"
                perms="sys:menu:edit"
                @click="handleEdit(scope.row)"
                >编辑</ElButton
              >
              <el-popconfirm
                width="200"
                :title="
                  scope.row.status === 0 ? ' 禁用此用户，是否继续？' : '恢复此用户，是否继续？'
                "
                @confirm="enablestatus(scope.row)"
              >
                <template #reference>
                  <el-button type="primary" link @click.stop="" size="small" perms="sys:menu:delete"
                    >{{ scope.row.status === 0 ? ' 禁用' : '恢复' }}
                  </el-button>
                </template>
              </el-popconfirm>
              <el-popconfirm
                width="200"
                title=" 删除此用户，是否继续？"
                @confirm="handleDelete(scope.row)"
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
      <div class="mb-10px mt-5px flex justify-end paginationBox">
        <ElPagination
          v-model:current-page="searchFilters.pageIndex"
          v-model:page-size="searchFilters.pageSize"
          :page-sizes="[20, 100, 200, 500, 1000]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="totalCount"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div> -->
    <ElDialog v-model="userInfoDialogShow" width="30em" draggable>
      <template #header>
        <span>用户信息</span>
      </template>
      <ElForm
        ref="ruleFormRef"
        :rules="userRules"
        size="default"
        class="demo-ruleForm"
        :model="userInfo"
        label-width="100px"
        label-position="right"
      >
        <!-- <ElFormItem v-if="userInfoDialogMode == 2" label="用户编码" prop="userId">
          <ElInput v-model="userInfo.userId" readonly />
        </ElFormItem> -->
        <ElFormItem label="用户名称" prop="userAcct">
          <ElInput v-model="userInfo.userAcct" />
        </ElFormItem>
        <ElFormItem label="用户账号" prop="userName">
          <ElInput v-model="userInfo.userName" />
        </ElFormItem>
        <ElFormItem label="用户密码" prop="password">
          <ElInput
            v-if="userInfoDialogMode == 1"
            v-model="userInfo.password"
            type="password"
            show-password
          />
          <ElRow v-if="userInfoDialogMode == 2">
            <ElCol :span="19">
              <ElInput v-model="userInfo.password" type="password" show-password />
            </ElCol>
            <ElCol :span="4" :offset="1">
              <ElButton label="" type="primary" @click="handleResetPassword">重置密码</ElButton>
            </ElCol>
          </ElRow>
        </ElFormItem>

        <ElFormItem label="状态" prop="status">
          <ElSelect v-model.number="userInfo.status">
            <ElOption label="正常" :value="0" />
            <ElOption label="停用" :value="1" />
          </ElSelect>
        </ElFormItem>

        <ElFormItem label="所属机构" prop="deptId">
          <ElTreeSelect
            v-model="userInfo.deptId"
            :data="deptListDataDialog"
            check-strictly
            :props="defaultProps"
            @node-click="handleNodeClick"
            :render-after-expand="false"
          />
        </ElFormItem>
        <ElFormItem label="角色类型" prop="userType">
          <ElSelect v-model="userInfo.roleId" placeholder="选择角色">
            <el-option
              v-for="item in roleList"
              :key="item.roleId"
              :label="item.roleName"
              :value="item.roleId"
            />
          </ElSelect>
        </ElFormItem>
        <ElFormItem label="用户类型" prop="userType">
          <!-- <ElSelect v-model="userInfo.userType" placeholder="选择角色">
            <el-option
              v-for="item in userTypeOption"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </ElSelect> -->
          <el-radio-group v-model="userInfo.userType">
            <el-radio :label="1">普通</el-radio>
            <el-radio :label="2">系统平台用户</el-radio>
          </el-radio-group>
        </ElFormItem>
        <ElFormItem label="手机号" prop="mobile">
          <ElInput v-model="userInfo.mobile" />
        </ElFormItem>
        <ElFormItem label="email" prop="email">
          <ElInput v-model="userInfo.email" />
        </ElFormItem>
        <ElFormItem label="备注" prop="remark">
          <ElInput v-model="userInfo.remark" type="textarea" />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <span class="dialog-footer text-center">
          <el-button @click="userInfoDialogShow = false">关闭</el-button>
          <el-button type="primary" @click="saveUserInfo(ruleFormRef)"> 保存 </el-button>
        </span>
      </template>
    </ElDialog>
  </div>
</template>

<style lang="less" scoped></style>
