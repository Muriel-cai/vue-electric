<template>
  <!--项目-->
  <el-drawer
    v-model="editDialogShow"
    width="50em"
    :title="editType == 1 ? '新增操作权限' : '修改操作权限'"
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
      <el-form-item label="权限类名称" prop="name">
        <el-input v-model="pageData.name" />
      </el-form-item>
      <el-form-item label="权限类父级" prop="name">
        <ElTreeSelect
          v-model="pageData.parent_id"
          :data="treeData"
          check-strictly
          :props="defaultProps"
          @node-click="handleNodeClick"
          :render-after-expand="false"
          style="width: 100%"
        />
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
  ElTreeSelect,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance,
  ElTag
} from 'element-plus'
import { addAuthCategoriesApi, updateAuthCategoriesApi, getAuthCategoriesTreeApi } from '@/api/role'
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
  parent_id: 0,
  name: '',
  remark: ''
})
const defaultProps = {
  children: 'children',
  label: 'name',
  value: 'category_id'
}
const treeData = ref()
const RefmapEdit = ref(null)

const driverRules = reactive<FormRules>({
  // nodeNo: [{ required: true, message: '请输入设备节点号(1~32)', trigger: 'blur' }],
  // lineName: [{ required: true, message: '请输入线路名称', trigger: 'blur' }]
})

const emit = defineEmits(['save'])
onMounted(() => {})

const setDialog = async () => {
  editDialogShow.value = true
  getAuthTree()
  Object.assign(pageData, props.paramData)
}
const getAuthTree = () => {
  getAuthCategoriesTreeApi()
    .then((res) => {
      console.log('res', res.data)
      treeData.value = res.data
    })
    .catch((err) => {
      console.log(err)
    })
}
const handleNodeClick = (val) => {
  console.log(val, '---')
}
//
defineExpose({ setDialog })
/**保存 */
const handleSaveInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      ;(props.editType == 1 ? addAuthCategoriesApi(pageData) : updateAuthCategoriesApi(pageData))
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
