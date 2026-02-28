// src/utils/upload.ts
import axios, { AxiosProgressEvent } from 'axios'
import { ElMessage } from 'element-plus'
import { useStorage } from '@/hooks/web/useStorage'

const { getStorage } = useStorage()

// 上传配置选项
export interface UploadOptions {
  url: string // 上传接口地址
  multiple?: boolean // 是否支持多文件上传
  maxSize?: number // 最大文件大小(MB)
  accept?: string // 接受的文件类型
  headers?: Record<string, string> // 自定义请求头
  onProgress?: (progress: number) => void // 进度回调
}
// 上传结果类型
export interface UploadResult {
  success: boolean
  data?: {
    url: string // 单文件返回单个url
    urls?: string[] // 多文件返回url数组
  }
  error?: string
}

// 默认配置
const defaultOptions: UploadOptions = {
  url: 'http://116.62.111.149:15080/api/v1/busidata/maintenance-orders/upload-photos',
  multiple: false,
  maxSize: 5,
  accept: 'image/gif,image/jpeg,image/jpg,image/png',
  headers: {
    Authorization: `Bearer ${getStorage('token')}`
  }
}

/**
 * 通用图片上传工具
 * @param files 选择的文件列表
 * @param options 上传配置
 * @returns 上传结果
 */
export const uploadImages = async (
  files: FileList | File[],
  options?: Partial<UploadOptions>
): Promise<UploadResult> => {
  try {
    // 合并配置
    const uploadOptions = { ...defaultOptions, ...options }

    // 类型转换
    const fileArray = Array.from(files)

    // 验证文件
    if (!fileArray.length) {
      return { success: false, error: '请选择文件' }
    }

    // 多文件限制
    if (!uploadOptions.multiple && fileArray.length > 1) {
      return { success: false, error: '当前仅支持单文件上传' }
    }

    // 文件大小验证
    const maxSizeBytes = uploadOptions.maxSize! * 1024 * 1024
    for (const file of fileArray) {
      if (file.size > maxSizeBytes) {
        return {
          success: false,
          error: `文件${file.name}超过最大限制${uploadOptions.maxSize}MB`
        }
      }

      // 文件类型验证
      if (
        uploadOptions.accept &&
        !uploadOptions.accept
          .split(',')
          .some((type) => file.type === type || file.name.endsWith(type.split('/')[1]))
      ) {
        return {
          success: false,
          error: `文件${file.name}类型不支持，仅支持${uploadOptions.accept}`
        }
      }
    }

    // 创建表单数据
    const formData = new FormData()
    fileArray.forEach((file, index) => {
      // 多文件时使用不同的字段名或同一字段名传递数组
      const fieldName = uploadOptions.multiple ? `files[${index}]` : 'file'
      formData.append(fieldName, file)
    })

    // 执行上传
    const response = await axios.post(uploadOptions.url, formData, {
      headers: {
        ...uploadOptions.headers
        // 让axios自动处理content-type
      },
      onUploadProgress: (progressEvent: AxiosProgressEvent) => {
        if (progressEvent.total && uploadOptions.onProgress) {
          const progress = Math.round((progressEvent.loaded / progressEvent.total) * 100)
          uploadOptions.onProgress(progress)
        }
      }
    })
    // 处理上传结果
    if (response.data.code === 200) {
      console.log('上传成功:', response.data)
      return {
        success: true,
        data: uploadOptions.multiple
          ? { urls: response.data.data.url }
          : { url: response.data.data.url }
      }
    } else {
      return { success: false, error: response.data.msg || '上传失败' }
    }
  } catch (error: any) {
    console.error('上传失败:', error)
    return {
      success: false,
      error: error.response?.data?.msg || '网络错误，上传失败'
    }
  }
}

/**
 * 预览文件
 * @param file 文件对象
 * @returns 预览地址
 */
export const getFilePreviewUrl = (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      resolve(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  })
}
