export interface deviceItemTypes {
  deptId: number
  projectId: number
  deviceCode: string
  deviceName: string
  addr1: string
  addr2: string
  Addr3: string
  pageIndex: number
  pageSize: number
}
export interface deviceEditItemTypes {
  deviceCode: string
  projectId: number
  deptId: number
  deviceName: string
  deviceModel: string
  simNo: string
  addr1: string
  addr2: string
  addr3: string
  gpsAddr: string
  lineCount: number
  installTime: string
  remark: string
}
export type lineItemTypes = {
  deviceId: number
  deviceCode: string
  nodeNo: number | undefined
  lineName: string
  deviceModel: string
  deviceInfo: string
  remark: string
}
