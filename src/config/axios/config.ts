import {
  AxiosConfig,
  AxiosResponse,
  AxiosRequestHeaders,
  InternalAxiosRequestConfig
} from './types'
import { ElMessage } from 'element-plus'
import qs from 'qs'

import { useStorage } from '@/hooks/web/useStorage'

const { clear } = useStorage()

const config: AxiosConfig = {
  /**
   * 接口成功返回状态码
   */
  code: 200,

  /**
   * 接口请求超时时间
   */
  timeout: 30000,

  /**
   * 默认接口请求类型
   * 可选值：application/x-www-form-urlencoded multipart/form-data
   */
  defaultHeaders: 'application/json',

  interceptors: {
    //请求拦截
    // requestInterceptors: (config) => {
    //   return config
    // },
    // 响应拦截器
    // responseInterceptors: (result: AxiosResponse) => {
    //   return result
    // }
  }
}

const defaultRequestInterceptors = (config: InternalAxiosRequestConfig) => {
  if (
    config.method === 'post' &&
    (config.headers as AxiosRequestHeaders)['Content-Type'] === 'application/x-www-form-urlencoded'
  ) {
    config.data = qs.stringify(config.data)
  }
  if (config.method === 'get' && config.params) {
    let url = config.url as string
    url += '?'
    const keys = Object.keys(config.params)
    for (const key of keys) {
      if (config.params[key] !== void 0 && config.params[key] !== null) {
        url += `${key}=${encodeURIComponent(config.params[key])}&`
      }
    }
    url = url.substring(0, url.length - 1)
    config.params = {}
    config.url = url
  }
  return config
}
//(1004没权限) //1001 注销成功返回，重定向到登录页
const defaultResponseInterceptors = (response: AxiosResponse<any>) => {
  // console.log(response, '====KEELKWLKWKLW')
  if (response.config.responseType === 'blob') {
    // 如果是文件流，直接过
    return response
  } else if (response.data.code === config.code) {
    // debugger
    // console.log(response.data, '====200')
    return response.data
    ElMessage({
      message: response.data.message,
      type: 'success'
    })
    // ElMessage.success()
  } else if (
    response?.data?.code === 401 ||
    response.data.code === 1001 ||
    response.data.code === 401
  ) {
    ElMessage({
      message: response.data.message,
      type: 'error'
    })
    // ElMessage.error(response.data.message)
    clear()
    location.href = '/login'
    // router.push({ path: '/login' })
    return
  } else {
    ElMessage({
      message: response.data.message,
      type: 'error'
    })
    return response.data
  }

  // if (response?.config?.responseType === 'blob') {
  //   // 如果是文件流，直接过
  //   return response
  // } else if (response.data.code === config.code) {
  //   return response.data
  // } else {
  //   ElMessage.error(response?.data?.message)
  //   if (response?.data?.code === 401) {
  //     // token过期
  //     clear()
  //     window.location.reload()
  //   }
  // }
}

export { defaultResponseInterceptors, defaultRequestInterceptors }
export default config
