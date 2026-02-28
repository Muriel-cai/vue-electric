import { DirectiveBinding } from 'vue'
// import { debounce } from 'lodash-es'

/**
 * table组件自适应hooks 用于table高度自适应
 * @param {string} id 表格ID
 * 备注table页的需给包裹分页的div添加class= paginationBox  其他页面分页不需要这个class
 */

interface ExHTMLElement extends HTMLElement {
  resizeListener: EventListener
}

export default {
  mounted: (el: ExHTMLElement, binding: DirectiveBinding) => {
    el.resizeListener = () => {
      setHeight(el, binding)
    }
    setHeight(el, binding)
    window.addEventListener('resize', el.resizeListener)
  },
  unmounted(el: ExHTMLElement) {
    window.removeEventListener('resize', el.resizeListener)
  },
  updated(el: ExHTMLElement, binding: DirectiveBinding) {
    setHeight(el, binding)
  }
}

// set el-table height
const setHeight = (el: ExHTMLElement, binding: DirectiveBinding) => {
  // const top = el.offsetTop + 90
  const top = el.getBoundingClientRect().top
  const bottom = binding?.value?.bottom || 55
  const pageHeight = window.innerHeight
  const height = `calc(100vh - ${top + bottom}px)`
  // console.log('pageHeight:', pageHeight, 'top:', top, 'bottom:', bottom)
  el.style.height = height
  // el.style.overflowY = 'auto' // 新增加
}
