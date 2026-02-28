<template>
  <div>
    <!--筛选条件-->
    <div class="relative pt-1px mb-12px bg-[var(--conteng-bg-color)]" style="border-radius: 2px">
      <div>
        <el-form ref="form" :model="searchFilters">
          <dl class="flex justify-between items-center">
            <dd class="flex flex-wrap" style="margin: 0 12px">
              <el-form-item class="mr-12px" style="min-width: 160px">
                <el-tree-select
                  size="small"
                  v-model="searchFilters.projectId"
                  :data="proListDataSearch"
                  filterable
                  clearable
                  check-strictly
                  :props="defaultProProps"
                  @node-click="handleProClick"
                  placeholder="项目名称"
                  :render-after-expand="false"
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
    <!--项目列表-->
    <div class="eqList relative mb-12px">
      <div v-if="dataList && dataList.length > 0">
        <div v-setTableHei>
          <el-row :gutter="16">
            <el-col
              :span="12"
              class="relative eqItemBox"
              style="padding: 6px"
              v-for="(item, $index) in dataList"
              :key="$index"
            >
              <div class="eqItem bg-[var(--conteng-bg-color)]">
                <div class="eqItem_title flex justify-between items-center pr-24px">
                  <p class="cursor-pointer" @click="getDetails(item)">
                    <span class="text-[var(--el-color-white)]">项目名称：</span>
                    <span class="text-[var(--el-color-info)]">{{ item.projectName }}</span>
                  </p>
                  <p class="text-[var(--el-color-primary)]">
                    <span class="text-[var(--el-color-white)]">所属机构：</span>
                    <span class="text-[var(--el-color-info)]">{{ item.deptName }}</span>
                  </p>
                </div>
                <div class="eqItem_desc">
                  <el-row :gutter="16">
                    <el-col :span="8" class="relative eqItemBox">
                      <div class="timeItem mb-4 pb-10px">
                        <div class="timeTitel mr-10px">
                          <el-image style="width: 40px; height: 40px" :src="totalPic" fit="fill" />
                        </div>
                        <div>
                          <p class="timeNum text-16px">{{ item.totalNum }}</p>
                          <p class="timeText text-16px">设备总数</p>
                        </div>
                      </div>
                    </el-col>
                    <el-col :span="8" class="relative eqItemBox">
                      <div class="timeItem mb-4 pb-10px">
                        <div class="timeTitel mr-10px">
                          <el-image style="width: 40px; height: 40px" :src="onLinePic" fit="fill" />
                        </div>
                        <div>
                          <p class="timeNum text-16px">{{ item.online }}</p>
                          <p class="timeText text-16px">在线数</p>
                        </div>
                      </div>
                    </el-col>
                    <el-col :span="8" class="relative eqItemBox">
                      <div class="timeItem mb-4 pb-10px">
                        <div class="timeTitel mr-10px">
                          <el-image
                            style="width: 40px; height: 40px"
                            :src="offLinePic"
                            fit="fill"
                          />
                        </div>
                        <div>
                          <p class="timeNum text-16px">{{ item.offLine }}</p>
                          <p class="timeText text-16px">离线数</p>
                        </div>
                      </div>
                    </el-col>
                    <el-col :span="8" class="relative eqItemBox">
                      <div class="timeItem mb-4">
                        <div class="timeTitel">
                          <el-image style="width: 40px; height: 40px" :src="alarmsPic" fit="fill" />
                        </div>
                        <div>
                          <p class="timeNum text-16px">{{ item.alarm }}</p>
                          <p class="timeText text-16px">告警数</p>
                        </div>
                      </div>
                    </el-col>
                    <el-col :span="8" class="relative eqItemBox">
                      <div class="timeItem mb-4">
                        <div class="timeTitel">
                          <el-image
                            style="width: 40px; height: 40px"
                            :src="electricPic"
                            fit="fill"
                          />
                        </div>
                        <div>
                          <p class="timeNum text-16px">{{ item.electric }}</p>
                          <p class="timeText text-16px">总电量</p>
                        </div>
                      </div>
                    </el-col>
                  </el-row>
                </div>
              </div>
            </el-col>
          </el-row>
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
      </div>
      <div v-else>
        <el-empty description="暂无数据" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, defineEmits } from 'vue'
import {
  ElForm,
  ElFormItem,
  ElRow,
  ElCol,
  ElImage,
  ElEmpty,
  ElTreeSelect,
  ElButton,
  ElTag,
  ElMessage,
  ElTooltip,
  ElPagination
} from 'element-plus'
import { DocumentCopy, WarningFilled } from '@element-plus/icons-vue'
import { extend, pick } from 'lodash-es'
import totalPic from '@/assets/imgs/deviceNum.png'
import onLinePic from '@/assets/imgs/onLineNum.png'
import offLinePic from '@/assets/imgs/offLineNum.png'
import alarmsPic from '@/assets/imgs/alarmsNum.png'
import electricPic from '@/assets/imgs/electricPic.png'
const loading = ref<boolean>(false)
const dataList = ref([
  {
    projectName: '广交综合楼项目',
    deptName: '广交综合楼项目',
    totalNum: 1023456,
    online: 1022400,
    offLine: 1056,
    alarm: 10124,
    electric: 102456
  }
])
const totalCount = ref<number>()
const RefEqInfo = ref()
const RefEqEdit = ref(null)
const editType = ref()
const emit = defineEmits(['setview'])
const proListDataSearch = reactive([])
const defaultProProps = {
  children: 'children',
  label: 'projectName',
  value: 'projectId'
}
const paramData = reactive({})
const getDetails = (item) => {
  emit('setview', item)
}
const searchFilters = reactive({
  deptId: undefined,
  projectId: undefined,
  deviceName: '',
  deviceNo: '',
  addr1: '',
  addr2: '',
  Addr3: '',
  pageIndex: 1,
  pageSize: 20
})
onMounted(() => {
  // getProSimpleList()
})

// 获取项目信息
const getProSimpleList = async () => {
  await getProjectSelectApi()
    .then((res) => {
      proListDataSearch.push(...res.data)
    })
    .catch((err) => {
      console.log(err)
    })
}
const getlist = async () => {
  // await deviceoverListlApi(searchFilters as SearchUserType)
  //   .then((res) => {
  //     console.log('res', res.data)
  //     totalCount.value = res.data.totalCount
  //     dataList.value = res.data.dataList
  //   })
  //   .catch((err) => {
  //     console.log(err, 'err')
  //   })
}
const refresh = () => {
  // 新增页面保存后需刷新列表
  // getlist()
}
/**搜索/筛选 */
const search = async () => {
  if (!searchFilters.deptId) {
    searchFilters.deptId = undefined
  }
  searchFilters.pageIndex = 1
  getlist()
}

const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`)
  searchFilters.pageSize = val
  getList()
}

const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`)
  searchFilters.pageIndex = val
  getlist()
}
/**重置*/
function reset() {}
</script>

<style scoped lang="less">
.eqItem_title {
  display: grid;
  grid-template-columns: repeat(2, 50%);
}
.eqItem_desc {
  padding: 20px;
  .timeItem {
    display: flex;
    align-items: center;
    p {
      text-align: center;
      min-width: 60px;
      max-width: 100px;
      line-height: 24px;
    }
  }
}
</style>
