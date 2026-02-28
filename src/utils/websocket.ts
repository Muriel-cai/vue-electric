export class GlobalWebSocket {
  private ws: WebSocket | null = null
  private url: string
  private reconnectTimer: NodeJS.Timeout | null = null
  private reconnectInterval = 3000
  private isManualClose = false
  private messageCallbacks: ((data: any) => void)[] = []

  // 接收外部传入的完整 URL（含 Token）
  constructor(url: string) {
    this.url = url
  }

  // 建立连接
  connect() {
    // debugger
    if (this.ws?.readyState === WebSocket.OPEN) return
    this.isManualClose = false
    this.ws = new WebSocket(this.url)

    this.ws.onopen = () => {
      console.log('WebSocket 全局连接成功（已携带 Token）')
      this.clearReconnectTimer()
    }

    // 消息分发：推送给所有订阅的回调
    this.ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        this.messageCallbacks.forEach((cb) => cb(data))
      } catch (err) {
        console.error('WS 消息解析失败:', err)
      }
    }

    // 异常关闭自动重连
    this.ws.onclose = () => {
      console.log('WebSocket 连接关闭')
      if (!this.isManualClose) this.reconnect()
    }

    this.ws.onerror = (err) => {
      console.error('WS 连接错误:', err)
      this.ws?.close()
    }
  }

  // 订阅消息
  onMessage(callback: (data: any) => void) {
    console.log('订阅消息:', callback)
    if (!this.messageCallbacks.includes(callback)) {
      this.messageCallbacks.push(callback)
    }
  }

  // 取消订阅（组件卸载时必调，防止内存泄漏）
  offMessage(callback: (data: any) => void) {
    this.messageCallbacks = this.messageCallbacks.filter((cb) => cb !== callback)
  }

  // 发送消息
  send(data: any) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data))
    } else {
      console.error('WS 未连接，无法发送消息')
    }
  }

  // 手动关闭连接
  close() {
    console.log('手动关闭 WebSocket 连接')
    this.isManualClose = true
    this.clearReconnectTimer()
    this.messageCallbacks = []
    this.ws?.close()
    this.ws = null
  }

  // 动态更新 URL（支持 Token 刷新后重连）
  updateUrl(newUrl: string) {
    this.url = newUrl
    console.log(
      'WS URL 更新为:',
      newUrl,
      this.ws,
      '===',
      WebSocket,
      this.ws?.readyState === WebSocket.OPEN
    )
    // 已连接则关闭重连
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.close()
      this.isManualClose = false
      this.connect()
    }
  }

  // 获取当前连接状态
  get readyState() {
    return this.ws?.readyState || WebSocket.CLOSED
  }

  // 自动重连逻辑
  private reconnect() {
    this.clearReconnectTimer()
    this.reconnectTimer = setTimeout(() => {
      console.log('WS 尝试重连...')
      this.connect()
    }, this.reconnectInterval)
  }

  // 清除重连定时器
  private clearReconnectTimer() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }
  }
}

// 定义全局注入 Key（Vue3 类型安全）
import { InjectionKey } from 'vue'
export const wsKey: InjectionKey<GlobalWebSocket> = Symbol('globalWebSocket')
