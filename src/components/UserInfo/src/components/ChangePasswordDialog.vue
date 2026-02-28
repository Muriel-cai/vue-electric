<script setup lang="ts">
import { useI18n } from '@/hooks/web/useI18n'
import { ref, reactive, computed } from 'vue'
import { Dialog } from '@/components/Dialog'
import { Form } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { useValidator } from '@/hooks/web/useValidator'
import { FormSchema } from '@/components/Form'
import { ElButton, ElMessage } from 'element-plus'
import { useDesign } from '@/hooks/web/useDesign'
import { changePasswordApi } from '@/api/login'

const { getPrefixCls } = useDesign()
const prefixCls = getPrefixCls('change-password-dialog')

const { required, minLength } = useValidator()

const { t } = useI18n()

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'onSuccess'])

// 控制对话框显示隐藏
const dialogPasswordVisible = computed({
  get: () => props.modelValue,
  set: (val) => {
    emit('update:modelValue', val)
  }
})

// 表单验证规则
const rules = reactive({
  old_password: [required('请输入旧密码')],
  new_password: [required('请输入新密码'), minLength(6, '新密码不能少于6位')]
})

// 表单结构
const schema: FormSchema[] = reactive([
  {
    label: '旧密码',
    field: 'old_password',
    component: 'Input',
    componentProps: {
      type: 'password',
      showPassword: true,
      placeholder: '请输入旧密码'
    }
  },
  {
    label: '新密码',
    field: 'new_password',
    component: 'Input',
    componentProps: {
      type: 'password',
      showPassword: true,
      placeholder: '请输入新密码'
    }
  }
])

const { formRegister, formMethods } = useForm({
  initialValues: {
    old_password: '',
    new_password: ''
  }
})

const { getFormData, getElFormExpose, resetFields } = formMethods

// 提交修改密码请求
const handleChangePassword = async () => {
  const formExpose = await getElFormExpose()
  formExpose?.validate(async (valid) => {
    if (valid) {
      try {
        const formData = await getFormData()
        let pswStr = formData.old_password + ':CNooEE'
        formData.old_password = CryptoJS.MD5(pswStr).toString(CryptoJS.enc.Hex).toLowerCase()
        // 准备提交的数据（移除确认密码字段）
        const submitData = {
          old_password: formData.old_password,
          new_password: formData.new_password
        }
        const res = await changePasswordApi(submitData).catch(() => {})
        if (res) {
          clear()
          replace('/login')
        }
      } catch (error) {
        console.error('修改密码失败:', error)
        ElMessage.error(t('password.networkError'))
      }
    }
  })
}

// 取消操作
const handleCancel = () => {
  dialogPasswordVisible.value = false
  resetFields()
}
</script>

<template>
  <Dialog v-model="dialogPasswordVisible" width="500px" :class="prefixCls" title="修改密码">
    <Form :is-col="false" :schema="schema" :rules="rules" @register="formRegister" />
    <template #footer>
      <ElButton @click="handleCancel">取消</ElButton>
      <ElButton type="primary" @click="handleChangePassword">确认</ElButton>
    </template>
  </Dialog>
</template>

<style lang="less" scoped>
:global(.v-change-password-dialog) {
  @media (width <= 767px) {
    max-width: calc(100vw - 16px);
  }

  .el-form-item {
    margin-bottom: 16px;
  }
}
</style>
