<template>
  <!--项目-->
  <el-drawer v-model="editDialogShow" width="50em" title="新增工单" draggable>
    <el-form
      ref="ruleFormRef"
      :rules="driverRules"
      :model="pageData"
      label-width="110px"
      class="demo-ruleForm px-10px pt-20px"
      size="default"
      status-icon
    >
      <el-form-item label="工单标题" prop="title">
        <el-input v-model="pageData.title" />
      </el-form-item>
      <el-form-item label="所属项目" prop="project_code">
        <el-select v-model="pageData.project_code" placeholder="请选择项目" style="width: 300px">
          <el-option
            v-for="item in ProjectOptions"
            :key="item.code"
            :label="item.name"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="电箱设备号" prop="box_code">
        <el-select v-model="pageData.box_code" placeholder="请选择电箱" style="width: 300px">
          <el-option
            v-for="item in spsBoxsOptions"
            :key="item.code"
            :label="item.name"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="维保时间" prop="mantenance_time">
        <el-date-picker
          v-model="pageData.mantenance_time"
          type="datetime"
          placeholder="选择日期"
          value-format="YYYY-MM-DD"
          format="YYYY-MM-DD"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="故障内容" prop="content">
        <el-input type="textarea" v-model="pageData.content" />
      </el-form-item>
      <ElFormItem label="维护前照片列表" prop="imgList">
        <el-upload
          ref="uploadBoxRef"
          class="avatar-uploader"
          accept="image/gif,image/c,image/jpg,image/png"
          :auto-upload="false"
          :multiple="true"
          :show-file-list="false"
          @change="handleFileChange"
        >
          <template #trigger>
            <!-- <img v-if="pageData.img_url" :src="userInfo.img_url" class="avatar" /> -->
            <el-icon class="avatar-uploader-icon avatar"><Plus /></el-icon>
          </template>
        </el-upload>
      </ElFormItem>
      <div class="imgBox">
        <p class="text-14px">维护前照片列表:</p>
        <div v-if="pageData.imgList.length > 0" class="imgBox">
          <el-image
            v-for="(item, index) in pageData.imgList"
            :key="index"
            style="width: 100px; height: 100px"
            :src="item"
            :preview-src-list="pageData.imgList"
          />
        </div>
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
  ElSelect,
  ElOption,
  ElDatePicker,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  FormInstance,
  ElTag,
  ElImage,
  ElUpload
} from 'element-plus'
import { addWorkOrderApi, uploadWorkOrderPhotoApi } from '@/api/safety/WorkOrder'
import { getProjectListApi } from '@/api/project'
import { getSpsBoxsListApi } from '@/api/spsBoxs'
import { Plus } from '@element-plus/icons-vue'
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
const ProjectOptions = ref([])
const spsBoxsOptions = ref([])
const pageData = reactive({
  title: '',
  project_code: '',
  box_code: '',
  content: '',
  mantenance_time: '',
  fault_imglist: '', // 存储所有上传后的图片地址，用逗号分隔
  imgList: []
})
const driverRules = reactive({
  title: [{ required: true, message: '请输入工单标题', trigger: 'blur' }],
  project_code: [{ required: true, message: '请选择所属项目', trigger: 'change' }],
  box_code: [{ required: true, message: '请选择电箱设备号', trigger: 'change' }],
  mantenance_time: [{ required: true, message: '请选择维保时间', trigger: 'change' }]
})
// 定义已上传文件的缓存（用于去重）
const uploadedFileKeys = ref<Set<string>>(new Set())
// 添加文件列表状态管理
const fileList = ref<FileItem[]>([])
const uploadBoxRef = ref<any>(null)
const emit = defineEmits(['save'])
onMounted(() => {
  getProjectList()
  getSpsBoxsList()
})
function getProjectList() {
  getProjectListApi({
    page: 1,
    page_size: 1000
  })
    .then((res) => {
      // totalCount.value = res.data.total
      ProjectOptions.value = res.data.data
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
function getSpsBoxsList() {
  getSpsBoxsListApi({
    page: 1,
    page_size: 1000
  })
    .then((res) => {
      // totalCount.value = res.data.total
      spsBoxsOptions.value = res.data.data
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const setDialog = async () => {
  Object.assign(pageData, {})
  fileList.value = []
  editDialogShow.value = true
}
// 核心修复：处理文件选择和上传（仅上传新增文件）
const handleFileChange = async (uploadFile: UploadFile, uploadFiles: UploadFiles) => {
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
  console.log('待上传的新增文件:', fileList.value)

  // 2. 逐个上传新增文件（for...of 保证顺序执行）
  const uploadSuccessUrls: string[] = []
  for (const fileItem of newFiles) {
    const file = fileItem.raw
    if (!file) continue

    try {
      // 预览图（可选）
      const previewUrl = await getFilePreviewUrl(file)
      // console.log('文件预览地址:', previewUrl)

      // 执行上传
      const result = await uploadImages([file], {
        multiple: false,
        onProgress: (progress) => {
          // console.log(`文件${file.name}上传进度:`, progress)
        }
      })
      console.log('上传结果:', result)
      if (result.success && result.data?.url) {
        uploadSuccessUrls.push(result.data.url)
        // ElMessage.success(`文件${file.name}上传成功`)
      } else {
        // throw new Error(result.error || `文件${file.name}上传失败`)
      }
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : '文件上传异常'
      ElMessage.error(errMsg)
      // 上传失败时移除该文件的key，允许重新上传
      const fileKey = `${fileItem.name}-${fileItem.size}-${fileItem.lastModified}`
      uploadedFileKeys.value.delete(fileKey)
    }
  }

  // 3. 将成功上传的地址追加到列表
  if (uploadSuccessUrls.length > 0) {
    pageData.imgList.push(...uploadSuccessUrls)
    console.log('更新后的imgList:', pageData.imgList)
    // 同步更新fault_imglist（逗号分隔）
    pageData.fault_imglist = pageData.imgList.join(',')
  }
}

// 保存工单信息
const handleSaveInfo = async (formEl: FormInstance | undefined) => {
  if (!formEl) return

  try {
    // 先验证表单
    const valid = await formEl.validate()
    if (!valid) {
      console.log('表单验证失败')
      return
    }
    // 调用新增工单接口
    const res = await addWorkOrderApi(pageData)
    emit('save')
    ElMessage.success('新增成功')
    editDialogShow.value = false
    // 重置表单和文件列表
    formEl.resetFields()
    fileList.value = []
  } catch (error) {
    console.error('保存工单失败:', error)
    ElMessage.error('新增失败，请重试')
  }
}
// 关闭弹窗
const closeDialog = () => {
  editDialogShow.value = false
  ruleFormRef.value?.resetFields()
  fileList.value = [] // 清空文件列表
  // 重置图片相关数据
  pageData.fault_imglist = ''
  pageData.imgList = []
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
  width: 80px;
  height: 80px;
  border: 1px dashed var(--el-border-color);
}
.imgBox {
  display: flex;
  flex-wrap: wrap;
  width: 100%;
}
</style>
