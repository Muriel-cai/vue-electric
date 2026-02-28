<template>
  <div ref="EcharRef" :id="`EcharRef-${id}`" class="line-chart-container"></div>
</template>

<script lang="ts">
import { defineComponent, onMounted, onUnmounted, ref, watch, shallowRef } from 'vue'
import * as echarts from 'echarts'
import type { ECharts, EChartOption, LinearGradient, GraphicComponentOption } from 'echarts'

// 定义组件 Props 类型
interface LineChartProps {
  /** 图表标题 */
  title?: string
  /** 标题位置（兼容旧属性，建议统一用position） */
  titlePoi?: string
  /** 是否显示图例 */
  legendShow?: boolean
  /** 图表数据（兼容旧属性） */
  chartData?: any[]
  /** 系列数据（核心） */
  series?: echarts.SeriesOption[]
  /** 图表唯一标识 */
  id: string
  /** 渐变颜色数组 [[起始色, 结束色], ...] */
  color?: string[][]
  /** X轴数据 */
  xAxisData?: string[] | number[]
  /** 网格位置配置 */
  position?: {
    top?: string | number
    bottom?: string | number
    left?: string | number
    right?: string | number
  }
}

// 定义默认配置常量
const DEFAULT_CONFIG: EChartOption = {
  title: {
    textStyle: {
      color: '#ddd',
      fontSize: 14
    },
    top: 0,
    left: 20
  },
  legend: {
    show: false,
    orient: 'horizontal',
    x: 'right',
    y: 'top',
    borderWidth: 0,
    itemWidth: 10,
    itemHeight: 10,
    textStyle: {
      color: '#ddd',
      fontSize: 12
    }
  },
  color: ['#5AD8A6', '#4695D1'],
  grid: {
    top: '12%',
    bottom: '5%',
    left: '1%',
    right: '6%',
    containLabel: true
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    },
    padding: [5, 10],
    formatter: (params: any[]) => {
      const item = params[0]
      return `${item.name}<br>报警数量：${item.value}`
    }
  },
  xAxis: {
    type: 'category',
    axisLine: {
      lineStyle: {
        color: 'rgba(255,255,255,0.12)'
      }
    },
    axisLabel: {
      margin: 10,
      color: '#919299',
      fontSize: 14
    }
  },
  yAxis: {
    axisTick: {
      show: false
    },
    axisLine: {
      lineStyle: {
        color: 'rgba(255,255,255,0.12)'
      }
    },
    splitLine: {
      show: true,
      lineStyle: {
        type: 'dashed',
        color: 'rgba(255,255,255,0.12)',
        width: '1'
      }
    },
    axisLabel: {
      color: '#919299',
      fontSize: 14
    }
  }
}

export default defineComponent<LineChartProps>({
  name: 'LineChart',
  props: {
    title: {
      type: String,
      default: ''
    },
    titlePoi: {
      type: String,
      default: ''
    },
    legendShow: {
      type: Boolean,
      default: false
    },
    chartData: {
      type: Array,
      default: () => []
    },
    series: {
      type: Array,
      default: () => []
    },
    id: {
      type: String,
      required: true,
      validator: (val) => val.trim().length > 0
    },
    color: {
      type: Array,
      default: () => [
        ['rgba(108, 234, 249, 0)', '#6CEAF9'],
        ['rgba(251, 186, 203, 0)', '#FBBACB'],
        ['rgba(70, 149, 209, 0)', '#4695D1']
      ]
    },
    xAxisData: {
      type: Array,
      default: () => []
    },
    position: {
      type: Object,
      default: () => ({})
    }
  },
  emits: {
    /** 图表点击事件 */
    chartClick: (params) => params !== undefined
  },
  setup(props, { emit }) {
    // 存储echarts实例
    const myChart = shallowRef<ECharts | null>(null)
    const EcharRef = ref<HTMLDivElement | null>(null)

    /**
     * 生成渐变样式
     * @returns 渐变颜色配置数组
     */
    const generateGradientStyle = () => {
      const newStyle = []
      if (props.series.length === 0) return newStyle

      props.series.forEach((_, i) => {
        const colorGroup = props.color?.[i] || props.color?.[0]
        if (!colorGroup) return
        newStyle.push([
          { offset: 1, color: colorGroup[0] },
          { offset: 0, color: colorGroup[1] }
        ])
      })
      return newStyle
    }

    /**
     * 构建系列配置
     * @returns 处理后的系列数据
     */
    const buildSeries = () => {
      const newStyle = generateGradientStyle()
      return props.series.map((e, i) => {
        const itemStyle = {
          color: new echarts.graphic.LinearGradient(0, 1, 0, 0, newStyle[i])
        }
        const lineStyle = {
          normal: {
            width: 1
          }
        }
        const markPoint = {
          symbol: 'rect',
          symbolSize: [80, 30],
          symbolOffset: ['0', '-80%'],
          symbolRadius: 2,
          symbolOpacity: 0.4,
          data: [
            {
              type: 'max',
              name: '最大值',
              label: {
                show: true,
                formatter: '{a|Max：{c}}',
                align: 'center',
                distance: [0, 10],
                fontSize: 12,
                rich: {
                  a: {
                    lineHeight: 30
                  },
                  b: {
                    position: 'absolute',
                    width: 1,
                    height: 10,
                    bottom: -10,
                    borderWidth: 1,
                    borderColor: '#234e6c',
                    borderType: 'dashed',
                    align: 'center'
                  }
                }
              }
            },
            {
              type: 'min',
              name: '最小值',
              label: {
                show: true,
                formatter: '{a|Min：{c}}',
                align: 'center',
                distance: [0, -60],
                fontSize: 12,
                rich: {}
              }
            }
          ]
        }
        return { ...e, itemStyle, lineStyle, markPoint, type: 'line' }
      })
    }

    /**
     * 构建echarts配置项
     * @returns 完整的echarts配置
     */
    const buildOption = () => {
      return {
        ...DEFAULT_CONFIG,
        title: {
          ...DEFAULT_CONFIG.title,
          text: props.title,
          left: props.titlePoi || DEFAULT_CONFIG.title.left
        },
        legend: {
          ...DEFAULT_CONFIG.legend,
          show: props.legendShow
        },
        color: DEFAULT_CONFIG.color,
        grid: {
          ...DEFAULT_CONFIG.grid,
          ...props.position
        },
        xAxis: {
          ...DEFAULT_CONFIG.xAxis,
          data: props.xAxisData
        },
        yAxis: DEFAULT_CONFIG.yAxis,
        series: buildSeries()
      }
    }

    /**
     * 初始化图表
     */
    const initChart = () => {
      // 获取DOM容器
      const el = EcharRef.value || document.getElementById(`EcharRef-${props.id}`)
      if (!el) {
        console.warn('图表容器未找到：', `EcharRef-${props.id}`)
        return
      }

      // 销毁已有实例
      if (myChart.value) {
        myChart.value.dispose()
      }

      // 初始化echarts实例
      myChart.value = echarts.init(el)
      const option = buildOption()
      myChart.value.setOption(option)

      // 绑定点击事件
      myChart.value.on('click', (params) => {
        emit('chartClick', params)
      })

      // 自适应调整函数
      const resizeHandler = () => {
        myChart.value?.resize()
      }

      // 监听窗口大小变化
      window.addEventListener('resize', resizeHandler)

      // 组件卸载时移除监听
      onUnmounted(() => {
        window.removeEventListener('resize', resizeHandler)
      })
    }

    // 监听核心属性变化，更新图表
    watch(
      [
        () => props.series,
        () => props.xAxisData,
        () => props.position,
        () => props.legendShow,
        () => props.title
      ],
      () => {
        if (myChart.value) {
          const newOption = buildOption()
          myChart.value.setOption(newOption, { notMerge: false })
        } else {
          initChart()
        }
      },
      { deep: true }
    )

    // 组件挂载时初始化图表
    onMounted(() => {
      initChart()
    })

    // 组件卸载时销毁echarts实例
    onUnmounted(() => {
      if (myChart.value) {
        myChart.value.dispose()
        myChart.value = null
      }
    })

    return {
      EcharRef
    }
  }
})
</script>

<style scoped>
.line-chart-container {
  width: 100%;
  height: 100%;
  min-height: 240px;
}
</style>
