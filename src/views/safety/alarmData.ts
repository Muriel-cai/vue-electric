export function aggregateAlarmData(rawAlarmData: any[]) {
  // 用 Map 存储“告警名称 → 总次数”的映射，避免重复分组
  const alarmMap = new Map()
  rawAlarmData.forEach((item) => {
    const { alarm_name, alarm_count } = item
    // 累加当前告警类型的次数：若已存在则加值，不存在则初始化为当前次数
    const totalCount = alarmMap.get(alarm_name) || 0
    alarmMap.set(alarm_name, totalCount + alarm_count)
  })
  // 2. 计算所有告警类型的总次数（用于饼图中心显示）
  const totalAlarmCount = Array.from(alarmMap.values()).reduce((sum, count) => sum + count, 0)

  // 将 Map 转为 ECharts 饼状图需要的格式（[{ name: 类型名, value: 总次数 }, ...]）
  // 3. 格式化为ECharts饼图所需数据（[{name: 告警类型, value: 次数}, ...]）
  const pieData = Array.from(alarmMap.entries()).map(([name, value]) => ({
    name,
    value
  }))

  return { total: totalAlarmCount, pieData } // 返回总次数+饼图数据
}
