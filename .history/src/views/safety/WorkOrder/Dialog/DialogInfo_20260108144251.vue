<template>
  <!--项目-->
  <el-dialog v-model="editDialogShow" width="50em" title="新增用户" draggable>
    <template #header>
      <span>工单信息</span>
    </template>
    <div class="info-container">
      <el-row :gutter="20">
        <el-col :span="12">
          <p
            >工单流水：<span>{{ pageData.order_no }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >处理人：<span>{{ pageData.handle_user }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >维护时间：<span>{{ pageData.mantenance_time }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >处理时间：<span>{{ pageData.handle_time }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >维护内容：<span>{{ pageData.fault_content }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >处理结果：<span>{{ pageData.result }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >故障内容：<span>{{ pageData.fault_content }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >工单状态：
            <el-tag v-if="pageData.status !== null" :type="statusTypes[pageData.status].type">{{
              statusTypes[pageData.status].label
            }}</el-tag></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >意见建议：<span>{{ pageData.suggest }}</span></p
          >
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <p>现场图片信息:</p>
          <p>
            <el-image
              v-if="srcList.length > 0"
              style="width: 100px; height: 100px"
              :src="pageData.img_list"
              :zoom-rate="1.2"
              :max-scale="7"
              :min-scale="0.2"
              :preview-src-list="srcList"
              show-progress
              :initial-index="4"
              fit="cover"
            />
          </p>
        </el-col>
      </el-row>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, onMounted, PropType, ref, defineExpose, emit } from 'vue'
import {
  ElRow,
  ElCol,
  ElIcon,
  ElButton,
  ElUpload,
  ElTag,
  ElImage,
  ElDialog,
  ElMessage,
  FormRules,
  FormInstance
} from 'element-plus'
import { validPassword, validphone } from '@/utils/validate'
import { extend, pick } from 'lodash-es'
import { Plus } from '@element-plus/icons-vue'
import type { UploadProps } from 'element-plus'
const editDialogShow = ref(false)
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object as PropType<any>,
    default: () => {}
  }
})
const imgUrl = ref('')
const srcList = ref([])
const pageData = reactive({
  order_no: '',
  status: 0,
  handle_user: '',
  mantenance_time: '',
  handle_time: '',
  fault_content: '',
  result: '',
  suggest: '',
  img_list: ''
})
const statusTypes = {
  0: {
    label: '待处理',
    value: 0,
    type: 'danger'
  },
  1: {
    label: '处理中',
    value: 1,
    type: 'warning'
  },
  2: {
    label: '已完成',
    value: 2,
    type: 'success'
  }
}
onMounted(() => {})
const setDialog = async () => {
  editDialogShow.value = true
  console.log(props.paramData, '--props.paramData')
  extend(pageData, props.paramData)
  srcList.value = pageData.img_list.split(',')
}

defineExpose({ setDialog })

const closeDialog = () => {
  // 关闭弹窗
  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
}
</script>
<style scope lang="less">
.info-container {
  padding: 20px;
  p {
    padding: 8px 0;
    font-size: 14px;
    span {
      color: #919299;
    }
  }
}
.descBox {
  border: 1px solid var(--el-border-color-light);
  border-radius: 2px;
}
.avatar {
  width: 100px;
  height: 100px;
}
</style>
