/**
 * 通用日期工具类：处理月份首尾日期计算、格式转换等
 */
export class DateHelper {
  /**
   * 根据 YYYYMM 格式的月份，获取该月的第一天和最后一天（YYYY-MM-DD 格式）
   * @param yyyymm - 输入月份（如 "202502"）
   * @returns 包含首尾日期的对象 { firstDay: 第一天, lastDay: 最后一天 }
   * @throws 输入格式错误时抛出异常
   */
  static getMonthFirstAndLastDay(yyyymm: string): { firstDay: string; lastDay: string } {
    // 1. 校验输入格式：必须是 6 位数字（YYYYMM）
    if (!/^\d{6}$/.test(yyyymm)) {
      throw new Error(`日期格式错误：${yyyymm} 需符合 YYYYMM 格式（如 "202502"）`)
    }

    // 2. 拆分年份和月份（注意：Date 构造函数的月份是 0-11，需减 1）
    const year = parseInt(yyyymm.slice(0, 4), 10)
    const month = parseInt(yyyymm.slice(4, 6), 10) - 1 // 转为 Date 兼容的月份索引

    // 3. 计算该月第一天
    const firstDayDate = new Date(year, month, 1)
    const firstDay = this.formatDateToYmd(firstDayDate) // 格式化为 YYYY-MM-DD

    // 4. 计算该月最后一天（下个月的第 0 天 = 当前月最后一天）
    const lastDayDate = new Date(year, month + 1, 0) // month+1 跳转到下个月，日期 0 回滚
    const lastDay = this.formatDateToYmd(lastDayDate)

    return { firstDay, lastDay }
  }

  /**
   * 辅助方法：将 Date 对象格式化为 YYYY-MM-DD 字符串
   * @param date - 输入的 Date 对象
   * @returns 格式化后的日期字符串（如 "2025-02-01"）
   */
  private static formatDateToYmd(date: Date): string {
    const fullYear = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0') // 月份补零（1→01）
    const day = String(date.getDate()).padStart(2, '0') // 日期补零（5→05）
    return `${fullYear}-${month}-${day}`
  }

  /**
   * 直接更新 searchFilters 的 start_time 和 end_time（适配项目中的筛选器场景）
   * @param yyyymm - 输入月份（YYYYMM 格式）
   * @param searchFilters - 项目中的筛选器对象（需包含 start_time 和 end_time 属性）
   */
  static updateFilterTimeRange(
    yyyymm: string,
    searchFilters: { start_time: string; end_time: string }
  ): void {
    try {
      // 调用工具方法获取首尾日期
      const { firstDay, lastDay } = this.getMonthFirstAndLastDay(yyyymm)
      // 直接更新筛选器的时间范围
      searchFilters.start_time = firstDay
      searchFilters.end_time = lastDay
    } catch (error) {
      console.error('更新筛选器时间范围失败：', (error as Error).message)
      // 可选：格式错误时赋默认值（如当前月首尾日期）
      const defaultMonth = this.formatDateToYyyymm(new Date())
      const { firstDay, lastDay } = this.getMonthFirstAndLastDay(defaultMonth)
      searchFilters.start_time = firstDay
      searchFilters.end_time = lastDay
    }
  }
  /**
   * 将 YYYYMMDD 格式的日期，转换为 YYYY-MM-DD 格式（并校验有效性）
   * @param yyyymmdd - 输入日期（如 "20251103"）
   * @returns 格式化后的日期字符串（如 "2025-11-03"）
   * @throws 格式错误或无效日期时抛出异常
   */
  static getDayYmdFormat(yyyymmdd: string): string {
    // 1. 校验格式：必须是 8 位数字（YYYYMMDD）
    if (!/^\d{8}$/.test(yyyymmdd)) {
      throw new Error(`日期格式错误：${yyyymmdd} 需符合 YYYYMMDD 格式（如 "20251103"）`)
    }

    // 2. 拆分年、月、日（注意：Date 月份索引 0-11）
    const year = parseInt(yyyymmdd.slice(0, 4), 10)
    const month = parseInt(yyyymmdd.slice(4, 6), 10) - 1
    const day = parseInt(yyyymmdd.slice(6, 8), 10)

    // 3. 校验日期有效性（避免 2 月 30 日、4 月 31 日等无效日期）
    const validDate = new Date(year, month, day)
    if (
      isNaN(validDate.getTime()) || // Date 无效
      validDate.getFullYear() !== year || // 年份不匹配（如跨年）
      validDate.getMonth() !== month || // 月份不匹配（如跨月）
      validDate.getDate() !== day // 日期不匹配（如无效日期）
    ) {
      throw new Error(`无效日期：${yyyymmdd}（如 2 月 30 日、4 月 31 日等）`)
    }

    // 4. 格式化为 YYYY-MM-DD
    return this.formatDateToYmd(validDate)
  }
  /**
   * 将 YYYY-MM-DD 格式的日期字符串，转换为 YYYYMMDD 格式（并校验有效性）
   * @param ymd - 输入日期（如 "2026-01-15"）
   * @returns 格式化后的日期字符串（如 "20260115"）
   * @throws 格式错误或无效日期时抛出异常
   */
  static convertYmdToYyyymmdd(ymd: string): string {
    // 1. 校验输入格式：必须符合 YYYY-MM-DD 格式
    const reg = /^\d{4}-\d{2}-\d{2}$/
    if (!reg.test(ymd)) {
      throw new Error(`日期格式错误：${ymd} 需符合 YYYY-MM-DD 格式（如 "2026-01-15"）`)
    }

    // 2. 拆分年、月、日并校验日期有效性
    const [year, month, day] = ymd.split('-').map(Number)
    const validDate = new Date(year, month - 1, day) // 月份索引 0-11，需减 1

    if (
      isNaN(validDate.getTime()) || // Date 无效
      validDate.getFullYear() !== year || // 年份不匹配
      validDate.getMonth() + 1 !== month || // 月份不匹配（需加 1 还原）
      validDate.getDate() !== day // 日期不匹配
    ) {
      throw new Error(`无效日期：${ymd}（如 2026-02-30、2026-13-01 等）`)
    }

    // 3. 拼接为 YYYYMMDD 格式（补零确保两位月份/日期）
    const yearStr = String(year).padStart(4, '0')
    const monthStr = String(month).padStart(2, '0')
    const dayStr = String(day).padStart(2, '0')

    return `${yearStr}${monthStr}${dayStr}`
  }
  /**
   * 更新筛选器：单日时间范围（start_time = end_time = 所选日期）
   * @param yyyymmdd - 输入日期（YYYYMMDD 格式）
   * @param searchFilters - 筛选器对象（需包含 start_time、end_time）
   */
  static updateFilterDayTime(
    yyyymmdd: string,
    searchFilters: { start_time: string; end_time: string }
  ): void {
    try {
      const formattedDay = this.getDayYmdFormat(yyyymmdd)
      // 单日查询时，开始和结束时间都为所选日期
      searchFilters.start_time = formattedDay
      searchFilters.end_time = formattedDay
    } catch (error) {
      console.error('更新单日筛选时间失败：', (error as Error).message)
      // 格式错误时 fallback 到当前日
      const defaultDay = this.formatDateToYyyymmdd(new Date())
      const formattedDay = this.getDayYmdFormat(defaultDay)
      searchFilters.start_time = formattedDay
      searchFilters.end_time = formattedDay
    }
  }

  /**
   * 辅助方法：将 Date 对象格式化为 YYYYMM 字符串（如用于生成默认月份）
   * @param date - 输入的 Date 对象
   * @returns 格式化后的月份字符串（如 "202502"）
   */
  static formatDateToYyyymm(date: Date): string {
    const fullYear = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    return `${fullYear}${month}`
  }
  /**
   * 将 Date 对象格式化为 YYYYMMDD 字符串（如 "20251103"）
   * @param date - 输入 Date 对象
   * @returns 格式化日期字符串
   */
  static formatDateToYyyymmdd(date: Date): string {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}${month}${day}`
  }
  /**
   * 根据「YYYYMM」格式（字符串/数字）获取当月天数
   * @param yearMonth - 年月数据，格式为 YYYYMM（如 "202511" 或 202511）
   * @returns 当月天数（如 202511 返回 30）
   * @throws 格式错误时抛出异常，明确提示非法输入
   */
  static getDaysInMonth(yearMonth: string | number): number {
    /// 1. 统一转换为字符串，方便后续格式校验（处理数字类型输入，如 202511 → "202511"）
    const yearMonthStr = String(yearMonth).trim()

    // 2. 格式校验：必须是 6 位数字（YYYYMM 格式）
    const reg = /^\d{6}$/
    if (!reg.test(yearMonthStr)) {
      throw new Error(`非法的年月格式 "${yearMonth}"，请传入 YYYYMM 格式（如 "202511" 或 202511）`)
    }

    // 3. 提取年和月（字符串截取 + 转换为数字）
    const year = Number(yearMonthStr.slice(0, 4)) // 前 4 位：年（202511 → 2025）
    const month = Number(yearMonthStr.slice(4, 6)) // 后 2 位：月（202511 → 11）

    // 4. 校验年月合法性（年需合理，月需在 1-12 之间）
    if (year < 1 || year > 9999) {
      throw new Error(`非法的年份 "${year}"，年份需在 1-9999 之间`)
    }
    if (month < 1 || month > 12) {
      throw new Error(`非法的月份 "${month}"，月份需在 1-12 之间`)
    }

    // 5. 核心逻辑：通过「下个月的第 0 天」获取当月最后一天（JS Date 特性）
    // 原理：new Date(年, 月, 0) → 自动指向「当月的最后一天」
    const lastDayOfMonth = new Date(year, month, 0).getDate()
    console.log(lastDayOfMonth, 'lastDayOfMonth')
    return lastDayOfMonth
  }
  /**
   * 获取近3个月的起始和结束时间（YYYY-MM-DD 格式）
   * 例如：当前为2025年5月时，返回 { start: '2025-03-01', end: '2025-05-31' }
   * @returns 包含近3个月起始和结束时间的对象
   */
  static getLastThreeMonthsRange(): { start: string; end: string } {
    const now = new Date()
    const currentYear = now.getFullYear()
    const currentMonth = now.getMonth() // 0-11

    // 计算起始月份（当前月份 - 2，因为要包含当前月在内共3个月）
    let startMonth = currentMonth - 2
    let startYear = currentYear

    // 处理跨年情况（如当前1月，往前推2个月为去年11月）
    if (startMonth < 0) {
      startMonth += 12
      startYear -= 1
    }

    // 起始日期：起始月份的第一天
    const startDate = new Date(startYear, startMonth, 1)
    const start = this.formatDateToYmd(startDate)

    // 结束日期：当前月份的最后一天
    const endDate = new Date(currentYear, currentMonth + 1, 0)
    const end = this.formatDateToYmd(endDate)

    return [start, end]
  }
  /**
   * 获取近12个月的起始和结束月份（YYYYMM格式数字）
   * 例如：当前为2025年5月时，返回 { start_month: 202406, end_month: 202505 }
   * @returns 包含近12个月起始和结束月份的对象
   */
  static getLastTwelveMonthsRange(): { start_month: number; end_month: number } {
    const now = new Date()
    const currentYear = now.getFullYear()
    const currentMonth = now.getMonth() // 0-11

    // 计算起始月份（当前月份 - 11，因为要包含当前月在内共12个月）
    let startMonth = currentMonth - 11
    let startYear = currentYear

    // 处理跨年情况
    if (startMonth < 0) {
      startMonth += 12
      startYear -= 1
    }

    // 格式化起始月份为YYYYMM数字
    const startMonthStr = `${startYear}${(startMonth + 1).toString().padStart(2, '0')}`
    const startMonthNum = parseInt(startMonthStr, 10)

    // 格式化结束月份（当前月）为YYYYMM数字
    const endMonthStr = `${currentYear}${(currentMonth + 1).toString().padStart(2, '0')}`
    const endMonthNum = parseInt(endMonthStr, 10)

    return {
      start_month: startMonthNum,
      end_month: endMonthNum
    }
  }
  /**
   * 获取近7天的起始和结束日期（YYYYMMDD格式数字，包含当前日）
   * 例如：当前为2025年5月10日时，返回 { start_day: 20250504, end_day: 20250510 }
   * type: 返回的结构要求  字符串或者数字  默认为字符串
   * @returns 包含近7天起始和结束日期的对象
   */
  static getLastSevenDaysRange(type): { start_day: number; end_day: number } {
    const now = new Date()
    const currentDate = now.getDate() // 当前日（1-31）
    const currentMonth = now.getMonth() // 0-11
    const currentYear = now.getFullYear()

    // 1. 计算起始日期：当前日 - 6天（近7天 = 当天 + 前6天）
    const startDateObj = new Date(currentYear, currentMonth, currentDate - 6)
    // 2. 结束日期：当前日
    const endDateObj = new Date(currentYear, currentMonth, currentDate)

    // 3. 格式化为 YYYYMMDD 字符串（复用现有辅助方法，避免重复逻辑）
    const startDayStr = this.formatDateToYyyymmdd(startDateObj)
    const endDayStr = this.formatDateToYyyymmdd(endDateObj)
    let dayObj = []
    if (type === 'number') {
      dayObj = [parseInt(startDayStr, 10), parseInt(endDayStr, 10)]
    } else {
      dayObj = [startDayStr, endDayStr]
    }
    // 4. 转换为数字类型返回（匹配需求格式）
    return dayObj
  }
}
