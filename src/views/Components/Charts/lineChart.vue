<template>
  <div ref="EcharRef" :id="`EcharRef-${id}`" style="width: 100%; height: 100%"></div>
</template>

<script>
import * as echarts from 'echarts'
import { onMounted, watch, nextTick } from 'vue'
export default {
  props: {
    option: Object,
    title: String,
    titlePoi: String,
    legendShow: Boolean,
    xAxisData: Array,
    yAxisName: String,
    series: Array,
    id: String,
    lineColor: Array,
    color: String,
    boxType: Number
  },
  setup(props, context) {
    const color = ['#007AFF', '#FF4D4F', '#FF9900', '#009688']
    watch(
      () => props.option.series[0].data,
      (newValue, oldValue) => {
        // console.log(newValue, oldValue)
        nextTick(() => {
          chartInit()
        })
      },
      { deep: true }
    )
    onMounted(() => {
      chartInit()
    })
    const chartInit = () => {
      const color = props.option.color
        ? props.option.color
        : ['#007AFF', '#FF4D4F', '#FF9900', '#009688']
      const lineColor = props.lineColor
      const seriesData = props.series ? props.series : props.option.series

      let newStyle = [] // 渐变数组（备用）
      if (seriesData.length > 0) {
        seriesData.forEach((e, i) => {
          let style = [
            { offset: 0, color: lineColor[0] },
            { offset: 1, color: lineColor[1] }
          ]
          newStyle.push(style)
        })
      }

      const series = []
      const minIcon =
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAJ6ADAAQAAAABAAAAJwAAAAA+NMKoAAADOElEQVRYCe1Y30tTURw/5/7Y3ebmps6pOAsxp0tJ0xBllvYkox/QS9APIrBkJlEPQb0E/QG9RA9G9GZPQfiSiFCBNsIogtIyDExImZtz3f3enbv3dI4QiOzBe7yyQfu+7Jzzvd/P93M+33PP5TsIsHmnu88rkLkDASgn83waAiDMIOXhk77ZF3BouucigGg4uRm5tSFGg/kkRnJXWEvtRt7yCCA4ygEI7iYk8XI4GvuTb2IkPxFINioj5pLyMQYgYCwUYv/EEZPxMOHF/FsoxN8iOdqqFJUrKkerAG1c8czRKsfFkqIFKvIgLcB+xRFeHFIQRAjx+5WEFpfwUn3mulp6Wy55rl3ZmfTqmRvXjziPNQx0n+3rcPU07/TTzDmaoBKj2e6oqq9YCfzaIPHOOletTidYyHh2zvdRkhIZMt6rUZHzh1bm2xo7jmJyrwkBV0Nb+1podZ6MWxvbnaFwYL2irNJms9preE4w4GU45Rt/FZfiqkirLishsCGu+01Gs43jeNZoMOl0nM4QS0TDxIfHeh47dLxOSEvJxMs3Y+PrYf9yU31rPfGrMSrlSILfgeWFzuauJo7TC0sri3OlJutWWbcn94dWV8k8KAZDtZUOx3bfbsZUyhHgzwsfvh2objjssNcd+vLz0+Jukql9hlq5dCaVTUupiLSZlrJyFvcl2hu8MOkKirHwUy2gGchyECBFRoqyVzyruXwINzhwSS8YnFiFPZXGZq3qMepN/QigbDQuTkTi4e+0BAkfwosDSB4SeP0kx/AHZTm7BvDO1YIyLCfgt/YkbkogBFBnNllOZTIp3AarNciwLFfNsqwD8/JsAZybqrILivUm7hWbMTirFhKDCSXGUg8htxULUSYaEyfU4mDVZdxD/5AY8fH4QCBIsbvcKb0+932A0AP8ZmQZBAZHT7x/nvvJPK3enumsufe1t0yr9NRXSS4CGb0ZwbigWTWoL+Fc5BQpM5hS4p5cPpo1TZVjGfA2KzMRGiL/d8ywz+31vus9rZUKmp45fE/i/yDhvnxntdpwYeJ4Z467R3zuFq3YaVtWKPfLALRrRU7Tq0TgDc+gIEsFSU7PwbRBNm9qRe4v65ES20TcePIAAAAASUVORK5CYII='
      const maxIcon =
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAJ6ADAAQAAAABAAAAJwAAAAA+NMKoAAADWElEQVRYCe2YTUwTQRTH35ud3UIVsLpFKIpQKGAMwQRi/P44eFCJAcrBEE6iifHgQY2eTDwbvXrRowcvhMTEk9FEPZjoyYuKRAVSESkIKFDanZ3xbZVGExPKuAQTecm2M7vz/vPbNy9vZxeB7GN7+wkEuEjNkNdfYZtUANcr+vru4ue2tm6BeBaFuKQQkysMBqhUWHF+jSt1kzuIlzljp1zEqZUG8+b3AmQgnncAbjHqB13H+SfAFoLjCjHpcXlw/6ytwukuzWrkViOnGwFdv9Wc040cLxGZED0izukKLJffnDJDHJRCJZW1XJNo6zKFS845Fqvfy6prmn+bNFBYaDTvOImcG7+d/8vOkuG8+bCouBoY0hbwh7GNG+toBcRC369/LThIzY0wu3RzDqKoqAJSqVGvT6BbWP3WA0Zdw34oLYuCaXLqHwJkjNl2hFVWNeb8FmlowbnJ5ACE1seyMBvscpiZGaGdGG1gyTgPyP7Xj923b54Yth0DxxFyYmKA1dTuhHBZo0wMv8qOy+NHCw6c9DxI6WAwGAQ7XCdHR/tzc2WcFKuJ7fIOMK2S7PnxsQQWFIZhavI9+bm5sYs09OA80eTYGyyvaEIvXulUKjsPrRza4Qb5buCZHPrwnPIyq88im2Lq6/QgrAtFIRDIuzJow8mpyTEMrilTE8m3WTDvR0qp6GDV0RYWrd0NGWcW1qwthpKSKjk8+BJGEi9YVXRPbvwiDZxpPfqlQDi9i4zL7zICbf9RKsPg4Ah6DdC3eW7GuQs4JJhRyaU7rC8F8M0qaJozeDPVF3etk34aBHivq+fxeFycM+O0QHWf3r4iBqhxRbZUUcWYSWAt5OilIPtqBvaZ0s3VwXz1KOpIULZiWMrROJYVUMcPR75J44KBRj0JLbnKK0BrmpuHPLifIE5IZB7mC/XLONdVbn8Rc2/gvQcjC2K/XNdrJjo6rpDYVe9JQfW2J9Lbe0dPaZm8kt3d5VNdXb590uB+cqp0WlH0fFsN7Tr3p5vKSNkzK8SRP13TOedr5ICxR5Rv0zog/7dPIh4/k+jsbPUrCr4uKyWwRHq8+gX3/+h87OjY8yke3+bXHftaSuir5EHaMm33C87XnDMt67YVCKT9gvM1cqYQ8ynLyvgF9x02iBAK0KQtLwAAAABJRU5ErkJggg=='

      seriesData.forEach((e, i) => {
        // 1. 基础公共配置（两种样式共享）
        const baseConfig = {
          symbol: 'circle', // 数据点样式
          symbolSize: 5, // 数据点大小
          showSymbol: false, // 非hover时隐藏数据点
          type: 'line', // 图表类型（折线图）
          itemStyle: {
            // 数据点样式
            color: color[i],
            borderColor: '#14B0BC',
            borderWidth: 0
          }
        }

        // 2. 根据 boxType 配置差异化样式
        let dynamicConfig = {}
        if (seriesData.length === 1) {
          // 特殊样式：boxType=1 时的配置
          dynamicConfig = {
            lineStyle: {
              // 线条样式：加粗
              normal: { width: 2 }
            },
            areaStyle: {
              // 区域渐变：高透明度
              normal: {
                color: new echarts.graphic.LinearGradient(
                  0,
                  0,
                  0,
                  1,
                  [
                    { offset: 0, color: `${lineColor[0]}` }, // 透明度80%
                    { offset: 1, color: `${lineColor[1]}` } // 透明度30%
                  ],
                  false
                )
              }
            },
            markPoint: {
              // 显示最大/最小值标记点
              symbolSize: [40, 40],
              symbolOffset: ['0', '-45%'],
              symbolRadius: 2,
              symbolOpacity: 0.4,
              data: [
                {
                  type: 'max',
                  name: '最大值',
                  symbol: `image://${maxIcon}`,
                  label: {
                    show: true,
                    align: 'center',
                    position: ['50%', '8%'],
                    fontSize: 12,
                    color: '#E45151'
                  }
                },
                {
                  type: 'min',
                  name: '最小值',
                  symbol: `image://${minIcon}`,
                  label: {
                    show: true,
                    align: 'center',
                    position: ['50%', '8%'],
                    fontSize: 12,
                    color: '#49AA19'
                  }
                }
              ]
            }
          }
        } else {
          // 普通样式：boxType!==1 时的配置
          dynamicConfig = {
            lineStyle: {
              // 线条样式：细线条
              normal: { width: 1 }
            },
            markPoint: { data: [] } // 隐藏标记点（清空数据）
          }
        }

        // 3. 合并配置并添加到 series 数组
        series.push({ ...e, ...baseConfig, ...dynamicConfig })
      })

      // 4. 初始化图表并渲染
      let myChart = echarts.init(document.getElementById(`EcharRef-${props.id}`))
      const option = {
        title: {
          text: props.title ? props.title : '',
          textStyle: { align: 'center', color: '#ddd', fontSize: 14 },
          top: 0,
          left: 20
        },
        legend: {
          show: props.legendShow ? props.legendShow : false,
          orient: 'horizontal',
          x: 'right',
          y: 'top',
          borderWidth: 0,
          itemWidth: 10,
          itemHeight: 10,
          textStyle: { color: '#ddd', fontSize: 12 }
        },
        color: ['#6CEAF9', '#FBBACB', '#4695D1'],
        grid: props.option?.grid || {
          top: '16%',
          bottom: '5%',
          left: '1%',
          right: '2%',
          containLabel: true
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'cross' },
          padding: [5, 10],
          z: 9999
        },
        xAxis: {
          type: 'category',
          data: props.xAxisData || [], // 修复空数据时的报错（原null改为空数组）
          axisLine: { lineStyle: { color: 'rgba(255,255,255,0.12)' } },
          axisLabel: { margin: 10, color: '#919299', textStyle: { fontSize: 14 } }
        },
        yAxis: {
          name: props.yAxisName,
          nameTextStyle: { overflow: 'truncate' },
          axisLabel: { formatter: '{value}', color: '#919299', interval: 0 },
          axisLine: { show: false },
          splitLine: { lineStyle: { type: 'dashed', color: '#919299', width: 1 } }
        },
        series: series
      }
      myChart.setOption(option, { notMerge: true })

      // 5. 事件监听（点击/窗口 resize）
      myChart.on('click', (params) => {
        context.emit('parentMethod', params)
      })
      window.onresize = () => {
        myChart.resize()
      }
    }
  }
}
</script>

<style></style>
