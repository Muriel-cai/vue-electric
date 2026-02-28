import request from '@/config/axios'

/**获取菜单列表 */
export const getMenuListApi = (data: any) => {
  return request.post<deviceItemTypes>({ url: '/api/v1/admin/menus/getlist', data })
}

/**添加菜单 */
export const addMenuApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/menus/add', data })
}

/**修改菜单 */
export const updateMenuApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/menus/update', data })
}

/**删除菜单 */
export const delMenuApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/menus/delete', data })
}

/**获取菜单树信息 */
export const getMenuTreeApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/menus/tree', data })
}
/**获取菜单树信息（包含按钮） */
export const getMenuTreeListApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/menus/fulltree', data })
}
