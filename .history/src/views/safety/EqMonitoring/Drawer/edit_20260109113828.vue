<template>
  <!--项目-->
  <el-drawer v-model="editDialogShow" width="50em" :title="`修改${name}`" draggable>
    <el-form
      ref="ruleFormRef"
      :rules="driverRules"
      :model="pageData"
      label-width="110px"
      class="demo-ruleForm px-10px pt-20px"
      size="default"
    >
      <el-form-item :label="`${name}上限`" prop="max_value">
        <el-input-number v-model="pageData.max_value" />
      </el-form-item>
      <el-form-item :label="`${name}下限`" prop="min_value">
        <el-input-number v-model="pageData.min_value" />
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
import { Location } from '@element-plus/icons-vue'
import { addProjectApi, updateProjectApi } from '@/api/project'
import { setLineThresholdApi } from '@/api/safety/device'
import { regionData, codeToText } from 'element-china-area-data'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElCascader,
  ElSwitch,
  ElInputNumber,
  ElDatePicker,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance,
  ElTag
} from 'element-plus'

// import { regionData } from 'element-china-area-data'
// import { string } from 'vue-types'
const editDialogShow = ref(false)
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object,
    default: () => {}
  }
})
const name = ref('')
const pageData = reactive({
  max_value: '',
  min_value: '',
  box_code: '',
  channel_addr: '',
  gw_code: '',
  metric: ''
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
  name.value = props.paramData.metric_name
  const pageDefinedFields = Object.keys(pageData)
  // ② 遍历基准字段，仅复制 paramData 中存在的对应字段
  pageDefinedFields.forEach((field) => {
    // 若 paramData 有该字段，才赋值（避免覆盖为 undefined）
    if (props.paramData.hasOwnProperty(field)) {
      pageData[field as keyof typeof pageData] = props.paramData[field]
    }
  })
}
//
defineExpose({ setDialog })
/**保存 */
const handleSaveInfo = async () => {
  await ruleFormRef.value?.validate()
  // const submitData = { ...pageData }
  setLineThresholdApi(pageData).then((res) => {
    if (res.code === 200) {
      ElMessage.success('修改成功')
      emit('save')
      closeDialog()
    }
  })
}
const closeDialog = () => {
  // 关闭弹窗

  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
}
</script>
