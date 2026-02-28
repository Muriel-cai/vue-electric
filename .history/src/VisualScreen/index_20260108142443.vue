<template>
  <div class="VisualScreen">
    <div class="visualTop">
      <div>
        {{ formatTime(new Date(), 'yyyy-MM-dd HH:mm:ss') }}
        <el-tree-select
          class="custom-tree-select"
          v-model="projectName"
          :data="projectGroupsTree"
          node-key="id"
          :render-after-expand="false"
          :props="defaultProps"
          @change="handleProClick"
          check-strictly
        />
      </div>
      <div class="visualTop-right">
        <div class="visualTop-right-item">
          <el-tooltip class="box-item" effect="dark" content="进入系统" placement="top-end">
            <span @click="toDocument"><i class="iconfont icon-jinruxitong-"></i></span>
          </el-tooltip>
          <span><i class="iconfont icon-a-9-01"></i></span>
          <Screenfull />
          <span><i class="iconfont icon-a-1-011"></i></span>
        </div>
      </div>
    </div>
    <div class="visualCon">
      <div class="visualCon-top">
        <topVisual />
      </div>
      <div class="visualCon-center">
        <centerVisual />
      </div>
      <div class="visualCon-bottom">
        <bottomVisual />
      </div>
    </div>
    <div class="visualBot"></div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { ElTreeSelect, ElTooltip } from 'element-plus'
import { getProjectGroupsTreeApi } from '@/api/project'
import { useAppStore } from '@/store/modules/app'
import { Screenfull } from '@/components/Screenfull'
import { formatTime } from '@/utils'
import topVisual from './page/topVisual.vue'
import centerVisual from './page/centerVisual.vue'
import bottomVisual from './page/bottomVisual.vue'
const appStore = useAppStore()
const defaultProps = {
  children: 'children',
  label: 'name',
  value: 'id'
}
const projectName = ref('')
const projectGroupsTree = ref()
const screenfull = computed(() => appStore.getScreenfull)
const projectCode = ref('')
onMounted(() => {
  console.log('VisualScreen mounted')
  getProjectTree()
})
/*获取项目组信息*/
const getProjectTree = async () => {
  await getProjectGroupsTreeApi().then((res) => {
    console.log('res', res.data)
    projectGroupsTree.value = res.data
  })
}
const handleProClick = (node) => {
  console.log('node', node)
  projectCode.value = node.toString()
  appStore.setProjectCode(projectCode.value)
  appStore.setIsVisible(false)
}
/**
 * 进入系统
 */
const toDocument = () => {
  appStore.setIsVisible(false)
}
</script>
<style lang="less" scoped>
.VisualScreen {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  background: url('@/assets/imgs/fullScreen/bg.png') no-repeat center center;
  background-size: cover;
}
.visualTop {
  display: flex;
  width: 100%;
  height: 60px;
  margin-bottom: 10px;
  box-sizing: border-box;
  background: url('@/assets/imgs/fullScreen/top_bg2.png') no-repeat top center;
  justify-content: space-between;
  align-items: center;
  background-size: cover;
  padding-left: 30px;
  &-right {
    width: 25%;
    height: 100%;
    display: flex;
    justify-content: end;
    align-items: end;
    padding: 0 3% 10px 3%;
    &-item {
      height: 100%;
      display: flex;
      justify-content: flex-end;
      align-items: flex-end;
      span {
        display: inline-block;
        margin: 0 10px;
        .iconfont {
          display: inline-block;
          font-size: 20px;
          color: #fff;
          cursor: pointer;
          padding: 3px 0;
        }
      }
    }
  }
}
.visualBot {
  width: 100%;
  height: 30px;
  margin-bottom: 10px;
  box-sizing: border-box;
  background: url('@/assets/imgs/fullScreen/bottom_bg.png') no-repeat bottom center;
  justify-content: space-between;
  align-items: center;
  background-size: cover;
}
.visualCon {
  position: relative;
  height: calc(100% - 120px);
  padding: 10px 20px;
  &-top {
    height: 25%;
    margin-bottom: 12px;
  }
  &-center {
    height: 30%;
    margin-bottom: 12px;
  }
  &-bottom {
    height: calc(45% - 30px);
  }
}
:deep(.el-input__wrapper) {
  background: inherit;
  box-shadow: 0 0 0 1px #d9d9d9 inset;
}
:deep(.el-input__inner::placeholder) {
  color: #d9d9d9 !important;
}
</style>
