<template>
  <div class="topBox">
    <!--筛选条件-->

    <!--设备列表-->
    <div class="eqList relative mb-12px">
      <el-row :gutter="16">
        <el-col
          :xl="6"
          :lg="6"
          :md="8"
          :sm="8"
          :xs="8"
          class="relative eqItemBox"
          style="padding: 6px"
        >
          <div class="eqItem bg-[var(--conteng-bg-color)]">
            <div class="eqItem_title flex justify-between items-center">
              <p @click="getDetails">线路名称</p>
              <p class="text-[var(--el-color-primary)]">
                <el-tag class="mr-5px" type="info">离线</el-tag>
                <el-tag type="danger">告警</el-tag>
              </p>
            </div>
            <div class="eqItem_info">
              <!-- <p> <el-tag class="" type="success"> 在线</el-tag></p> -->
              <p class="text-12px dark:text-[var(--el-color-info)] my-5px"
                ><i class="iconfont mr-10px icon-detail"> </i>DEV-98CC4D20AB1A</p
              >
              <p class="text-12px dark:text-[var(--el-color-info)] my-5px">
                <i class="iconfont mr-10px icon-database"> </i>
                <span class="text-12px mr-5px">ID: 98CC4D20AB1A</span>
                <el-icon class="cursor-pointer is-hover" @click="copyConfig('复制内容需赋值')"
                  ><DocumentCopy
                /></el-icon>
              </p>
              <P class="flex item-center text-12px text-[var(--el-color-info)] my-5px">
                <i class="iconfont mr-10px icon-flag"> </i>浙江省杭州市上城区</P
              >
              <P class="flex item-center text-12px text-[var(--el-color-danger)] my-5px">
                <i class="iconfont mr-10px icon-alert"> </i> 文艺路天顶大厦1栋1单元12层</P
              >
            </div>
          </div>
        </el-col>
        <el-col
          :xl="6"
          :lg="6"
          :md="8"
          :sm="8"
          :xs="8"
          class="relative eqItemBox"
          style="padding: 6px"
        >
          <div class="eqItem bg-[var(--conteng-bg-color)]">
            <div class="eqItem_title flex justify-between items-center">
              <p @click="getDetails">配电箱名称名称</p>
              <p class="text-[var(--el-color-primary)]">
                <el-tag class="mr-5px" type="success">在线</el-tag>
                <el-tag type="success">正常</el-tag>
              </p>
            </div>
            <div class="eqItem_info">
              <!-- <p> <el-tag class="" type="success"> 在线</el-tag></p> -->
              <p class="text-12px dark:text-[var(--el-color-info)] my-5px"
                ><i class="iconfont mr-10px icon-detail"> </i>DEV-98CC4D20AB1A</p
              >
              <p class="text-12px dark:text-[var(--el-color-info)] my-5px">
                <i class="iconfont mr-10px icon-file-text"> </i>
                <span class="text-12px mr-5px">ID: 98CC4D20AB1A</span>
              </p>
              <P class="flex item-center text-12px text-[var(--el-color-info)] my-5px">
                <i class="iconfont mr-10px icon-location"> </i> 文艺路天顶大厦1栋1单元12层</P
              >
              <P class="flex item-center text-12px text-[var(--el-color-danger)] my-5px">
                <i class="iconfont mr-10px icon-alert"> </i>2023-09-20 14:23:23 电弧告警</P
              >
            </div>
          </div>
        </el-col>
      </el-row>
    </div>

    <el-pagination :hide-on-single-page="value" :total="5" layout="prev, pager, next" />
  </div>

  <!-- <DialogEquipmentInfo ref="RefEqInfo" :paramData="details" deviceNo="deviceNo" /> -->
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, unref, nextTick, defineEmits } from 'vue'
import { ElRow, ElCol, ElTag, ElIcon, ElMessage, ElPagination } from 'element-plus'
import { DocumentCopy } from '@element-plus/icons-vue'
import { useClipboard } from '@vueuse/core'
// import DialogEquipmentInfo from './Dialog/DialogEquipmentInfo.vue'
const loading = ref(false)
const RefEqInfo = ref(null)

const searchFilters = reactive({
  groupType: '',
  group: '',
  build: '',
  unit: ' ',
  state: '',
  No: '',
  position: '',
  sort: ''
})
onMounted(() => {})
const emit = defineEmits(['setview'])
const getDetails = () => {
  emit('setview')
}
const handleTabsEdit = async () => {}
/**确认选好类型 */
const checkEqTabs = async (value) => {
  console.log(value, '==-checkEqTabs')
}
/**搜索/筛选 */
const search = async () => {}
/**查看设备详情 */
const getInfo = async () => {
  console.log('=查看设备详情=')
  nextTick(() => {
    // console.log(RefPurif.value, '==RefPurif.value')
    RefEqInfo.value.setDialog()
  })
}
// 删除
const handleDelete = () => {}
/**复制 */
const copyConfig = async (val) => {
  const { copy, copied, isSupported } = useClipboard({
    source: `${val}`
  })
  if (!isSupported) {
    ElMessage.error('复制失败')
  } else {
    await copy()
    if (unref(copied)) {
      ElMessage.success('复制成功')
    }
  }
}
// 新增项目信息
const add = () => {}
</script>

<style scoped lang="less">
.eqList .eqItemBox .eqItem_info p:last-child {
  min-height: 20px;
}
</style>
