// 近一周告警类型
export const alarm7Data = [
  { value: 590, name: '电压' },
  { value: 620, name: '电流' },
  { value: 590, name: '温度' },
  { value: 620, name: '漏电流' }
]
export const alarm7Option = {
  grid: {
    top: 50,
    bottom: 30,
    left: 50,
    right: 50
  },
  color: ['#3FD4B6', '#41ADD8', '#3F79DF', '#2E47A1'],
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
        name: {
          width: 50,
          fontSize: 14,
          algin: 'left'
        },
        rate: {
          width: 60,
          algin: 'left',
          fontFamily: 'Medium',
          fontSize: 14
        },
        value: {
          width: 50,
          fontSize: 14
        }
      }
    },
    formatter: (name) => {
      const totalNum = alarm7Data.reduce(
        (accumulator, currentValue) => accumulator + currentValue.value,
        0
      )
      const index = alarm7Data.findIndex((item) => item.name == name)
      const value = alarm7Data[index].value
      const percent = ((value / totalNum) * 100).toFixed(2)
      return `{name|${name}}{rate| ${percent}%} {value| ${value}}`
    }
  },
  series: [
    {
      name: '近7日告警分类',
      radius: ['46%', '66%'],
      center: ['28%', '45%'],
      label: {
        normal: {
          show: false
          // formatter: function (parms) {
          //   return parms.data.name + '： ' + parms.data.value + '辆'
          // }
        }
      },
      data: alarm7Data
    }
  ]
}
// 近30天告警趋势
export const barColor = ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
export const trendAlarmOption = {
  grid: {
    top: 40,
    bottom: 30,
    left: 50,
    right: 30
  },
  color: ['#0FC3D1', '#0FC3D1'],
  series: [
    {
      data: [
        30,
        50,
        70,
        25,
        21,
        10,
        56,
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        ''
      ],
      barWidth: '40%',
      gradientColor: ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
    }
  ]
}
