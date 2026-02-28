<template>
  <!--项目-->
  <el-dialog v-model="editDialogShow" width="50em" title="工单详情" draggable>
    <template #header>
      <span>工单信息</span>
    </template>
    <div class="info-container">
      <el-row :gutter="20">
        <el-col :span="12">
          <p
            >工单名称：<span class="textVal">{{ pageData.title }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >工单流水：<span class="textVal">{{ pageData.order_no }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >处理人：<span class="textVal">{{ pageData.handle_user }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >维护时间：<span class="textVal">{{ formatUtcTime(pageData.mantenance_time) }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >处理时间：<span class="textVal">{{ formatUtcTime(pageData.handle_time) }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >维护内容：<span class="textVal">{{ pageData.content }}</span></p
          >
        </el-col>
        <el-col :span="12">
          <p
            >处理结果：<span class="textVal">{{ pageData.result }}</span></p
          >
        </el-col>
        <!-- <el-col :span="12">
          <p
            >故障内容：<span>{{ pageData.fault_content }}</span></p
          >
        </el-col> -->
        <el-col :span="12">
          <p
            >工单状态：
            <ElTag
              v-if="pageData.status !== null"
              :type="getStatusTagType(pageData.status)"
              size="small"
            >
              {{ getStatusText(pageData.status) }}
            </ElTag>
          </p>
        </el-col>
        <!-- <el-col :span="12">
          <p
            >意见建议：<span>{{ pageData.suggest }}</span></p
          >
        </el-col> -->
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <p>现场图片信息:</p>

          <div v-if="imgList.length > 0" class="imgBox">
            <el-image
              v-for="(item, index) in imgList"
              :key="index"
              style="width: 100px; height: 100px"
              :src="item"
              :preview-src-list="imgList"
            />
            <!-- <el-image
              v-if="pageData.imgList"
              style="width: 100px; height: 100px"
              :src="pageData.img_list"
              :zoom-rate="1.2"
              :max-scale="7"
              :min-scale="0.2"
              :preview-src-list="srcList"
              show-progress
              :initial-index="4"
              fit="cover"
            /> -->
          </div>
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
import { formatUtcTime } from '@/utils'
const editDialogShow = ref(false)
const ruleFormRef = ref<FormInstance>()
const props = defineProps({
  paramData: {
    type: Object as PropType<any>,
    default: () => {}
  }
})
const imgList = ref<string[]>([])
const srcList = ref([])
const pageData = reactive({
  order_no: '',
  status: 0,
  handle_user: '',
  mantenance_time: '',
  handle_time: '',
  fault_content: '',
  fault_imglist: '',
  result: '',
  suggest: ''
})

onMounted(() => {})
const setDialog = async () => {
  editDialogShow.value = true
  console.log(props.paramData, '--props.paramData')
  extend(pageData, props.paramData)
  imgList.value = pageData.img_list ? pageData.img_list.split(',') : []
  // srcList.value = pageData.imgList.split(',')
}

defineExpose({ setDialog })

const closeDialog = () => {
  // 关闭弹窗
  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
}
// 辅助方法：获取状态标签类型
const getStatusTagType = (status: number | string) => {
  const statusMap = {
    '-1': 'info',
    0: 'error',
    1: 'warning',
    2: 'success'
  }
  return statusMap[String(status)] || 'info'
}

// 辅助方法：获取状态文本
const getStatusText = (status: number | string) => {
  const textMap = {
    '-1': '全部',
    0: '待处理',
    1: '处理中',
    2: '已完成'
  }
  return textMap[String(status)] || '未知状态'
}
</script>
<style scope lang="less">
.info-container {
  padding: 20px;
  p {
    padding: 8px 0;
    font-size: 14px;
    .textVal {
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
