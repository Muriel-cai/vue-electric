class GlobalWebSocket {
  private ws: WebSocket | null = null
  private url: string
  private reconnectTimer: NodeJS.Timeout | null = null
  private reconnectInterval = 3000 // 重连间隔 3 秒
  private isManualClose = false // 是否手动关闭
  private messageCallbacks: ((data: any) => void)[] = [] // 消息回调队列

  constructor(url: string) {
    this.url = url
  }

  // 建立 WebSocket 连接
  connect() {
    if (this.ws?.readyState === WebSocket.OPEN) return
    this.isManualClose = false
    this.ws = new WebSocket(this.url)

    // 连接成功回调
    this.ws.onopen = () => {
      console.log('WebSocket 全局连接成功')
      this.clearReconnectTimer()
    }

    // 接收消息回调：分发到所有订阅的组件
    this.ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        this.messageCallbacks.forEach((cb) => cb(data))
      } catch (error) {
        console.error('WebSocket 消息解析失败:', error)
      }
    }

    // 连接关闭回调：异常关闭自动重连
    this.ws.onclose = () => {
      console.log('WebSocket 连接关闭')
      if (!this.isManualClose) this.reconnect()
    }

    // 连接错误回调
    this.ws.onerror = (error) => {
      console.error('WebSocket 连接错误:', error)
      this.ws?.close()
    }
  }

  // 订阅消息：组件调用此方法监听消息
  onMessage(callback: (data: any) => void) {
    if (!this.messageCallbacks.includes(callback)) {
      this.messageCallbacks.push(callback)
    }
  }

  // 取消订阅：组件卸载时必须调用，防止内存泄漏
  offMessage(callback: (data: any) => void) {
    this.messageCallbacks = this.messageCallbacks.filter((cb) => cb !== callback)
  }

  // 发送消息：全局任意组件可调用
  send(data: any) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data))
    } else {
      console.error('WebSocket 未连接，无法发送消息')
    }
  }

  // 手动关闭连接
  close() {
    this.isManualClose = true
    this.clearReconnectTimer()
    this.messageCallbacks = []
    this.ws?.close()
    this.ws = null
  }

  // 暴露当前连接状态
  get readyState() {
    return this.ws?.readyState || WebSocket.CLOSED
  }

  // 自动重连逻辑
  private reconnect() {
    this.clearReconnectTimer()
    this.reconnectTimer = setTimeout(() => {
      console.log('WebSocket 尝试重连...')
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

// 根据环境生成 WebSocket 连接地址
let wsUrl = ''
if (import.meta.env.DEV) {
  // 开发环境：使用本地代理地址
  wsUrl = `ws://${window.location.host}${import.meta.env.VITE_WS_PROXY_PREFIX}`
} else {
  // 生产环境：使用正式地址
  wsUrl = import.meta.env.VITE_WS_PROD_URL
}

// 导出全局单例
export const globalWs = new GlobalWebSocket(wsUrl)
