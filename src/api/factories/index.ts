import request from '@/config/axios'

/**获取厂家列表 */
export const getFactoriesListApi = (data: any) => {
  return request.post<any>({ url: '/api/v1/admin/factories/getlist', data })
}

/**添加厂家信息 */
export const addFactoriesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/factories/add', data })
}
/**修改厂家信息 */
export const updateFactoriesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/factories/update', data })
}
/**删除厂家信息 */
export const deleteFactoriesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/factories/delete', data })
}
/**获取厂家信息 */
export const getFactoriesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/factories/getfactory', data })
}
