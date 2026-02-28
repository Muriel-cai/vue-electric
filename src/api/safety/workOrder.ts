import request from '@/config/axios'
/**安全监控--工单管理 */
/**获取维护工单列表 */
export const getWorkOrderListApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/maintenance-orders/getlist', data })
}
/**新增维护工单 */
export const addWorkOrderApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/maintenance-orders/add', data })
}

/**更新维护工单 */
export const updateWorkOrderApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/maintenance-orders/update', data })
}
/**删除维护工单 */
export const deleteWorkOrderApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/maintenance-orders/delete', data })
}
/**获取维护工单 */
export const getWorkOrderInfoApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/maintenance-orders/getorder', data })
}
/**获取维护工单照片 */
export const getWorkOrderPhotoApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/maintenance-orders/photos', data })
}
/**上传维护工单照片 */
export const uploadWorkOrderPhotoApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/maintenance-orders/upload-photos', data })
}

/**完成维护工单 */
export const completeWorkOrderApi = (data: any) => {
  return request.post({ url: '/api/v1/busidata/maintenance-orders/complete', data })
}
