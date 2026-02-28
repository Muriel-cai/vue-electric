<template>
  <div class="conBottom flex justify-center items-center">
    <div class="conBottom-item conBottom-left">
      <div class="conBottom-item-title title-type flex justify-between items-center">
        <p><span>项目用电排行</span></p>
        <p class="typeBox">
          <span :class="activeType === 'year' ? 'activeType' : ''" @click="changeType('year')"
            >当年</span
          >
          <span :class="activeType === 'month' ? 'activeType' : ''" @click="changeType('month')"
            >当月</span
          >
        </p>
      </div>
      <div class="conBottom-item-content">
        <div class="">
          <ElTable
            :data="rankingList"
            ref="rankingTable"
            rowKey="id"
            class="listTable"
            stripe
            :show-header="false"
          >
            <ElTableColumn
              prop="id"
              label="序号"
              type="index"
              header-align="center"
              align="center"
            />
            <ElTableColumn
              prop="project_name"
              label="项目名称"
              type="project_name"
              header-align="center"
              align="center"
            />
            <ElTableColumn
              prop="total_power"
              label="总报警数"
              show-overflow-tooltip
              header-align="center"
              align="center"
            />
            <template #empty>
              <div class="empty-text">
                <img src="@/assets/imgs/noData.png" />
                <p>暂无数据</p>
              </div>
            </template>
          </ElTable>
        </div>
      </div>
    </div>
    <div class="conBottom-item conBottom-right">
      <div class="conBottom-item-title">
        <p>实时报警列表</p>
      </div>
      <div class="conBottom-item-content">
        <div class="">
          <ElTable
            style="width: 100%"
            rowKey="id"
            :data="alarmList"
            element-loading-text="加载中"
            class="listTable"
            ref="alarmListTable"
            v-setTableHei
          >
            <ElTableColumn
              prop="project_name"
              label="项目"
              header-align="center"
              align="center"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="first_addr"
              label="告警地点"
              header-align="center"
              align="center"
              show-overflow-tooltip
            >
              <template #default="scope">
                {{ scope.row.first_addr }}{{ scope.row.second_addr
                }}{{ scope.row.third_addr ? scope.row.third_addr : '' }}
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="box_code"
              label="电箱设备号"
              header-align="center"
              align="center"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="channel_name"
              label="线路名称"
              header-align="center"
              align="center"
              show-overflow-tooltip
            />
            <ElTableColumn
              prop="alarm_type"
              label="报警类型"
              header-align="center"
              align="center"
              show-overflow-tooltip
            >
              <template #default="scope">
                {{ getAlarmNameByType(scope.row.alarm_type) }}
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="alarm_time"
              label="告警时间"
              header-align="center"
              align="center"
              show-overflow-tooltip
            >
              <template #default="scope">
                {{ formatTime(scope.row.alarm_time, 'yyyy-MM-dd HH:mm:ss') }}
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="process_status"
              label="报警类型"
              header-align="center"
              align="center"
              show-overflow-tooltip
            >
              <template #default="scope">
                <el-tag :type="getStatusByValue(scope.row.process_status).type">
                  {{ getStatusByValue(scope.row.process_status).text }}
                </el-tag>
              </template>
            </ElTableColumn>
            <template #empty>
              <div class="empty-text">
                <img src="@/assets/imgs/noData.png" />
                <p>暂无数据</p>
              </div>
            </template>
          </ElTable>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref, computed, reactive, onDeactivated } from 'vue'
import { ElTreeSelect, ElTableColumn, ElTag, ElSkeleton, ElTable } from 'element-plus'
import { useAppStore } from '@/store/modules/app'
import { getAllTypeAlarmApi } from '@/api/safety/allAlarms.ts'
import { formatTime } from '@/utils'
import {
  getOrderStatisticsApi,
  getProjectDeviceCountApi,
  getProMonthPowerRankApi,
  getProYearPowerRankApi
} from '@/api/bigscreen'
import { AlarmType, getStatusByValue, processStatus, getAlarmNameByType } from '@/VisualScreen/type'
const timer = ref(0)
const timer1 = ref(0)
const timer2 = ref(0)
const rankingTable: Ref<HTMLElement | any> = ref(null) //表格实例
const alarmListTable: Ref<HTMLElement | any> = ref(null) //表格实例
const alarmList = ref([])
const totalCount = ref(0)
const activeType = ref('year')
const searchFilters = reactive({
  start_time: '',
  end_time: '',
  page: 1,
  page_size: 50
})
const rankingList = ref([])
onMounted(() => {
  timer2.value = window.setTimeout(function () {
    // scroll(rankingTable.value.$refs.bodyWrapper) //设置滚动
    if (totalCount.value > 0) {
      scroll(alarmListTable.value.$refs.bodyWrapper) //设置滚动
    }
  }, 1000)
  timer.value = window.setInterval(function () {
    // 其他定时执行的方法
  }, 120000)
  getAlarmList()
  getProYearPowerRank()
})
const getAlarmList = async () => {
  searchFilters.start_time = '2025-01-01'
  searchFilters.end_time = '2025-12-01'
  let res = await getAllTypeAlarmApi(searchFilters)
  alarmList.value = res.data.data || []
  totalCount.value = res.data.total
  console.log(res, '===getAlarmList=', alarmList.value)
}
const getProMonthPowerRank = async () => {
  const month = formatTime(new Date(), 'yyyyMM')
  let res = await getProMonthPowerRankApi({ month: month })
  rankingList.value = res.data || []
}
const getProYearPowerRank = async () => {
  const year = formatTime(new Date(), 'yyyy')
  let res = await getProYearPowerRankApi({ year: parseInt(year) })
  console.log(res, '===getProYearPowerRank=', res.data)
  rankingList.value = res.data || []
}
const scroll = (tableBody: any) => {
  let isScroll = true //滚动
  const tableDom = tableBody.getElementsByClassName('el-scrollbar__wrap')[0]

  //鼠标放上去，停止滚动；移开，继续滚动
  tableDom.addEventListener('mouseover', () => {
    isScroll = false
  })

  tableDom.addEventListener('mouseout', () => {
    isScroll = true
  })
  timer2.value = window.setInterval(function () {
    if (isScroll) {
      tableDom.scrollTop += 3 //设置滚动速度
      if (tableDom.clientHeight + tableDom.scrollTop == tableDom.scrollHeight) {
        tableDom.scrollTop = 0
      }
    }
  }, 150)
}
const changeType = (type) => {
  activeType.value = type
  if (type === 'year') {
    getProYearPowerRank()
  } else {
    getProMonthPowerRank()
  }
}
/*获取项目组信息*/
// const getProjectTree = async () => {
//   await getProjectGroupsTreeApi().then((res) => {
//     console.log('res', res.data)
//     projectGroupsTree.value = res.data
//   })
// }
// const handleProClick = (node) => {}
onDeactivated(() => {
  //离开当前组件的生命周期执行的方法
  window.clearInterval(timer.value)
  window.clearInterval(timer1.value)
  window.clearInterval(timer2.value)
  window.removeEventListener('scroll', tableDom, true)
})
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
.conBottom {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 1fr 3fr;
  grid-gap: 2vh;
  &-item {
    width: 100%;
    height: 100%;
    &-title {
      /* width: 100%; */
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
    &-title.title-type {
      .typeBox {
        font-family: '微软雅黑';
        font-size: clamp(0.83333333vw, 1.66666667vh, calc(var(--ScreenScale) * 14px));
        span {
          display: inline-block;
          width: 3vw;
          height: 2.56vh;
          line-height: 2.56vh;
          text-align: center;
          border: 1px solid rgba(96, 98, 102, 1);
        }
        span + span {
          border-left: none;
        }
        .activeType {
          background: rgba(0, 84, 106, 0.35);
          border-color: #02b6d9;
          color: #02b6d9;
        }
      }
    }
    &-content {
      width: 100%;
      height: calc(100% - 3.7vh);
      .listTable {
        font-size: clamp(0.88vw, 1.22vh, calc(var(--ScreenScale) * 14px));
      }
      /* 斑马纹样式修改 */
      :deep(.el-table__row:nth-child(even)) {
        background-color: rgba(14, 182, 205, 0.2); /* 奇数行背景色 */
      }
      :deep(.el-table__row:nth-child(odd)) {
        background-color: inherit; /* 奇数行背景色 */
      }
      :deep(.el-table tr) {
        background-color: inherit;
      }
      :deep(.el-table--striped .el-table__body tr.el-table__row--striped td.el-table__cell) {
        background-color: inherit;
      }

      :deep(.el-table td.el-table__cell, .el-table th.el-table__cell.is-leaf) {
        border-bottom: none;
      }
      :deep(.el-table th.el-table__cell) {
        background-color: inherit;
        border-bottom: none;
      }
    }
  }
  &-right {
    .conBottom-item-title {
      background: url('@/assets/imgs/fullScreen/title_bg1.png') no-repeat left center;
    }
  }
}
</style>
