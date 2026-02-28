import service from './service'

import config from './config'

const { defaultHeaders } = config

const request = (option: AxiosConfig) => {
  const { url, method, params, data, headersType, responseType } = option
  // 自动判断：如果 data 是 FormData，且未手动传 headersType，则自动设置为 multipart/form-data
  const contentType = headersType
    ? headersType
    : data instanceof FormData
      ? 'multipart/form-data'
      : defaultHeaders

  return service.request({
    url: url,
    method,
    params,
    data,
    responseType: responseType,
    headers: {
      'Content-Type': headersType || defaultHeaders
    }
  })
}

export default {
  get: <T = any>(option: AxiosConfig) => {
    return request({ method: 'get', ...option }) as Promise<IResponse<T>>
  },
  post: <T = any>(option: AxiosConfig) => {
    return request({ method: 'post', ...option }) as Promise<IResponse<T>>
  },
  delete: <T = any>(option: AxiosConfig) => {
    return request({ method: 'delete', ...option }) as Promise<IResponse<T>>
  },
  put: <T = any>(option: AxiosConfig) => {
    return request({ method: 'put', ...option }) as Promise<IResponse<T>>
  },
  cancelRequest: (url: string | string[]) => {
    return service.cancelRequest(url)
  },
  cancelAllRequest: () => {
    return service.cancelAllRequest()
  }
}
