<template>
  <div ref="EcharRef" :id="`EcharRef-${id}`" style="width: 100%; height: 100%"></div>
</template>
<script>
import * as echarts from 'echarts'
import { onMounted, watch, ref } from 'vue' // 新增 ref 和 watch

export default {
  props: {
    title: String,
    titlePoi: String,
    chartData: Array,
    xAxisData: Array,
    yAxisData: Object,
    seriesData: Array,
    id: String,
    barColor: Array,
    color: Array,
    position: Object
  },
  setup(props, context) {
    const myChart = ref(null) // 存储 ECharts 实例，方便复用
    const EcharRef = ref(null) // 替代 getElementById，更可靠

    // 抽离图表初始化/更新逻辑为独立函数
    const renderChart = () => {
      if (!myChart.value) {
        // 初始化实例（优先用 ref 获取 DOM，避免 id 冲突）
        myChart.value = echarts.init(
          EcharRef.value || document.getElementById(`EcharRef-${props.id}`)
        )
      }
      const color = props.color
      const barColor = props.barColor
      const seriesData = props.seriesData
      let newStyle = []
      const series = []

      // 原逻辑：处理 series 数据
      if (seriesData && seriesData.length) {
        // 新增：空数据判断
        seriesData.forEach((e, i) => {
          e['type'] = 'bar'
          e['barWidth'] = e.barWidth ? e.barWidth : '50%'
          let style = [
            { offset: 0, color: barColor?.[i]?.[0] || '#6CEAF9' }, // 新增：容错
            { offset: 1, color: barColor?.[i]?.[1] || 'rgba(108,234,249,0.1)' }
          ]
          newStyle.push(style)
          let itemStyle = {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, newStyle[i])
          }
          let markPoint = {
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
                  formatter: [' {a|Max：{c}}'].join(''),
                  align: 'center',
                  distance: [0, 10],
                  fontSize: 12,
                  rich: {
                    b: {
                      position: 'absolute ',
                      width: 1,
                      height: 10,
                      bottom: -10,
                      borderWidth: 1,
                      borderColor: '#234e6c',
                      borderType: 'dashed ',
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
                  formatter: [' {a|Min：{c}}'].join(''),
                  align: 'center',
                  distance: [0, -60],
                  fontSize: 12,
                  rich: {}
                }
              }
            ]
          }
          series.push({ ...e, ...itemStyle, markPoint })
        })
      }

      // 图表配置项
      const option = {
        title: {
          text: props.title || '',
          textStyle: { align: 'center', color: '#ddd', fontSize: 16 },
          top: 0,
          left: 20
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' },
          backgroundColor: 'rgba(0,12,13,.5)',
          borderColor: '#70F1FF',
          textStyle: { color: '#fff' }
        },
        legend: { data: [] },
        color: ['#6CEAF9', '#2240E8', '#FBBACB', '#4695D1'],
        grid: {
          top: props.position?.top || '12%',
          bottom: props.position?.bottom || '5%',
          left: props.position?.left || '1%',
          right: props.position?.right || '6%',
          containLabel: true
        },
        xAxis: {
          data: props.xAxisData || [], // 空数据时赋值空数组，避免报错
          type: 'category',
          axisLine: { lineStyle: { color: 'rgba(255,255,255,0.12)' } },
          axisLabel: { margin: 10, color: '#e2e9ff', textStyle: { fontSize: 14 } }
        },
        yAxis: {
          name: props.yAxisData.name || '',
          axisLabel: { formatter: '{value}', color: '#e2e9ff' },
          axisLine: { show: false },
          splitLine: { lineStyle: { color: 'rgba(255,255,255,0.12)' } }
        },
        series: series
      }

      // 重绘图表（关键：setOption 时加 true 强制更新）
      myChart.value.setOption(option, true)

      // 自适应和点击事件
      window.onresize = () => myChart.value?.resize()
      myChart.value.on('click', (params) => context.emit('parentMethod', params))
    }

    // 1. 挂载时初始化
    onMounted(() => {
      renderChart()
    })

    // 2. 监听所有动态 props 变化，触发重绘
    watch(
      [() => props.xAxisData, () => props.seriesData, () => props.barColor, () => props.title],
      () => {
        renderChart() // 数据变化时重新渲染
      },
      { deep: true } // 深度监听数组/对象变化
    )

    return { EcharRef } // 暴露 ref 给模板
  }
}
</script>
