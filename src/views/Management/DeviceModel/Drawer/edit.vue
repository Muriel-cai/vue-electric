<template>
  <!--项目-->
  <el-drawer
    v-model="editDialogShow"
    width="50em"
    :title="editType == 1 ? '新增' : '修改'"
    draggable
  >
    <el-form
      ref="ruleFormRef"
      :rules="driverRules"
      :model="pageData"
      label-width="110px"
      class="demo-ruleForm px-10px pt-20px"
      size="default"
      status-icon
    >
      <el-form-item label="IMSI号" prop="imsi">
        <el-input v-model="pageData.imsi" />
      </el-form-item>
      <el-form-item label="ICCID号" prop="iccid">
        <el-input v-model="pageData.iccid" />
      </el-form-item>
      <el-form-item label="开卡日期" prop="start_time">
        <el-date-picker
          v-model="pageData.start_time"
          type="date"
          placeholder="选择日期"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="过期日期" prop="expire_time">
        <el-date-picker
          v-model="pageData.expire_time"
          type="date"
          placeholder="选择日期"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="SIM卡套餐信息" prop="tc_info">
        <el-input v-model="pageData.tc_info" />
      </el-form-item>
      <el-form-item label="运营商" prop="provider_info">
        <el-input v-model="pageData.provider_info" />
      </el-form-item>
      <el-form-item label="供应商" prop="supply_info">
        <el-input v-model="pageData.supply_info" />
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
  ElDatePicker,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance,
  ElTag
} from 'element-plus'
import { addDeviceModelsApi, updateDeviceModelsApi } from '@/api/deviceModels'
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
  id: undefined,
  imsi: '', //IMSI号
  iccid: '', //ICCID
  tc_info: '', // 套餐信息
  supply_info: '', // 供应商
  provider_info: '', // 运营商
  start_time: '', // 开始时间
  expire_time: '' // 到期时间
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
    let data = {}
    Object.assign(pageData, data)
  }
  // pageData.id = props.id
  // console.log(pageData, '===pageData--00000', props.paramData)
}
//
defineExpose({ setDialog })
/**保存 */
const handleSaveInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      // 关键：解构 pageData，排除 selectedOptions 字段
      const { selectedOptions, ...submitData } = pageData
      ;(props.editType == 1 ? addDeviceModelsApi(submitData) : updateDeviceModelsApi(submitData))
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
const handleNodeClick = () => {}
const closeDialog = () => {
  // 关闭弹窗
  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
}
</script>
