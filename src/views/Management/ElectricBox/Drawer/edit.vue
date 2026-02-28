<template>
  <!--项目-->
  <el-drawer
    v-model="editDialogShow"
    width="50em"
    :title="editType == 1 ? '新增线路信息' : '修改线路信息'"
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
      <el-form-item label="电箱名称" prop="name">
        <el-input v-model="pageData.name" />
      </el-form-item>
      <el-form-item label="设备编码" prop="code">
        <el-input v-model="pageData.code" />
      </el-form-item>
      <el-form-item label="设备类型" prop="device_type">
        <el-input v-model="pageData.device_type" />
      </el-form-item>
      <el-form-item label="所属项目" prop="project_code">
        <el-select
          v-model="pageData.project_code"
          style="width: 100%"
          clearable
          filterable
          placeholder="请选择项目"
        >
          <el-option
            v-for="item in projectOption"
            :key="item.code"
            :label="item.name"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="联系人" prop="contact_man">
        <el-input v-model="pageData.contact_man" />
      </el-form-item>
      <el-form-item label="联系电话" prop="contact_tel">
        <el-input v-model="pageData.contact_tel" />
      </el-form-item>
      <el-form-item label="注册来源" prop="register_source">
        <el-select
          v-model="pageData.register_source"
          clearable
          style="width: 100%"
          placeholder="请选择注册来源"
        >
          <el-option
            v-for="item in groupOptions"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="设备一级地址">
        <el-input v-model="pageData.first_addr" style="width: 100%" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="设备二级地址">
        <el-input v-model="pageData.second_addr" style="width: 100%" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="设备三级地址">
        <el-input v-model="pageData.third_addr" style="width: 100%" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="排序" prop="sort_no" type=" number">
        <el-input-number v-model="pageData.sort_no" :min="1" :max="900" />
      </el-form-item>
      <!-- <el-form-item label="图片地址" prop="img_url">
        <el-input type="textarea" v-model="pageData.img_url" />
      </el-form-item> -->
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
  ElOption,
  ElSwitch,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance,
  ElTag
} from 'element-plus'
import { addSpsBoxsApi, updateSpsBoxsApi } from '@/api/spsBoxs'
import { getProjectListApi } from '@/api/project'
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
  code: '',
  contact_man: '',
  contact_tel: '',
  create_name: '',
  create_time: '',
  device_type: '',
  first_addr: '',
  second_addr: '',
  third_addr: '',
  img_url: '',
  model: '',
  name: '',
  project_code: '',
  register_source: undefined,
  second_addr: ''
})
const projectOption = ref()
// const RefmapEdit = ref(null)
const groupOptions = ref([
  //0-后管引入; 1-自动引入; 2-客户引入;3-批量引入
  {
    id: 0,
    name: '后管引入'
  },
  {
    id: 1,
    name: '自动引入'
  },
  {
    id: 2,
    name: '客户引入'
  },
  {
    id: 3,
    name: '批量引入'
  }
])
const driverRules = reactive<FormRules>({
  // nodeNo: [{ required: true, message: '请输入设备节点号(1~32)', trigger: 'blur' }],
  // lineName: [{ required: true, message: '请输入线路名称', trigger: 'blur' }]
})

const emit = defineEmits(['save'])
onMounted(() => {
  getProject()
})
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
  console.log(pageData, '===pageData--00000', props.editType, props.paramData)
}
const getProject = () => {
  getProjectListApi({}).then((res) => {
    console.log(res.data.data, 'res---getProject')
    projectOption.value = res.data.data
  })
}
//
defineExpose({ setDialog })
/**保存 */
const handleSaveInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      ;(props.editType == 1 ? addSpsBoxsApi(pageData) : updateSpsBoxsApi(pageData))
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
