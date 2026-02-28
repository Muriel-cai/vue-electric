<template>
  <!--项目-->
  <el-drawer
    v-model="editDialogShow"
    width="50em"
    :title="editType == 1 ? '新增网关信息' : '修改网关信息'"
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
      <el-form-item label="ID" prop="id">
        <el-input v-model="pageData.id" />
      </el-form-item>
      <el-form-item label="网关名称" prop="name">
        <el-input v-model="pageData.name" />
      </el-form-item>
      <el-form-item label="网关地址" prop="deviceInfo">
        <el-input v-model="pageData.deviceInfo" />
      </el-form-item>
      <el-form-item label="网关状态" prop="state">
        <el-tag type="success">正常</el-tag>
      </el-form-item>
      <el-form-item label="网关描述" prop="remark">
        <el-input type="textarea" v-model="pageData.remark" />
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
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance,
  ElTag
} from 'element-plus'
import { addGatewaysApi, updateGatewaysApi } from '@/api/gateways'
// import { extend, pick } from 'lodash-es'
// import { regionData } from 'element-china-area-data'
// import { string } from 'vue-types'
const editDialogShow = ref(false)
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object as PropType<any>,
    default: () => {}
  },
  id: {
    type: Number,
    default: () => 0
  },
  editType: {
    type: Number,
    default: () => 1
  }
})
const pageData = reactive({
  id: 0,
  name: '',
  state: undefined,
  deviceInfo: '',
  remark: ''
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
  pageData.deviceId = props.deviceId
  // console.log(pageData, '===pageData--00000', props.paramData)
}
//
defineExpose({ setDialog })
/**保存 */
const handleSaveInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      ;(props.editType == 1 ? addGatewaysApi(pageData) : updateGatewaysApi(pageData))
        .then((res) => {
          emit('save')
          ElMessage({
            message: props.editType == 1 ? '新增成功' : '修改成功',
            type: 'success'
          })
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
