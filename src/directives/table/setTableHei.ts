import { DirectiveBinding } from 'vue'

/**
 * table组件自适应指令 用于table高度自适应
 * @param {string} id 表格ID
 * 备注：
 * 1. 传统分页（包裹分页的div添加class=paginationBox）按原有逻辑计算
 * 2. 新增分页紧跟table下方时，自动计算分页高度并适配
 */

interface ExHTMLElement extends HTMLElement {
  resizeListener: EventListener
  paginationEl?: HTMLElement // 缓存分页元素
}

// 分页默认高度（可根据实际UI调整）
const DEFAULT_PAGINATION_HEIGHT = 65
// 额外的间距补偿（防止滚动条出现）
const EXTRA_OFFSET = 8

export default {
  mounted: (el: ExHTMLElement, binding: DirectiveBinding) => {
    // 缓存分页元素，避免重复查询
    el.paginationEl = document.querySelector('.paginationBox') as HTMLElement
    el.resizeListener = () => {
      setHeight(el, binding)
    }
    setHeight(el, binding)
    window.addEventListener('resize', el.resizeListener)
  },
  unmounted(el: ExHTMLElement) {
    window.removeEventListener('resize', el.resizeListener)
    // 清理缓存
    el.paginationEl = undefined
  },
  updated(el: ExHTMLElement, binding: DirectiveBinding) {
    setHeight(el, binding)
  }
}

// 计算并设置表格高度
const setHeight = (el: ExHTMLElement, binding: DirectiveBinding) => {
  if (!el) return

  // 获取表格顶部距离视口的距离
  const top = el.getBoundingClientRect().top
  // 获取自定义的底部偏移值（优先级最高）
  const customBottom = binding?.value?.bottom

  let bottom = 0
  // 1. 存在paginationBox（传统分页）- 按原有逻辑
  if (el.paginationEl) {
    bottom = customBottom || DEFAULT_PAGINATION_HEIGHT
  }
  // 2. 新增分页紧跟表格下方 - 自动计算分页高度
  else {
    let nextPagination: HTMLElement | null = null
    // 优先查找兄弟节点中的分页
    if (el.nextElementSibling?.classList.contains('el-pagination')) {
      nextPagination = el.nextElementSibling as HTMLElement
    }
    // el.id 存在时，才用相邻选择器查找
    else if (el.id) {
      // 关键：增加id判空
      nextPagination = document.querySelector(`#${el.id} + .el-pagination`)
    }

    if (nextPagination) {
      // 计算分页元素的高度 + 间距
      const paginationHeight = nextPagination.offsetHeight || DEFAULT_PAGINATION_HEIGHT
      bottom = customBottom || paginationHeight + EXTRA_OFFSET
    }
    // 3. 无分页时使用默认值
    else {
      bottom = customBottom || EXTRA_OFFSET
    }
  }

  // 设置高度（使用calc确保自适应）
  el.style.height = `calc(100vh - ${top + bottom}px)`
  // el.style.overflowY = 'auto'
  // 防止高度为负数
  el.style.minHeight = '200px'
}
