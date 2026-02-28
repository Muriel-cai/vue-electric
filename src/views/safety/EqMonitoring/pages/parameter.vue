<template>
  <div class="">
    <el-row :gutter="12">
      <el-col :sm="6" :md="6" :lg="5" :xl="4">
        <div class="relative p-10px bg-[var(--conteng-bg-color)] leftBox">
          <p class="mb-20px"> 线路列表</p>
          <div v-if="policeList && policeList.length > 0">
            <div class="pl-10px" v-for="(item, index) in policeList" :key="index">
              <p
                class="text-14px mb-10px cursor-pointer"
                :style="{
                  color:
                    item.channel_addr == searchFilters.channel_addr
                      ? 'var(--el-color-primary)'
                      : 'var(--el-color-info)'
                }"
                @click="checkLine(item.channel_addr)"
                >{{ item.channel_name }}
              </p>
            </div>
          </div>
          <div v-else>
            <p class="text-14px text-[var(--el-color-info)]">暂无线路数据</p>
          </div>
        </div>
      </el-col>
      <el-col :sm="18" :md="18" :lg="19" :xl="20">
        <div>
          <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]">
            <p class="boxTitle p-10px text-16px flex justify-between items-center">参数信息</p>
            <div class="p-20px bg-[var(--conteng-bg-color)] RadiusButtom">
              <el-row :gutter="16">
                <el-col
                  :span="6"
                  v-for="(item, index) in parameterList"
                  :key="index"
                  @mouseenter="handleHover(index, true)"
                  @mouseleave="handleHover(index, false)"
                >
                  <div class="infoBox">
                    <p class="font-14px mb-20px flex items-center justify-between">
                      <span
                        >{{ item.metric_name }}
                        {{ item.unit_char ? '(' + item.unit_char + ')' : '' }}
                      </span>
                      <span @click.stop="setNum(item)" v-if="hoverStates[index]" class="pointer">
                        <i class="iconfont mr-10px icon-a-11-01"></i>
                      </span>
                    </p>
                    <p class="infoBox-warning">
                      <i class="iconfont mr-10px icon-waring"></i>
                      <span>上限</span>
                      <span class="num">{{ item.formatMaxText }}</span>
                      <!-- <ElIcon><WarningOutline /></ElIcon> -->
                    </p>
                    <p class="infoBox-alarm">
                      <i class="iconfont mr-10px icon-alert"></i>
                      <span>下限</span>
                      <span class="num">{{ item.formatMinText }}</span>
                    </p>
                  </div>
                </el-col>
              </el-row>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
    <DialogEdit ref="editDrawerRef" :paramData="paramData" @save="getInfo" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, defineProps, nextTick, onUnmounted, watch } from 'vue'
import { ElDatePicker, ElForm, ElFormItem, ElRow, ElCol, ElButton, ElIcon } from 'element-plus'
import { getLinelistApi, getLinethresholdApi } from '@/api/safety/device'
import { formatTime } from '@/utils'
import lineChart from '../../../Components/Charts/lineChart.vue'
// import { WarningOutline } from '@element-plus/icons-vue'
// import barChart from '../../../Components/Charts/barChart.vue'
// import { lineColor, distributionOption } from './echartsData'
import DialogEdit from '../Drawer/editParameter.vue'
import { formatThresholdList } from '@/utils/formatThreshold'
const props = defineProps({
  boxCode: {
    type: String,
    default: () => ''
  },
  gwCode: {
    type: String,
    default: () => ''
  }
})
const searchFilters = reactive({
  box_code: '', //电箱code
  channel_addr: '' //线路ID
})
const paramData = ref({})
const editName = ref('')
const editId = ref(0)
const hoverStates = ref<boolean[]>([])
const policeList = ref()
const loading = ref(false)
const editDrawerRef = ref<DialogEdit>()
const parameterList = ref([])
const gwCode = ref(props.gwCode)
const unitArray = { volt: 'V', curr: 'A', lkcurr: 'mA', temp: '℃', power: 'W' }
watch(
  parameterList,
  (newList) => {
    hoverStates.value = new Array(newList.length).fill(false)
  },
  { immediate: true }
) // immediate：初始加载时执行

onMounted(() => {
  searchFilters.box_code = props.boxCode
  getlist()
})
// 获取线路信息
const getlist = async () => {
  loading.value = true
  await getLinelistApi({ box_code: props.boxCode })
    .then((res) => {
      // totalCount.value = res.data.totalCount
      policeList.value = res.data
      loading.value = false
      if (policeList.value.length > 0) {
        searchFilters.channel_addr = policeList.value[0].channel_addr
        getInfo()
      }
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
/* 获取阈值信息*/
const getInfo = async () => {
  loading.value = true
  await getLinethresholdApi(searchFilters)
    .then((res) => {
      // totalCount.value = res.data.totalCount
      parameterList.value = res.data ? formatThresholdList(res.data) : []
      console.log(parameterList.value, '===parameterList.value')
      // loading.value = false
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const checkLine = (id) => {
  searchFilters.channel_addr = id
  getInfo()
}
const handleHover = (index, isHover) => {
  hoverStates.value[index] = isHover
}

// 4. 编辑按钮点击事件（根据业务需求补充逻辑，如打开编辑弹窗）
const setNum = (item) => {
  console.log('当前编辑的参数项：', item)
  editId.value = item.threshold_id
  editName.value = item.metric_name
  item.gw_code = gwCode.value
  item.box_code = props.boxCode
  paramData.value = item
  console.log(paramData.value, '===paramData.0000')
  nextTick(() => {
    editDrawerRef.value.setDialog()
  })
}

const parentMethod = () => {}

onUnmounted(() => {})
</script>

<style lang="less" scoped>
.leftBox {
  height: calc(100vh - 240px);
}
.gettrend {
  height: 100%;
  width: 100%;
  .charts-box {
    height: 350px;
  }
}
.borderRadius5 {
  border-radius: 5px;
}
.infoBox {
  position: relative;
  background: #191c22;
  border: 1px solid #3f444f;
  border-radius: 2px;
  font-size: 14px;
  padding: 10px 16px;
  margin-bottom: 16px;
  /* width: 200px; */
  height: 156px;
  &-warning {
    color: #d89614;
    margin-bottom: 28px;
    .num {
      font-size: 22px;
      color: #fff;
      margin-left: 10px;
    }
  }
  &-alarm {
    color: #a61d24;
    .num {
      font-size: 22px;
      color: #fff;
      margin-left: 10px;
    }
  }
}
.pointer {
  cursor: pointer;
}
</style>
