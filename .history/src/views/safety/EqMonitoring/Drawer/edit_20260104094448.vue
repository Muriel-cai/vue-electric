<template>
  <!--项目-->
  <el-drawer v-model="editDialogShow" width="50em" :title="`修改${props.name}`" draggable>
    <el-form
      ref="ruleFormRef"
      :rules="driverRules"
      :model="pageData"
      label-width="110px"
      class="demo-ruleForm px-10px pt-20px"
      size="default"
      status-icon
    >
      <el-form-item :label="`${props.name}上限`" prop="max_value">
        <el-input v-model="pageData.max_value" />
      </el-form-item>
      <el-form-item :label="`${props.name}下限`" prop="min_value">
        <el-input v-model="pageData.min_value" />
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
  id: {
    type: Number,
    default: () => 0
  },
  name: {
    type: Number,
    default: () => 1
  }
})
const pageData = reactive({
  max_value: '',
  min_value: ''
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
    const code = pageData.district_code.toString().padStart(6, '0')
    pageData.selectedOptions = [
      code.slice(0, 2), // 省编码（前2位）
      code.slice(0, 4), // 市编码（前4位）
      code // 区编码（6位）
    ]
  } else {
    console.log(props.paramData)
    pageData.regionCodes = []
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
      // 关键：解构 pageData，排除 selectedOptions 字段
      const { selectedOptions, ...submitData } = pageData
      ;(props.editType == 1 ? addProjectApi(submitData) : updateProjectApi(submitData))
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
const changeRegion = (value) => {
  // console.log(value[0], '==', codeToText[value[0]], '---', pageData.selectedOptions)
  pageData.province_code = value && value[0] ? parseInt(value[0] + '0000') : ''
  pageData.city_code = value && value[1] ? parseInt(value[1] + '00') : ''
  pageData.district_code = value && value[2] ? parseInt(value[2]) : ''
  pageData.province_name = value && value[0] ? codeToText[value[0]] : ''
  pageData.city_name = value && value[1] ? codeToText[value[1]] : ''
  pageData.district_name = value && value[2] ? codeToText[value[2]] : ''
}
const closeDialog = () => {
  // 关闭弹窗
  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
}
</script>
