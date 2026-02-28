// src/unils/websocket.ts
import { useAppStore } from '@/store/modules/app'
let websocketInstance: WebSocket | null = null
const appStore = useAppStore()
/**
 * 初始化WebSocket连接
 * @param url WebSocket连接地址
 * @param options 连接选项
 */
export const initWebSocket = (
  url: string,
  options: {
    onOpen?: (event: Event) => void
    onMessage?: (event: MessageEvent) => void
    onError?: (event: Event) => void
    onClose?: (event: CloseEvent) => void
  } = {}
) => {
  // 如果已有连接，先关闭
  if (websocketInstance) {
    websocketInstance.close()
  }

  websocketInstance = new WebSocket(url)

  // 注册事件回调
  if (options.onOpen) {
    websocketInstance.onopen = options.onOpen
  }
  if (options.onMessage) {
    websocketInstance.onmessage = options.onMessage
  }
  if (options.onError) {
    websocketInstance.onerror = options.onError
  }
  if (options.onClose) {
    websocketInstance.onclose = options.onClose
  }

  return websocketInstance
}

/**
 * 获取当前WebSocket实例
 */
export const getWebSocketInstance = (): WebSocket | null => {
  return websocketInstance
}

/**
 * 发送消息
 * @param data 要发送的数据
 */
export const sendWebSocketMessage = (data: string | ArrayBufferLike | Blob | ArrayBufferView) => {
  if (websocketInstance && websocketInstance.readyState === WebSocket.OPEN) {
    websocketInstance.send(data)
  } else {
    console.error('WebSocket连接未建立或已关闭，无法发送消息')
  }
}

/**
 * 关闭WebSocket连接
 */
export const closeWebSocket = () => {
  if (websocketInstance) {
    websocketInstance.close()
    websocketInstance = null
  }
}

/**
 * 在Vue应用中安装WebSocket插件
 * @param app Vue应用实例
 * @param url WebSocket连接地址
 * @param options 连接选项
 */
export const setupWebSocket = (
  app: any,
  url: string,
  options = {
    headers: {
      Authorization: `Bearer ${token}` // 直接传 token 值，无需 Bearer 前缀（按后端要求）
    }
  }
) => {
  // 从状态管理中动态获取 Token
  // const userStore = useUserStore()
  // 拼接 Token 到 URL
  // 提供全局访问
  app.config.globalProperties.$websocket = {
    send: sendWebSocketMessage,
    getInstance: getWebSocketInstance,
    close: closeWebSocket
  }

  // 初始化连接
  initWebSocket(url, options)
}
