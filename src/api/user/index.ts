import request from '@/config/axios'
import { UserSearchParams } from './types'

/**用户信息接口 */
/**获取用户信息 */
export const getUserListApi = (data: UserSearchParams): Promise<IResponse> => {
  return request.post({ url: '/api/v1/admin/users/getlist', data })
}

/** 添加用户 */
export const addUserApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/add', data })
}

/** 修改用户 */
export const updateUserApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/update', data })
}

/** 删除用户 */
export const delUserApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/delete', data })
}
/**获取用户 */
export const getUserApi = (data: any): Promise<IResponse> => {
  return request.post({ url: '/api/v1/admin/users/getuser', data })
}

/**上传用户头像 */
export const upUserAvatarApi = (data: any): Promise<IResponse> => {
  return request.post({ url: '/api/v1/auth/avatar', data })
}
/**重置用户密码 */
export const resetUserPasswordApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/user/reset-password', data })
}

/**获取用户角色 */
export const getRolesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/getroles', data })
}

/**添加用户角色 */
export const addRolesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/addroles', data })
}

/**删除用户角色 */
export const deleteRolesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/deleteroles', data })
}

/**获取用户项目 */
export const getUserProjectsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/getprojects', data })
}

/**添加用户项目 */
export const addUserProjectsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/addprojects', data })
}

/**删除用户项目 */
export const deleteUserProjectsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/deleteprojects', data })
}

/**获取用户电箱 */
export const getUserBoxsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/getboxes', data })
}

/**添加用户电箱 */
export const addUserBoxesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/addboxes', data })
}

/**删除用户电箱 */
export const deleteUserBoxesApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/deleteboxes', data })
}

/**获取用户项目组列表 */
export const getUserProjectGroupsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/getgroups', data })
}

/**添加用户项目组 */
export const addUserProjectGroupsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/addgroups', data })
}

/**删除用户项目组 */
export const deleteUserProjectGroupsApi = (data: any) => {
  return request.post({ url: '/api/v1/admin/users/deletegroups', data })
}
