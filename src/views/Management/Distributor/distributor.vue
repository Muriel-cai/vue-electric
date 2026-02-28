<template>
  <div class="topBox">
    <!--配电箱筛选条件-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="公司名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="项目名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="配电箱名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="线路名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="设备编码"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-select
                  size="small"
                  v-model="searchFilters.groupType"
                  clearable
                  style="width: 160px"
                  placeholder="所属区域"
                >
                  <el-option
                    v-for="item in groupTypeList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.groupType_id"
                  />
                </el-select>
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="安装地址"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-input
                  size="small"
                  v-model="searchFilters.No"
                  clearable
                  @keyup.enter="search"
                  placeholder="SIM卡号"
                  style="width: 160px"
                />
              </el-form-item>

              <el-form-item class="mr-12px">
                <el-button type="primary" size="small" @click="search">查询</el-button>
                <el-button size="small" @click="reset">重置 </el-button>
              </el-form-item>
            </dd>
          </dl>
        </el-form>
      </div>
    </div>
    <!--设备列表-->
    <div class="eqList relative mb-12px">
      <div>
        <el-button type="primary" size="small" @click="add">新增项目信息</el-button>
      </div>
      <div v-setTableHei>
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
                <p @click="getDetails">线路名称</p>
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
    <div class="mb-10px mt-15px flex justify-end">
      <ElPagination
        v-model:current-page="searchFilters.page"
        v-model:page-size="searchFilters.page_size"
        :page-sizes="[10, 20, 100, 200, 500, 1000]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="totalCount"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
    <!-- <el-pagination :hide-on-single-page="value" :total="5" layout="prev, pager, next" /> -->
  </div>

  <!-- <DialogEquipmentInfo ref="RefEqInfo" :paramData="details" deviceNo="deviceNo" /> -->
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, unref, nextTick, defineEmits } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElRow,
  ElCol,
  ElSelect,
  ElOption,
  ElButton,
  ElIcon,
  ElInput,
  ElMessage,
  ElPopconfirm,
  ElPagination
} from 'element-plus'
import { DocumentCopy, WarningFilled } from '@element-plus/icons-vue'
import { useClipboard } from '@vueuse/core'
// import DialogEquipmentInfo from './Dialog/DialogEquipmentInfo.vue'
const loading = ref(false)
const RefEqInfo = ref(null)
const totalCount = ref<number>(1)
const searchFilters = reactive({
  pageIndex: 1,
  pageSize: 20,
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
  console.log('=查看设备详情')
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
const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`)
  searchFilters.page_size = val
  // getList()
}
const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`)
  searchFilters.page = val
  // getList()
}
/**重置*/
function reset() {}
</script>

<style scoped lang="less"></style>
