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
import { userSearchType } from '@/api/role/types'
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
const deptListDataDialog = ref()
const deptListDataSearch = reactive([])
const defaultProps = {
  children: 'children',
  label: 'deptName',
  value: 'deptId'
}

const roleList = ref()
const ruleFormRef = ref<FormInstance>()
const userRules = reactive<FormRules>({
  userName: [
    { required: true, message: '请输入用户账号', trigger: 'blur' },
    { min: 1, max: 30, message: '账号长度1到30', trigger: 'blur' }
  ]
})

onMounted(() => {})
const handleNodeClick = (data: any) => {
  console.log('nodeclick', data)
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
const resetInfo = async (formEl: FormInstance | undefined) => {}
</script>

<template>
  <div>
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
      <ElFormItem label="组织编码" prop="userAcct">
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
      <div class="dialog-footer pl-100px">
        <el-button type="primary" @click="saveUserInfo(ruleFormRef)"> 保存 </el-button>
        <el-button @click="resetInfo(ruleFormRef)">重置</el-button>
      </div>
    </ElForm>
  </div>
</template>

<style lang="less" scoped></style>
