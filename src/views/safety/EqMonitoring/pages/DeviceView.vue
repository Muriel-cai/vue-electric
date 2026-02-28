<template>
  <div class="topBox">
    <!--筛选条件-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item class="mr-12px">
                <el-select
                  v-model="searchFilters.project_code"
                  placeholder="请选择项目"
                  clearable
                  style="width: 160px"
                >
                  <el-option
                    v-for="item in projectOptions"
                    :key="item.code"
                    :label="item.name"
                    :value="item.code"
                  />
                </el-select>
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-input
                  v-model="searchFilters.name"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入电箱名称"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-input
                  v-model="searchFilters.first_addr"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入一级地址"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-input
                  v-model="searchFilters.second_addr"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入二级地址"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-input
                  v-model="searchFilters.third_addr"
                  clearable
                  @keyup.enter="search"
                  placeholder="请输入三级地址"
                  style="width: 160px"
                />
              </el-form-item>
              <el-form-item class="mr-12px">
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置 </el-button>
              </el-form-item>
            </dd>
          </dl>
        </el-form>
      </div>
    </div>
    <!--设备列表-->
    <div class="eqList relative mb-12px">
      <div v-if="dataList && dataList.length > 0">
        <el-scrollbar noresize="true">
          <div v-set-table-hei="{ bottom: 60 }" class="eqListBox">
            <el-row :gutter="16">
              <el-col
                :xl="6"
                :lg="6"
                :md="8"
                :sm="8"
                :xs="8"
                class="relative eqItemBox"
                style="padding: 6px"
                v-for="(item, $index) in dataList"
                :key="$index"
              >
                <div class="eqItem bg-[var(--conteng-bg-color)]">
                  <div class="eqItem_title flex justify-between items-center">
                    <p class="cursor-pointer" @click="getDetails(item)">{{ item.box_name }}</p>
                    <p class="text-[var(--el-color-primary)]">
                      <el-tag
                        :type="item.status === 1 ? 'success' : 'danger'"
                        size="small"
                        class="mr-5px"
                      >
                        {{ item.status === 1 ? '在线' : '离线' }}
                      </el-tag>
                      <el-tag v-if="item.alarm_status > 0" type="danger" size="small">告警</el-tag>
                    </p>
                  </div>
                  <div class="eqItem_info">
                    <p class="text-12px dark:text-[var(--el-color-info)] my-5px">
                      <el-tooltip
                        class="box-item"
                        effect="dark"
                        content="所属项目"
                        placement="top-end"
                      >
                        <i class="iconfont mr-10px icon-detail"> </i>
                      </el-tooltip>
                      {{ item.project_name }}</p
                    >
                    <P class="flex item-center text-12px text-[var(--el-color-info)] my-5px">
                      <el-tooltip
                        class="box-item"
                        effect="dark"
                        content="设备编码"
                        placement="top-end"
                      >
                        <i class="iconfont mr-10px icon-file-text"> </i>
                      </el-tooltip>
                      {{ item.box_code }}</P
                    >
                    <p class="text-12px my-5px text-[var(--el-color-info)]">
                      <el-tooltip
                        class="box-item"
                        effect="dark"
                        content="项目编码"
                        placement="top-end"
                      >
                        <i class="iconfont mr-10px icon-cluster"> </i>
                      </el-tooltip>
                      <span class="text-12px mr-5px">{{ item.project_code }}</span>
                    </p>

                    <P class="flex item-center text-12px text-[var(--el-color-info)] my-5px">
                      <el-tooltip
                        class="box-item"
                        effect="dark"
                        content="设备地址"
                        placement="top-end"
                      >
                        <i class="iconfont mr-10px icon-location"> </i>
                      </el-tooltip>
                      {{
                        item.first_addr +
                        item.second_addr +
                        (item.third_addr ? item.third_addr : '')
                      }}</P
                    >
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
        </el-scrollbar>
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
      </div>
      <div v-else>
        <el-empty description="暂无数据" />
      </div>
    </div>
  </div>
  <dialogDeviceEdit ref="RefEqEdit" :paramData="paramData" @save="refresh" :editType="editType" />
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, unref, nextTick, defineEmits, computed } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElRow,
  ElCol,
  ElEmpty,
  ElSelect,
  ElOption,
  ElTreeSelect,
  ElButton,
  ElTag,
  ElIcon,
  ElInput,
  ElMessage,
  ElTooltip,
  ElPopconfirm,
  ElPagination,
  ElScrollbar
} from 'element-plus'
import { DocumentCopy, WarningFilled } from '@element-plus/icons-vue'
import { getBoxListApi, delDeviceApi } from '@/api/safety/device'
import { getProjectListApi } from '@/api/project'
import { useClipboard } from '@vueuse/core'
import dialogDeviceEdit from '../Dialog/dialogDeviceEdit.vue'
import { extend, pick } from 'lodash-es'
import { useAppStore } from '@/store/modules/app'
const appStore = useAppStore()
const loading = ref<boolean>(false)
const dataList = ref()
const totalCount = ref<number>()
const RefEqInfo = ref()
const RefEqEdit = ref(null)
const editType = ref()
const emit = defineEmits(['setview'])
const projectOptions = ref()
const typeList = [
  {
    label: '全部',
    value: 0
  },
  {
    label: '在线',
    value: 1
  },
  {
    label: '离线',
    value: 2
  }
]
// 模拟参数：封装为对象
const viewData = {
  id: undefined,
  code: ''
}
const paramData = reactive({})
const getDetails = (data) => {
  console.log(data, 'data----------')
  viewData.id = data.id
  viewData.code = data.box_code
  viewData.gw_code = data.gw_code
  emit('setview', viewData)
}
const searchFilters = reactive({
  project_code: '',
  name: '',
  first_addr: '',
  second_addr: '',
  third_addr: '',
  page: 1,
  page_size: 20
})
onMounted(() => {
  getProject()
  getlist()
})
// 获取项目信息
const getProject = () => {
  getProjectListApi({}).then((res) => {
    // console.log(res.data.data, 'res---getProject')
    projectOptions.value = res.data.data
  })
}
const getlist = async () => {
  loading.value = true
  await getBoxListApi(searchFilters as SearchUserType)
    .then((res) => {
      // console.log('res', res.data)
      totalCount.value = res.data.total
      dataList.value = res.data.data
      loading.value = false
    })
    .catch((err) => {
      console.log(err, 'err')
    })
}
const refresh = () => {
  // 新增页面保存后需刷新列表
  getlist()
}
/**搜索/筛选 */
const search = async () => {
  searchFilters.page = 1
  getlist()
}
const handleSizeChange = (val: number) => {
  // console.log(`${val} items per page`)
  searchFilters.page_size = val
  getlist()
}

const handleCurrentChange = (val: number) => {
  // console.log(`current page: ${val}`)
  searchFilters.page = val
  getlist()
}
/**重置*/
function reset() {
  searchFilters.project_code = ''
  searchFilters.name = ''
  searchFilters.first_addr = ''
  searchFilters.second_addr = ''
  searchFilters.third_addr = ''
  searchFilters.page = 1
  searchFilters.page_size = 20
  getlist()
}
</script>

<style scoped lang="less">
.eqListBox {
  height: calc(100vh - 400px);
  /* padding-right: 16px; */
}
</style>
