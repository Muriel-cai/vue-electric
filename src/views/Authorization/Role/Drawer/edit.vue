<template>
  <!--项目-->
  <el-drawer
    v-model="editDialogShow"
    width="50em"
    :title="editType == 1 ? '新增角色信息' : '修改角色信息'"
    draggable
  >
    <el-form
      ref="ruleFormRef"
      :rules="driverRules"
      :model="pageData"
      label-width="100px"
      class="demo-ruleForm px-10px pt-20px"
      size="default"
      status-icon
    >
      <el-form-item label="角色名称" prop="role_name">
        <el-input v-model="pageData.role_name" />
      </el-form-item>
      <el-form-item label="是否可修改" prop="can_modify">
        <el-switch v-model="pageData.can_modify" :active-value="1" :inactive-value="0" />
      </el-form-item>
      <el-form-item label="排序" prop="sort_no" type=" number">
        <el-input-number v-model="pageData.sort_no" :min="1" :max="900" />
      </el-form-item>
      <el-form-item label="角色描述" prop="role_desc">
        <el-input type="textarea" v-model="pageData.role_desc" />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer text-right">
        <el-button type="primary" @click="handleSaveInfo(ruleFormRef)"> 确定 </el-button>
        <el-button @click="closeDialog">取消</el-button>
      </span>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import { reactive, onMounted, PropType, ref, defineExpose } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElInputNumber,
  ElSwitch,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance,
  ElTag
} from 'element-plus'
import { addRoleApi, updateRoleApi } from '@/api/role'
// import { extend, pick } from 'lodash-es'
// import { regionData } from 'element-china-area-data'
// import { string } from 'vue-types'
const editDialogShow = ref(false)
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object,
    required: true,
    // 默认值：避免未传递时出现 undefined
    default: () => ({
      role_id: 0,
      role_name: '',
      can_modify: 0,
      role_desc: '',
      sort_no: 0,
      visible: 1
    })
  },
  id: {
    type: Number,
    default: 1
  },
  editType: {
    type: Number,
    default: 1 // 1-新增，2-修改
  }
})
const pageData = reactive({
  id: undefined,
  role_name: '',
  can_modify: 1,
  sort_no: undefined,
  role_desc: ''
})
const RefmapEdit = ref(null)

const driverRules = reactive<FormRules>({
  // nodeNo: [{ required: true, message: '请输入设备节点号(1~32)', trigger: 'blur' }],
  // lineName: [{ required: true, message: '请输入线路名称', trigger: 'blur' }]
})

const emit = defineEmits(['save'])
onMounted(() => {})

const setDialog = async () => {
  editDialogShow.value = true
  if (props.editType == 2) {
    Object.assign(pageData, props.paramData)
  } else {
    console.log(props.paramData)
    let data = {
      // deviceCode: props.paramData.deviceCode,
      // nodeNo: undefined,
      // lineName: '',
      // deviceModel: props.paramData.deviceCode,
      // deviceInfo: '',
      // remark: ''
    }
    Object.assign(pageData, data)
  }
  pageData.roleId = props.role_id
  // console.log(pageData, '===pageData--00000', props.paramData)
}
//
defineExpose({ setDialog })
/**保存 */
const handleSaveInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      // pageData.nodeNo = parseInt(pageData.nodeNo)
      ;(props.editType == 1 ? addRoleApi(pageData) : updateRoleApi(pageData))
        .then((res) => {
          emit('save')
          ElMessage({
            message: props.editType == 1 ? '新增成功' : '修改成功',
            type: 'success'
          })
          editDialogShow.value = fals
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
