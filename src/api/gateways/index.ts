import request from '@/config/axios'

/**获取网关列表 */
export const getGatewaysListApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/gateways/getlist', data })
}

/**添加网关信息 */
export const addGatewaysApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/gateways/add', data })
}
/**修改网关信息 */
export const updateGatewaysApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/gateways/update', data })
}
/**删除网关信息 */
export const deleteGatewaysApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/gateways/delete', data })
}
/**获取网关信息 */
export const getGatewayApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/gateways/getgateway', data })
}
