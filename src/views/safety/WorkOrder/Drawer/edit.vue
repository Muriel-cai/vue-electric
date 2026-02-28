<template>
  <!--项目-->
  <el-drawer v-model="editDialogShow" width="50em" title="修改工单" draggable>
    <el-form
      ref="ruleFormRef"
      :rules="driverRules"
      :model="pageData"
      label-width="110px"
      class="demo-ruleForm px-10px pt-20px"
      size="default"
      status-icon
    >
      <el-form-item label="维护工单标题" prop="title">
        <el-input v-model="pageData.title" />
      </el-form-item>
      <el-form-item label="工单状态" prop="status">
        <el-radio-group v-model="pageData.status">
          <el-radio :label="0">未处理</el-radio>
          <el-radio :label="1">处理中</el-radio>
          <el-radio :label="2">处理完成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="维保时间" prop="mantenance_time">
        <el-date-picker
          v-model="pageData.mantenance_time"
          type="date"
          value-format="YYYY-MM-DD"
          format="YYYY-MM-DD"
          placeholder="选择日期"
          style="width: 100%"
          @change="setMantenanceTime"
        />
      </el-form-item>
      <el-form-item label="维护描述" prop="content">
        <el-input type="textarea" v-model="pageData.content" />
      </el-form-item>
      <ElFormItem label="上传维护前照片" prop="fault_imgList">
        <el-upload
          ref="uploadBoxRef"
          class="avatar-uploader"
          accept="image/gif,image/c,image/jpg,image/png"
          :auto-upload="false"
          :multiple="true"
          :show-file-list="false"
          @change="(file, files) => handleFileChange(file, files, 'before')"
        >
          <template #trigger>
            <!-- <img v-if="pageData.img_url" :src="userInfo.img_url" class="avatar" /> -->
            <el-icon class="avatar-uploader-icon avatar"><Plus /></el-icon>
          </template>
        </el-upload>
      </ElFormItem>
      <div v-if="beforeRepairImgList.length > 0" class="imgBox mb-10px">
        <p class="text-14px">维护前照片列表:</p>
        <el-image
          v-for="(item, index) in beforeRepairImgList"
          :key="index"
          style="width: 50px; height: 50px"
          :src="item"
          :preview-src-list="beforeRepairImgList"
        />
      </div>
      <el-form-item label="处理结果" prop="result">
        <el-input type="textarea" v-model="pageData.result" />
      </el-form-item>
      <ElFormItem label="上传维护后照片" prop="img_list" v-if="pageData.status === 2">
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
  ElRadioGroup,
  ElRadio,
  ElDatePicker,
  ElButton,
  ElDrawer,
  ElMessage,
  FormRules,
  ElUpload,
  ElImage,
  FormInstance
} from 'element-plus'
import { cloneDeep, extend, pick } from 'lodash-es'
import { updateWorkOrderApi } from '@/api/safety/WorkOrder'
import { formatDate, formatUtcTime } from '@/utils/date'
import { Plus } from '@element-plus/icons-vue'
import type { UploadProps } from 'element-plus'
import { uploadImages, getFilePreviewUrl } from '@/views/safety/WorkOrder/upload'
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
  order_no: '',
  title: '',
  status: undefined,
  result: 0,
  mantenance_time: '',
  img_list: '',
  fault_imglist: ''
})
const typeList = ref([
  {
    name: '全部',
    value: -1
  },
  {
    name: '待处理',
    value: 0
  },
  {
    name: '处理中',
    value: 1
  },
  {
    name: '处理完成',
    value: 2
  }
])
const RefmapEdit = ref(null)
// 维护后照片列表
const afterRepairImgList = ref<string[]>([])
// 维护前照片列表
const beforeRepairImgList = ref<string[]>([])
// 定义已上传文件的缓存（用于去重）
const uploadedFileKeys = ref<Set<string>>(new Set())
// 添加文件列表状态管理
const fileList = ref<FileItem[]>([])
const uploadBoxRef = ref<any>(null)
const driverRules = reactive<FormRules>({
  // nodeNo: [{ required: true, message: '请输入设备节点号(1~32)', trigger: 'blur' }],
  // lineName: [{ required: true, message: '请输入线路名称', trigger: 'blur' }]
})

const emit = defineEmits(['save'])
onMounted(() => {})

const setDialog = async () => {
  editDialogShow.value = true
  extend(
    pageData,
    pick(
      props.paramData,
      'id',
      'order_no',
      'status',
      'mantenance_time',
      'result',
      'title',
      'content',
      'img_list',
      'fault_imglist'
    )
  )
  // 初始化独立图片列表变量
  afterRepairImgList.value = pageData.img_list ? pageData.img_list.split(',') : []
  beforeRepairImgList.value = pageData.fault_imglist ? pageData.fault_imglist.split(',') : []
  console.log(pageData, '==pageData.imgList')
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
//
defineExpose({ setDialog })
/**保存 */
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
      updateWorkOrderApi(submitData)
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
const handleNodeClick = () => {}
const closeDialog = () => {
  // 关闭弹窗
  editDialogShow.value = false
  // form表单Ref清空表单中的值
  ruleFormRef.value?.resetFields()
  ruleFormRef.value?.resetFields()
  // 可选：清空图片列表和上传缓存
  afterRepairImgList.value = []
  beforeRepairImgList.value = []
  uploadedFileKeys.value.clear()
}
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
.imgBox {
  display: flex;
  flex-wrap: wrap;
  width: 100%;
}
</style>
