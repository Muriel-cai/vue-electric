// 引入 lodash 的 chunk 和 map 方法
import { chunk, map } from 'lodash-es'

/**
 *
 * @param component 需要注册的组件
 * @param alias 组件别名
 * @returns any
 */
export const withInstall = <T>(component: T, alias?: string) => {
  const comp = component as any
  comp.install = (app: any) => {
    app.component(comp.name || comp.displayName, component)
    if (alias) {
      app.config.globalProperties[alias] = component
    }
  }
  return component as T & Plugin
}

/**
 * @param str 需要转下划线的驼峰字符串
 * @returns 字符串下划线
 */
export const humpToUnderline = (str: string): string => {
  return str.replace(/([A-Z])/g, '-$1').toLowerCase()
}

/**
 * @param str 需要转驼峰的下划线字符串
 * @returns 字符串驼峰
 */
export const underlineToHump = (str: string): string => {
  if (!str) return ''
  return str.replace(/\-(\w)/g, (_, letter: string) => {
    return letter.toUpperCase()
  })
}

/**
 * 驼峰转横杠
 */
export const humpToDash = (str: string): string => {
  return str.replace(/([A-Z])/g, '-$1').toLowerCase()
}

export const setCssVar = (prop: string, val: any, dom = document.documentElement) => {
  dom.style.setProperty(prop, val)
}

/**
 * 查找数组对象的某个下标
 * @param {Array} ary 查找的数组
 * @param {Functon} fn 判断的方法
 */
// eslint-disable-next-line
export const findIndex = <T = Recordable>(ary: Array<T>, fn: Fn): number => {
  if (ary.findIndex) {
    return ary.findIndex(fn)
  }
  let index = -1
  ary.some((item: T, i: number, ary: Array<T>) => {
    const ret: T = fn(item, i, ary)
    if (ret) {
      index = i
      return ret
    }
  })
  return index
}

export const trim = (str: string) => {
  return str.replace(/(^\s*)|(\s*$)/g, '')
}

/**
 * @param {Date | number | string} time 需要转换的时间
 * @param {String} fmt 需要转换的格式 如 yyyy-MM-dd、yyyy-MM-dd HH:mm:ss
 */
export function formatTime(time: Date | number | string, fmt: string) {
  if (!time) return ''
  else {
    const date = new Date(time)
    const o = {
      'M+': date.getMonth() + 1,
      'd+': date.getDate(),
      'H+': date.getHours(),
      'm+': date.getMinutes(),
      's+': date.getSeconds(),
      'q+': Math.floor((date.getMonth() + 3) / 3),
      S: date.getMilliseconds()
    }
    if (/(y+)/.test(fmt)) {
      fmt = fmt.replace(RegExp.$1, (date.getFullYear() + '').substr(4 - RegExp.$1.length))
    }
    for (const k in o) {
      if (new RegExp('(' + k + ')').test(fmt)) {
        fmt = fmt.replace(
          RegExp.$1,
          RegExp.$1.length === 1 ? o[k] : ('00' + o[k]).substr(('' + o[k]).length)
        )
      }
    }
    return fmt
  }
}
/**
 * UTC时间转中国本地可读格式（YYYY年MM月DD日 HH时MM分SS秒）
 * @param {string} utcTime - ISO 8601格式的UTC时间（如"2025-11-17T11:05:18.271507Z"）
 * @returns {string|null} 转换后的本地时间，若输入为null则返回null
 */
export function formatUtcToChinaTime(utcTime: string, fmt: string = 'yyyy-MM-dd HH:mm:ss') {
  if (!utcTime) return null // 处理null/undefined的情况

  const date = new Date(utcTime)
  if (isNaN(date.getTime())) {
    // 判定是否为有效Date对象
    console.warn(
      `无效的UTC时间格式：${utcTime}，请传入ISO 8601格式（如 "2025-11-17T11:05:18.271Z"）`
    )
    return null
  }
  // 3. 定义时间字段映射（已自动转换为UTC+8本地时间）
  const timeMap = {
    yyyy: date.getFullYear(), // 4位年份
    MM: String(date.getMonth() + 1).padStart(2, '0'), // 2位月份（01-12）
    dd: String(date.getDate()).padStart(2, '0'), // 2位日期（01-31）
    HH: String(date.getHours()).padStart(2, '0'), // 24小时制（00-23）
    mm: String(date.getMinutes()).padStart(2, '0'), // 2位分钟（00-59）
    ss: String(date.getSeconds()).padStart(2, '0'), // 2位秒数（00-59）
    SSS: String(date.getMilliseconds()).padStart(3, '0') // 3位毫秒（000-999）
  }
  // 4. 正则替换：将格式占位符替换为实际时间值
  // 先处理年份（支持1-4位年份，如 y=5, yy=25, yyy=2025, yyyy=2025）
  fmt = fmt.replace(/(y+)/, (_, y) => {
    const yearStr = String(timeMap['yyyy'])
    return y.length === 1
      ? yearStr.slice(-1)
      : y.length === 2
        ? yearStr.slice(-2)
        : y.length === 3
          ? yearStr.slice(-3)
          : yearStr
  })

  // 再处理其他固定长度的占位符（MM/dd/HH等）
  Object.entries(timeMap).forEach(([key, value]) => {
    if (key !== 'yyyy') {
      // 年份已单独处理，跳过
      const reg = new RegExp(`(${key})`)
      fmt = fmt.replace(reg, String(value))
    }
  })
  return fmt
}
/**
 * UTC时间原样格式化（不加8小时，不移除Z）
 * @param utcTime ISO 8601格式UTC时间
 * @param fmt 自定义格式，默认yyyy-MM-dd HH:mm:ss
 * @param emptyText 兜底文案，默认null
 */
export function formatUtcTime(
  utcTime: string | null | undefined,
  fmt: string = 'yyyy-MM-dd HH:mm:ss',
  emptyText: string | null = null
) {
  if (!utcTime || typeof utcTime !== 'string') return emptyText
  const date = new Date(utcTime)
  if (isNaN(date.getTime())) {
    console.warn(`无效的UTC时间格式：${utcTime}`)
    return emptyText
  }
  // 改用UTC原生方法，不转换时区
  const timeMap = {
    yyyy: date.getUTCFullYear(),
    MM: String(date.getUTCMonth() + 1).padStart(2, '0'),
    dd: String(date.getUTCDate()).padStart(2, '0'),
    HH: String(date.getUTCHours()).padStart(2, '0'),
    mm: String(date.getUTCMinutes()).padStart(2, '0'),
    ss: String(date.getUTCSeconds()).padStart(2, '0'),
    SSS: String(date.getUTCMilliseconds()).padStart(3, '0')
  }
  // 后续格式化逻辑与原函数一致
  fmt = fmt.replace(/(y+)/, (_, match) => {
    const year = timeMap.yyyy + ''
    return match.length > year.length ? year : year.slice(-match.length)
  })
  Object.entries(timeMap).forEach(([key, value]) => {
    if (key !== 'yyyy') {
      fmt = fmt.replace(new RegExp(`(${key})`, 'g'), String(value))
    }
  })
  return fmt
}
/**
 * 生成随机字符串
 */
export function toAnyString() {
  const str: string = 'xxxxx-xxxxx-4xxxx-yxxxx-xxxxx'.replace(/[xy]/g, (c: string) => {
    const r: number = (Math.random() * 16) | 0
    const v: number = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString()
  })
  return str
}

/**
 * 首字母大写
 */
export function firstUpperCase(str: string) {
  return str.toLowerCase().replace(/( |^)[a-z]/g, (L) => L.toUpperCase())
}

/**将字符串转为十六进制 */
export function stringToHex(str: string) {
  const hexArray = map(str, (char) => char.charCodeAt(0).toString(16))

  // 如果需要，可以将16进制数组的每一项补齐到2位数
  return chunk(hexArray, 2)
    .map((hexPair) => hexPair.join(''))
    .join(' ') // 使用空格分隔每对16进制数
}
export function formatTimes(time: number | string) {
  // console.log(time, '===item000')
  // return times
  if (time < 60) {
    return time + '秒'
  } else if (time < 3600 && time > 60) {
    return parseInt(time / 60) + '分' + parseInt(time % 60) + '秒'
  } else if (time > 3600) {
    const hours = parseInt(time / 3600)
    const minutes = parseInt((time % 3600) / 60)
    return hours + '小时' + minutes + '分' + parseInt(time % 60) + '秒'
  }
}
