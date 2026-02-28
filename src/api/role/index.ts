import request from '@/config/axios'
import type { userSearchType } from './types'
/**获取角色信息 */
export const getRoleListApi = (data: any) => {
  return request.post<userSearchType>({ url: '/api/v1/admin/roles/getlist', data })
}

/**添加角色 */
export const addRoleApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/roles/add', data })
}

/**修改角色 */
export const updateRoleApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/roles/update', data })
}

/**删除角色 */
export const delRoleApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/roles/delete', data })
}

/**获取角色权限 */
export const getRoleRightListApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/roles/getauths', data })
}

/**保存角色权限信息 */
export const saveRoleRightApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/roles/saveauths', data })
}

/**获取角色 */
export const getRoleApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/roles/getrole', data })
}

/**获取角色菜单 */
export const getRoleMenusApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/roles/getmenus', data })
}

/**保存角色菜单 */
export const saveRoleMenusApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/roles/savemenus', data })
}

/**获取权限列表 */
export const getAuthsListApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/auths/getlist', data })
}
/**添加操作权限 */
export const addAuthstApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/auths/add', data })
}
/**修改操作权限 */
export const updateAuthstApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/auths/update', data })
}
/**删除操作权限 */
export const deleteAuthstApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/auths/delete', data })
}

/**获取操作权限目录列表 */
export const getAuthCategoriesListApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/auth-categories/getlist', data })
}
/**添加操作权限目录 */
export const addAuthCategoriesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/auth-categories/add', data })
}
/**修改操作权限目录 */
export const updateAuthCategoriesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/auth-categories/update', data })
}
/**删除操作权限目录 */
export const deleteAuthCategoriesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/auth-categories/delete', data })
}
/**获取权限分类权限*/
export const getAuthCategoriesAuthsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/auth-categories/getauths', data })
}
/**获取权限分类树 */
export const getAuthCategoriesTreeApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/auth-categories/tree', data })
}
/**保存权限分类权限 */
export const saveAuthCategoriesTreeApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/auth-categories/saveauths', data })
}
