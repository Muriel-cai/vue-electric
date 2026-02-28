// // websocket 实例
// let wsObj = null
// // ws 连接地址
// let wsUrl = null
// // 是否执行重连 true/不执行；false/执行
// let lockReconnect = false
// // 重连定时器
// let wsCreateHandler = null
// // 连接成功，执行回调函数
// let messageCallback = null
// // 连接失败，执行回调函数
// let errorCallback = null
// // 发送给后台的数据
// let sendDatas = {}

// import store from '../store/index'
// // import router from "../router"
// // import { ElMessage } from 'element-plus';
// /**
//  * 发起 websocket 请求函数
//  * @param {string} url ws 连接地址
//  * @param {Object} agentData 传给后台的参数
//  * @param {function} successCallback 接收到 ws 数据，对数据进行处理的回调函数
//  * @param {function} errCallback ws 连接错误的回调函数
//  */
// export const connectWebsocket = (url, bool, successCallback, errCallback) => {
//   wsUrl = url
//   let time = new Date()
//   if (bool) {
//     sendDatas = { type: 'login_user', content: '用户登录，请求建立连接！', date: time.getTime() }
//   } else {
//     sendDatas = {}
//   }
//   messageCallback = successCallback
//   errorCallback = errCallback
//   createWebSocket()
// }

// // 手动关闭 websocket （这里手动关闭会执行 onclose 事件）
// export const closeWebsocket = () => {
//   if (wsObj) {
//     // log('手动关闭 websocket');
//     wsObj.close() // 关闭 websocket
//     // 关闭重连
//     lockReconnect = true
//     wsCreateHandler && clearTimeout(wsCreateHandler)
//     // 关闭心跳检查
//     heartCheck.stop()
//   }
// }

// // 发送消息
// export const sendMessage = (sendData) => {
//   if (wsObj && wsObj.readyState === WebSocket.OPEN) {
//     wsObj.send(JSON.stringify(sendData))
//   } else {
//     log('WebSocket 连接尚未建立或已关闭，无法发送消息')
//   }
// }

// // 创建 websocket 函数
// const createWebSocket = () => {
//   if (typeof WebSocket === 'undefined') {
//     log('您的浏览器不支持 WebSocket，无法获取数据')
//     return false
//   }
//   try {
//     wsObj = new WebSocket(wsUrl)
//     store.state.wsObj = wsObj
//     initWsEventHandle()
//   } catch (e) {
//     log('连接异常，开始重连')
//     reconnect()
//   }
// }

// const initWsEventHandle = () => {
//   try {
//     wsObj.onopen = (event) => {
//       onWsOpen(event)
//       heartCheck.start()
//     }

//     wsObj.onmessage = (event) => {
//       onWsMessage(event)
//       heartCheck.start()
//     }

//     wsObj.onclose = (event) => {
//       // log('onclose 执行关闭事件');
//       onWsClose(event)
//     }

//     wsObj.onerror = (event) => {
//       // log('onerror 执行 error 事件，开始重连');
//       onWsError(event)
//       reconnect()
//     }
//   } catch (err) {
//     // log('绑定事件没有成功，开始重连');
//     reconnect()
//   }
// }

// const onWsOpen = (event) => {
//   // log('CONNECT');
//   if (wsObj.readyState === WebSocket.OPEN) {
//     // wsObj.OPEN = 1
//     wsObj.send(JSON.stringify(sendDatas))
//   }
//   if (wsObj.readyState === WebSocket.CLOSED) {
//     // wsObj.CLOSED = 3
//     log('wsObj.readyState=3, ws 连接异常，开始重连')
//     reconnect()
//     errorCallback && errorCallback()
//   }
// }

// const onWsMessage = (event) => {
//   const jsonStr = event.data
//   // log('onWsMessage 接收到服务器的数据: ', jsonStr);
//   messageCallback(JSON.parse(jsonStr))
// }

// const onWsClose = (event) => {
//   // log('DISCONNECT');
//   if (event && event.code !== 1000) {
//     // log('非正常关闭');
//     errorCallback && errorCallback()
//     reconnect()
//   }
// }

// const onWsError = (event) => {
//   log('onWsError: ', event.data)
//   errorCallback && errorCallback()
// }

// const log = (message) => {
//   console.log(message)
// }

// // 重连函数
// const reconnect = () => {
//   if (lockReconnect) {
//     return
//   }
//   log('5秒后重连')
//   store.state.wsObj = null
//   lockReconnect = true
//   wsCreateHandler && clearTimeout(wsCreateHandler)
//   wsCreateHandler = setTimeout(() => {
//     log('重连...' + wsUrl)
//     createWebSocket()
//     lockReconnect = false
//     log('重连完成')
//   }, 5000)
// }

// // 从浏览器地址中获取对应参数
// const GetQueryString = (name) => {
//   let reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i')
//   let r = window.location.search.substr(1).match(reg)
//   let context = ''
//   r && (context = r[2])
//   reg = null
//   r = null
//   return context
// }

// // 心跳检查（看看 websocket 是否还在正常连接中）
// let heartCheck = {
//   timeout: 15000,
//   timeoutObj: null,
//   serverTimeoutObj: null,
//   reset() {
//     clearTimeout(this.timeoutObj)
//     clearTimeout(this.serverTimeoutObj)
//     this.start()
//   },
//   stop() {
//     clearTimeout(this.timeoutObj)
//     clearTimeout(this.serverTimeoutObj)
//   },
//   start() {
//     this.timeoutObj && clearTimeout(this.timeoutObj)
//     this.serverTimeoutObj && clearTimeout(this.serverTimeoutObj)
//     this.timeoutObj = setTimeout(() => {
//       // log("心跳检查，发送 ping 到后台");
//       try {
//         let time = new Date()
//         const datas = { type: 'ping', date: time.getTime() }
//         wsObj.send(JSON.stringify(datas))
//       } catch (err) {
//         log('发送 ping 异常')
//       }
//       this.serverTimeoutObj = setTimeout(() => {
//         log('没有收到后台的数据，重新连接')
//         reconnect()
//       }, this.timeout)
//     }, this.timeout)
//   }
// }
