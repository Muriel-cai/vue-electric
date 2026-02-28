<template>
  <!-- 容器引用 + 空数据提示（新增容错展示） -->
  <div class="echart-container">
    <div ref="chartRef" :id="`echart-line-${id}`" class="echart-dom"></div>
    <!-- 空数据提示（默认隐藏，数据为空时显示） -->
    <div v-if="isNoData" class="empty-tip">暂无数据</div>
  </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { onMounted, onUnmounted, ref, watch, PropType } from 'vue'

// ========================== 1. 定义 Props（参数化配置，支持动态传入） ==========================
interface EchartSeriesItem extends echarts.EChartOption.SeriesLine {
  // 扩展：允许外部自定义折线样式，覆盖组件默认
  lineStyle?: echarts.EChartOption.SeriesLine['lineStyle']
  itemStyle?: echarts.EChartOption.SeriesLine['itemStyle']
  markPoint?: echarts.EChartOption.SeriesLine['markPoint']
}

interface EchartAxisStyle {
  // 坐标轴样式配置（轴线、标签、刻度）
  axisLine?: { color?: string }
  axisLabel?: { color?: string; fontSize?: number; margin?: number }
  axisTick?: { show?: boolean }
  splitLine?: { show?: boolean; color?: string } // 网格线（新增）
}

interface EchartCommonProps {
  id: string // 组件唯一标识（用于生成DOM ID）
  title?: {
    // 图表标题（支持自定义样式）
    text?: string
    textStyle?: { color?: string; fontSize?: number; align?: string }
    position?: { top?: string; left?: string }
  }
  legend?: {
    // 图例（支持完全自定义）
    show?: boolean
    orient?: 'horizontal' | 'vertical'
    position?: { x?: string; y?: string }
    textStyle?: { color?: string; fontSize?: number }
  }
  xAxis: {
    // X轴配置（data 必传，动态传入）
    data: string[] | number[] // 动态坐标轴数据（核心，必传）
    name?: string // 坐标轴名称（新增）
    style?: EchartAxisStyle // 坐标轴样式
  }
  yAxis: {
    // Y轴配置（支持多Y轴，默认单Y轴）
    data?: string[] | number[] // Y轴数据（可选，如类目轴）
    name?: string // 坐标轴名称（新增）
    style?: EchartAxisStyle // 坐标轴样式
    min?: number | string // 最小值（新增，如自适应：'dataMin'）
    max?: number | string // 最大值（新增，如自适应：'dataMax'）
  }
  series: EchartSeriesItem[] // 折线图数据（与xAxis.data一一对应）
  color?: string[] // 图表配色（优先级：series.itemStyle > color > 默认）
  grid?: {
    // 网格配置（位置、边距）
    top?: string
    bottom?: string
    left?: string
    right?: string
    containLabel?: boolean
  }
  tooltip?: {
    // 提示框配置（支持自定义）
    show?: boolean
    trigger?: 'axis' | 'item'
    formatter?: string | ((params: any) => string) // 自定义提示内容
  }
  markPoint?: boolean // 是否显示最大值/最小值标记（快捷开关）
}

// 定义Props并设置默认值（确保参数缺失时组件正常运行）
const props = defineProps<{
  chartConfig: EchartCommonProps // 统一配置入口（简化外部传参）
}>()

// 定义暴露的事件（组件与父组件通信）
const emit = defineEmits<{
  (e: 'chartClick', params: echarts.Events.MouseEventParams): void // 图表点击事件
  (e: 'chartHover', params: echarts.Events.MouseEventParams): void // 图表hover事件
  (e: 'chartInit', instance: echarts.ECharts): void // 图表初始化完成事件
}>()

// ========================== 2. 组件内部状态与初始化 ==========================
const chartRef = ref<HTMLDivElement>(null) // 图表容器引用
let chartInstance: echarts.ECharts | null = null // ECharts实例
const isNoData = ref(false) // 空数据标记（控制提示显示）

// 检查是否为空数据（容错处理）
const checkNoData = () => {
  const { xAxis, series } = props.chartConfig
  // 判定条件：X轴无数据 或 所有系列无数据
  const xAxisEmpty = !xAxis.data || xAxis.data.length === 0
  const seriesEmpty = !series || series.every((item) => !item.data || item.data.length === 0)
  isNoData.value = xAxisEmpty || seriesEmpty
}

// 初始化图表（核心方法）
const initChart = () => {
  if (!chartRef.value) return
  // 销毁已有实例（避免重复初始化）
  if (chartInstance) chartInstance.dispose()

  // 1. 创建ECharts实例
  chartInstance = echarts.init(chartRef.value)
  // 2. 检查空数据
  checkNoData()
  if (isNoData.value) return

  // 3. 构建图表配置项（参数化拼接）
  const {
    title,
    legend,
    xAxis,
    yAxis,
    series,
    color,
    grid,
    tooltip,
    markPoint = true
  } = props.chartConfig
  const chartOption: echarts.EChartOption = {
    // 标题配置（默认值+外部自定义）
    title: {
      text: title?.text || '',
      textStyle: {
        color: '#ddd',
        fontSize: 14,
        align: 'center',
        ...title?.textStyle
      },
      top: title?.position?.top || '0',
      left: title?.position?.left || '20px',
      ...title
    },
    // 图例配置（默认值+外部自定义）
    legend: {
      show: legend?.show ?? false,
      orient: legend?.orient || 'horizontal',
      x: legend?.position?.x || 'right',
      y: legend?.position?.y || 'top',
      textStyle: {
        color: '#ddd',
        fontSize: 12,
        ...legend?.textStyle
      },
      itemWidth: 10,
      itemHeight: 10,
      borderWidth: 0,
      ...legend
    },
    // 配色（优先级：series.itemStyle > 外部color > 默认）
    color: color || ['#6CEAF9', '#FBBACB', '#4695D1'],
    // 网格配置（默认值+外部自定义）
    grid: {
      top: grid?.top || '12%',
      bottom: grid?.bottom || '5%',
      left: grid?.left || '1%',
      right: grid?.right || '6%',
      containLabel: grid?.containLabel ?? true,
      ...grid
    },
    // 提示框配置（默认值+外部自定义）
    tooltip: {
      show: tooltip?.show ?? true,
      trigger: tooltip?.trigger || 'axis',
      axisPointer: { type: 'cross' },
      padding: [5, 10],
      formatter: tooltip?.formatter,
      ...tooltip
    },
    // X轴配置（完全由外部动态传入，支持样式自定义）
    xAxis: {
      type: 'category',
      data: xAxis.data, // 动态坐标轴数据（核心）
      name: xAxis.name || '',
      axisLine: {
        lineStyle: {
          color: 'rgba(255,255,255,0.12)',
          ...xAxis.style?.axisLine?.lineStyle
        },
        ...xAxis.style?.axisLine
      },
      axisLabel: {
        margin: 10,
        color: '#e2e9ff',
        fontSize: 14,
        ...xAxis.style?.axisLabel
      },
      axisTick: {
        show: xAxis.style?.axisTick?.show ?? true,
        ...xAxis.style?.axisTick
      },
      splitLine: {
        show: xAxis.style?.splitLine?.show ?? false,
        lineStyle: {
          color: 'rgba(255,255,255,0.05)',
          ...xAxis.style?.splitLine?.lineStyle
        },
        ...xAxis.style?.splitLine
      },
      ...xAxis // 外部配置覆盖默认（支持多X轴等复杂场景）
    },
    // Y轴配置（支持样式自定义、最值控制）
    yAxis: {
      type: 'value',
      name: yAxis.name || '',
      min: yAxis.min,
      max: yAxis.max,
      axisTick: {
        show: yAxis.style?.axisTick?.show ?? false,
        ...yAxis.style?.axisTick
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255,255,255,0.12)',
          ...yAxis.style?.axisLine?.lineStyle
        },
        ...yAxis.style?.axisLine
      },
      axisLabel: {
        color: '#e2e9ff',
        fontSize: 14,
        ...yAxis.style?.axisLabel
      },
      splitLine: {
        show: yAxis.style?.splitLine?.show ?? true,
        lineStyle: {
          color: 'rgba(255,255,255,0.05)',
          ...yAxis.style?.splitLine?.lineStyle
        },
        ...yAxis.style?.splitLine
      },
      ...yAxis // 外部配置覆盖默认（支持多Y轴等复杂场景）
    },
    // 系列数据（处理渐变、标记点，支持外部自定义）
    series: series.map((item, index) => {
      // 1. 生成渐变（复用原有逻辑，支持外部覆盖）
      const defaultGradient = {
        type: 'linear',
        x: 0,
        y: 1,
        x2: 0,
        y2: 0,
        colorStops: [
          { offset: 1, color: (color || ['#6CEAF9'])[index % color.length] },
          { offset: 0, color: (color || ['#6CEAF9'])[index % color.length] + '80' } // 透明叠加
        ]
      }

      // 2. 标记点配置（支持外部开关和自定义）
      const defaultMarkPoint = markPoint
        ? {
            symbol: 'rect',
            symbolSize: [80, 30],
            symbolOffset: ['0', '-80%'],
            symbolRadius: 2,
            symbolOpacity: 0.4,
            data: [
              {
                type: 'max',
                name: '最大值',
                label: { show: true, formatter: 'Max：{c}', fontSize: 12, color: '#fff' }
              },
              {
                type: 'min',
                name: '最小值',
                label: { show: true, formatter: 'Min：{c}', fontSize: 12, color: '#fff' }
              }
            ]
          }
        : undefined

      // 3. 拼接系列配置（外部配置优先级最高）
      return {
        type: 'line', // 默认折线图，支持外部覆盖为'scatter'等
        lineStyle: { width: 1, ...item.lineStyle },
        itemStyle: { color: defaultGradient, ...item.itemStyle },
        markPoint: item.markPoint || defaultMarkPoint,
        ...item, // 外部系列配置覆盖所有默认
        data: item.data || [] // 确保数据与xAxis.data一一对应
      }
    })
  }

  // 4. 渲染图表
  chartInstance.setOption(chartOption)
  // 5. 触发初始化完成事件（给父组件传递实例）
  emit('chartInit', chartInstance)

  // 6. 绑定事件（点击、hover）
  chartInstance.on('click', (params) => emit('chartClick', params))
  chartInstance.on('mouseover', (params) => emit('chartHover', params))

  // 7. 窗口resize自适应
  const handleResize = () => chartInstance?.resize()
  window.addEventListener('resize', handleResize)
  // 组件卸载时移除监听
  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    chartInstance?.dispose()
  })
}

// ========================== 3. 生命周期与监听 ==========================
// 组件挂载时初始化图表
onMounted(() => {
  initChart()
})

// 监听配置变化（动态更新图表，如数据刷新、样式修改）
watch(
  () => props.chartConfig,
  (newConfig) => {
    initChart() // 配置变化时重新初始化（简单高效，复杂场景可改用setOption增量更新）
  },
  { deep: true } // 深度监听对象内部变化
)
</script>

<style scoped>
.echart-container {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 300px; /* 最小高度，避免容器塌陷 */
}

.echart-dom {
  width: 100%;
  height: 100%;
}

.empty-tip {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #999;
  font-size: 14px;
  text-align: center;
}
</style>
