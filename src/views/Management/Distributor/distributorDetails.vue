<template>
  <div class="" style="padding-top: 36px">
    <!--配电箱详情筛选条件-->
    <div class="topBack relative bg-[var(--conteng-bg-color)]">
      <span @click="backList" class="cursor-pointer flex items-center">
        <el-icon class="mr-5px"><Back /></el-icon> 项目详情</span
      >
    </div>
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div class="relative bg-[var(--conteng-bg-color)] mb-12px">
        <p class="boxTitle p-10px text-16px flex justify-between items-center"
          >基本信息 <span class="text-14px pr-10px text-[var(--el-color-primary)]">编辑</span></p
        >
        <div class="p-20px bg-[var(--conteng-bg-color)] RadiusButtom">
          <el-row :gutter="20" justify="space-between">
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">项目名称：</span>
                <span class="text-14px text-[var(--el-color-info)]"> 项目名称</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">项目负责人：</span>
                <span class="text-14px text-[var(--el-color-info)]"> 张飞</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">项目编码：</span>
                <span class="text-14px text-[var(--el-color-info)]">2564234456</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">联系电话：</span>
                <span class="text-14px text-[var(--el-color-info)]">18756231478</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">联系电话2：</span>
                <span class="text-14px text-[var(--el-color-info)]">13956184512</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属公司：</span>
                <span class="text-14px text-[var(--el-color-info)]">浙江物产中大科技有限公司</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属公司：</span>
                <span class="text-14px text-[var(--el-color-info)]">浙江物产中大科技有限公司</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属区域：</span>
                <span class="text-14px text-[var(--el-color-info)]">浙江省杭州市上城区</span>
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">项目详细地址：</span>
                <span class="text-14px text-[var(--el-color-info)]"
                  >文艺路天顶大厦1栋1单元12层</span
                >
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">备注</span>
                <span class="text-14px text-[var(--el-color-info)]"
                  >文艺路天顶大厦1栋1单元12层</span
                >
              </p>
            </el-col>
            <el-col :span="12">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">项目GPS坐标：</span>
                <span class="text-14px text-[var(--el-color-info)]"
                  >文艺路天顶大厦1栋1单元12层</span
                >
              </p>
            </el-col>
          </el-row>
        </div>
      </div>
    </div>
    <!--设备列表-->
    <div class="my-12px">
      <el-button type="primary" size="small" @click="add">新增配电箱信息</el-button>
    </div>
    <div class="eqList mb-12px">
      <el-row :gutter="16" justify="space-between">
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
              <p @click="showLineDetails">线路名称</p>
              <p class="text-[var(--el-color-primary)]">
                <span><i class="iconfont mr-10px icon-edit cursor-pointer"> </i></span>
                <el-popconfirm
                  width="200"
                  :icon="WarningFilled"
                  :cancel-button-type="none"
                  title="你确定要删除吗？删除后将强制删除关联的配电箱信息"
                  @confirm="handleDelete(scope.row)"
                  class="dark:bg-[var(--el-popover-bg-color)]"
                  style="border: none !important"
                >
                  <template #reference>
                    <span><i class="iconfont mr-10px icon-delete cursor-pointer"> </i></span>
                  </template>
                </el-popconfirm>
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
              <P class="flex item-center text-12px text-[var(--el-color-info)] my-5px">
                <i class="iconfont mr-10px icon-location"> </i> 文艺路天顶大厦1栋1单元12层</P
              >
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
  <el-drawer v-model="LinesDetailsShow" title="线路详情" direction="rtl" size="50%">
    <div class="relative pt-1px mb-12px" style="border-radius: 2px">
      <div class="relative mb-12px">
        <div class="p-20px RadiusButtom">
          <el-row :gutter="20" justify="space-between">
            <el-col :span="24">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">线路名称：</span>
                <span class="text-14px text-[var(--el-color-info)]"> 线路名称</span>
              </p>
            </el-col>
            <el-col :span="24">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">线路编码：</span>
                <span class="text-14px text-[var(--el-color-info)]">45454546</span>
              </p>
            </el-col>
            <el-col :span="24">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">线路序号：</span>
                <span class="text-14px text-[var(--el-color-info)]">56</span>
              </p>
            </el-col>
            <el-col :span="24">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备型号：</span>
                <span class="text-14px text-[var(--el-color-info)]">18756231478</span>
              </p>
            </el-col>
            <el-col :span="24">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">设备信息：</span>
                <span class="text-14px text-[var(--el-color-info)]">16A</span>
              </p>
            </el-col>
            <el-col :span="24">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">所属配电箱：</span>
                <span class="text-14px text-[var(--el-color-info)]">配电箱名称</span>
              </p>
            </el-col>
            <el-col :span="24">
              <p class="mb-16px"
                ><span class="text-14px mr-5px text-[var(--el-color-white)]">备注：</span>
                <span class="text-14px text-[var(--el-color-info)]"
                  >文艺路天顶大厦1栋1单元12层</span
                >
              </p>
            </el-col>
          </el-row>
        </div>
      </div>
    </div>
  </el-drawer>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElButton, ElRow, ElCol, ElTag, ElIcon, ElPagination, ElDrawer } from 'element-plus'
import { Back } from '@element-plus/icons-vue'
// import LinesDetails from '@/views/safety/overview/page/linesDetails.vue'
const loading = ref(false)
const RefEqInfo = ref(null)
const emit = defineEmits(['setview'])
const policeList = reactive({
  data: [],
  success: true,
  code: '0'
})
const LinesDetailsShow = ref(false)
onMounted(() => {})
const backList = async () => {
  console.log('===111')
  emit('setview')
}
const showLineDetails = () => {
  LinesDetailsShow.value = true
}
// defineExpose({})
</script>

<style scoped lang="less">
.topBack {
  position: absolute;
  background-color: #1f2229;
  height: 20px;
  line-height: 20px;
  padding: 16px 20px;
  margin-bottom: 20px;
  left: 0;
  right: 0;
  top: 0;
  z-index: 100;
}
</style>
