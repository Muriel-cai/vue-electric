<template>
  <!--项目-->
  <el-dialog v-model="editDialogShow" width="30em" top="10vh" draggable>
    <template #header>
      <span>{{ props.editType == '1' ? '新增' : '编辑' }}项目信息</span>
    </template>
    <el-form
      ref="ruleFormRef"
      :rules="driverRules"
      :model="driverInfo"
      label-width="100px"
      class="demo-ruleForm"
      size="default"
      status-icon
    >
      <el-form-item label="项目名称" prop="driverName">
        <el-input v-model="driverInfo.driverName" />
      </el-form-item>
      <el-form-item label="项目负责人" prop="driverName">
        <el-input v-model="driverInfo.driverName" />
      </el-form-item>
      <el-form-item label="联系电话1" prop="driverName">
        <el-input v-model="driverInfo.driverName" />
      </el-form-item>
      <el-form-item label="联系电话2" prop="driverName">
        <el-input v-model="driverInfo.driverName" />
      </el-form-item>

      <el-form-item label="所属公司" prop="deptId">
        <el-tree-select
          v-model="driverInfo.deptId"
          :data="deptListDataDialog"
          check-strictly
          :props="defaultProps"
          :render-after-expand="false"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="所属地区" prop="deptId">
        <el-tree-select
          v-model="driverInfo.deptId"
          :data="deptListDataDialog"
          check-strictly
          :props="defaultProps"
          :render-after-expand="false"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="项目坐标" prop="driverName">
        <el-input v-model="driverInfo.driverName" />
      </el-form-item>
      <el-form-item label="项目地址" prop="phone">
        <el-input v-model="driverInfo.phone" />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input type="textarea" v-model="driverInfo.remark" />
      </el-form-item>
    </el-form>

    <template #footer>
      <span class="dialog-footer text-left">
        <el-button type="primary" @click="handleSaveInfo(ruleFormRef)"> 确定 </el-button>
        <el-button @click="closeDialog">取消</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, onMounted, PropType, ref, defineExpose, shallowRef } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElTreeSelect,
  ElRadioGroup,
  ElRadio,
  ElInput,
  ElButton,
  ElDialog,
  ElMessage,
  FormRules,
  FormInstance
} from 'element-plus'
// import { validPassword, validphone } from '@/utils/validate'
const editDialogShow = ref(false)
const deptListDataDialog = ref()
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object as PropType<any>,
    default: () => {}
  },
  editType: {
    type: String,
    default: () => '1'
  }
})
const driverInfo = reactive({
  driverId: undefined,
  driverName: '',
  sex: '',
  deptId: undefined,
  staffNo: '',
  phone: '',
  loginAcct: '',
  loginPwd: '',
  status: undefined,
  remark: '',
  loginPwdf: ''
})
// const validphoneNum = (rule, value, callback) => {
//   if (!validphone(value)) {
//     callback(new Error('请输入正确的手机号码！'))
//   } else {
//     callback()
//   }
// }

const driverRules = reactive<FormRules>({
  deptId: [{ required: true, message: '请选择部门', trigger: 'blur' }],
  // driverName: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  loginAcct: [{ required: true, message: '请输入登录用户名', trigger: 'blur' }]
})
const defaultProps = {
  children: 'children',
  label: 'deptName',
  value: 'deptId'
}
// const backupData = JSON.parse(JSON.stringify(driverInfo))
//
const emit = defineEmits(['save'])
onMounted(() => {
  getDeptSimpleList()
})
/**获取部门信息  */
const getDeptSimpleList = async () => {}
const setDialog = async () => {
  editDialogShow.value = true
  if (props.editType == 2) {
    Object.assign(driverInfo, props.paramData)
  } else {
    let data = {
      driverId: undefined,
      driverName: '',
      sex: '',
      deptId: undefined,
      staffNo: '',
      phone: '',
      loginAcct: '',
      loginPwd: '',
      status: undefined,
      remark: ''
    }
    Object.assign(driverInfo, data)
  }
}
//
defineExpose({ setDialog })
/**保存 */
const handleSaveInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      ;(props.editType == '1' ? addDriverApi(driverInfo) : updateDriverApi(driverInfo))
        .then((res) => {
          ElMessage({
            message: props.editType == '1' ? '新增成功' : '修改成功',
            type: 'success'
          })
          emit('save')
          editDialogShow.value = false
        })
        .catch((err) => {
          console.log(err)
        })
    } else {
      console.log('error submit!', fields)
    }
  })
  formEl.resetFields()
}
const closeDialog = () => {
  // 关闭弹窗
  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
}
</script>
