import { getCurrentInstance } from 'vue'

/**
 * 告警服务类，用于管理告警的触发和处理
 */
export class AlarmService {
  private static instance: AlarmService
  private alarmDialog: any = null

  // 单例模式
  static getInstance() {
    if (!this.instance) {
      this.instance = new AlarmService()
    }
    return this.instance
  }

  // 注册告警对话框实例
  registerAlarmDialog(dialogInstance: any) {
    this.alarmDialog = dialogInstance
  }

  // 触发告警
  triggerAlarm(info: any) {
    if (this.alarmDialog && typeof this.alarmDialog.showAlarm === 'function') {
      this.alarmDialog.showAlarm(info)
    } else {
      console.warn('告警对话框未注册，请先注册对话框实例')
    }
  }

  // 模拟告警（用于测试）
  simulateAlarm() {
    const levels: [1, 2, 3] = [1, 2, 3]
    const randomLevel = levels[Math.floor(Math.random() * levels.length)]

    this.triggerAlarm({
      content: `设备${Math.floor(Math.random() * 100)}异常`,
      time: new Date().getTime(),
      level: randomLevel,
      location: `车间${Math.floor(Math.random() * 10) + 1}区域`,
      description: `设备运行参数超出正常范围，当前值为${Math.floor(Math.random() * 100) + 100}`,
      canProcess: randomLevel < 3 // 紧急和重要告警可处理
    })
  }
}

// 导出单例实例
export const alarmService = AlarmService.getInstance()
