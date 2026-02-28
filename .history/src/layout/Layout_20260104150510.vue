<script lang="tsx">
import { computed, defineComponent, unref, onMounted } from 'vue'
import { useAppStore } from '@/store/modules/app'
import { Backtop } from '@/components/Backtop'
import { Setting } from '@/components/Setting'
import { useRenderLayout } from './components/useRenderLayout'
import { useDesign } from '@/hooks/web/useDesign'
import VisualScreen from '@/VisualScreen/index.vue'
// import { initWebSocket } from '@/utils/websocket' // 引入手动初始化WebSocket的函数
import { useStorage } from '@/hooks/web/useStorage'
const { getStorage } = useStorage()
const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('layout')

const appStore = useAppStore()

// 是否是移动端
const mobile = computed(() => appStore.getMobile)

// 菜单折叠
const collapse = computed(() => appStore.getCollapse)

const layout = computed(() => appStore.getLayout)
const projectCode = computed(() => appStore.getProjectCode)
const isVisible = computed(() => appStore.getIsVisible)
// 点击遮罩层关闭菜单
const handleClickOutside = () => {
  appStore.setCollapse(true)
}

const renderLayout = () => {
  switch (unref(layout)) {
    case 'classic':
      const { renderClassic } = useRenderLayout()
      return renderClassic()
    case 'topLeft':
      const { renderTopLeft } = useRenderLayout()
      return renderTopLeft()
    case 'top':
      const { renderTop } = useRenderLayout()
      return renderTop()
    case 'cutMenu':
      const { renderCutMenu } = useRenderLayout()
      return renderCutMenu()
    default:
      break
  }
}

export default defineComponent({
  name: 'Layout',
  setup() {
    // 2. 页面刷新/首次渲染后触发，打印目标数据
    // const getWsUrl = () => {
    //   const token = getStorage('token')
    //   // 示例：ws地址拼接token（用于鉴权）和projectCode（用于项目区分）
    //   return `ws://116.62.111.149:15080/api/v1/ws/alarms?token=${token}`
    // }
    onMounted(() => {
      console.log(projectCode.value, '刷新页面 - projectCode:', unref(projectCode)) // 打印计算属性projectCode的值
      console.log(isVisible.value, '刷新页面 - isVisible:', unref(isVisible)) // 打印计算属性isVisible的值
      console.log('刷新页面 - handleClickOutside函数:', projectCode.value && !isVisible.value) // 打印函数本身
      // if (unref(projectCode) && !unref(isVisible)) {
      //   console.log('开始初始化WebSocket（projectCode已存在）')
      //   // 调用WebSocket初始化函数，可根据需求传入参数（如projectCode）
      //   initWebSocket({ 
      //     projectCode: unref(projectCode), // 传递项目标识，便于后端区分连接
      //     // 其他参数（如token、目标地址）可根据initWebSocket定义补充
      //   })
      // } else {
      //   console.log('暂不初始化WebSocket（projectCode为空或isVisible为true）')
      // }
    })
    return () => (
      <section class={[prefixCls, `${prefixCls}__${layout.value}`, 'w-[100%] h-[100%] relative']}>
        {mobile.value && !collapse.value ? (
          <div
            class="absolute top-0 left-0 w-full h-full opacity-30 z-99 bg-[var(--el-color-black)]"
            onClick={handleClickOutside}
          ></div>
        ) : undefined}
        {/* 核心：根据projectCode有无值，切换渲染内容 */}
        {projectCode.value && !isVisible.value ? (
          // 1. 有projectCode（非空/非undefined）并且isVisible为false：渲染布局（renderLayout）
          renderLayout()
        ) : (
          // 2. 无projectCode（空/undefined）：渲染VisualScreen页面
          <VisualScreen />
        )}
        {/* <Backtop></Backtop> */}
        {/* 取消颜色自选择 */}
        {/* <Setting></Setting> */}
      </section>
    )
  }
})
</script>

<style lang="less" scoped>
@prefix-cls: ~'@{namespace}-layout';

.@{prefix-cls} {
  background-color: var(--app-content-bg-color);
  :deep(.@{elNamespace}-scrollbar__view) {
    height: 100% !important;
  }
}
</style>
