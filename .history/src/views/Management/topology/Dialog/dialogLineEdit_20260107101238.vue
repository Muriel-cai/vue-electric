<template>
  <!--项目-->
  <el-drawer
    v-model="editDialogShow"
    width="50em"
    title="添加电气子节点"
    draggable
  >
    <el-form
      ref="ruleFormRef"
      :rules="driverRules"
      :model="searchFilters"
      label-width="100px"
      class="demo-ruleForm px-10px pt-20px"
      size="default"
      status-icon
    >
      <el-form-item label="项目名称" prop="project_code">
        <el-select v-model="searchFilters.project_code" placeholder="请选择项目" style="width: 160px">
          <el-option
            v-for="item in projectOptions"
            :key="item.code"
            :label="item.name"
            :value="item.code"
            @change="getlist"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="节点号" prop="nodeNo">
        <el-input-number
          v-model="pageData.nodeNo"
          :min="1"
          :max="32"
          controls-position="right"
          style="width: 100%"
      /></el-form-item>

      <el-form-item label="设备描述" prop="deviceInfo">
        <el-input v-model="pageData.deviceInfo" />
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
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance
} from 'element-plus'

// import { extend, pick } from 'lodash-es'
// import { addlineApi, updatelineApi } from '@/api/device'
// import { lineItemTypes } from '@/api/device/types'
// import { regionData } from 'element-china-area-data'
// import { string } from 'vue-types'
const editDialogShow = ref(false)
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object as PropType<any>,
    default: () => {}
  },
  deviceId: {
    type: Number,
    default: () => 0
  },
  editType: {
    type: Number,
    default: () => 1
  }
})
const searchFilters = reactive({
  project_code: '',
  box_name: '',
  page: '',
  page_size: 10
})
const pageData = reactive({
  deviceId: 0,
  deviceCode: '',
  nodeNo: undefined,
  lineName: '',
  deviceModel: '',
  deviceInfo: '',
  lineId: undefined,
  remark: ''
})
const RefmapEdit = ref(null)

const driverRules = reactive<FormRules>({
  nodeNo: [{ required: true, message: '请输入设备节点号(1~32)', trigger: 'blur' }],
  lineName: [{ required: true, message: '请输入线路名称', trigger: 'blur' }]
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
      deviceCode: props.paramData.deviceCode,
      nodeNo: undefined,
      lineName: '',
      deviceModel: props.paramData.deviceCode,
      deviceInfo: '',
      remark: ''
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
      pageData.nodeNo = parseInt(pageData.nodeNo)
      ;(props.editType == 1
        ? addlineApi(pageData as lineItemTypes)
        : updatelineApi(pageData as lineItemTypes)
      )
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
