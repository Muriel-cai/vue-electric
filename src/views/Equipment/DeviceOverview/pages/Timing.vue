<template>
  <div class="">
    <el-row :gutter="12">
      <el-col :sm="5" :md="5" :lg="4" :xl="3">
        <div class="relative p-10px bg-[var(--conteng-bg-color)] leftBox">
          <p class="mb-20px"> 线路列表</p>
          <div v-if="policeList && policeList.length > 0">
            <div class="pl-10px" v-for="(item, index) in policeList" :key="index">
              <p
                class="text-14px mb-10px cursor-pointer"
                :style="{
                  color:
                    item.lineId == searchFilters.lineId
                      ? 'var(--el-color-primary)'
                      : 'var(--el-color-info)'
                }"
                @click="checkLine(item.lineId)"
                >{{ item.lineName }}
              </p>
            </div>
          </div>
          <div v-else>
            <p class="text-14px text-[var(--el-color-info)]">暂无线路数据</p>
          </div>
        </div>
      </el-col>
      <el-col :sm="19" :md="19" :lg="20" :xl="21">
        <div>
          <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
            <div class="boxTitle p-10px text-16px flex justify-between items-center">定时配置 </div>
          </div>
          <div class="tableBox mb-12px bg-[var(--conteng-bg-color)]">
            <div class="bg-[var(--conteng-bg-color)] RadiusButtom">
              <ElTable
                style="width: 100%"
                rowKey="id"
                :data="timingList"
                element-loading-text="加载中"
                v-loading="loading"
                class="listTable"
                :header-cell-style="{
                  background: '#292D37  !important'
                }"
                :cell-style="{
                  background: '#1F2229 !important'
                }"
                :span-method="objectSpanMethod"
                ref="multipleTable"
              >
                <ElTableColumn
                  prop="name"
                  label="类型"
                  header-align="center"
                  align="center"
                  width="100"
                >
                  <template #default="scope">
                    <span class="text-[var(--el-color-white)]"> {{ scope.row.name }}</span>
                  </template>
                </ElTableColumn>
                <ElTableColumn prop="monday" label="周一" header-align="center" align="center">
                  <template #default="scope">
                    <el-time-picker
                      v-model="scope.row.monday"
                      v-if="timeType == 'monday' + scope.row.type + scope.row.id"
                      size="small"
                      :clearable="false"
                      value-format="HH:mm:ss"
                      placeholder="请选择时间"
                      @blur="getTime"
                      @change="getTime"
                    />
                    <span v-else @click="changeTime('monday' + scope.row.type + scope.row.id)">
                      {{ scope.row.monday ? scope.row.monday : '--' }}</span
                    >
                  </template>
                </ElTableColumn>
                <ElTableColumn prop="tuesday" label="周二" header-align="center" align="center">
                  <template #default="scope">
                    <el-time-picker
                      v-model="scope.row.tuesday"
                      v-if="timeType == 'tuesday' + scope.row.type + scope.row.id"
                      size="small"
                      :clearable="false"
                      value-format="HH:mm:ss"
                      placeholder="请选择时间"
                      @blur="getTime"
                      @change="getTime"
                    />
                    <span v-else @click="changeTime('tuesday' + scope.row.type + scope.row.id)">
                      {{ scope.row.tuesday ? scope.row.tuesday : '--' }}</span
                    >
                  </template>
                </ElTableColumn>
                <ElTableColumn prop="wednesday" label="周三" header-align="center" align="center">
                  <template #default="scope">
                    <el-time-picker
                      v-model="scope.row.wednesday"
                      v-if="timeType == 'wednesday' + scope.row.type + scope.row.id"
                      size="small"
                      :clearable="false"
                      value-format="HH:mm:ss"
                      placeholder="请选择时间"
                      @blur="getTime"
                      @change="getTime"
                    />
                    <span v-else @click="changeTime('wednesday' + scope.row.type + scope.row.id)">
                      {{ scope.row.wednesday ? scope.row.wednesday : '--' }}</span
                    >
                  </template>
                </ElTableColumn>
                <ElTableColumn prop="thursday" label="周四" header-align="center" align="center">
                  <template #default="scope">
                    <el-time-picker
                      v-model="scope.row.thursday"
                      v-if="timeType == 'thursday' + scope.row.type + scope.row.id"
                      size="small"
                      :clearable="false"
                      value-format="HH:mm:ss"
                      placeholder="请选择时间"
                      @blur="getTime"
                      @change="getTime"
                    />
                    <span v-else @click="changeTime('thursday' + scope.row.type + scope.row.id)">
                      {{ scope.row.thursday ? scope.row.thursday : '--' }}</span
                    >
                  </template>
                </ElTableColumn>
                <ElTableColumn prop="friday" label="周五" header-align="center" align="center">
                  <template #default="scope">
                    <el-time-picker
                      v-model="scope.row.friday"
                      v-if="timeType == 'friday' + scope.row.type + scope.row.id"
                      size="small"
                      :clearable="false"
                      value-format="HH:mm:ss"
                      placeholder="请选择时间"
                      @blur="getTime"
                    />
                    <span v-else @click="changeTime('friday' + scope.row.type + scope.row.id)">
                      {{ scope.row.friday ? scope.row.friday : '--' }}</span
                    >
                  </template>
                </ElTableColumn>
                <ElTableColumn prop="saturday" label="周六" header-align="center" align="center">
                  <template #default="scope">
                    <el-time-picker
                      v-model="scope.row.saturday"
                      v-if="timeType == 'saturday' + scope.row.type + scope.row.id"
                      size="small"
                      :clearable="false"
                      value-format="HH:mm:ss"
                      placeholder="请选择时间"
                      @blur="getTime"
                      @change="getTime"
                    />
                    <span v-else @click="changeTime('saturday' + scope.row.type + scope.row.id)">
                      {{ scope.row.saturday ? scope.row.saturday : '--' }}</span
                    >
                  </template>
                </ElTableColumn>
                <ElTableColumn prop="sunday" label="周天" header-align="center" align="center">
                  <template #default="scope">
                    <el-time-picker
                      v-model="scope.row.sunday"
                      v-if="timeType == 'sunday' + scope.row.type + scope.row.id"
                      size="small"
                      :clearable="false"
                      value-format="HH:mm:ss"
                      placeholder="请选择时间"
                      @blur="getTime"
                      @change="getTime"
                    />
                    <span v-else @click="changeTime('sunday' + scope.row.type + scope.row.id)">
                      {{ scope.row.sunday ? scope.row.sunday : '--' }}</span
                    >
                  </template>
                </ElTableColumn>
                <ElTableColumn
                  prop="state"
                  label="状态"
                  width="80"
                  header-align="center"
                  align="center"
                >
                  <template #default="scope">
                    <el-switch v-model="scope.row.state" />
                  </template>
                </ElTableColumn>
                <ElTableColumn
                  fixed="right"
                  header-align="center"
                  align="center"
                  width="125"
                  label="操作"
                >
                  <template #default="scope">
                    <el-button
                      type="danger"
                      link
                      size="small"
                      @click="handleDel(scope.row.type)"
                      class="editBtn"
                    >
                      删除
                    </el-button>
                  </template>
                </ElTableColumn>
                <template #empty>
                  <div class="empty-text">
                    <img src="@/assets/imgs/noData.png" />
                    <p>暂无数据</p>
                  </div>
                </template>
              </ElTable>
              <el-button class="mt-5px" style="width: 100%" @click="onAddItem"
                ><i class="iconfont mr-8px icon-jiahao"></i> 添加更多时间段</el-button
              >
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, defineProps, nextTick, onUnmounted } from 'vue'
import {
  ElRow,
  ElCol,
  ElTable,
  ElTableColumn,
  ElButton,
  ElSwitch,
  ElTimePicker
} from 'element-plus'
// import { deviceoverLinedetaillApi } from '@/api/device'

const props = defineProps({
  deviceId: {
    type: Number,
    default: () => 1
  }
})
const searchFilters = reactive({
  deviceId: undefined, //设备ID
  lineId: undefined //线路ID
})
const deviceIds = ref()
const policeList = ref()
const loading = ref(false)
let addNum = ref(1)
const timeType = ref()
const timingList = reactive([
  {
    id: 1,
    type: 'on',
    name: '合闸',
    state: false,
    monday: '10:15:00',
    tuesday: '22:20:00',
    wednesday: '10:08:00',
    thursday: '12:23:00',
    friday: '13:06:00',
    saturday: '15:41:00',
    sunday: '20:36:00'
  },
  {
    id: 1,
    type: 'off',
    name: '分闸',
    state: true,
    monday: '22:05:00',
    tuesday: '12:30:00',
    wednesday: '20:15:00',
    thursday: '22:08:00',
    friday: '08:12:00',
    saturday: '24:15:00',
    sunday: '23:28:00'
  }
])
// const emit = defineEmits(['setview'])
// const barColor = ['rgba(15,195,209,1)', 'rgba(15,195,209,0)']
// const barWeith = '100%'
onMounted(() => {
  deviceIds.value = props.deviceId
  // getlist()
  // getSpanArr()
})
// 获取线路信息
const getlist = async () => {
  loading.value = true
  await deviceoverLinedetaillApi({ deviceId: deviceIds.value })
    .then((res) => {
      // console.log('res8888', res)
      // totalCount.value = res.data.totalCount
      policeList.value = res.data
      // console.log(policeList.value, '===policeList')
      loading.value = false
      searchFilters.deviceId = deviceIds.value
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const onAddItem = () => {
  addNum.value += 1
  const item = [
    {
      id: 'new' + addNum.value,
      type: 'on',
      name: '合闸',
      state: false,
      monday: '',
      Tuesday: '',
      wednesday: '',
      thursday: '',
      friday: '',
      saturday: '',
      sunday: ''
    },
    {
      id: 'new' + addNum.value,
      type: 'off',
      name: '分闸',
      state: false,
      monday: '',
      Tuesday: '',
      wednesday: '',
      thursday: '',
      friday: '',
      saturday: '',
      sunday: ''
    }
  ]
  timingList.push(...item)
  console.log(timingList)
  getSpanArr()
  // Object.assign([], timingList, item)
}

const checkLine = (id) => {
  searchFilters.lineId = id
}
const changeTime = (type) => {
  console.log(type)
  timeType.value = type
}
const getTime = (val: string) => {
  console.log(val)
  timeType.value = null
}
// 删除
const handleDel = (type) => {
  console.log(type, '查看类型')
}

const pos = ref(0)
const spanArr = ref([])
// 合并小分类
const getSpanArr = () => {
  let data = timingList
  pos.value = 0
  spanArr.value = []
  for (var i = 0; i < data.length; i++) {
    if (i === 0) {
      spanArr.value.push(1)
      pos.value = 0
    } else {
      // 判断当前元素与上一个元素是否相同
      if (data[i].id === data[i - 1].id) {
        spanArr.value[pos.value] += 1
        spanArr.value.push(0)
      } else {
        spanArr.value.push(1)
        pos.value = i
      }
    }
  }
}
const objectSpanMethod = ({ row, column, rowIndex, columnIndex }) => {
  // console.log('column: ', column, '==columnIndex', columnIndex)
  // console.log('columnIndex ', this.spanArr)
  if (columnIndex > 8) {
    const _row = spanArr.value[rowIndex]
    const _col = _row > 0 ? 1 : 0
    return {
      rowspan: _row, // 合并的行数
      colspan: _col // 合并的列数, 设为０则直接不显示
    }
  }
}

onUnmounted(() => {})
</script>

<style lang="less" scoped>
.leftBox {
  height: calc(100vh - 240px);
}
</style>
