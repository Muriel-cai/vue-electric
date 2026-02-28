// import { useStorage } from '@/hooks/web/useStorage'
// import { useAppStore } from '@/store/modules/app'
// const { getStorage } = useStorage()
// const appStore = useAppStore()
// const token = getStorage(appStore.getLoginToken)
/**
 * 告警WebSocket单例类：全局唯一连接，处理告警实时数据
 * 地址：ws://116.62.111.149:15080/api/v1/ws/alarms
 */
class AlarmWebSocket {
  // 单例实例（确保全局唯一）
  private static instance: AlarmWebSocket | null = null
  // WebSocket核心属性
  private ws: WebSocket | null = null
  private url = 'ws://116.62.111.149:15080/api/v1/ws/alarms' // 固定告警连接地址
  private token: string | null = null
  private reconnectInterval = 5000 // 断线重连间隔（5秒）
  private reconnectTimer: NodeJS.Timeout | null = null // 重连定时器
  private isManualClose = false // 是否手动关闭（区分主动/被动断开）

  // 消息订阅者列表（多组件可同时监听消息）
  private subscribers: Array<(data: any) => void> = []
  // 连接状态订阅者列表（监听连接状态变化）
  private statusSubscribers: Array<(status: string) => void> = []
  private currentStatus = '未初始化' // 当前连接状态

  // 私有构造函数（禁止外部new，确保单例）
  private constructor() {}

  /**
   * 1. 获取单例实例（全局唯一入口）
   * @returns AlarmWebSocket 单例
   */
  public static getInstance(): AlarmWebSocket {
    if (!this.instance) {
      this.instance = new AlarmWebSocket()
    }
    return this.instance
  }

  /**
   * 2. 初始化并建立WebSocket连接
   * @param token 认证token
   */
  public init(token: string): void {
    this.token = token // 保存token
    // this.url += '?token=' + token
    // console.log('[AlarmWebSocket] 初始化（地址：', this.url, '）', token)
    // 浏览器兼容性判断
    if (!window.WebSocket) {
      this.updateStatus('浏览器不支持')
      console.error('当前浏览器不支持WebSocket，无法建立告警长连接')
      return
    }

    // 若已存在连接，先关闭
    if (this.ws) {
      this.close()
    }

    // 创建WebSocket实例
    this.ws = new WebSocket(this.url)
    this.updateStatus('连接中')

    // 3. 监听WebSocket核心事件
    // 3.1 连接成功
    this.ws.onopen = () => {
      // console.log('[AlarmWebSocket] 连接成功（地址：', this.url, '）', token)
      // const authHeader = `Authorization: Bearer ${token}`
      // this.ws?.send(authHeader)
      this.clearReconnectTimer() // 清除重连定时器
      this.updateStatus('已连接')
    }

    // 3.2 接收后端告警消息（核心：转发给所有订阅者）
    this.ws.onmessage = (event) => {
      try {
        // 假设后端返回JSON格式，若为纯文本可移除JSON.parse
        const alarmData = JSON.parse(event.data)
        console.log('[AlarmWebSocket] 接收告警数据：', alarmData)
        // 转发消息给所有订阅组件
        this.subscribers.forEach((callback) => callback(alarmData))
      } catch (error) {
        console.error('[AlarmWebSocket] 消息解析失败：', error, '原始数据：', event.data)
        this.updateStatus('消息解析错误')
      }
    }

    // 3.3 连接错误
    this.ws.onerror = (error) => {
      console.error('[AlarmWebSocket] 连接错误详情：')
      console.error('错误对象：', error)
      console.error('WebSocket状态：', this.ws?.readyState) // 0=连接中，1=已连接，2=关闭中，3=已关闭
      console.error('连接地址：', this.url)
      this.updateStatus('连接错误')
      this.handleReconnect()
    }

    // 3.4 连接关闭
    this.ws.onclose = (event) => {
      console.log(`[AlarmWebSocket] 连接关闭：${event.code} - ${event.reason}`)
      this.updateStatus(event.wasClean ? '已关闭' : '异常断开')
      // 仅被动断开时重连
      if (!this.isManualClose) {
        this.handleReconnect()
      }
    }
  }

  /**
   * 4. 断线重连逻辑
   */
  private handleReconnect(): void {
    this.clearReconnectTimer()
    console.log(`[AlarmWebSocket] ${this.reconnectInterval}ms后尝试重连...`)
    this.reconnectTimer = setTimeout(() => {
      this.init() // 重新初始化连接
    }, this.reconnectInterval)
  }

  /**
   * 5. 清除重连定时器
   */
  private clearReconnectTimer(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }
  }

  /**
   * 6. 更新连接状态（并通知所有状态订阅者）
   * @param status 新状态（如：连接中、已连接、连接错误）
   */
  private updateStatus(status: string): void {
    this.currentStatus = status
    this.statusSubscribers.forEach((callback) => callback(status))
  }

  /**
   * 7. 订阅告警消息（组件调用：监听后端告警数据）
   * @param callback 消息回调函数（接收后端返回的告警数据）
   * @returns 取消订阅的函数（组件卸载时调用，避免内存泄漏）
   */
  public subscribeAlarm(callback: (data: any) => void): () => void {
    // 避免重复订阅
    if (!this.subscribers.includes(callback)) {
      this.subscribers.push(callback)
    }

    // 返回取消订阅函数
    return () => {
      this.subscribers = this.subscribers.filter((cb) => cb !== callback)
    }
  }

  /**
   * 8. 订阅连接状态（组件调用：监听连接状态变化）
   * @param callback 状态回调函数（接收当前连接状态）
   * @returns 取消订阅的函数
   */
  public subscribeStatus(callback: (status: string) => void): () => void {
    if (!this.statusSubscribers.includes(callback)) {
      this.statusSubscribers.push(callback)
      // 立即触发一次当前状态（避免组件错过初始状态）
      callback(this.currentStatus)
    }

    return () => {
      this.statusSubscribers = this.statusSubscribers.filter((cb) => cb !== callback)
    }
  }

  /**
   * 9. 主动发送消息给后端（可选：如向后端发送订阅指令）
   * @param data 要发送的数据（JSON格式）
   */
  public send(data: any): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.warn('[AlarmWebSocket] 连接未就绪，无法发送消息')
      return
    }
    const sendData = typeof data === 'string' ? data : JSON.stringify(data)
    this.ws.send(sendData)
    console.log('[AlarmWebSocket] 发送消息给后端：', sendData)
  }

  /**
   * 10. 手动关闭WebSocket连接（如退出登录时）
   */
  public close(): void {
    this.isManualClose = true
    this.clearReconnectTimer()
    // 清空订阅者（避免内存泄漏）
    this.subscribers = []
    this.statusSubscribers = []

    if (this.ws) {
      this.ws.close(1000, '主动关闭告警长连接') // 1000：正常关闭码
      this.ws = null
    }
    this.updateStatus('已关闭')
    console.log('[AlarmWebSocket] 手动关闭连接')
  }

  /**
   * 11. 获取当前连接状态（同步调用）
   * @returns 当前状态字符串
   */
  public getCurrentStatus(): string {
    return this.currentStatus
  }
}

// 导出单例实例（全局唯一）
export const alarmWs = AlarmWebSocket.getInstance()
