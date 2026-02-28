<template>
  <div ref="EcharRef" :id="`EcharRef-${id}`" class="" style="width: 100%; height: 100%"></div>
</template>

<script>
import * as echarts from 'echarts'
import { onMounted, onUnmounted, watch, ref } from 'vue'

export default {
  name: 'PieChart',
  props: {
    option: {
      type: Object,
      default: () => ({})
    },
    title: String,
    titlePoi: String,
    legend: Object,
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
      validator: (value) => value.trim() !== ''
    },
    color: Array,
    position: Object,
    // 新增配置项
    radius: {
      type: Array,
      default: () => ['50%', '50%']
    },
    isDonut: {
      type: Boolean,
      default: true
    }
  },
  setup(props, context) {
    const EcharRef = ref(null)
    let myChart = null
    let resizeHandler = null

    // 初始化图表
    const initChart = () => {
      // 销毁已有实例
      if (myChart) {
        myChart.dispose()
      }

      // 获取DOM元素
      const chartDom = EcharRef.value || document.getElementById(`EcharRef-${props.id}`)
      if (!chartDom) {
        console.error('未找到图表容器元素')
        return
      }

      // 初始化图表实例
      myChart = echarts.init(chartDom)

      // 处理系列数据
      const series = props.option.series?.length
        ? handleSeriesData(props.option.series)
        : handleSeriesData(props.series)

      // 构建配置项
      const chartOption = {
        title: {
          text: props.title || props.option.title?.text || '',
          subtext: props.titlePoi || props.option.title?.subtext || '',
          textStyle: {
            align: 'center',
            color: '#ddd',
            fontSize: 14,
            ...props.option.title?.textStyle
          },
          top: props.option.title?.top || 0,
          left: props.option.title?.left || 20,
          ...props.option.title
        },
        legend: props.option.legend
          ? props.option.legend
          : {
              show: props.legendShow || false,
              type: 'scroll',
              orient: props.legend?.orient || 'horizontal',
              x: props.legend?.x || 'right',
              y: props.legend?.y || 'top',
              borderWidth: 0,
              itemWidth: 10,
              itemHeight: 10,
              textStyle: {
                color: '#fff',
                fontSize: 12,
                ...props.legend?.textStyle
              },
              formatter: (params) => {
                const total = series[0].data.reduce((sum, item) => sum + (item.value || 0), 0)
                const percent = total ? ((params.value / total) * 100).toFixed(1) : 0
                return `${params.name}: ${params.value} (${percent}%)`
              }
            },
        color: props.color ||
          props.option.color || [
            '#5470c6',
            '#91cc75',
            '#fac858',
            '#ee6666',
            '#73c0de',
            '#3ba272',
            '#fc8452',
            '#9a60b4'
          ],
        grid: props.option.grid || {
          top: '12%',
          bottom: '5%',
          left: '1%',
          right: '6%',
          containLabel: true
        },
        tooltip: {
          trigger: 'item',
          padding: [5, 10],
          formatter: (params) => {
            const total = series[0].data.reduce((sum, item) => sum + (item.value || 0), 0)
            const percent = total ? ((params.value / total) * 100).toFixed(1) : 0
            return `${params.name}: ${params.value} (${percent}%)`
          },
          ...props.option.tooltip
        },
        series: series
      }

      // 设置图表配置
      myChart.setOption(chartOption)

      // 绑定点击事件
      myChart.off('click')
      myChart.on('click', (params) => {
        context.emit('chartClick', params)
        context.emit('parentMethod', params) // 保持向后兼容
      })
    }

    // 处理系列数据
    const handleSeriesData = (data) => {
      return data.map((item, index) => ({
        type: 'pie',
        radius: props.isDonut ? props.radius : ['0%', props.radius[1]],
        center: props.position?.center || ['30%', '45%'],
        avoidLabelOverlap: false,
        itemStyle: {
          ...item.itemStyle
        },
        label: {
          show: false,
          position: 'center',
          ...item.label
        },
        labelLine: {
          show: false,
          ...item.labelLine
        },
        ...item
      }))
    }

    // 监听数据变化
    watch(
      [() => props.option, () => props.chartData, () => props.series, () => props.color],
      () => {
        if (myChart) {
          initChart()
        }
      },
      { deep: true }
    )

    // 初始化
    onMounted(() => {
      initChart()

      // 处理窗口大小变化
      resizeHandler = () => {
        if (myChart) {
          myChart.resize()
        }
      }
      window.addEventListener('resize', resizeHandler)
    })

    // 组件卸载时清理
    onUnmounted(() => {
      if (myChart) {
        myChart.dispose()
        myChart = null
      }
      if (resizeHandler) {
        window.removeEventListener('resize', resizeHandler)
      }
    })

    return {
      EcharRef
    }
  }
}
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
  min-height: 300px; /* 设置最小高度，避免容器高度为0 */
}
</style>
