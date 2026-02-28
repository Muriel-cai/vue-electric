<template>
  <div style="width: 80vh">
    <!--表格树内容栏-->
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
      <ElRow>
        <!-- <ElCol :span="16">
          <ElFormItem label="用户编码" prop="userAcct">
            <ElInput v-model="userInfo.userAcct" />
          </ElFormItem>
        </ElCol> -->
        <ElFormItem label="登录账号" prop="login_name">
          <ElInput v-model="userInfo.login_name" />
        </ElFormItem>
        <ElCol :span="8">
          <ElFormItem label="状态" prop="status">
            <!-- <el-switch
              v-model="userInfo.status"
              :active-value="1"
              :inactive-value="0"
              active-text="正常"
              inactive-text="停用"
            /> -->
            <el-radio v-model="userInfo.status" :label="1">启用</el-radio>
            <el-radio v-model="userInfo.status" :label="0">停用</el-radio>
          </ElFormItem>
        </ElCol>
      </ElRow>
      <ElFormItem label="登录密码" prop="password">
        <ElInput v-model="userInfo.password" type="password" show-password />
        <!-- <ElRow v-if="userInfoDialogMode == 2">
          <ElCol :span="19">
            <ElInput v-model="userInfo.password" type="password" show-password />
          </ElCol>
          <ElCol :span="4" :offset="1">
            <ElButton label="" type="primary" @click="handleResetPassword">重置密码</ElButton>
          </ElCol>
        </ElRow> -->
      </ElFormItem>
      <ElRow>
        <ElCol :span="16">
          <ElFormItem label="昵称" prop="nick_name">
            <ElInput v-model="userInfo.nick_name" />
          </ElFormItem>
          <ElFormItem label="真实姓名" prop="real_name">
            <ElInput v-model="userInfo.real_name" />
          </ElFormItem>
          <ElFormItem label="用户类型" prop="user_type">
            <el-select v-model="userInfo.user_type" placeholder="请选择" style="width: 100%">
              <el-option
                v-for="item in typeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </ElFormItem>
        </ElCol>
        <ElCol :span="8">
          <ElFormItem label="头像" prop="img_url">
            <el-upload
              ref="uploadBoxRef"
              class="avatar-uploader"
              accept="image/gif,image/c,image/jpg,image/png"
              :auto-upload="false"
              :show-file-list="false"
              @change="handleFileChange"
              :limit="1"
            >
              <template #trigger>
                <img v-if="userInfo.img_url" :src="userInfo.img_url" class="avatar" />
                <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
              </template>
            </el-upload>
          </ElFormItem>
        </ElCol>
      </ElRow>
      <ElFormItem label="联系电话" prop="tel">
        <ElInput v-model="userInfo.tel" />
      </ElFormItem>
      <ElFormItem label="邮箱地址" prop="email">
        <ElInput v-model="userInfo.email" />
      </ElFormItem>
      <ElFormItem label="通讯地址" prop="address">
        <ElInput v-model="userInfo.address" />
      </ElFormItem>
      <!-- <ElFormItem label="备注" prop="remark">
        <ElInput v-model="userInfo.remark" type="textarea" />
      </ElFormItem> -->
      <div class="dialog-footer pl-100px">
        <el-button type="primary" @click="saveUserInfo(ruleFormRef)"> 保存 </el-button>
        <el-button @click="resetInfo(ruleFormRef)">重置</el-button>
      </div>
    </ElForm>
  </div>
</template>
<script setup lang="ts">
import { reactive, ref, onMounted, watch } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElCol,
  ElRow,
  ElButton,
  ElMessage,
  ElDialog,
  ElRadioGroup,
  ElRadio,
  ElTag,
  ElUpload,
  ElSelect,
  ElOption,
  ElSwitch,
  ElIcon,
  ElMessageBox,
  ElTreeSelect,
  FormRules
} from 'element-plus'
import { Search, Plus } from '@element-plus/icons-vue'
import { addUserApi, updateUserApi, getUserApi, resetUserPasswordApi } from '@/api/user'
import { getProfileApi } from '@/api/role'
import { userSearchType } from '@/api/role/types'
import { uploadImages, getFilePreviewUrl } from '@/utils/upload'
// import { SearchUserType, ResetUserPasswordType } from '@/api/systemman/userman/types'
import { validPassword, validphone } from '@/utils/validate'
import { extend, pick } from 'lodash-es'
const user_id = ref()
// 添加文件列表状态管理
const fileList = ref<FileItem[]>([])
const uploadBoxRef = ref<any>(null)
// 定义文件类型接口
interface FileItem {
  name: string
  url: string
  raw: File
}
const typeOptions = [
  {
    value: 1,
    label: '普通用户'
  },
  {
    value: 2,
    label: '平台用户'
  },
  {
    value: 3,
    label: '超级管理员'
  }
]
const userInfo = reactive({
  id: '',
  dept_id: undefined,
  login_name: '',
  nick_name: '',
  real_name: '',
  password: '',
  sex: '',
  email: '',
  tel: '',
  user_type: 1,
  status: 0,
  img_url: '',
  address: ''
})
const props = defineProps({
  userId: {
    type: [String, Number],
    default: ''
  }
})
const ruleFormRef = ref<FormInstance>()
const userRules = reactive<FormRules>({
  userName: [
    { required: true, message: '请输入用户账号', trigger: 'blur' },
    { min: 1, max: 30, message: '账号长度1到30', trigger: 'blur' }
  ]
})
// 监听 props.userId 的变化，以便在父组件中的 userId 改变时能同步更新
// watch(
//   () => props.userId,
//   (newUserId) => {
//     // console.log(newUserId, '== newUs-----erId')
//     if (newUserId) {
//       user_id.value = props.userId
//       // 如果需要，可以根据新的 userId 获取用户详情
//       getUserInfo(user_id.value)
//     }
//   }
// )
onMounted(() => {
  user_id.value = props.userId
  // getUserInfo(user_id.value)
})
/*获取用户信息*/
const getUserInfo = async (userId) => {
  getUserApi({ id: userId })
    .then((res) => {
      // console.log('res--获取用户信息', res.data)
      extend(
        userInfo,
        pick(
          res.data,
          'id',
          'dept_id',
          'login_name',
          'nick_name',
          'real_name',
          'user_type',
          'password',
          'sex',
          'email',
          'tel',
          'status',
          'img_url',
          'address'
        )
      )
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
// 处理文件选择
const handleFileChange = async (uploadFile: any, uploadFiles: FileItem[]) => {
  // 限制只保留最新选择的文件
  fileList.value = uploadFiles.slice(-1)
  // 预览图片
  if (fileList.value.length > 0) {
    const file = fileList.value[0].raw
    userInfo.img_url = await getFilePreviewUrl(file)
    // 执行上传
    const result = await uploadImages([file], {
      multiple: false, // 单张上传
      onProgress: (progress) => {
        console.log('上传进度:', progress)
      }
    })
    if (result.success && result.data?.url) {
      console.log(result.data, '====返回的图片地址')
      // userInfo.img_url = result.data.url
      ElMessage.success('上传成功')
    } else {
      ElMessage.error(result.error || '上传失败')
    }
  }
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
      // getUserList()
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
      ElMessageBox.confirm('确定要修改用户信息么？', 'Warning', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          updateUserInfo()
        })
        .catch(() => {
          ElMessage({
            type: 'info',
            message: '取消修改'
          })
        })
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
      emit('save')
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const resetInfo = async (formEl: FormInstance | undefined) => {}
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
defineExpose({
  getUserInfo
  // 可以暴露更多需要被父组件调用的方法
})
const emit = defineEmits(['save'])
</script>
<style scoped>
.avatar-uploader .avatar {
  width: 90px;
  height: 90px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 90px;
  height: 90px;
  text-align: center;
}
</style>
