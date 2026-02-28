export interface UserLoginType {
  userName: string
  password: string
}

export interface UserType {
  userName: string
  password: string
  img: string
  token: string
  role: string
  roleId: string
  permissions: string | string[]
}
