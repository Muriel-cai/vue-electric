class GlobalWebSocket {
  private ws: WebSocket | null = null
  private url: string
  private reconnectTimer: NodeJS.Timeout | null = null
  private reconnectInterval = 3000
  private isManualClose = false
  private messageCallbacks: ((data: any) => void)[] = []

  constructor(url: string) {
    this.url = url
  }

  // 建立连接
  connect() {
    if (this.ws?.readyState === WebSocket.OPEN) return
    this.isManualClose = false
    this.ws = new WebSocket(this.url)

    this.ws.onopen = () => {
      console.log('WebSocket 连接成功')
      this.clearReconnectTimer()
    }

    this.ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        this.messageCallbacks.forEach((cb) => cb(data))
      } catch (err) {
        console.error('WS 消息解析失败:', err)
      }
    }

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
    if (!this.messageCallbacks.includes(callback)) {
      this.messageCallbacks.push(callback)
    }
  }

  // 取消订阅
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

  // 手动关闭
  close() {
    this.isManualClose = true
    this.clearReconnectTimer()
    this.messageCallbacks = []
    this.ws?.close()
    this.ws = null
  }

  // 获取连接状态
  get readyState() {
    return this.ws?.readyState || WebSocket.CLOSED
  }

  // 重连逻辑
  private reconnect() {
    this.clearReconnectTimer()
    this.reconnectTimer = setTimeout(() => {
      console.log('WS 尝试重连...')
      this.connect()
    }, this.reconnectInterval)
  }

  private clearReconnectTimer() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }
  }
}

// 生成环境适配的 WS 地址
// const getWsUrl = () => {
//   if (import.meta.env.DEV) {
//     return `ws://${window.location.host}${import.meta.env.VITE_WS_URL}`
//   }
//   return import.meta.env.VITE_WS_URL
// }

// 创建单例实例
// export const globalWs = new GlobalWebSocket(getWsUrl())

// 定义 Injection Key（Vue3 类型安全）
import { InjectionKey } from 'vue'
export const wsKey: InjectionKey<GlobalWebSocket> = Symbol('globalWebSocket')
export default GlobalWebSocket
