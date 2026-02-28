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
      label-width="90px"
      class="demo-ruleForm px-10px pt-20px"
      size="default"
      status-icon
    >
      <el-form-item label="项目组名称" prop="name">
        <el-input v-model="pageData.name" />
      </el-form-item>
      <el-form-item label="上级名称" prop="parent_id">
        <el-tree-select
          v-model="pageData.parent_id"
          :data="groupList"
          check-strictly
          :props="defaultProps"
          clearable
          @node-click="handleNodeClick"
          :render-after-expand="false"
          placeholder="上级名称"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="排序号" prop="sort_no">
        <el-input-number v-model="pageData.sort_no" :min="1" :max="900" />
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
  ElTreeSelect,
  ElOption,
  ElDatePicker,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance,
  ElTag
} from 'element-plus'
import { addProjectGroupsApi, updateProjectGroupsApi, getProjectGroupsTreeApi } from '@/api/project'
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
  name: '',
  sort_no: undefined,
  parent_id: undefined
})
const defaultProps = {
  children: 'children',
  label: 'name',
  value: 'id'
}
const RefmapEdit = ref(null)
const groupList = ref([])
const driverRules = reactive<FormRules>({
  // nodeNo: [{ required: true, message: '请输入设备节点号(1~32)', trigger: 'blur' }],
  // lineName: [{ required: true, message: '请输入线路名称', trigger: 'blur' }]
})

const emit = defineEmits(['save'])
onMounted(() => {
  getProjectTree()
})
const getProjectTree = async () => {
  const res = await getProjectGroupsTreeApi()
  console.log('getProjectTree 接口返回', res.data)
  if (res.data && res.data.length > 0) {
    groupList.value = res.data
  }
}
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
      // 关键：解构 pageData，排除 selectedOptions 字段
      const { selectedOptions, ...submitData } = pageData
      ;(props.editType == 1 ? addProjectGroupsApi(submitData) : updateProjectGroupsApi(submitData))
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
