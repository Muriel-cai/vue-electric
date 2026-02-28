import { defineComponent, PropType } from 'vue'
import * as echarts from 'echarts'

// // 定义饼图数据项类型
// interface PieDataItem {
//   value: number
//   name: string
// }

// // 定义饼图配置选项类型
// interface PieOptionConfig {
//   grid?: {
//     top?: number | string
//     bottom?: number | string
//     left?: number | string
//     right?: number | string
//   };
//   colors?: string[]
//   radius?: [string, string]
//   center?: [string, string]
//   legendPosition?: {
//     x?: string
//     y?: string
//   };
//   seriesName?: string
// }

export default defineComponent({
  name: 'CommonPieChart',
  props: {
    // 图表容器ID
    chartId: {
      type: String,
      required: true
    },
    // 饼图数据
    data: {
      type: Array as PropType<PieDataItem[]>,
      required: true,
      default: () => []
    },
    // 饼图配置选项
    config: {
      type: Object as PropType<PieOptionConfig>,
      default: () => ({})
    }
  },
  mounted() {
    this.initChart()
  },
  methods: {
    initChart() {
      const chartDom = document.getElementById(this.chartId)
      if (!chartDom) return
      const myChart = echarts.init(chartDom)
      const {
        grid = { top: 50, bottom: 30, left: 50, right: 50 },
        colors = ['#3FD4B6', '#41ADD8', '#3F79DF', '#2E47A1'],
        radius = ['46%', '60%'],
        center = ['18%', '45%'],
        legendPosition = { x: '60%', y: 'center' },
        seriesName = '数据统计'
      } = this.config

      // 计算总数用于百分比计算
      const totalNum = this.data.reduce((sum, item) => sum + item.value, 0)

      const option = {
        grid,
        color: colors,
        legend: {
          iscustom: true,
          show: true,
          orient: 'horizontal',
          icon: 'circle',
          borderWidth: 0,
          itemWidth: 10,
          itemHeight: 10,
          x: legendPosition.x,
          y: legendPosition.y,
          align: 'left',
          textStyle: {
            align: 'left',
            color: '#bef00cff',
            fontSize: 14,
            lineHeight: 20,
            rich: {
              name: {
                width: 50,
                fontSize: 14,
                align: 'left'
              },
              rate: {
                width: 60,
                align: 'left',
                fontFamily: 'Medium',
                fontSize: 14
              },
              value: {
                width: 50,
                fontSize: 14
              }
            }
          },
          formatter: (name: string) => {
            const item = this.data.find((item) => item.name === name)
            if (!item) return ''
            const percent = totalNum ? ((item.value / totalNum) * 100).toFixed(2) : '0.00'
            return `{name|${name}}{rate| ${percent}%} {value| ${item.value}}`
          }
        },
        series: [
          {
            name: seriesName,
            type: 'pie',
            radius,
            center,
            label: {
              normal: {
                show: false
              }
            },
            data: this.data
          }
        ]
      }

      myChart.setOption(option)

      // 监听窗口大小变化，自适应图表
      window.addEventListener('resize', () => {
        myChart.resize()
      })
    }
  },
  render() {
    // 渲染图表容器
    return <div id={this.chartId} style={{ width: '100%', height: '100%', minHeight: '300px' }} />
  }
})
