<template>
  <div class="VisualScreen">
    <div class="visualTop">
      <div class="visual-font-16">
        {{ formatTime(new Date(), 'yyyy-MM-dd HH:mm:ss') }}
        <!-- <el-tree-select
          class="custom-tree-select"
          v-model="projectName"
          :data="projectGroupsTree"
          node-key="id"
          :render-after-expand="false"
          :props="defaultProps"
          @change="handleProClick"
          check-strictly
        /> -->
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
/* 基础换算变量（基于1920px宽 × 1080px高设计稿） */
/* // 宽度换算：px → VW */
/* // 运算：计算vw值 */
/*插值：将变量值作为单位（Less 插值语法：@{变量名}） 
*.px2vw(@px) {
  @result: (@px / @designWidth)*100;
  @{result}vw; // 正确：Less 插值 + 单位拼接（Less 3.0+ 无需 ~"" 包裹）
}
*/
/*
// 按1920宽计算rem值（100rem = 1920px）
 // 6.25 = 100 / 16（适配1rem=16px的根字体）
  // 限制最大尺寸（避免超宽屏元素过大）
*/

@designWidth: 1920;
@designHeight: 1080;
@rootFontSize: 16;
@ratioRem: 100 / @rootFontSize;
.px2rem(@prop, @px) {
  @remValue: (@px / @designWidth) * 100;
  @baseValue: @remValue / @ratioRem;
  @{prop}: min(@baseValue * 1rem, @px * 1.2px);
}
.px2vw(@prop, @px) {
  @{prop}: (@px / @designWidth) * 100vw;
}
.px2vh(@prop, @px) {
  @{prop}: (@px / @designHeight) * 100vh;
}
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
  height: 6.6vh;
  .px2vh(margin-bottom, 10);
  box-sizing: border-box;
  background: url('@/assets/imgs/fullScreen/top_bg2.png') no-repeat top center;
  justify-content: space-between;
  align-items: center;
  background-size: cover;
  .px2vw(padding-left, 30);
  &-right {
    width: 25%;
    height: 100%;
    display: flex;
    justify-content: end;
    align-items: end;
    padding: 0 3% 1.05vh 3%;
    &-item {
      height: 100%;
      display: flex;
      justify-content: flex-end;
      align-items: flex-end;
      span {
        display: inline-block;
        margin: 0 1.05vw;
        .iconfont {
          display: inline-block;
          font-size: clamp(1.04166667vw, 1.85185185vh, calc(var(--ScreenScale) * 20px));
          color: #fff;
          cursor: pointer;
          padding: 0.3vh 0;
        }
      }
    }
  }
}
.visualBot {
  width: 100%;
  .px2vh(height, 30);
  .px2vh(margin-bottom, 10);
  box-sizing: border-box;
  background: url('@/assets/imgs/fullScreen/bottom_bg.png') no-repeat bottom center;
  justify-content: space-between;
  align-items: center;
  background-size: cover;
}
.visualCon {
  position: relative;
  height: calc(100% - 12vh);
  padding: 1.2vh 2vw;
  /* .px2rem(padding, 10 20); */
  /* padding: px2vh(10) px2vw(20); */
  &-top {
    height: 25%;
    .px2vh(margin-bottom, 12);
    /* margin-bottom: px2vh(12); */
  }
  &-center {
    height: 30%;
    .px2vh(margin-bottom, 12);
    /* margin-bottom: px2vh(12); */
  }
  &-bottom {
    height: calc(45% - 3vh);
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
