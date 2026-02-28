<template>
  <!--项目-->
  <el-dialog v-model="editDialogShow" width="50em" title="报警使能配置" draggable>
    <div class="descBox p-15px text-[var(--el-color-info)] mb-10px">
      说明:
      1.向服务器提交了指令,并非立即生效,指令将由服务器后台逐个下发到设备,根据网络情况可能会延迟.
      2.所选设备如果不在线,该设备将被自动忽略执行指令.
    </div>
    <el-checkbox v-model="checkAll" :indeterminate="isIndeterminate" @change="checkAllChange"
      >全选</el-checkbox
    >
    <el-checkbox-group v-model="alarmItems" @change="checkedItem">
      <el-checkbox v-for="item in alarmList" :key="item.value" :label="item.value">{{
        item.name
      }}</el-checkbox>
    </el-checkbox-group>
    <template #footer>
      <span class="dialog-footer text-right">
        <el-button type="primary" @click="handleSaveInfo(ruleFormRef)"> 确定 </el-button>
        <el-button @click="closeDialog">取消</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, onMounted, PropType, ref, defineExpose } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElInputNumber,
  ElButton,
  ElCheckbox,
  ElCheckboxGroup,
  ElDialog,
  ElMessage,
  FormRules,
  FormInstance
} from 'element-plus'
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
const pageData = reactive({})

const emit = defineEmits(['save'])
onMounted(() => {})
const checkAll = ref(false)
const isIndeterminate = ref(true)
const alarmList = reactive([
  { name: '短路报警', value: 'shortCircuit' },
  { name: '浪涌报警', value: 'surge' },
  { name: '过载报警', value: 'overload' },
  { name: '温度报警', value: 'temp' }
])
const alarmItems = ref([])

const checkAllChange = (val: boolean) => {
  console.log(val, '00--', alarmList, '--999', alarmItems)
  let code = alarmList.map((item) => item.value)
  alarmItems.value = val ? code : []
  // console.log(val, '====', code)
  isIndeterminate.value = false
}
const checkedItem = (value: string[]) => {
  // console.log(value, '单个数据', alarmItems)
  const checkedCount = value.length
  checkAll.value = checkedCount === alarmItems.value.length
  isIndeterminate.value = checkedCount > 0 && checkedCount < alarmItems.value.length
}
const setDialog = async () => {
  editDialogShow.value = true

  pageData.deviceId = props.deviceId
  // console.log(pageData, '===pageData--00000', props.paramData)
}
//
defineExpose({ setDialog })
/**保存 */
const handleSaveInfo = async (formEl: FormInstance | undefined) => {
  formEl.resetFields()
}
const closeDialog = () => {
  // 关闭弹窗
  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
}
</script>
<style scope lang="less">
.descBox {
  border: 1px solid var(--el-border-color-light);
  border-radius: 2px;
}
</style>
