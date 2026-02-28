<template>
  <div ref="EcharRef" :id="`EcharRef-${id}`" style="width: 100%; height: 100%"></div>
</template>
// const barColor = [ // ['rgba(0,186,138,1)', 'rgba(0,186,138,0.1)'], // ['rgba(192,67,69,1)',
'rgba(192,67,69,0.1)'] // ]
<script>
import * as echarts from 'echarts'
import { onMounted } from 'vue'
export default {
  props: {
    title: String,
    titlePoi: String,
    chartData: Array,
    xAxisData: Array,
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
    onMounted(() => {
      const color = props.color
      const barColor = props.barColor
      const seriesData = props.seriesData
      let newStyle = [] //生成渐变数组

      const series = []
      // seriesData.forEach((e, i) => {
      //   console.log(e, i, '==e, i', barColor)
      //   e['type'] = 'bar'
      //   e['barWidth'] = e.barWidth ? e.barWidth : '50%'
      //   let style = [
      //     { offset: 0, color: barColor[i][0] }, // 0%柱图渐变色
      //     { offset: 1, color: barColor[i][1] } // 100%柱图渐变色
      //   ]
      //   newStyle.push(style)
      //   let itemStyle = {
      //     color: new echarts.graphic.LinearGradient(0, 0, 0, 1, newStyle[i])
      //   }

      //   series.push({ ...e, ...itemStyle })
      //   console.log(series, '==series')
      // })
      //需要获取到element,所以是onMounted的Hook
      let myChart = echarts.init(document.getElementById(`EcharRef-${props.id}`))
      // 绘制图表
      const option =
        //   title: {
        //     text: props.title ? props.title : '',
        //     textStyle: {
        //       align: 'center',
        //       color: '#ddd',
        //       fontSize: 16
        //     },
        //     top: 0,
        //     left: 20
        //   },
        //   tooltip: {
        //     trigger: 'axis',
        //     axisPointer: {
        //       type: 'shadow'
        //     },
        //     backgroundColor: 'rgba(0,12,13,.5)', // 修改背景颜色
        //     borderColor: '#70F1FF', // 修改边框颜色
        //     textStyle: {
        //       color: '#fff'
        //     }
        //   },
        //   legend: {
        //     data: []
        //   },
        //   color: ['#6CEAF9', '#2240E8', '#FBBACB', '#4695D1'],
        //   grid: {
        //     top: props.position.top ? props.position.top : '12%',
        //     bottom: props.position.bottom ? props.position.bottom : '5%',
        //     left: props.position.left ? props.position.left : '1%',
        //     right: props.position.right ? props.position.right : '6%',
        //     containLabel: true
        //   },
        //   xAxis: {
        //     data: props.xAxisData ? props.xAxisData : '',
        //     type: 'category',
        //     axisLine: {
        //       lineStyle: {
        //         color: 'rgba(255,255,255,0.12)'
        //       }
        //     },
        //     axisLabel: {
        //       margin: 10,
        //       color: '#e2e9ff',
        //       textStyle: {
        //         fontSize: 14
        //       }
        //     }
        //   },
        //   yAxis: {
        //     axisLabel: {
        //       formatter: '{value}',
        //       color: '#e2e9ff'
        //     },
        //     axisLine: {
        //       show: false
        //     },
        //     splitLine: {
        //       lineStyle: {
        //         color: 'rgba(255,255,255,0.12)'
        //       }
        //     }
        //   },
        //   series: series
        // }

        {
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
          color: [
            'rgba(16,122,72,0.5)',
            'rgba(186,127,71,0.5)',
            'rgba(14,61,115,0.5)',
            'rgba(16,122,72,0.5)',
            'rgba(186,127,71,0.5)'
          ],
          series: [
            {
              name: '用电时段',
              type: 'pie',
              radius: [0, '85%'],
              hoverAnimation: false,
              label: { show: false },
              labelLine: {
                normal: {
                  show: false
                }
              },
              data: [
                {
                  value: 10,
                  name: '尖时用电'
                },
                {
                  value: 20,
                  name: '峰时用电'
                },
                {
                  value: 10,
                  name: '平时用电'
                },
                {
                  value: 15,
                  name: '尖时用电'
                },
                {
                  value: 5,
                  name: '峰时用电'
                }
              ]
            },

            {
              // 彩色部分
              type: 'gauge',
              name: '小时',
              radius: '82%',
              min: 0,
              max: 24,
              splitNumber: 24,
              startAngle: 90,
              endAngle: -269.9999,
              pointer: {
                show: false,
                width: 7,
                color: 'auto'
              },
              axisLine: {
                show: true,
                lineStyle: {
                  width: 5,
                  color: [
                    [0.3, 'transparent'],
                    [0.7, 'transparent'],
                    [1, 'transparent']
                  ],
                  borderColor: 'transparent',
                  borderWidth: '1'
                }
              },
              axisLabel: {
                show: true,
                distance: 25,
                formatter: function (t) {
                  return t ? t : ''
                },
                fontSize: 12,
                color: '#fff'
              }, //刻度标签。
              axisTick: {
                show: true,
                splitNumber: 5,
                lineStyle: {
                  color: '#fff',
                  width: 1
                }
              }, //刻度样式
              splitLine: {
                show: true,
                length: '-6%',
                lineStyle: {
                  color: '#fff',
                  width: 2,
                  shadowColor: 'rgba(0,138,255,0.8)',
                  shadowBlur: 20,
                  shadowOffsetX: 3,
                  shadowOffsetY: 3
                }
              },
              detail: {
                show: false
              },
              title: {
                show: false
              }
            },
            {
              type: 'pie',
              radius: ['78%', '85%'],
              hoverAnimation: false,
              label: {
                show: false,
                position: 'center'
              },
              emphasis: {
                label: {
                  show: false,
                  fontSize: 40,
                  fontWeight: 'bold'
                }
              },
              labelLine: {
                show: true
              },
              data: [
                {
                  value: 10,
                  name: '尖时用电'
                },
                {
                  value: 20,
                  name: '峰时用电'
                },
                {
                  value: 10,
                  name: '平时用电'
                },
                {
                  value: 15,
                  name: '尖时用电'
                },
                {
                  value: 5,
                  name: '峰时用电'
                }
              ]
            }
          ]
        }

      myChart.setOption(option)
      myChart.on('click', function (params) {
        context.emit('parentMethod', params)
      })
      window.onresize = function () {
        //自适应大小
        myChart.resize()
      }
    })
  }
}
</script>

<style></style>
