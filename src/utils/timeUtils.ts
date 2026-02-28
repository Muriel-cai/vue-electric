// src/utils/dateUtils.ts

/**
 * 时间处理工具类
 * 包含时间格式化、转换、计算等常用操作
 */
export class DateUtils {
  /**
   * 格式化日期为指定字符串格式
   * @param date 日期对象或时间戳
   * @param format 格式字符串，例如：'yyyy-MM-dd HH:mm:ss'
   * @returns 格式化后的日期字符串
   */
  static format(date: Date | number | string, format: string): string {
    let dateObj: Date

    // 处理不同类型的日期输入
    if (typeof date === 'string') {
      dateObj = new Date(date)
    } else if (typeof date === 'number') {
      // 处理时间戳（兼容秒级和毫秒级）
      dateObj = date.toString().length === 10 ? new Date(date * 1000) : new Date(date)
    } else {
      dateObj = date
    }

    if (isNaN(dateObj.getTime())) {
      throw new Error('Invalid date input')
    }

    const o: Record<string, number> = {
      'M+': dateObj.getMonth() + 1, // 月份
      'd+': dateObj.getDate(), // 日
      'H+': dateObj.getHours(), // 小时
      'm+': dateObj.getMinutes(), // 分
      's+': dateObj.getSeconds(), // 秒
      'q+': Math.floor((dateObj.getMonth() + 3) / 3), // 季度
      S: dateObj.getMilliseconds() // 毫秒
    }

    // 处理年份
    if (/(y+)/.test(format)) {
      format = format.replace(RegExp.$1, (dateObj.getFullYear() + '').substr(4 - RegExp.$1.length))
    }

    // 处理其他格式
    for (const k in o) {
      if (new RegExp('(' + k + ')').test(format)) {
        format = format.replace(
          RegExp.$1,
          RegExp.$1.length === 1 ? o[k].toString() : ('00' + o[k]).substr(('' + o[k]).length)
        )
      }
    }

    return format
  }

  /**
   * 将日期转换为时间戳
   * @param date 日期对象或字符串
   * @param isSecond 是否返回秒级时间戳（默认毫秒级）
   * @returns 时间戳
   */
  static toTimestamp(date: Date | string, isSecond = false): number {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    const timestamp = dateObj.getTime()
    return isSecond ? Math.floor(timestamp / 1000) : timestamp
  }

  /**
   * 获取两个日期之间的差值
   * @param start 开始日期
   * @param end 结束日期
   * @param unit 单位：'day' | 'hour' | 'minute' | 'second' | 'millisecond'
   * @returns 差值
   */
  static getDiff(
    start: Date | string | number,
    end: Date | string | number,
    unit: 'day' | 'hour' | 'minute' | 'second' | 'millisecond' = 'millisecond'
  ): number {
    const startTimestamp = this.toTimestamp(typeof start === 'number' ? new Date(start) : start)
    const endTimestamp = this.toTimestamp(typeof end === 'number' ? new Date(end) : end)
    const diff = endTimestamp - startTimestamp

    switch (unit) {
      case 'day':
        return diff / (1000 * 60 * 60 * 24)
      case 'hour':
        return diff / (1000 * 60 * 60)
      case 'minute':
        return diff / (1000 * 60)
      case 'second':
        return diff / 1000
      default:
        return diff
    }
  }

  /**
   * 给日期增加指定时间
   * @param date 原始日期
   * @param value 增加的值
   * @param unit 单位：'day' | 'hour' | 'minute' | 'second' | 'millisecond'
   * @returns 新的日期对象
   */
  static add(
    date: Date | string | number,
    value: number,
    unit: 'day' | 'hour' | 'minute' | 'second' | 'millisecond' = 'day'
  ): Date {
    const dateObj =
      typeof date === 'string'
        ? new Date(date)
        : typeof date === 'number'
          ? new Date(date)
          : new Date(date)

    switch (unit) {
      case 'day':
        dateObj.setDate(dateObj.getDate() + value)
        break
      case 'hour':
        dateObj.setHours(dateObj.getHours() + value)
        break
      case 'minute':
        dateObj.setMinutes(dateObj.getMinutes() + value)
        break
      case 'second':
        dateObj.setSeconds(dateObj.getSeconds() + value)
        break
      case 'millisecond':
        dateObj.setMilliseconds(dateObj.getMilliseconds() + value)
        break
    }

    return dateObj
  }

  /**
   * 判断是否为今天
   * @param date 日期
   * @returns 是否为今天
   */
  static isToday(date: Date | string | number): boolean {
    const target = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date
    const today = new Date()
    return (
      target.getFullYear() === today.getFullYear() &&
      target.getMonth() === today.getMonth() &&
      target.getDate() === today.getDate()
    )
  }

  /**
   * 判断是否为昨天
   * @param date 日期
   * @returns 是否为昨天
   */
  static isYesterday(date: Date | string | number): boolean {
    const yesterday = this.add(new Date(), -1, 'day')
    const target = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date
    return (
      target.getFullYear() === yesterday.getFullYear() &&
      target.getMonth() === yesterday.getMonth() &&
      target.getDate() === yesterday.getDate()
    )
  }

  /**
   * 获取指定日期所在周的第一天（周一）
   * @param date 日期
   * @returns 周一的日期对象
   */
  static getFirstDayOfWeek(date: Date | string | number): Date {
    const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date
    const day = dateObj.getDay() || 7 // 转换为周一为1，周日为7
    const firstDay = new Date(dateObj)
    firstDay.setDate(dateObj.getDate() - (day - 1))
    return firstDay
  }

  /**
   * 获取指定日期所在月的第一天
   * @param date 日期
   * @returns 当月第一天的日期对象
   */
  static getFirstDayOfMonth(date: Date | string | number): Date {
    const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date
    return new Date(dateObj.getFullYear(), dateObj.getMonth(), 1)
  }

  /**
   * 格式化时间为相对时间（如：3分钟前、2小时前、昨天）
   * @param date 日期
   * @returns 相对时间字符串
   */
  static formatRelative(date: Date | string | number): string {
    const now = new Date()
    const target = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date
    const diffSeconds = Math.floor((now.getTime() - target.getTime()) / 1000)

    if (diffSeconds < 60) {
      return `${diffSeconds}秒前`
    }

    const diffMinutes = Math.floor(diffSeconds / 60)
    if (diffMinutes < 60) {
      return `${diffMinutes}分钟前`
    }

    const diffHours = Math.floor(diffMinutes / 60)
    if (diffHours < 24) {
      return `${diffHours}小时前`
    }

    const diffDays = Math.floor(diffHours / 24)
    if (diffDays === 1) {
      return '昨天'
    }
    if (diffDays < 7) {
      return `${diffDays}天前`
    }

    if (diffDays < 30) {
      return `${Math.floor(diffDays / 7)}周前`
    }

    if (diffDays < 365) {
      return `${Math.floor(diffDays / 30)}个月前`
    }

    return `${Math.floor(diffDays / 365)}年前`
  }
}
// // 引入工具类
// import { DateUtils } from '@/utils/dateUtils';

// // 格式化日期
// const formatted = DateUtils.format(new Date(), 'yyyy-MM-dd HH:mm:ss');
// console.log(formatted); // 2024-05-20 15:30:45

// // 计算两个日期差值
// const start = '2024-01-01';
// const end = new Date();
// const daysDiff = DateUtils.getDiff(start, end, 'day');
// console.log(daysDiff); // 两个日期相差的天数

// // 增加时间
// const nextWeek = DateUtils.add(new Date(), 7, 'day');
// console.log(DateUtils.format(nextWeek, 'yyyy-MM-dd')); // 一周后的日期

// // 相对时间格式化
// const pastDate = DateUtils.add(new Date(), -30, 'minute');
// console.log(DateUtils.formatRelative(pastDate)); // 30分钟前

// // 判断是否为今天
// console.log(DateUtils.isToday(new Date())); // true
