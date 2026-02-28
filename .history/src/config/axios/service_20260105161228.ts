import axios, { AxiosError } from 'axios'
import config, { defaultRequestInterceptors, defaultResponseInterceptors } from './config'

import { AxiosInstance, InternalAxiosRequestConfig, RequestConfig, AxiosResponse } from './types'
import { useStorage } from '@/hooks/web/useStorage'
import { useAppStore } from '@/store/modules/app'
import { ElMessage } from 'element-plus'
// 1. 引入路由实例（用于跳转登录页）
import router from '@/router'
let isRedirecting = false
const { getStorage, setStorage, clear } = useStorage()
const appStore = useAppStore()
const { interceptors } = config
export const PATH_URL = import.meta.env.VITE_API_BASE_PATH

const { requestInterceptors, responseInterceptors } = interceptors

const abortControllerMap: Map<string, AbortController> = new Map()
const axiosInstance: AxiosInstance = axios.create({
  baseURL: PATH_URL
})
// 2. 请求拦截器：在请求发送前添加token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getStorage('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}` // 在请求头中添加token
    }
    // console.log(config, '====config', appStore.getLoginToken, '---', getStorage('token'))

    return config
  },
  (res: InternalAxiosRequestConfig) => {
    const controller = new AbortController()
    const url = res.url || ''
    res.signal = controller.signal
    abortControllerMap.set(url, controller)
    return res
  }
)
// 3. 响应拦截器：处理响应数据
axiosInstance.interceptors.response.use(
  (res: AxiosResponse) => {
    const url = res.config.url || ''
    abortControllerMap.delete(url)
    // 这里不能做任何处理，否则后面的 interceptors 拿不到完整的上下文了
    return res
  },
  (error: AxiosError) => {
    // console.log('err：--0000 ' + error) // for debug
    // 3.1 提取错误信息：HTTP状态码 + 响应体中的业务码
    const httpStatus = error.response?.status // HTTP状态码（如 401）
    const businessCode = error.response?.data?.code // 业务错误码（如接口返回 {code:401, msg:"token过期"}）
    const errorMsg = error.response?.data?.message || error.message || '登录已过期，请重新登录'
    // 3.2 判断是否为 401 错误（HTTP状态码401 或 业务码401）
    if (httpStatus === 401 || businessCode === 401) {
      // ① 清空数据：本地存储 + sessionStorage + 状态管理
      if (isRedirecting) return Promise.reject(error) // 若已在跳转，直接终止
      isRedirecting = true // 标记为正在跳转
      clear() // 清空 localStorage（如 token）
      sessionStorage.removeItem('projectCode') // 清空 sessionStorage 的 projectCode
      appStore.setProjectCode('') // 同步清空状态管理中的 projectCode（若有）

      // ② 提示用户
      ElMessage.error(errorMsg)

      // ③ 跳转登录页（携带当前路径，登录后可返回）
      router
        .replace({
          path: '/login', // 登录页路由（根据项目实际配置调整）
          query: { redirect: router.currentRoute.value.fullPath } // 记录当前页面
        })
        .finally(() => {
          isRedirecting = false
        })

      // ④ 终止 Promise 链，避免后续错误处理干扰
      return Promise.reject(new Error(errorMsg))
    }
    // console.log(error, 'error')
    ElMessage.error(error.response?.data?.message)
    return Promise.reject(error)
  }
)

axiosInstance.interceptors.request.use(requestInterceptors || defaultRequestInterceptors)
axiosInstance.interceptors.response.use(responseInterceptors || defaultResponseInterceptors)

const service = {
  request: (config: RequestConfig) => {
    return new Promise((resolve, reject) => {
      if (config.interceptors?.requestInterceptors) {
        config = config.interceptors.requestInterceptors(config as any)
      }

      axiosInstance
        .request(config)
        .then((res) => {
          resolve(res)
        })
        .catch((err: any) => {
          reject(err)
        })
    })
  },
  cancelRequest: (url: string | string[]) => {
    const urlList = Array.isArray(url) ? url : [url]
    for (const _url of urlList) {
      abortControllerMap.get(_url)?.abort()
      abortControllerMap.delete(_url)
    }
  },
  cancelAllRequest() {
    for (const [_, controller] of abortControllerMap) {
      controller.abort()
    }
    abortControllerMap.clear()
  }
}
// response 拦截器
// service.interceptors.response.use(
//   (response: AxiosResponse<any>) => {

//   },
//   (error: AxiosError) => {
//     console.log('err' + error) // for debug
//     ElMessage.error(error.message)
//     return Promise.reject(error)
//   }
// )
export default service
