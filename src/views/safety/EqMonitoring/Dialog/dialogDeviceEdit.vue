<template>
  <!--项目-->
  <el-dialog
    v-model="editDialogShow"
    width="50em"
    :title="editType == 1 ? '新增设备信息' : '修改设备信息'"
    draggable
  >
    <el-form
      ref="ruleFormRef"
      :rules="driverRules"
      :model="pageData"
      label-width="100px"
      class="demo-ruleForm px-40px pt-20px"
      size="default"
      status-icon
    >
      <el-form-item label="设备编码" prop="deviceCode">
        <el-input v-model="pageData.deviceCode" />
      </el-form-item>
      <el-form-item label="设备名称" prop="deviceName">
        <el-input v-model="pageData.deviceName" />
      </el-form-item>

      <el-form-item label="设备型号" prop="deviceModel">
        <el-input v-model="pageData.deviceModel" />
      </el-form-item>
      <el-form-item label="SIM号" prop="simNo">
        <el-input v-model="pageData.simNo" />
      </el-form-item>
      <el-form-item label="节点号" prop="lineCount">
        <el-input v-model="pageData.lineCount" />
      </el-form-item>

      <el-form-item label="所属项目" prop="projectId">
        <el-tree-select
          v-model="pageData.projectId"
          :data="peoListDataSearch"
          filterable
          check-strictly
          :props="defaultProProps"
          @node-click="handleProClick"
          placeholder="项目名称"
          :render-after-expand="false"
        />
      </el-form-item>
      <el-form-item label="所属机构" prop="deptId">
        <el-tree-select
          v-model="pageData.deptId"
          :data="deptListDataSearch"
          filterable
          check-strictly
          :props="defaultProps"
          @node-click="handleDeptClick"
          placeholder="项目名称"
          :render-after-expand="false"
        />
      </el-form-item>
      <el-form-item label="安装时间" prop="installTime" style="width: 100%">
        <el-date-picker
          v-model="pageData.installTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          placeholder="请选择安装时间"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="设备地址">
        <el-input v-model="pageData.addr1" style="width: 33.3%" placeholder="请输入" />
        <el-input v-model="pageData.addr2" style="width: 33.3%" placeholder="请输入" />
        <el-input v-model="pageData.addr3" style="width: 33.3%" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="项目GPS坐标" prop="gpsAddr">
        <el-input v-model="pageData.gpsAddr" style="width: calc(100% - 30px)" />
        <el-icon
          :size="20"
          color="#919299"
          class="ml-10px cursor-pointer"
          @click="getLocation(pageData.addr1)"
          ><Location
        /></el-icon>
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
  </el-dialog>
  <!-- <dialogMap
    ref="RefmapEdit"
    :paramAddress="pageData.address"
    :paramGps="pageData.gpsAddr"
    :editType="editType"
    @save="setLan"
  /> -->
</template>

<script setup lang="ts">
import { reactive, onMounted, PropType, ref, defineExpose } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElTreeSelect,
  ElInput,
  ElDatePicker,
  ElButton,
  ElDialog,
  ElMessage,
  FormRules,
  FormInstance,
  ElIcon
} from 'element-plus'

import { extend, pick } from 'lodash-es'
// import { validPassword, validphone } from '@/utils/validate'
import { addDeviceApi, updateDeviceApi } from '@/api/device'
import { Location } from '@element-plus/icons-vue'
// import { getDeptSimpleLisApi } from '@/api/department'
// import { getProjectSelectApi } from '@/api/project'
// import dialogMap from '@/views/Management/Dialog/dialogMap.vue'
// import { string } from 'vue-types'
const editDialogShow = ref(false)
const deptListDataSearch = reactive([])
const peoListDataSearch = reactive([])
const defaultProps = {
  children: 'children',
  label: 'deptName',
  value: 'deptId'
}
const defaultProProps = {
  children: 'children',
  label: 'projectName',
  value: 'projectId'
}
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object as PropType<any>,
    default: () => {}
  },
  editType: {
    type: Number,
    default: () => 1
  }
})
const pageData = reactive({
  // deviceId: '',
  deviceCode: 'AB45612357',
  projectId: 600001,
  deptId: 10001,
  deviceName: '一楼照明',
  deviceModel: 'J3-12',
  simNo: 'A456791289',
  addr1: '综合楼',
  addr2: '三楼',
  addr3: '照明配电箱',
  gpsAddr: '123.123333,23.123122',
  installTime: '2024-05-01 12:00:08',
  remark: '123',
  lineCount: 1,
  address: ''
})
const RefmapEdit = ref(null)
//
// getList()
// const validphoneNum = (rule, value, callback) => {
//   if (!validphone(value)) {
//     callback(new Error('请输入正确的手机号码！'))
//   } else {
//     callback()
//   }
// }
//
const driverRules = reactive<FormRules>({
  deviceName: [{ required: true, message: '请添加设备名称', trigger: 'blur' }],
  deviceCode: [{ required: true, message: '请添加设备号', trigger: 'blur' }],
  deptId: [{ required: true, message: '请选择部门', trigger: 'blur' }],
  lineCount: [{ required: true, message: '请选择节点号', trigger: 'blur' }],
  projectId: [{ required: true, message: '请选择项目', trigger: 'blur' }],
  simNo: [{ required: true, message: '请输入SIM号', trigger: 'blur' }]
})

// const backupData = JSON.parse(JSON.stringify(pageData))
const emit = defineEmits(['save'])
onMounted(() => {
  // getDeptSimpleList()
  // getProjectSelect()
})
/**获取部门信息 */
const getDeptSimpleList = async () => {
  await getDeptSimpleLisApi()
    .then((res) => {
      deptListDataSearch.push(...res.data)
    })
    .catch((err) => {
      console.log(err)
    })
}
/**获取项目信息 */
// const getProjectSelect = async () => {
//   await getProjectSelectApi()
//     .then((res) => {
//       peoListDataSearch.push(...res.data)
//     })
//     .catch((err) => {
//       console.log(err)
//     })
// }

const setDialog = async () => {
  editDialogShow.value = true
  if (props.editType === 2) {
    // pageData.selectedOptions= '',

    Object.assign(pageData, props.paramData)
  } else {
    let data = {
      deviceCode: '',
      projectId: undefined,
      deptId: undefined,
      deviceName: '',
      deviceModel: '',
      simNo: '',
      addr1: '',
      addr2: '',
      addr3: '',
      gpsAddr: '',
      lineCount: 1,
      installTime: '',
      remark: ''
    }
    Object.assign(pageData, data)
  }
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
          ElMessage({
            message: props.editType == 1 ? '新增成功' : '修改成功',
            type: 'success'
          })
          emit('save')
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

const getLocation = (address) => {
  RefmapEdit.value.setDialog(address)
}
const setLan = (data) => {
  // console.log('shuju ----', data)
  pageData.addr1 = pageData.addr1 ? pageData.addr1 : data.address
  pageData.gpsAddr = data.poiCenter
}
const handleProClick = () => {}
const handleDeptClick = () => {}
</script>
