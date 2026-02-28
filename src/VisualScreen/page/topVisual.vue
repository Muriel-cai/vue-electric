<template>
  <div class="conTop">
    <div class="conTop-item">
      <div class="conTop-item-title">
        <p>用电量</p>
      </div>
      <p class="card-unit">单位(kW·h)</p>
      <div class="conTop-item-right-content">
        <div class="right-content-item">
          <p class="text-[var(--el-color-primary)] text-24px font-bold">{{ totalNum }}</p>
          <p class="text-14px">总用电量</p>
        </div>
        <div class="">
          <p class="text-14px mr-8px numBox mb-15px">
            <span class="text-[var(--el-color-white)]">去年</span>
            <span class="text-[var(--el-color-primary)] text-20px font-bold">{{
              lastYearNum
            }}</span>
          </p>
          <p class="text-14px mr-8px numBox">
            <span class="text-[var(--el-color-white)]">本年</span>
            <span class="text-[var(--el-color-primary)] text-20px font-bold">{{
              currentYearNum
            }}</span>
          </p>
        </div>
        <div class="">
          <p class="text-14px mr-8px numBox mb-15px">
            <span class="text-[var(--el-color-white)]">上月</span>
            <span class="text-[var(--el-color-primary)] text-20px font-bold">{{
              lastMonthNum
            }}</span>
          </p>
          <p class="text-14px mr-8px numBox">
            <span class="text-[var(--el-color-white)]">本月</span>
            <span class="text-[var(--el-color-primary)] text-20px font-bold">{{
              currentMonthNum
            }}</span>
          </p>
        </div>
      </div>
    </div>

    <div class="conTop-center">
      <div v-for="item in processList" :key="item" class="conTop-center-item">
        <div class="conTop-center-item-img">
          <img :src="item.img" />
        </div>
        <div class="conTop-center-item-text">
          <div class="text-[var(--el-color-white)] text-14px font-bold">{{ item.name }}</div>
          <div class="text-[var(--el-color-primary)] text-22px font-bold">{{ item.num }}</div>
        </div>
      </div>
    </div>
    <div class="conTop-item">
      <div class="conTop-item-title">
        <p>维护工单</p>
      </div>
      <div class="conTop-item-content">
        <div class="flex items-center justify-center height-100%">
          <div class="mr-5px">
            <img
              src="@/assets/imgs/fullScreen/total.png"
              class="w-[calc(var(--logo-height)+30px)] h-[calc(var(--logo-height)+40px)]"
            />
          </div>
          <div>
            <p class="text-[var(--el-color-primary)] text-28px mr-8px font-bold">
              {{ workOrderNum }}
            </p>
            <p class="text-14px mr-8px">总数</p>
          </div>
        </div>
        <div class="process-container">
          <p class="text-14px mr-8px process unProcess flex items-center">
            <span class="text-[var(--el-color-white)]">未处理</span>
            <span class="text-[var(--el-color-primary)] text-20px font-bold">
              {{ unProcessNum }}
            </span>
          </p>
          <p class="text-14px mr-8px hasProcess process">
            <span class="text-[var(--el-color-white)]">已处理</span>
            <span class="text-[var(--el-color-primary)] text-20px font-bold">
              {{ hasProcessNum }}
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref, computed, reactive } from 'vue'
import { ElTreeSelect, ElRow, ElCol } from 'element-plus'
// import { useAppStore } from '@/store/modules/app'
import {
  getOrderStatisticsApi,
  getProjectDeviceCountApi,
  getPowerStatinfoApi
} from '@/api/bigscreen'
import { formatTime } from '@/utils'
const workOrderNum = ref(1000)
const unProcessNum = ref(100)
const hasProcessNum = ref(20)
const totalNum = ref(10000)
const lastYearNum = ref(9000)
const currentYearNum = ref(1000)
const lastMonthNum = ref(800)
const currentMonthNum = ref(200)
const processList = reactive([
  {
    img: new URL('@/assets/imgs/fullScreen/projectNum.png', import.meta.url).href,
    name: '项目数',
    num: '10011'
  },
  {
    img: new URL('@/assets/imgs/fullScreen/deviceNum.png', import.meta.url).href,
    name: '设备数',
    num: '21'
  },
  {
    img: new URL('@/assets/imgs/fullScreen/online.png', import.meta.url).href,
    name: '在线设备数',
    num: '4444'
  },
  {
    img: new URL('@/assets/imgs/fullScreen/unLine.png', import.meta.url).href,
    name: '离线设备数',
    num: '4574'
  },
  {
    img: new URL('@/assets/imgs/fullScreen/line.png', import.meta.url).href,
    name: '线路总数',
    num: '4455'
  },
  {
    img: new URL('@/assets/imgs/fullScreen/alarmNum.png', import.meta.url).href,
    name: '告警数',
    num: '577'
  },
  {
    img: new URL('@/assets/imgs/fullScreen/hasprocess.png', import.meta.url).href,
    name: '告警已处理',
    num: '421'
  },
  {
    img: new URL('@/assets/imgs/fullScreen/unprocess.png', import.meta.url).href,
    name: '告警未处理',
    num: '124'
  }
])
onMounted(() => {
  getOrderInfo()
  getDeviceCountTree()
  getPowerStatinfo()
})
const getOrderInfo = async () => {
  let year = new Date().getFullYear()
  await getOrderStatisticsApi({ year: year }).then((res) => {
    console.log('res', res.data)
    totalNum.value = res.data.total / 1000
    unProcessNum.value = res.data.unhandled
    hasProcessNum.value = res.data.handled
  })
}
/*获取项目组信息*/
const getDeviceCountTree = async () => {
  let year = new Date().getFullYear()
  let data = {
    start_time: year + '-01-01 00:00:00',
    end_time: formatTime(new Date(), 'yyyy-MM-dd 23:59:59')
  }
  await getProjectDeviceCountApi(data).then((res) => {
    console.log('res', res.data, processList[0].num)
    processList[0].num = res.data.project_count
    processList[1].num = res.data.box_count
    processList[2].num = res.data.online_count
    processList[3].num = res.data.offline_count
    processList[4].num = res.data.line_count
    processList[5].num = res.data.alarm_count
    processList[6].num = res.data.alarm_handle_count
    processList[7].num = res.data.alarm_unhandle_count
  })
}
const getPowerStatinfo = async () => {
  await getPowerStatinfoApi().then((res) => {
    console.log('res', res.data)
    totalNum.value = res.data.total
    lastYearNum.value = res.data.last_year
    currentYearNum.value = res.data.current_year
    lastMonthNum.value = res.data.last_month
    currentMonthNum.value = res.data.current_month
  })
}
// const handleProClick = (node) => {}
</script>

<style lang="less" scoped>
@designWidth: 1920;
@designHeight: 1080;
.px2vw(@prop, @px) {
  @{prop}: (@px / @designWidth) * 100vw;
}
.px2vh(@prop, @px) {
  @{prop}: (@px / @designHeight) * 100vh;
}
.conTop {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  grid-gap: 2vh;
  &-item {
    width: 100%;
    height: 100%;
    &-title {
      width: 100%;
      /* height: 3.7vh; */
      .px2vh(height, 40);
      background: url('@/assets/imgs/fullScreen/title_bg2.png') no-repeat left center;
      background-size: contain;
      /* padding-left: 5vh; */
      .px2vw(padding-left, 55);
      p {
        font-size: clamp(1.04166667vw, 1.85185185vh, calc(var(--ScreenScale) * 22px));
        line-height: 3.7vh;
        color: #fff;
        font-family: 'VisualTitleFont';
      }
    }
    &-content {
      width: 100%;
      /* height: calc(100% - 40px); */
      display: grid;
      grid-template-columns: 2fr 3fr;
      grid-gap: 20px;
      align-items: center;
    }
    &-right-content {
      width: 100%;
      /* height: calc(100% - 70px); */
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      grid-gap: 0.93vh;
      align-items: center;
    }
  }
  &-center {
    width: 100%;
    height: 100%;
  }
}
.process {
  height: 307vh;
  /* .px2vh(height, 40); */
  margin: 0.93vh 0;
  padding-left: 5vh;
  /* .px2vw(padding-left, 60); */
  line-height: 3.7vh;
  span {
    display: inline-block;
    /* .px2vw(margin-bottom, 55); */
  }
}
.process-container {
  display: flex;
  flex-direction: column; /* 子元素垂直排列（因两个p是上下分布） */
  align-items: center; /* 核心：子元素（p标签）水平居中 */
  justify-content: center; /* 可选：垂直方向居中（若父容器有固定高度） */
  width: 100%; /* 占满父级宽度，确保水平居中生效 */
  height: 100%; /* 继承父容器高度（conTop-item-content 的剩余高度），配合垂直居中 */
  .process {
    margin-right: 0 !important; /* 覆盖原mr-8px，避免水平偏移 */
    /* 保留原有样式，只修改margin */
    height: 3.7vh;
    /* .px2vh(height, 40); */
    margin: 0.93vh 0; /* 上下留间距，替代原mr-8px的间距效果 */
    padding-left: 5vh;
    /* .px2vw(padding-left, 60); */
    line-height: 3.7vh;
    span {
      display: inline-block;
      /* .px2vw(margin-bottom, 55); */
    }
  }
}
.unProcess {
  background: url('@/assets/imgs/fullScreen/unProcessed.png') no-repeat left center;
  background-size: contain;
}
.hasProcess {
  background: url('@/assets/imgs/fullScreen/hasProcess1.png') no-repeat left center;
  background-size: contain;
}
.right-content-item {
  width: 100%;
  height: fit-content;
  padding-bottom: 3.7vh;
  /* .px2vh(padding-bottom, 40); */
  background: url('@/assets/imgs/fullScreen/ring1.png') no-repeat bottom center;
  background-size: contain;
  text-align: center;
}
.card-unit {
  font-size: clamp(0.83333333vw, 1.22vh, calc(var(--ScreenScale) * 12px));
  line-height: 2.78vh;
  color: #909399;
  text-align: right;
}
.numBox {
  background: url('@/assets/imgs/fullScreen/rectangle1.png') no-repeat top center;
  background-size: cover;
  height: 2.78vh;
  /* .px2vh(height, 30); */
  padding: 0px 0.74vh;
  display: flex;
  align-items: center;
  span {
    display: inline-block;
    padding: 0 0.28vh;
  }
}
.conTop-center {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.93vh;
  &-item {
    display: grid;
    grid-template-columns: 3.7vh 1fr;
    padding: 1.11vh;
    background: url('@/assets/imgs/fullScreen/numBg.png') no-repeat top center;
    background-size: cover;
    align-items: center;
    gap: 1.48vh;
    &-img {
      width: 3.7vh;
      height: 3.7vh;
      /* display: flex;
      align-items: center;
      justify-content: center; */
      margin-right: 1.11vh;
      img {
        .px2vw(width, 40);
        .px2vh(height, 40);
      }
    }
    &-text {
      flex: 1;
      color: #fff;
    }
  }
}
</style>
