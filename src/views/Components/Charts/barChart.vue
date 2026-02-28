<template>
  <div ref="EcharRef" :id="`EcharRef-${id}`" style="width: 100%; height: 100%"></div>
</template>
// const barColor = [ // ['rgba(0,186,138,1)', 'rgba(0,186,138,0.1)'], // ['rgba(192,67,69,1)',
'rgba(192,67,69,0.1)'] // ]
<script>
import * as echarts from 'echarts'
import { watch, onMounted, nextTick } from 'vue'
export default {
  props: {
    option: Object,
    title: String,
    titlePoi: String,
    chartData: Array,
    xAxisData: Array,
    yAxisName: String,
    seriesData: Array,
    id: String,
    barColor: Array, // 柱体渐变色
    color: Array, // 颜色
    position: Object
  },
  // const barColor = [
  //   ['rgba(0,186,138,1)', 'rgba(0,186,138,0.1)'], // 绿色
  //   ['rgba(192,67,69,1)', 'rgba(192,67,69,0.1)'] // 红色
  // ]

  setup(props, context) {
    watch(
      () => props.option,
      () => {
        nextTick(() => {
          chartInit()
        })
      },
      // {
      //   immediate: true
      // },
      { deep: true }
    )
    onMounted(() => {
      chartInit()
    })
    const chartInit = () => {
      const color = props.color
      const barColor = props.barColor
      const seriesData = props.option.series
      let newStyle = [] //生成渐变数组
      const minIcon =
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAJ6ADAAQAAAABAAAAJwAAAAA+NMKoAAADOElEQVRYCe1Y30tTURw/5/7Y3ebmps6pOAsxp0tJ0xBllvYkox/QS9APIrBkJlEPQb0E/QG9RA9G9GZPQfiSiFCBNsIogtIyDExImZtz3f3enbv3dI4QiOzBe7yyQfu+7Jzzvd/P93M+33PP5TsIsHmnu88rkLkDASgn83waAiDMIOXhk77ZF3BouucigGg4uRm5tSFGg/kkRnJXWEvtRt7yCCA4ygEI7iYk8XI4GvuTb2IkPxFINioj5pLyMQYgYCwUYv/EEZPxMOHF/FsoxN8iOdqqFJUrKkerAG1c8czRKsfFkqIFKvIgLcB+xRFeHFIQRAjx+5WEFpfwUn3mulp6Wy55rl3ZmfTqmRvXjziPNQx0n+3rcPU07/TTzDmaoBKj2e6oqq9YCfzaIPHOOletTidYyHh2zvdRkhIZMt6rUZHzh1bm2xo7jmJyrwkBV0Nb+1podZ6MWxvbnaFwYL2irNJms9preE4w4GU45Rt/FZfiqkirLishsCGu+01Gs43jeNZoMOl0nM4QS0TDxIfHeh47dLxOSEvJxMs3Y+PrYf9yU31rPfGrMSrlSILfgeWFzuauJo7TC0sri3OlJutWWbcn94dWV8k8KAZDtZUOx3bfbsZUyhHgzwsfvh2objjssNcd+vLz0+Jukql9hlq5dCaVTUupiLSZlrJyFvcl2hu8MOkKirHwUy2gGchyECBFRoqyVzyruXwINzhwSS8YnFiFPZXGZq3qMepN/QigbDQuTkTi4e+0BAkfwosDSB4SeP0kx/AHZTm7BvDO1YIyLCfgt/YkbkogBFBnNllOZTIp3AarNciwLFfNsqwD8/JsAZybqrILivUm7hWbMTirFhKDCSXGUg8htxULUSYaEyfU4mDVZdxD/5AY8fH4QCBIsbvcKb0+932A0AP8ZmQZBAZHT7x/nvvJPK3enumsufe1t0yr9NRXSS4CGb0ZwbigWTWoL+Fc5BQpM5hS4p5cPpo1TZVjGfA2KzMRGiL/d8ywz+31vus9rZUKmp45fE/i/yDhvnxntdpwYeJ4Z467R3zuFq3YaVtWKPfLALRrRU7Tq0TgDc+gIEsFSU7PwbRBNm9qRe4v65ES20TcePIAAAAASUVORK5CYII='
      const maxIcon =
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAJ6ADAAQAAAABAAAAJwAAAAA+NMKoAAADWElEQVRYCe2YTUwTQRTH35ud3UIVsLpFKIpQKGAMwQRi/P44eFCJAcrBEE6iifHgQY2eTDwbvXrRowcvhMTEk9FEPZjoyYuKRAVSESkIKFDanZ3xbZVGExPKuAQTecm2M7vz/vPbNy9vZxeB7GN7+wkEuEjNkNdfYZtUANcr+vru4ue2tm6BeBaFuKQQkysMBqhUWHF+jSt1kzuIlzljp1zEqZUG8+b3AmQgnncAbjHqB13H+SfAFoLjCjHpcXlw/6ytwukuzWrkViOnGwFdv9Wc040cLxGZED0izukKLJffnDJDHJRCJZW1XJNo6zKFS845Fqvfy6prmn+bNFBYaDTvOImcG7+d/8vOkuG8+bCouBoY0hbwh7GNG+toBcRC369/LThIzY0wu3RzDqKoqAJSqVGvT6BbWP3WA0Zdw34oLYuCaXLqHwJkjNl2hFVWNeb8FmlowbnJ5ACE1seyMBvscpiZGaGdGG1gyTgPyP7Xj923b54Yth0DxxFyYmKA1dTuhHBZo0wMv8qOy+NHCw6c9DxI6WAwGAQ7XCdHR/tzc2WcFKuJ7fIOMK2S7PnxsQQWFIZhavI9+bm5sYs09OA80eTYGyyvaEIvXulUKjsPrRza4Qb5buCZHPrwnPIyq88im2Lq6/QgrAtFIRDIuzJow8mpyTEMrilTE8m3WTDvR0qp6GDV0RYWrd0NGWcW1qwthpKSKjk8+BJGEi9YVXRPbvwiDZxpPfqlQDi9i4zL7zICbf9RKsPg4Ah6DdC3eW7GuQs4JJhRyaU7rC8F8M0qaJozeDPVF3etk34aBHivq+fxeFycM+O0QHWf3r4iBqhxRbZUUcWYSWAt5OilIPtqBvaZ0s3VwXz1KOpIULZiWMrROJYVUMcPR75J44KBRj0JLbnKK0BrmpuHPLifIE5IZB7mC/XLONdVbn8Rc2/gvQcjC2K/XNdrJjo6rpDYVe9JQfW2J9Lbe0dPaZm8kt3d5VNdXb590uB+cqp0WlH0fFsN7Tr3p5vKSNkzK8SRP13TOedr5ICxR5Rv0zog/7dPIh4/k+jsbPUrCr4uKyWwRHq8+gX3/+h87OjY8yke3+bXHftaSuir5EHaMm33C87XnDMt67YVCKT9gvM1cqYQ8ynLyvgF9x02iBAK0KQtLwAAAABJRU5ErkJggg=='

      const series = []
      seriesData.forEach((e, i) => {
        console.log(e, i, '==e, i', barColor)

        e['type'] = 'bar'
        e['barWidth'] = e.barWidth ? e.barWidth : '50%'
        let style = [
          { offset: 0, color: barColor[0] }, // 0%柱图渐变色
          { offset: 1, color: barColor[1] } // 100%柱图渐变色
        ]
        newStyle.push(style)
        // console.log(newStyle, '===newStyle')
        let itemStyle = {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, newStyle[i])
        }
        let markPoint = {
          symbolSize: [40, 40],
          symbolOffset: ['0', '-45%'],
          symbolRadius: 2,
          symbolOpacity: 0.4,
          data: [
            {
              type: 'max',
              name: '最大值',
              symbol: 'image://' + maxIcon,
              label: {
                show: true,
                align: 'center',
                position: ['50%', '8%'],
                // distance: [20, 30],
                fontSize: 12,
                color: '#E45151'
              }
            },
            {
              type: 'min',
              name: '最小值',
              symbol: 'image://' + minIcon,
              label: {
                show: true,
                align: 'center',
                position: ['50%', '8%'],
                // distance: [20, 30],
                fontSize: 12,
                color: '#49AA19'
              }
            }
          ]
        }
        series.push({ ...e, ...itemStyle, markPoint })
        console.log(series, '==series')
      })
      //需要获取到element,所以是onMounted的Hook
      let myChart = echarts.init(document.getElementById(`EcharRef-${props.id}`))
      // 绘制图表
      const option = {
        title: {
          text: props.title ? props.title : '',
          textStyle: {
            align: 'center',
            color: '#ddd',
            fontSize: 16
          },
          top: 0,
          left: 20
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          },
          backgroundColor: 'rgba(0,12,13,.5)', // 修改背景颜色
          borderColor: '#70F1FF', // 修改边框颜色
          textStyle: {
            color: '#fff'
          }
        },
        legend: {
          data: []
        },
        color: ['#6CEAF9', '#2240E8', '#FBBACB', '#4695D1'],
        grid: {
          top: props.position && props.position.top ? props.position.top : '16%',
          bottom: props.position && props.position.bottom ? props.position.bottom : '5%',
          left: props.position && props.position.left ? props.position.left : '1%',
          right: props.position && props.position.right ? props.position.right : '2%',
          containLabel: true
        },
        xAxis: {
          data: props.xAxisData ? props.xAxisData : '',
          type: 'category',
          axisLine: {
            lineStyle: {
              color: 'rgba(255,255,255,0.12)'
            }
          },
          axisLabel: {
            margin: 10,
            color: '#e2e9ff',
            textStyle: {
              fontSize: 14
            }
          }
        },
        yAxis: {
          name: props.yAxisName,
          axisLabel: {
            formatter: '{value}',
            color: '#e2e9ff',
            interval: 0
          },
          axisLine: {
            show: false
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(255,255,255,0.12)'
            }
          }
        },
        series: series
      }
      myChart.setOption(option, { notMerge: true })
      myChart.on('click', function (params) {
        context.emit('parentMethod', params)
      })
      window.onresize = function () {
        //自适应大小
        myChart.resize()
      }
    }
  }
}
</script>

<style></style>
