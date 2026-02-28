import request from '@/config/axios'
import type { UserType } from './types'

interface RoleParams {
  roleName: string
}

// 获取登录的验证码显示图片
export const loginVcodeApi = (): Promise<IResponse<UserType>> => {
  return request.post({ url: '/api/v1/auth/captcha' })
}

/**
 * 用户登录
 * 用户名 userName : string
 * 密码 password : string
 * 验证码 verifyCode : string
 */
export const loginApi = (data: UserType): Promise<IResponse<UserType>> => {
  return request.post({ url: '/api/v1/auth/login', data })
}

/**
 *  用户注销
 */

export const loginOutApi = (): Promise<IResponse> => {
  return request.post({ url: '/api/v1/auth/logout' })
}
/**
 *  用户登录后，获取用户功能菜单目录
 */
export const getMenuApi = (): Promise<IResponse> => {
  return request.get({ url: '/api/v1/auth/menutree' })
}

/**修改密码 */
export const changePasswordApi = (): Promise<IResponse> => {
  return request.get({ url: '/api/v1/auth/change-password' })
}

export const getUserListApi = ({ params }: AxiosConfig) => {
  return request.get<{
    code: string
    data: {
      list: UserType[]
      total: number
    }
  }>({ url: '/user/list', params })
}

export const getAdminRoleApi = (
  params: RoleParams
): Promise<IResponse<AppCustomRouteRecordRaw[]>> => {
  return request.get({ url: '/role/list', params })
}

export const getTestRoleApi = (params: RoleParams): Promise<IResponse<string[]>> => {
  return request.get({ url: '/role/list2', params })
}

export const getProfileApi = (): Promise<IResponse> => {
  return request.get({ url: '/api/v1/auth/profile' })
}
