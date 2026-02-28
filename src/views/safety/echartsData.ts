export function generateAlarmCountByMonth(
  alarmList: AlarmItem[]
): { statName: string; alarm_count: number | string }[] {
  // 步骤1：校验原始数据，若为空直接返回空数组
  if (!alarmList.length) return []

  // 步骤2：从第一个元素提取 stat_month（所有数据应属于同一月，这里简化处理）
  const targetMonth = alarmList[0].stat_month
  // 校验 stat_month 格式（YYYYMM）
  if (!/^\d{6}$/.test(targetMonth)) {
    throw new Error(`非法的年月格式 "${targetMonth}"，需为 YYYYMM 格式（如 "202511"）`)
  }

  // 步骤3：获取当月总天数 + 解析年月
  const getDaysInMonth = (yearMonth: string): number => {
    const year = Number(yearMonth.slice(0, 4))
    const month = Number(yearMonth.slice(4, 6))
    return new Date(year, month, 0).getDate()
  }
  const totalDays = getDaysInMonth(targetMonth)
  const targetYear = Number(targetMonth.slice(0, 4))
  const targetMonthNum = Number(targetMonth.slice(4, 6)) // 月份（1-12）

  // 步骤4：构建「stat_day → alarm_count」的映射表
  const dayCountMap = new Map<string, number>()
  alarmList.forEach((item) => {
    const day = item.stat_day.slice(-2) // 提取DD格式日期
    dayCountMap.set(day, item.alarm_count)
  })

  // 步骤5：获取当前日期（用于判断是否“未到”）
  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth() + 1 // 月份从0开始，需+1
  const currentDay = now.getDate()

  // 步骤6：生成当月日期数组，区分“已过日期”和“未到日期”
  const result = Array.from({ length: totalDays }, (_, index) => {
    const dayNum = index + 1 // 1-31的日期数字
    const currentDay = String(dayNum).padStart(2, '0') // 补零为DD格式

    // 核心：判断该日期是否“未到”
    let alarmCount: number | string = '' // 默认未到填''
    // 情况1：目标月份 < 当前月份 → 全是已过日期
    // 情况2：目标月份 = 当前月份 → 日期 ≤ 今日为已过，否则未到
    // 情况3：目标月份 > 当前月份 → 全是未到日期
    if (targetYear < currentYear || (targetYear === currentYear && targetMonthNum < currentMonth)) {
      // 已过月份：无数据填0
      alarmCount = dayCountMap.has(currentDay) ? dayCountMap.get(currentDay)! : 0
    } else if (targetYear === currentYear && targetMonthNum === currentMonth) {
      // 当前月份：已过日期填0/数据，未到填''
      if (dayNum <= currentDay) {
        alarmCount = dayCountMap.has(currentDay) ? dayCountMap.get(currentDay)! : 0
      }
      // 未到日期保持默认值''
    }
    // 未来月份保持默认值''

    return {
      statName: currentDay, // 日期（DD格式）
      alarm_count: alarmCount // 未到填''，已过无数据填0，有数据填对应值
    }
  })

  console.log(result, '===处理后的日期-告警次数数据===')
  return result
}

// 其他保留代码（无修改）
export const barColor = ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
export const allAlarmOption = {
  grid: {
    top: 40,
    bottom: 30,
    left: 50,
    right: 30
  },
  color: ['#0FC3D1', '#0FC3D1'],
  series: [
    {
      data: [],
      barWidth: '40%',
      gradientColor: ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
    }
  ]
}

export function alarmType(alarm7Data, color, title, legend) {
  return {
    grid: { top: 50, bottom: 30, left: 50, right: 50 },
    color: color,
    legend: {
      iscustom: true,
      show: true,
      orient: 'vertical',
      icon: 'circle',
      borderWidth: 0,
      itemWidth: 10,
      itemHeight: 10,
      x: '60%',
      y: 'center',
      align: 'left',
      textStyle: {
        align: 'left',
        color: '#7a8c9f',
        fontSize: 14,
        lineHeight: 20,
        rich: {
          name: { width: 50, fontSize: 14, algin: 'left' },
          rate: { width: 60, algin: 'left', fontFamily: 'Medium', fontSize: 14 },
          value: { width: 50, fontSize: 14 }
        }
      },
      formatter: (name) => {
        const totalNum = alarm7Data.reduce((acc, cur) => acc + cur.value, 0)
        const index = alarm7Data.findIndex((item) => item.name === name)
        const value = alarm7Data[index].value
        const percent = ((value / totalNum) * 100).toFixed(2)
        return `{name|${name}}{rate| ${percent}%} {value| ${value}}`
      }
    },
    series: [
      {
        name: title,
        radius: ['46%', '66%'],
        center: ['28%', '45%'],
        label: { normal: { show: false } },
        data: alarm7Data
      }
    ]
  }
}
