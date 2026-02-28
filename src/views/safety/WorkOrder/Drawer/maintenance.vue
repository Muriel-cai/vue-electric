<template>
  <!--项目-->
  <el-drawer v-model="editDialogShow" width="50em" title="处理工单" draggable>
    <div>
      <p class="text-14px my-5px"><span class="lableText">工单标题：</span> {{ pageInfo.title }}</p>
      <p class="text-14px my-5px"
        ><span class="lableText">维保状态:</span>
        <ElTag
          v-if="pageInfo.status !== null"
          :type="getStatusTagType(pageInfo.status)"
          size="small"
        >
          {{ getStatusText(pageInfo.status) }}
        </ElTag>
      </p>
      <p class="text-14px my-5px"
        ><span class="lableText">维保日期:</span>{{ formatUtcTime(pageInfo.mantenance_time) }}</p
      >
      <p class="text-14px my-5px">
        <span class="lableText">维护描述：</span>{{ pageInfo.content }}</p
      >
      <div class="imgBox mb-10px my-5px">
        <p class="text-14px"> <span class="lableText">维护前照片列表:</span></p>
        <el-image
          v-for="(item, index) in beforeRepairImgList"
          :key="index"
          style="width: 50px; height: 50px"
          :src="item"
          :preview-src-list="beforeRepairImgList"
        />
      </div>
      <!-- <p>{{pageInfo.}}</p> -->
    </div>
    <el-form
      ref="ruleFormRef"
      :rules="driverRules"
      :model="pageData"
      label-width="110px"
      class="demo-ruleForm px-10px pt-20px"
      size="default"
      status-icon
    >
      <el-form-item label="处理结果" prop="result">
        <el-input type="textarea" v-model="pageData.result" />
      </el-form-item>
      <ElFormItem label="上传维护后照片" prop="img_list">
        <el-upload
          ref="uploadBoxRef"
          class="avatar-uploader"
          accept="image/gif,image/c,image/jpg,image/png"
          :auto-upload="false"
          :multiple="true"
          :show-file-list="false"
          @change="(file, files) => handleFileChange(file, files, 'after')"
        >
          <template #trigger>
            <!-- <img v-if="pageData.img_url" :src="userInfo.img_url" class="avatar" /> -->
            <el-icon class="avatar-uploader-icon avatar"><Plus /></el-icon>
          </template>
        </el-upload>
      </ElFormItem>
      <div v-if="afterRepairImgList.length > 0" class="imgBox">
        <p class="text-14px">维护后照片列表:</p>
        <el-image
          v-for="(item, index) in afterRepairImgList"
          :key="index"
          style="width: 50px; height: 50px"
          :src="item"
          :preview-src-list="afterRepairImgList"
        />
      </div>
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
  ElIcon,
  ElForm,
  ElFormItem,
  ElInput,
  ElButton,
  ElDrawer,
  ElMessage,
  ElTag,
  FormRules,
  ElImage,
  FormInstance,
  ElUpload
} from 'element-plus'
import { completeWorkOrderApi } from '@/api/safety/WorkOrder'
import { Plus } from '@element-plus/icons-vue'
import { cloneDeep, extend, pick } from 'lodash-es'
import { formatUtcTime } from '@/utils'
import type { UploadProps } from 'element-plus'
import { uploadImages, getFilePreviewUrl } from '@/views/safety/WorkOrder/upload'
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
  id: '',
  order_no: '',
  result: '',
  img_list: '', // 存储所有上传后的图片地址，用逗号分隔
  imgList: []
})
const pageInfo = reactive({
  title: '',
  status: undefined,
  result: 0,
  mantenance_time: '',
  img_list: '',
  fault_imglist: ''
})
// 维护前照片列表
const beforeRepairImgList = ref<string[]>([])
// 维护后照片列表
const afterRepairImgList = ref<string[]>([])
// 定义已上传文件的缓存（用于去重）
const uploadedFileKeys = ref<Set<string>>(new Set())
// 添加文件列表状态管理
const fileList = ref<FileItem[]>([])
const uploadBoxRef = ref<any>(null)
const emit = defineEmits(['save'])
onMounted(() => {})

const setDialog = async () => {
  console.log(props.paramData)
  extend(pageData, pick(props.paramData, 'id', 'order_no', 'result', 'img_list'))
  extend(
    pageInfo,
    pick(props.paramData, 'title', 'status', 'content', 'mantenance_time', 'fault_imglist')
  )
  console.log(pageInfo, '===pageInfo')
  beforeRepairImgList.value = pageInfo.fault_imglist ? pageInfo.fault_imglist.split(',') : []
  afterRepairImgList.value = pageData.img_list ? pageData.img_list.split(',') : []
  editDialogShow.value = true
}

// 核心修复：处理文件选择和上传（仅上传新增文件）
/**
 * 通用文件上传处理方法
 * @param uploadFile 单个文件对象
 * @param uploadFiles 选中的文件列表
 * @param type 上传类型：before(维护前) / after(维护后)
 */
const handleFileChange = async (
  uploadFile: UploadFile,
  uploadFiles: UploadFiles,
  type: 'before' | 'after'
) => {
  // 1. 过滤出未上传的新文件（通过文件唯一标识：name+size+lastModified）
  const newFiles = uploadFiles
    .filter((file) => file.raw)
    .filter((file) => {
      const fileKey = `${file.name}-${file.size}-${file.lastModified}`
      if (uploadedFileKeys.value.has(fileKey)) return false
      uploadedFileKeys.value.add(fileKey)
      return true
    }) as UploadFile[]

  if (newFiles.length === 0) {
    ElMessage.info('暂无新增文件需要上传')
    return
  }

  fileList.value = newFiles
  console.log(`待上传的新增${type === 'before' ? '维护前' : '维护后'}文件:`, fileList.value)

  // 2. 逐个上传新增文件（for...of 保证顺序执行）
  const uploadSuccessUrls: string[] = []
  for (const fileItem of newFiles) {
    const file = fileItem.raw
    if (!file) continue

    try {
      // 预览图（可选）
      const previewUrl = await getFilePreviewUrl(file)
      console.log(`文件${file.name}预览地址:`, previewUrl)

      // 执行上传
      const result = await uploadImages([file], {
        multiple: false,
        onProgress: (progress) => {
          console.log(`文件${file.name}上传进度:`, progress)
        }
      })
      console.log(`文件${file.name}上传结果:`, result)

      if (result.success && result.data?.url) {
        uploadSuccessUrls.push(result.data.url)
      } else {
        throw new Error(result.error || `文件${file.name}上传失败`)
      }
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : '文件上传异常'
      ElMessage.error(errMsg)
      // 上传失败时移除该文件的key，允许重新上传
      const fileKey = `${fileItem.name}-${fileItem.size}-${fileItem.lastModified}`
      uploadedFileKeys.value.delete(fileKey)
    }
  }

  // 3. 将成功上传的地址追加到对应列表
  if (uploadSuccessUrls.length > 0) {
    if (type === 'after') {
      afterRepairImgList.value.push(...uploadSuccessUrls)
      // 同步更新提交接口用的逗号分隔字符串
      pageData.img_list = afterRepairImgList.value.join(',')
    } else {
      beforeRepairImgList.value.push(...uploadSuccessUrls)
      pageData.fault_imglist = beforeRepairImgList.value.join(',')
    }
    console.log(
      `更新后的${type === 'before' ? '维护前' : '维护后'}照片列表:`,
      type === 'before' ? beforeRepairImgList.value : afterRepairImgList.value
    )
  }
}
// 保存维护工单信息
const handleSaveInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      // 关键：解构 pageData，排除 selectedOptions 字段
      // const { selectedOptions, ...submitData } = pageData
      const submitData = {
        ...pageData,
        img_list: afterRepairImgList.value.join(','),
        fault_imglist: beforeRepairImgList.value.join(',')
      }
      completeWorkOrderApi(submitData)
        .then((res) => {
          emit('save')
          ElMessage({
            message: '修改成功',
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
// 关闭弹窗
const closeDialog = () => {
  editDialogShow.value = false
  ruleFormRef.value?.resetFields()
  fileList.value = [] // 清空文件列表
  // 重置图片相关数据
  pageData.imglist = ''
  pageData.imgList = []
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
//
defineExpose({ setDialog })
/**保存 */

const handleNodeClick = () => {}
</script>
<style scoped lang="less">
.descBox {
  border: 1px solid var(--el-border-color-light);
  border-radius: 2px;
}
.avatar {
  width: 50px;
  height: 50px;
  border: 1px dashed var(--el-border-color);
}
.lableText {
  display: inline-block;
  min-width: 90px;
  color: #919299;
}
</style>
