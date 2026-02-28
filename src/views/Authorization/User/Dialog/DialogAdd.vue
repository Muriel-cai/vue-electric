<template>
  <!--项目-->
  <el-dialog v-model="editDialogShow" width="50em" title="新增用户" draggable>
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
      <ElRow>
        <ElCol :span="16">
          <ElFormItem label="登录账号" prop="login_name">
            <ElInput v-model="userInfo.login_name" />
          </ElFormItem>
        </ElCol>
        <ElCol :span="8">
          <ElFormItem label="状态" prop="status">
            <el-switch v-model="userInfo.status" :active-value="1" :inactive-value="0" />
          </ElFormItem>
        </ElCol>
      </ElRow>
      <ElRow>
        <ElCol :span="16">
          <ElFormItem label="登录密码" prop="password">
            <ElInput v-model="userInfo.password" type="password" show-password />
          </ElFormItem>
          <ElFormItem label="真实名字" prop="real_name">
            <ElInput v-model="userInfo.real_name" />
          </ElFormItem>
          <ElFormItem label="昵称" prop="nick_name">
            <ElInput v-model="userInfo.nick_name" />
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
      <ElFormItem label="性别" prop="sex">
        <el-radio-group v-model="userInfo.sex">
          <el-radio label="男">男</el-radio>
          <el-radio label="女">女</el-radio>
        </el-radio-group>
      </ElFormItem>
      <ElFormItem label="邮箱地址" prop="email">
        <ElInput v-model="userInfo.email" />
      </ElFormItem>
      <ElFormItem label="通讯地址" prop="address">
        <ElInput v-model="userInfo.address" />
      </ElFormItem>
    </ElForm>
    <template #footer>
      <span class="dialog-footer text-right">
        <el-button type="primary" @click="addUserInfo(ruleFormRef)"> 确定 </el-button>
        <el-button @click="closeDialog">取消</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, onMounted, PropType, ref, defineExpose, emit } from 'vue'
import {
  ElRow,
  ElCol,
  ElForm,
  ElIcon,
  ElRadio,
  ElRadioGroup,
  ElFormItem,
  ElInput,
  ElInputNumber,
  ElTreeSelect,
  ElSwitch,
  ElButton,
  ElUpload,
  ElCheckbox,
  ElCheckboxGroup,
  ElDialog,
  ElMessage,
  FormRules,
  FormInstance
} from 'element-plus'
import { addUserApi, upUserAvatarApi } from '@/api/user'
import { getDeptTreeApi } from '@/api/department'
import { getRoleListApi } from '@/api/role'
import { userSearchType } from '@/api/role/types'
import { validPassword, validphone } from '@/utils/validate'
import { extend, pick } from 'lodash-es'
import { Plus } from '@element-plus/icons-vue'
import type { UploadProps } from 'element-plus'
import { uploadImages, getFilePreviewUrl } from '@/utils/upload'
const editDialogShow = ref(false)
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object as PropType<any>,
    default: () => {}
  }
})
const deptListData = ref([])
const userInfo = reactive({
  login_name: '',
  nick_name: '',
  real_name: '',
  password: '',
  sex: '',
  email: '',
  tel: '',
  status: 0,
  img_url: '',
  address: ''
})
const defaultProps = {
  children: 'children',
  label: 'name',
  value: 'id'
}
const userRules = reactive<FormRules>({
  userName: [
    { required: true, message: '请输入用户账号', trigger: 'blur' },
    { min: 1, max: 30, message: '账号长度1到30', trigger: 'blur' }
  ]
})
// 添加文件列表状态管理
const fileList = ref<FileItem[]>([])
const uploadBoxRef = ref<any>(null)
// 定义文件类型接口
interface FileItem {
  name: string
  url: string
  raw: File
}
const emit = defineEmits(['save'])
onMounted(() => {})
const setDialog = async () => {
  editDialogShow.value = true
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
const handleNodeClick = (data: any) => {
  console.log('nodeclick', data)
}
defineExpose({ setDialog })
/**保存 */
const addUserInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      addUserApi(userInfo)
        .then((res) => {
          ElMessage({
            message: '新增成功',
            type: 'success'
          })
          editDialogShow.value = false
          emit('save')
        })
        .catch((err) => {
          console.log(err)
        })
    } else {
      console.log('error submit!', fields)
    }
  })
  // formEl.resetFields()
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
const closeDialog = () => {
  // 关闭弹窗
  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
}
</script>
<style scope lang="less">
.descBox {
  border: 1px solid var(--el-border-color-light);
  border-radius: 2px;
}
.avatar {
  width: 100px;
  height: 100px;
}
</style>
