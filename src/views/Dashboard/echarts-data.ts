import { EChartsOption } from 'echarts'
import { useI18n } from '@/hooks/web/useI18n'

const { t } = useI18n()

const alarm7Data = [
  { value: 590, name: '电压' },
  { value: 620, name: '电流' },
  { value: 590, name: '温度' },
  { value: 620, name: '漏电流' }
]
const alarmTotal = alarm7Data.reduce(
  (accumulator, currentValue) => accumulator + currentValue.value,
  0
)
export const alarm7PieOptions: EChartsOption = {
  grid: {
    top: 50,
    bottom: 30,
    left: 50,
    right: 50,
    containLabel: true
  },
  color: ['#3FD4B6', '#41ADD8', '#3F79DF', '#2E47A1'],
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    },
    padding: [5, 10]
  },
  legend: {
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
    }
    // formatter: (name) => {
    //   const index = alarm7Data.findIndex((item) => item.name == name)
    //   const value = alarm7Data[index].value
    //   const percent = ((value / alarmTotal) * 100).toFixed(2)
    //   return `{name|${name}}{rate| ${percent}%} {value| ${value}}`
    // }
  },
  series: [
    {
      name: '近7日告警分类',
      type: 'pie',
      radius: ['46%', '66%'],
      center: ['28%', '45%'],
      label: {
        normal: {
          show: false
        }
      },
      data: alarm7Data
    }
  ]
}

export const lineOptions: EChartsOption = {
  xAxis: {
    data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    boundaryGap: false,
    axisTick: {
      show: false
    }
  },
  grid: {
    left: 20,
    right: 30,
    bottom: 20,
    top: 50,
    containLabel: true
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    },
    padding: [5, 10]
  },
  yAxis: {
    axisTick: {
      show: false
    }
  },
  legend: {
    orient: 'horizontal',
    x: 'right',
    y: 'top',
    borderWidth: 0,
    itemWidth: 10,
    itemHeight: 10,
    textStyle: {
      color: '#ddd', // 图例文字颜色
      fontSize: 12
    }
  },
  series: []
}
export const trendDayOptions: EChartsOption = {
  xAxis: {
    data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    boundaryGap: false,
    axisTick: {
      show: false
    }
  },
  grid: {
    left: 20,
    right: 30,
    bottom: 20,
    top: 50,
    containLabel: true
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    },
    padding: [5, 10]
  },
  yAxis: {
    axisTick: {
      show: false
    }
  },
  legend: {
    orient: 'horizontal',
    x: 'right',
    y: 'top',
    borderWidth: 0,
    itemWidth: 10,
    itemHeight: 10,
    textStyle: {
      color: '#ddd', // 图例文字颜色
      fontSize: 12
    }
  },
  series: []
}
export const trendWeekOptions: EChartsOption = {
  xAxis: {
    data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    boundaryGap: false,
    axisTick: {
      show: false
    }
  },
  grid: {
    left: 20,
    right: 30,
    bottom: 20,
    top: 50,
    containLabel: true
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    },
    padding: [5, 10]
  },
  yAxis: {
    axisTick: {
      show: false
    }
  },
  legend: {
    orient: 'horizontal',
    x: 'right',
    y: 'top',
    borderWidth: 0,
    itemWidth: 10,
    itemHeight: 10,
    textStyle: {
      color: '#ddd', // 图例文字颜色
      fontSize: 12
    }
  },
  series: []
}
export const trendYearOptions: EChartsOption = {
  xAxis: {
    data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    boundaryGap: false,
    axisTick: {
      show: false
    }
  },
  grid: {
    left: 20,
    right: 30,
    bottom: 20,
    top: 50,
    containLabel: true
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    },
    padding: [5, 10]
  },
  yAxis: {
    axisTick: {
      show: false
    }
  },
  legend: {
    orient: 'horizontal',
    x: 'right',
    y: 'top',
    borderWidth: 0,
    itemWidth: 10,
    itemHeight: 10,
    textStyle: {
      color: '#ddd', // 图例文字颜色
      fontSize: 12
    }
  },
  series: []
}

export const maintenanceTrendOptions: EChartsOption = {
  xAxis: {
    data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    boundaryGap: false,
    axisTick: {
      show: false
    }
  },
  grid: {
    left: 20,
    right: 30,
    bottom: 20,
    top: 50,
    containLabel: true
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    },
    padding: [5, 10]
  },
  yAxis: {
    axisTick: {
      show: false
    }
  },
  legend: {
    orient: 'horizontal',
    x: 'right',
    y: 'top',
    borderWidth: 0,
    itemWidth: 10,
    itemHeight: 10,
    textStyle: {
      color: '#ddd', // 图例文字颜色
      fontSize: 12
    }
  },
  series: []
}
export const pieOptions: EChartsOption = {
  title: {
    text: t('analysis.userAccessSource'),
    left: 'center'
  },
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b} : {c} ({d}%)'
  },
  legend: {
    orient: 'vertical',
    left: 'left',
    data: [
      t('analysis.directAccess'),
      t('analysis.mailMarketing'),
      t('analysis.allianceAdvertising'),
      t('analysis.videoAdvertising'),
      t('analysis.searchEngines')
    ]
  },
  series: [
    {
      name: t('analysis.userAccessSource'),
      type: 'pie',
      radius: '55%',
      center: ['50%', '60%'],
      data: [
        { value: 335, name: t('analysis.directAccess') },
        { value: 310, name: t('analysis.mailMarketing') },
        { value: 234, name: t('analysis.allianceAdvertising') },
        { value: 135, name: t('analysis.videoAdvertising') },
        { value: 1548, name: t('analysis.searchEngines') }
      ]
    }
  ]
}

export const barOptions: EChartsOption = {
  title: {
    text: t('analysis.weeklyUserActivity'),
    left: 'center'
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  grid: {
    left: 50,
    right: 20,
    bottom: 20
  },
  xAxis: {
    type: 'category',
    data: [
      t('analysis.monday'),
      t('analysis.tuesday'),
      t('analysis.wednesday'),
      t('analysis.thursday'),
      t('analysis.friday'),
      t('analysis.saturday'),
      t('analysis.sunday')
    ],
    axisTick: {
      alignWithLabel: true
    }
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      name: t('analysis.activeQuantity'),
      data: [13253, 34235, 26321, 12340, 24643, 1322, 1324],
      type: 'bar'
    }
  ]
}

export const radarOption: EChartsOption = {
  legend: {
    data: [t('workplace.personal'), t('workplace.team')]
  },
  radar: {
    // shape: 'circle',
    indicator: [
      { name: t('workplace.quote'), max: 65 },
      { name: t('workplace.contribution'), max: 160 },
      { name: t('workplace.hot'), max: 300 },
      { name: t('workplace.yield'), max: 130 },
      { name: t('workplace.follow'), max: 100 }
    ]
  },
  series: [
    {
      name: `xxx${t('workplace.index')}`,
      type: 'radar',
      data: [
        {
          value: [42, 30, 20, 35, 80],
          name: t('workplace.personal')
        },
        {
          value: [50, 140, 290, 100, 90],
          name: t('workplace.team')
        }
      ]
    }
  ]
}

export const wordOptions = {
  series: [
    {
      type: 'wordCloud',
      gridSize: 2,
      sizeRange: [12, 50],
      rotationRange: [-90, 90],
      shape: 'pentagon',
      width: 600,
      height: 400,
      drawOutOfBound: true,
      textStyle: {
        color: function () {
          return (
            'rgb(' +
            [
              Math.round(Math.random() * 160),
              Math.round(Math.random() * 160),
              Math.round(Math.random() * 160)
            ].join(',') +
            ')'
          )
        }
      },
      emphasis: {
        textStyle: {
          shadowBlur: 10,
          shadowColor: '#333'
        }
      },
      data: [
        {
          name: 'Sam S Club',
          value: 10000,
          textStyle: {
            color: 'black'
          },
          emphasis: {
            textStyle: {
              color: 'red'
            }
          }
        },
        {
          name: 'Macys',
          value: 6181
        },
        {
          name: 'Amy Schumer',
          value: 4386
        },
        {
          name: 'Jurassic World',
          value: 4055
        },
        {
          name: 'Charter Communications',
          value: 2467
        },
        {
          name: 'Chick Fil A',
          value: 2244
        },
        {
          name: 'Planet Fitness',
          value: 1898
        },
        {
          name: 'Pitch Perfect',
          value: 1484
        },
        {
          name: 'Express',
          value: 1112
        },
        {
          name: 'Home',
          value: 965
        },
        {
          name: 'Johnny Depp',
          value: 847
        },
        {
          name: 'Lena Dunham',
          value: 582
        },
        {
          name: 'Lewis Hamilton',
          value: 555
        },
        {
          name: 'KXAN',
          value: 550
        },
        {
          name: 'Mary Ellen Mark',
          value: 462
        },
        {
          name: 'Farrah Abraham',
          value: 366
        },
        {
          name: 'Rita Ora',
          value: 360
        },
        {
          name: 'Serena Williams',
          value: 282
        },
        {
          name: 'NCAA baseball tournament',
          value: 273
        },
        {
          name: 'Point Break',
          value: 265
        }
      ]
    }
  ]
}
