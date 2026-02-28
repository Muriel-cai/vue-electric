el-import { readonly } from 'vue'; import { relative } from 'path'; import { reactive } from 'vue';
<template>
  <div class="application">
    <div class="flex justify-between items-center mb-12px bg-[var(--conteng-bg-color)] p-20px">
      <span>电价配置</span>
      <span v-if="!isEdit">
        <el-button size="small" type="primary" @click="isEdit = !isEdit">编辑</el-button>
      </span>
      <span v-else>
        <el-button size="small" plain type="primary" @click="save">保存</el-button>
        <el-button size="small" plain type="info" @click="isEdit = !isEdit">取消</el-button>
      </span>
    </div>
    <div class="relative bg-[var(--conteng-bg-color)] p-20px mb-12px">
      <el-row :gutter="10">
        <el-col :span="6">
          <div class="charts-box">
            <price-chart :id="'price'" title="时段配置" @parent-method="parentMethod" />
          </div>
        </el-col>
        <el-col :span="18">
          <el-row :gutter="10">
            <el-col :span="6">
              <div>
                <p class="text-14px">尖时时段</p>
                <div v-for="(t, index) in pointedTime" :key="index" class="mt-12px">
                  <el-time-picker
                    v-model="pointedTime[index]"
                    is-range
                    arrow-control
                    :readonly="!isEdit"
                    range-separator="-"
                    start-placeholder="开始时间"
                    end-placeholder="结束时间"
                    style="width: 170px; margin-right: 10px"
                  />
                  <el-icon
                    class="cursor-pointer"
                    @click="pointedTime.splice(index, 1)"
                    color="#F56C6C"
                    v-if="isEdit"
                    ><Delete
                  /></el-icon>
                </div>
                <el-button
                  type="primary"
                  plain
                  class="mt-12px"
                  v-if="isEdit"
                  style="width: 180px"
                  @click="pointedTime.push([])"
                  >新增</el-button
                >
              </div>
            </el-col>
            <el-col :span="6">
              <div>
                <p class="text-14px">峰时时段</p>
                <div v-for="(t, index) in peakTime" :key="index" class="mt-12px">
                  <el-time-picker
                    v-model="peakTime[index]"
                    is-range
                    arrow-control
                    :readonly="!isEdit"
                    range-separator="-"
                    start-placeholder="开始时间"
                    end-placeholder="结束时间"
                    style="width: 170px; margin-right: 10px"
                  />
                  <el-icon
                    v-if="isEdit"
                    class="cursor-pointer"
                    @click="peakTime.splice(index, 1)"
                    color="#F56C6C"
                    ><Delete
                  /></el-icon>
                </div>
                <el-button
                  type="primary"
                  plain
                  v-if="isEdit"
                  class="mt-12px"
                  style="width: 180px"
                  @click="peakTime.push([])"
                  >新增</el-button
                >
              </div>
            </el-col>
            <el-col :span="6">
              <div>
                <p class="text-14px">平时时段</p>
                <div v-for="(t, index) in ordinaryTime" :key="index" class="mt-12px">
                  <el-time-picker
                    v-model="ordinaryTime[index]"
                    is-range
                    arrow-control
                    :readonly="!isEdit"
                    range-separator="-"
                    start-placeholder="开始时间"
                    end-placeholder="结束时间"
                    style="width: 170px; margin-right: 10px"
                  />
                  <el-icon
                    class="cursor-pointer"
                    @click="ordinaryTime.splice(index, 1)"
                    v-if="isEdit"
                    color="#F56C6C"
                    ><Delete
                  /></el-icon>
                </div>
                <el-button
                  type="primary"
                  plain
                  v-if="isEdit"
                  class="mt-12px"
                  style="width: 180px"
                  @click="ordinaryTime.push([])"
                  >新增</el-button
                >
              </div>
            </el-col>
            <el-col :span="6">
              <div>
                <p class="text-14px">平时时段</p>
                <div v-for="(t, index) in valleyTime" :key="index" class="mt-12px">
                  <el-time-picker
                    v-model="valleyTime[index]"
                    is-range
                    arrow-control
                    :readonly="!isEdit"
                    range-separator="-"
                    start-placeholder="开始时间"
                    end-placeholder="结束时间"
                    style="width: 170px; margin-right: 10px"
                  />
                  <el-icon
                    class="cursor-pointer"
                    v-if="isEdit"
                    @click="valleyTime.splice(index, 1)"
                    color="#F56C6C"
                    ><Delete
                  /></el-icon>
                </div>
                <el-button
                  type="primary"
                  plain
                  v-if="isEdit"
                  class="mt-12px"
                  style="width: 180px"
                  @click="valleyTime.push([])"
                  >新增</el-button
                >
              </div>
            </el-col>
          </el-row>
        </el-col>
      </el-row>
    </div>
    <div class="relative bg-[var(--conteng-bg-color)] p-20px mb-12px">
      <p class="mb-20px">单价配置</p>
      <p class="noticeText text-12px flex items-center" v-if="isEdit">
        <el-icon :size="14"><Warning /></el-icon
        ><span class="ml-5px"
          >请谨慎根据您当前项目的实际计费模式进行以下参数配置，以下配置会决定当前项目的费用计算模式，部分配置在首次保存后将</span
        >
        <span class="text-[var(--el-color-danger)]">不再支持修改</span> 。</p
      >
      <el-form :model="form" label-width="120px">
        <el-form-item label="阶梯计量周期:">
          <el-radio-group v-model="cycle" :disabled="!isEdit">
            <el-radio :label="1">月</el-radio>
            <el-radio :label="2">季</el-radio>
            <el-radio :label="3">年</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="计量方式:">
          <el-radio-group v-model="measuringMethod" :disabled="!isEdit">
            <el-radio :label="1">阶梯累进制</el-radio>
            <el-radio :label="2">单一阶梯制</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="计费模式:" v-if="isEdit">
          <el-radio-group v-model="billingMode">
            <el-radio-button :label="1">项目电价</el-radio-button>
            <el-radio-button :label="2">线路电价</el-radio-button>
            <el-radio-button :label="3">分组电价</el-radio-button>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <p class="text-14px text-[var(--color-ddd)]" v-if="!isEdit">
        <span style="display: inline-block; width: 110px; text-align: right">使用电价:</span></p
      >
    </div>
    <div class="overview p-10px mb-12px bg-[var(--conteng-bg-color)]">
      <p class="flex justify-space-between items-center mb-4">
        <span
          class="text-14px textTab"
          :class="isMode == 'isEQ' ? `active` : ''"
          @click="setView('isEQ')"
          >设备概况</span
        >
        <span
          class="text-14px textTab"
          :class="isMode == 'isProject' ? `active` : ''"
          @click="setView('isProject')"
          >项目概况</span
        >
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import priceChart from './Components/priceChart.vue'
import {
  ElRow,
  ElCol,
  ElForm,
  ElFormItem,
  ElButton,
  ElTag,
  ElRadioGroup,
  ElRadio,
  ElRadioButton,
  ElInput,
  ElTimePicker,
  ElIcon
} from 'element-plus'
import { formatTime } from '@/utils'
import { Delete, Warning } from '@element-plus/icons-vue'
const isEdit = ref(false)
const isMode = ref('isEQ')
const cycle = ref()
const measuringMethod = ref()
const billingMode = ref()
const pointedTime = reactive([[], []])
const peakTime = reactive([[], []])
const ordinaryTime = reactive([[], []])
const valleyTime = reactive([[], []])
onMounted(() => {})

/**保存编辑 */
const save = async () => {}
const setView = (type) => {
  isMode.value = type
}
const parentMethod = () => {}
</script>

<style lang="less" scoped>
.application {
  height: 100%;
  width: 100%;
  .charts-box {
    height: 350px;
  }
}
.tableBox {
  height: 500px;
}
.listTable {
  background-color: transparent !important;
  min-height: 200px;
  max-height: 400px;
}

.noticeText {
  background: rgba(250, 250, 250, 0.2);
  padding: 10px;
  border-radius: 3px;
  color: var(--color-ddd);
}
</style>
