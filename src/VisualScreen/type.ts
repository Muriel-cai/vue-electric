export const AlarmType = [
  {
    type: 0,
    name: '无'
  },
  {
    type: 1,
    name: '过压'
  },
  {
    type: 2,
    name: '欠压'
  },
  {
    type: 3,
    name: '过流'
  },
  {
    type: 4,
    name: '过温'
  },
  {
    type: 5,
    name: '漏电流'
  },
  {
    type: 6,
    name: '短路'
  },
  {
    type: 7,
    name: '短路'
  },
  {
    type: 8,
    name: '三相'
  },
  {
    type: 18,
    name: '分闸'
  },
  {
    type: 19,
    name: '合闸'
  }
]
export const getAlarmNameByType = (targetType: number, defaultValue: string = '未知告警类型') => {
  // 遍历 AlarmType，找到 type 完全匹配的项（find 找到第一个匹配项，此处 type 无重复，可放心使用）
  const matchedAlarm = AlarmType.find((item) => item.type === targetType)
  // 有匹配项则返回 name，无匹配项返回默认值
  return matchedAlarm ? matchedAlarm.name : defaultValue
}

//   None: 0,
//   OverVoltage: 1,
// 	AlarmType_OverVoltage     = 1  // 过压
// 	AlarmType_UnderVoltage    = 2  // 欠压
// 	AlarmType_OverCurrent     = 3  // 过流
// 	AlarmType_OverTemperature = 4  // 过温
// 	AlarmType_LeakageCurrent  = 5  // 漏电流
// 	AlarmType_ShortCurrent    = 6  // 短路
// 	AlarmType_Short           = 7  //短路
// 	AlarmType_Triphase        = 8  //三相
// 	AlarmType_Open            = 18 //分闸
// 	AlarmType_Close           = 19 //合闸
// }
export const processStatus = [
  { type: 'danger', text: '未响应', value: 0 },
  { type: 'warning', text: '处理中', value: 1 },
  { type: 'success', text: '已解决', value: 2 },
  { type: 'danger', text: '未解决', value: 3 },
  { type: 'info', text: '无需解决', value: 4 }
]
export const getStatusByValue = (targetValue: number) => {
  // 找到 value 匹配的对象
  const matchedStatus = processStatus.find((item) => item.value === targetValue)
  // 提取 text 和 type（无匹配时返回空对象，避免报错）
  return matchedStatus
    ? { text: matchedStatus.text, type: matchedStatus.type }
    : { text: '', type: '' }
}
