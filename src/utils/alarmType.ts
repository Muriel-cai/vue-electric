// 告警类型定义常量
export const ALERT_TYPE = {
  SHORT_CIRCUIT: { code: 0, name: '短路报警' },
  SURGE: { code: 1, name: '浪涌报警' },
  OVERLOAD: { code: 2, name: '过载报警' },
  TEMP_WARNING: { code: 3, name: '温度预警' },
  LEAKAGE: { code: 4, name: '漏电报警' },
  OVER_CURRENT: { code: 5, name: '过流报警' },
  OVER_VOLTAGE: { code: 6, name: '过压报警' },
  VOLTAGE_PHASE_LOSS: { code: 9, name: '电压缺相' },
  SPARK: { code: 10, name: '打火报警' },
  UNDER_VOLTAGE: { code: 11, name: '欠压报警' },
  OVER_VOLTAGE_WARNING: { code: 12, name: '过压预警' },
  UNDER_VOLTAGE_WARNING: { code: 13, name: '欠压预警' },
  LEAKAGE_WARNING: { code: 14, name: '漏电预警' },
  OVER_CURRENT_WARNING: { code: 15, name: '过流预警' },
  CUSTOM: { code: 20, name: '自定义报警' },
  TEMP_ALARM: { code: 21, name: '温度报警' },
  UNBALANCE: { code: 22, name: '不平衡报警' },
  PHASE_SEQUENCE_ACB: { code: 23, name: '相序ACB' },
  EXTERNAL_INPUT: { code: 24, name: '外部输入报警' },
  CURRENT_PHASE_LOSS_K1: { code: 25, name: '电流缺相（K1）' },
  SWITCH_ON_OFF: { code: 30, name: '开关分合闸' }
}

// 推导告警编码类型（自动枚举所有 code 值）
export type AlertCode = (typeof ALERT_TYPE)[keyof typeof ALERT_TYPE]['code']

// 辅助函数：根据后端返回的编码获取告警名称（修复原代码语法错误）
export const getAlertNameByCode = (code: number): string => {
  const alertItem = Object.values(ALERT_TYPE).find((item) => item.code === code)
  return alertItem ? alertItem.name : '未知告警'
}
