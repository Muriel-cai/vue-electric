// @/views/temperatureAlarm/chartHelper.ts
import { EChartsOption } from 'echarts'
// import { de } from 'element-plus/es/locale'
/**后写的多数据格式  完全可以替代 chartHelper.ts*/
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
  bar: ['#0095FF', '#0DD667', '#FF7D00', '#FF4757', '#722ED1'], // 新增多柱状图颜色
  line: ['#0095FF', '#0DD667', '#FF7D00', '#FF4757', '#722ED1'], // 新增多折线图颜色
  lineArea: [
    'rgba(0,146,252,0.2)',
    'rgba(12,214,103,0.2)',
    'rgba(255,125,0,0.2)',
    'rgba(255,71,87,0.2)',
    'rgba(114,46,209,0.2)'
  ]
}

/**
 * 生成多系列折线图配置
 * @param seriesList 多系列数据 [{name: '系列1', data: [...]}, {name: '系列2', data: ...}]
 * @returns 折线图系列配置数组
 */
export function multiLineSeries(seriesList: SeriesDataItem[]): any[] {
  return seriesList.map((series, index) => {
    const colorIdx = series.colorIndex ?? index
    return {
      name: series.name,
      type: 'line',
      smooth: true,
      data: series.data.map((item) => item.alarm_count || 0),
      areaStyle: {
        opacity: 1,
        color: chartColors.lineArea[colorIdx % chartColors.lineArea.length]
      },
      lineStyle: {
        color: chartColors.line[colorIdx % chartColors.line.length]
      },
      emphasis: {
        focus: 'series'
      }
    }
  })
}

/**
 * 生成多系列柱状图配置
 * @param seriesList 多系列数据 [{name: '系列1', data: [...]}, {name: '系列2', data: ...}]
 * @returns 柱状图系列配置数组
 */
export function multiBarSeries(seriesList: SeriesDataItem[]): any[] {
  return seriesList.map((series, index) => {
    const colorIdx = series.colorIndex ?? index
    return {
      name: series.name,
      type: 'bar',
      data: series.data.map((item) => item.alarm_count || 0),
      itemStyle: {
        color: chartColors.bar[colorIdx % chartColors.bar.length]
      },
      barWidth: '15px',
      barGap: '10%', // 多系列柱间间距
      barCategoryGap: '20%' // 类目间间距
    }
  })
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
 * 通用更新图表数据方法（支持单/多系列）
 * @param originalOption 原始图表配置
 * @param seriesList 系列数据列表（单系列传长度1的数组）
 * @param isHourly 是否小时级数据
 * @param type 图表类型 line/bar
 * @returns 更新后的图表配置
 */
export function updateMultiSeriesChart(
  originalOption: EChartsOption,
  seriesList: SeriesDataItem[],
  isHourly: boolean = true,
  type: string = 'line'
): EChartsOption {
  if (seriesList.length === 0) return { ...originalOption }

  // 提取X轴数据（取第一个系列的日期/小时维度）
  const xAxisData = seriesList[0].data.map((item) =>
    isHourly ? `${item.stat_hour || ''}:00` : item.stat_day || ''
  )

  // 生成对应类型的系列配置
  let series = []
  if (type === 'line') {
    series = multiLineSeries(seriesList)
  } else if (type === 'bar') {
    series = multiBarSeries(seriesList)
  }

  // 合并配置（单系列时图例可自动隐藏，多系列显示）
  return {
    ...originalOption,
    legend: {
      ...originalOption.legend,
      show: seriesList.length > 1 // 单系列隐藏图例，多系列显示
    },
    xAxis: {
      ...originalOption.xAxis,
      data: xAxisData
    },
    series
  }
}
