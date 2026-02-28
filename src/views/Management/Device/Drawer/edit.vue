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
      <el-form-item label="线路名称" prop="name">
        <el-input v-model="pageData.name" />
      </el-form-item>
      <el-form-item label="设备编码" prop="channel_addr">
        <el-input v-model="pageData.channel_addr" />
      </el-form-item>
      <el-form-item label="设备编码" prop="box_code">
        <el-input v-model="pageData.box_code" />
      </el-form-item>
      <el-form-item label="设备类型" prop="device_type">
        <el-input v-model="pageData.device_type" />
      </el-form-item>
      <el-form-item label="设备型号" prop="model">
        <el-input v-model="pageData.model" />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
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
  ElSelect,
  ElSwitch,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance,
  ElTag
} from 'element-plus'
import { addDeviceApi, updateDeviceApi } from '@/api/spsDevices'
// import { extend, pick } from 'lodash-es'
// import { regionData } from 'element-china-area-data'
// import { string } from 'vue-types'
const editDialogShow = ref(false)
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object,
    required: true,
    default: () => ({})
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
  box_code: '',
  channel_addr: '', // 线路开关地址或设备编码
  name: '',
  device_type: '', //设备类型
  model: '', //设备型号
  remark: ''
})
const driverRules = reactive<FormRules>({
  // nodeNo: [{ required: true, message: '请输入设备节点号(1~32)', trigger: 'blur' }],
  // lineName: [{ required: true, message: '请输入线路名称', trigger: 'blur' }]
})

const emit = defineEmits(['save'])
onMounted(() => {})
const setDialog = async () => {
  editDialogShow.value = true
  console.log(props.paramData, '===paramData', props.editType == 2)
  if (props.editType == 2) {
    Object.assign(pageData, props.paramData)
  } else {
    console.log(props.paramData)
    let data = {}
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
      ;(props.editType == 1 ? addDeviceApi(pageData) : updateDeviceApi(pageData))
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
