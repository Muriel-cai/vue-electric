// 近30天告警趋势
export const lineColor = ['rgba(24,144,255,0.3)', 'rgba(24,144,255,0.1)']
// export const distributionColor = ''
export const distributionOption = {
  grid: {
    top: 40,
    bottom: 30,
    left: 50,
    right: 30
  },
  color: ['#1890FF', '#1890FF'],
  series: [
    {
      data: [10, 50, 70, 25, 21, 10, 56],
      barWidth: '40%',
      gradientColor: ['rgba(24,144,255,1)', 'rgba(24,144,255,0)']
    }
  ]
}

export const barColor = ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
export const trendMonitoringOption = {
  color: ['#0FC3D1', '#0FC3D1'],
  series: [
    {
      data: [30, 50, 70, 25, 21, 10, 56],
      barWidth: '25%',
      gradientColor: ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
    }
  ]
}
