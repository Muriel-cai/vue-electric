// @/views/temperatureAlarm/chartHelper.ts
import { EChartsOption } from 'echarts'
// import { de } from 'element-plus/es/locale'

// 图表默认配置
export const defaultChartOption: EChartsOption = {
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    },
    formatter: (params: any[]) => {
      const item = params[0]
      return `${item.name}<br>报警数量：${item.value}`
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  legend: {
    show: false,
    textStyle: {
      color: '#999' // 与坐标轴文字颜色统一
    },
    left: 'center', // 居中显示
    top: 'top'
  },
  xAxis: {
    type: 'category',
    data: [],
    axisLine: {
      lineStyle: {
        color: '#666'
      }
    },
    axisLabel: {
      color: '#999'
    }
  },
  yAxis: {
    type: 'value',
    axisLine: {
      lineStyle: {
        color: '#666'
      }
    },
    axisLabel: {
      color: '#999',
      formatter: '{value}'
    },
    splitLine: {
      lineStyle: {
        color: 'rgba(255, 255, 255, 0.1)'
      }
    }
  },
  series: []
}

// 图表颜色配置
export const chartColors = {
  alarmLine: ['#0095FF', 'rgba(0,146,252,0.2)'],
  normalLine: ['#0DD667', 'rgba(12,214,103,0.2)'],
  bar: ['#0095FF', '#0DD667']
}

// 生成小时数据系列（折线图）
export function lineSeries(data: any[], name: string): any[] {
  return [
    {
      name: name,
      type: 'line',
      smooth: true,
      data: data.map((item) => item.alarmCount || 0),
      areaStyle: {
        opacity: 1,
        color: chartColors.alarmLine[1]
      },
      lineStyle: {
        color: chartColors.alarmLine[0]
      },
      emphasis: {
        focus: 'series'
      }
    }
  ]
}

// 生成月度每日统计系列（柱状图+折线图）
export function barSeries(data: any[], name: string): EChartsOption {
  console.log(data, 'data---barSeries')
  return [
    {
      name: name,
      type: 'bar',
      data: data.map((item) => {
        return item.alarm_count || 0
      }),
      itemStyle: {
        color: chartColors.bar[0]
      },
      barWidth: '15px'
    }
  ]
  return option
}
// 1. 定义告警数据的类型接口（规范数据结构，增强类型安全）
interface AlarmItem {
  stat_month: string // 年月（YYYYMM 格式，如 "202511"）
  stat_day: string // 日期（YYYYMMDD 格式，如 "20251101"）
  alarm_type: number // 告警类型
  alarm_name: string // 告警名称
  alarm_count: number | '' // 告警次数
  stat_hour?: string // 小时（HH 格式，小时级数据用）
}

// 2. 核心函数：根据告警数据生成「日期-告警次数」匹配数组
/**
 * @param alarmList - 原始告警数据数组（含 stat_month/stat_day/alarm_count）
 * @returns 按当月日期排序的数组，每个元素为 { date: 日期（DD）, alarmCount: 告警次数（0 表示无数据） }
 */
export function initMonthChartData(yearMonth: string | number): string {
  // 校验 month 格式（YYYYMM）
  if (!/^\d{6}$/.test(yearMonth)) {
    throw new Error(`非法的年月格式 "${yearMonth}"，需为 YYYYMM 格式（如 "202511"）`)
  }
  // 步骤3：获取当月总天数（复用之前的通用方法）
  const getDaysInMonth = (yearMonth: string): number => {
    const year = Number(yearMonth.slice(0, 4))
    const month = Number(yearMonth.slice(4, 6))
    // 核心：new Date(年, 月, 0) 指向当月最后一天，getDate() 取天数
    return new Date(year, month, 0).getDate()
  }
  const totalDays = getDaysInMonth(yearMonth) // 202511 对应 30 天
  const result = Array.from({ length: totalDays }, () => 0).map((_, index) => ({
    statName: index + 1,
    alarm_count: 0
  }))
  return result
}

/**
 * 填充月度告警数据，确保包含当月所有日期，无数据日期的alarm_count设为0或者''
 * @param alarmList 原始告警数据数组
 * @param yearMonth 年月（YYYYMM格式）
 * @returns 填充后的完整月度数据
 */
export function fillMonthAlarmData(alarmList: any[], yearMonth: string): AlarmItem[] {
  // console.log(alarmList, 'alarmList')
  // 校验年月格式
  if (!/^\d{6}$/.test(yearMonth)) {
    throw new Error(`非法的年月格式 "${yearMonth}"，需为 YYYYMM 格式（如 "202511"）`)
  }

  // 获取当月总天数
  const getDaysInMonth = (yearMonth: string): number => {
    const year = Number(yearMonth.slice(0, 4))
    const month = Number(yearMonth.slice(4, 6))
    return new Date(year, month, 0).getDate()
  }
  const totalDays = getDaysInMonth(yearMonth)

  // 创建日期到告警次数的映射表
  const alarmMap = new Map<string, number>()
  alarmList.forEach((item) => {
    // 提取日期部分（假设stat_day格式为YYYYMMDD）
    if (item.stat_day && item.alarm_count) {
      alarmMap.set(item.stat_day, item.alarm_count)
    }
  })
  console.log(alarmMap, 'alarmMap---------')
  // debugger
  // 获取当前日期（用于判断是否为“未到日期”）
  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth() + 1 // 月份从0开始，需+1
  const currentDay = now.getDate()

  // 生成完整的月度数据数组
  const fullMonthData: AlarmItem[] = []
  for (let day = 1; day <= totalDays; day++) {
    // 补零为两位数日期（01-31）
    const dayStr = day.toString().padStart(2, '0')
    // 构建YYYYMMDD格式的stat_day两种  只显示日期 以及显示年月日
    const statFullDay = `${yearMonth}${dayStr}`
    const statDay = `${dayStr}`
    // 解析当前循环的日期为年/月/日（用于和当前时间对比）
    const targetYear = Number(yearMonth.slice(0, 4))
    const targetMonth = Number(yearMonth.slice(4, 6))
    const targetDay = Number(dayStr)
    console.log(
      targetYear > currentYear,
      '-targetYear > currentYear',
      targetMonth > currentMonth,
      '---444',
      targetDay > currentDay,
      'targetYear, targetMonth, targetDay'
    )
    // 判断是否为“未到日期”
    let alarmCount: number | '' = 0
    if (
      // 年份大于当前年 → 未到
      targetYear > currentYear ||
      // 年份等于当前年，月份大于当前月 → 未到
      (targetYear === currentYear && targetMonth > currentMonth) ||
      // 年、月等于当前，日期大于当前日 → 未到
      (targetYear === currentYear && targetMonth === currentMonth && targetDay > currentDay)
    ) {
      alarmCount = '' // 未到日期设为空字符串
    } else {
      // 已过日期：有数据取数据，无数据设为0
      alarmCount = alarmMap.get(statFullDay) || 0
    }

    fullMonthData.push({
      stat_month: yearMonth,
      stat_day: statDay,
      alarm_type: 0, // 可根据实际场景补充，若无则设为0
      alarm_name: '', // 可根据实际场景补充，若无则设为空
      alarm_count: alarmCount
    })
  }

  return fullMonthData
}
// 初始化小时图表数据
export function initHourlyChartData(): any[] {
  // 初始化24小时数据
  return Array.from({ length: 24 }, () => 1).map((_, index) => ({
    statName: index,
    alarm_count: 0
  }))
}
/**
 * 补全日小时级告警数据（确保0-23时每个时段都有数据）
 * @param hourlyData 接口返回的小时级告警数据（结构：[{stat_hour: '08', alarm_count: 5}, ...]）
 * @param day 日期（格式：YYYYMMDD，如20251011）
 * @returns 补全后的0-23时告警数据数组
 */
export function fillHourlyAlarmData(alarmList: any[], targetDay: string): any[] {
  // 创建小时到告警次数的映射表
  // 1. 校验日期格式（YYYYMMDD）
  const dayReg = /^\d{8}$/
  if (!dayReg.test(targetDay)) {
    console.warn('日期格式错误，要求YYYYMMDD格式，当前值：', targetDay)
    return []
  }
  // 2. 构建【目标日期-小时】的映射表，仅匹配传入的targetDay数据，小时统一转两位数
  const alarmMap = new Map<string, number>()
  alarmList.forEach((item) => {
    // 只处理和目标日期一致的数据，过滤其他日期的无效数据
    if (item.stat_day !== targetDay || !item.alarm_count) return
    // 小时转字符串+补零（兼容8/"8"/"08"等格式，统一为"08"）
    const hourStr = String(item.stat_hour).padStart(2, '0') //.padStart(2, '0')
    alarmMap.set(hourStr, item.alarm_count)
  })

  // 3. 处理时间：解析目标日期、获取当前系统日期
  const [targetYear, targetMonth, targetDate] = [
    Number(targetDay.slice(0, 4)),
    Number(targetDay.slice(4, 6)) - 1, // 月份转Date兼容的0-11
    Number(targetDay.slice(6, 8))
  ]
  const now = new Date()
  const currentDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()) // 当天0点的日期对象
  const targetDayObj = new Date(targetYear, targetMonth, targetDate) // 目标日期0点的日期对象
  const isToday = targetDayObj.getTime() === currentDay.getTime() // 判断是否为系统当天
  const currentHour = now.getHours() // 当前系统小时（0-23）
  // 生成完整的24小时数据数组
  const fullHourData: Array<{ stat_hour: string; alarm_count: number | '' }> = []
  for (let hour = 0; hour < 24; hour++) {
    const hourStr = String(hour).padStart(2, '0') // 统一输出两位数小时（00-23）.padStart(2, '0')
    let alarmCount: number | '' = 0

    // 核心规则：仅当天且小时未到，才填''，其余情况填0/原始数据
    if (isToday && hour > currentHour) {
      alarmCount = ''
    } else {
      alarmCount = alarmMap.get(hourStr) || 0
    }

    fullHourData.push({ stat_hour: hourStr, alarm_count: alarmCount })
  }

  return fullHourData
}
/**
 * 工具函数：获取近7天完整日期范围（含今天）
 * @returns 数组：[{ fullDate: YYYYMMDD格式, displayDate: MM-DD格式 }, ...]（按时间正序：7天前→今天）
 */
const getRecent7DaysRange = (): Array<{ fullDate: string; displayDate: string }> => {
  const recent7Days: Array<{ fullDate: string; displayDate: string }> = []
  const now = new Date()

  // 循环获取近7天（从7天前到今天）
  for (let i = 6; i >= 0; i--) {
    const targetDate = new Date(now)
    targetDate.setDate(now.getDate() - i) // 向前推i天（i=6→7天前，i=0→今天）

    // 格式化：YYYYMMDD（用于匹配原始数据的stat_day）
    const year = targetDate.getFullYear()
    const month = String(targetDate.getMonth() + 1).padStart(2, '0')
    const day = String(targetDate.getDate()).padStart(2, '0')
    const fullDate = `${year}${month}${day}`

    // 格式化：MM-DD（用于X轴显示）
    const displayDate = `${month}-${day}`

    recent7Days.push({ fullDate, displayDate })
  }

  return recent7Days // 正序返回：7天前→今天
}
/**
 * 核心函数：根据原始告警数据生成近七日「日期-告警次数」匹配数组
 * @param alarmList - 原始告警数据（需包含stat_day/stat_hour/alarm_count）
 * @returns 近7天完整数据（按时间正序：7天前→今天），X轴显示用display_date（MM-DD）
 */
export function initRecent7DayAlarmData(alarmList: any[]) {
  // 1. 获取近7天日期范围
  // debugger
  const recent7Days = getRecent7DaysRange()
  const now = new Date()
  const todayFullDate = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}` // 今天的YYYYMMDD
  const currentHour = now.getHours() // 当前小时（用于判断今天未到的时段）

  // 2. 构建原始数据的「日期→告警次数」映射（按天汇总，若有小时级数据则累加）
  const alarmDayMap = new Map<string, number>()
  alarmList.forEach((item) => {
    // if (!item.stat_day || item.stat_total === undefined || item.stat_total === '') return

    // 按天汇总：同一日期的告警次数累加（若原始数据是小时级，需合并为天级）
    // const dayCount = alarmDayMap.get(item.stat_day) || 0
    alarmDayMap.set(item.stat_day, Number(item.stat_total))
  })

  // 3. 填充近7天数据（匹配原始数据，处理无数据/未到日期）
  const recent7DayData = recent7Days.map((dayItem) => {
    const { fullDate: stat_day, displayDate } = dayItem
    let alarm_count: number | '' = 0

    // 逻辑判断：仅「今天」且未到当天结束，才可能存在未到时段（但天级数据默认填已有汇总值，小时级需单独处理）
    if (stat_day === todayFullDate) {
      // 天级数据：已有汇总值则填汇总值，无则填0（今天未结束但天级数据不做空）
      alarm_count = alarmDayMap.get(stat_day) || 0
    } else {
      // 非今天：有数据填数据，无数据填0（历史日期无空值）
      // console.log(
      //   stat_day,
      //   '===stat_day',
      //   alarmDayMap.has(stat_day),
      //   alarmDayMap.get(Number(stat_day)) || 0,
      //   alarmDayMap
      // )
      alarm_count = alarmDayMap.get(Number(stat_day)) || 0
    }

    // 组装返回格式（符合Recent7DayAlarmItem类型，包含X轴显示用display_date）{stat_day: 20260201, stat_total: 2}
    return {
      stat_month: stat_day.slice(0, 6), // 年月：YYYYMM（如202512）
      stat_day: stat_day, // 完整日期：YYYYMMDD（用于数据匹配）
      display_date: displayDate, // X轴显示用：MM-DD（核心需求）
      alarm_type: 0, // 兼容AlarmItem类型，无实际值填0
      alarm_name: '近七日告警', // 可自定义名称
      alarm_count: alarm_count // 告警次数（0或实际值）
    }
  })
  return recent7DayData
}
// 更新图表数据
export function updateChartData(
  originalOption: EChartsOption,
  newData: any[],
  isHourly: boolean = true,
  type: string = 'line',
  name: string = ''
): EChartsOption {
  const updatedOption = { ...originalOption }
  newData.map((item) => {
    item.alarmCount = item.stat_total || 0
    item.statName = isHourly ? `${item.stat_hour}:00` : item.stat_day || ''
  })
  if (type === 'line') {
    updatedOption.xAxis.data = newData.map((item) =>
      isHourly ? `${item.stat_hour}:00` : item.stat_day || ''
    )
    updatedOption.series = lineSeries(newData, name)
  } else if (type === 'bar') {
    updatedOption.xAxis.data = newData.map((item) =>
      isHourly ? `${item.stat_hour}:00` : item.stat_day || ''
    )
    updatedOption.series = barSeries(newData, name)
  }
  return updatedOption
}

/**
 * 适配函数：更新近七日告警图表配置（X轴仅展示MM-DD日期）
 * @param originalOption - 原始图表配置（默认使用defaultChartOption）
 * @param recent7DayData - initRecent7DayAlarmData返回的近7天数据
 * @param chartType - 图表类型（line/bar，默认line）
 * @param seriesName - 系列名称（默认"近七日告警次数"）
 * @returns 适配近七日数据的图表配置
 */
export function updateRecent7DayChart(
  originalOption: EChartsOption = defaultChartOption,
  recent7DayData: Recent7DayAlarmItem[],
  chartType: 'line' | 'bar' = 'line',
  seriesName: string = '近七日告警次数'
): EChartsOption {
  const updatedOption = { ...originalOption }
  console.log(recent7DayData, '===recent7DayData--------------------------', updatedOption)
  // 1. 处理数据：补充alarmCount（兼容原有lineSeries/barSeries的字段要求）
  const formattedData = recent7DayData.map((item) => ({
    ...item,
    alarmCount: item.alarm_count || 0 // 适配原有系列函数的字段
  }))

  // 2. X轴配置：仅展示display_date（MM-DD格式，核心需求）
  updatedOption.xAxis = {
    ...originalOption.xAxis,
    type: 'category',
    data: formattedData.map((item) => item.display_date), // X轴数据：MM-DD
    axisLabel: {
      ...originalOption.xAxis.axisLabel,
      interval: 0, // 强制显示所有日期（避免X轴标签省略）
      color: '#999'
    }
  }

  // 3. 系列配置：根据图表类型选择line/bar
  updatedOption.series =
    chartType === 'line'
      ? lineSeries(formattedData, seriesName)
      : barSeries(formattedData, seriesName)

  // 4. tooltip优化：显示完整日期（MM-DD）和告警次数
  updatedOption.tooltip = {
    ...originalOption.tooltip,
    formatter: (params: any[]) => {
      const item = params[0]
      return `${item.name}（近七日）<br>告警次数：${item.value}` // 提示框显示MM-DD日期
    }
  }

  return updatedOption
}
