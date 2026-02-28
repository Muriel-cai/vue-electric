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
      <el-form-item label="项目名称" prop="name">
        <el-input v-model="pageData.name" />
      </el-form-item>
      <el-form-item label="项目负责人" prop="prj_manager">
        <el-input v-model="pageData.prj_manager" />
      </el-form-item>
      <el-form-item label="联系电话" prop="prj_tel">
        <el-input v-model="pageData.prj_tel" />
      </el-form-item>
      <el-form-item label="省市区地址" prop="selectedOptions">
        <el-cascader
          :options="regionData"
          v-model="pageData.selectedOptions"
          @change="changeRegion"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="具体地址" prop="address">
        <el-input v-model="pageData.address" style="width: calc(100% - 30px)" />
        <el-icon
          :size="20"
          color="#919299"
          class="ml-10px cursor-pointer"
          @click="getLocation(pageData.address)"
          ><Location
        /></el-icon>
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-switch v-model="pageData.status" :active-value="1" :inactive-value="0" />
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
  paramData: {
    type: Object as PropType<any>,
    default: () => {}
  },
  projectId: {
    type: Number,
    default: () => 0
  },
  editType: {
    type: Number,
    default: () => 1
  }
})
const pageData = reactive({
  selectedOptions: [] as string[],
  name: '', // 项目名称
  status: '', // 项目状态
  prj_manager: '', // 项目负责人
  prj_tel: '', // 项目负责人电话
  province_code: 0, // 省份代码
  province_name: '', // 省份名称
  city_code: 0, // 市区代码
  city_name: '', // 市区名称
  district_code: 0, // 县区代码
  district_name: '', // 县区名称
  address: '', // 具体地址
  remark: '' // 备注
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
