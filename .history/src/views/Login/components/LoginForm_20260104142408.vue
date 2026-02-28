<script setup lang="tsx">
import Layout from '@/layout/Layout.vue'
import { reactive, ref, watch, onMounted } from 'vue'
import { Form, FormSchema } from '@/components/Form'
import { ElInput, ElButton, ElCheckbox, ElLink, ElMessage } from 'element-plus'
import { useForm } from '@/hooks/web/useForm'
import {
  loginApi,
  getTestRoleApi,
  getAdminRoleApi,
  loginVcodeApi,
  getMenuApi,
  getProfileApi
} from '@/api/login'
import { useStorage } from '@/hooks/web/useStorage'
import { useAppStore } from '@/store/modules/app'
import { usePermissionStore } from '@/store/modules/permission'
import { useRouter } from 'vue-router'
import type { RouteLocationNormalizedLoaded, RouteRecordRaw } from 'vue-router'
import { UserType } from '@/api/login/types'
import { useValidator } from '@/hooks/web/useValidator'
import { useDesign } from '@/hooks/web/useDesign'
import CryptoJS from 'crypto-js'
import logoImg from '@/assets/imgs/logo.png'
// import setRouter from './setRouter'
import { transformToStandardRoute } from '@/views/Login/components/setRouter'
import { initWebSocket } from '@/utils/websocket' // 引入手动初始化WebSocket的函数
const { required } = useValidator()
const emit = defineEmits(['to-register'])

const appStore = useAppStore()

const permissionStore = usePermissionStore()

const { currentRoute, addRoute, push } = useRouter()

const { setStorage } = useStorage()

const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('form')

const rules = {
  username: [required()],
  password: [required()],
  captcha: [required()]
}
const verifyCodeImg = ref('')
const captchaId = ref('')

const schema = reactive<FormSchema[]>([
  {
    field: 'other',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: () => {
          return (
            <div class="w-[100%] flex items-center justify-center mb-16px">
              <img src={logoImg} alt="" class="w-24px h-26px mr-10px" />
              <span class="text-24px loginTitle  text-[var(--el-color-white)]">
                安全用电管理平台
              </span>
            </div>
          )
        }
      }
    }
  },
  {
    field: 'username',
    label: '',
    value: 'admin',
    component: 'Input',
    colProps: {
      span: 24
    },
    componentProps: {
      placeholder: '请输入用户名',
      style: {
        backgroundColor: '#fff',
        boxShadow: 'none',
        borderRadius: '0px',
        height: '38px'
      },
      // 通过 prefix 插槽插入 i 标签（Element Input 内置插槽）
      slots: {
        prefix: () => <i class="iconfont icon-geren2"></i>
      }
    }
  },
  {
    field: 'password',
    label: '',
    value: 'Admin@8899',
    component: 'InputPassword',
    colProps: {
      span: 24
    },
    componentProps: {
      placeholder: '请输入密码',
      style: {
        width: '100%',
        boxShadow: 'none',
        borderRadius: '5px',
        height: '38px'
      },
      slots: {
        prefix: () => <i class="iconfont icon-mima" style="font-size:16px; color:#999;"></i>
      }
    }
  },
  {
    field: 'code',
    label: '',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: (formData) => {
          return (
            <div class="w-[100%] flex items-center justify-center mb-16px">
              <ElInput v-model={formData.captcha} placeholder="请输入验证码" />
              <img
                src={verifyCodeImg.value}
                alt=""
                class="w-150px h-38px  cursor-pointer"
                onClick={checkImg}
              />
            </div>
          )
        }
      }
    }
  },
  {
    field: 'tool',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: () => {
          return (
            <>
              <div class="flex justify-between items-center w-[100%]">
                <ElCheckbox v-model={remember.value} label="记住我" size="small" />
                <ElLink underline={false} class="forgotPsd">
                  忘记密码
                </ElLink>
              </div>
            </>
          )
        }
      }
    }
  },
  {
    field: 'login',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: () => {
          return (
            <>
              <div class="w-[100%] mb-20px h-40px" style="borderRadius: 8px;">
                <ElButton
                  type="primary"
                  loading={loading.value}
                  class="w-[100%] h-40px loginBtn"
                  onClick={signIn}
                >
                  登录
                </ElButton>
              </div>
              {/* <div class="w-[100%] mt-15px">
                <ElButton class="w-[100%]" onClick={toRegister}>
                  {t('login.register')}
                </ElButton>
              </div> */}
            </>
          )
        }
      }
    }
  }
])

const remember = ref(false)

const { formRegister, formMethods } = useForm()
const { getFormData, getElFormExpose } = formMethods

const loading = ref(false)
onMounted(() => {
  getVcode()
})
const redirect = ref<string>('')
const checkImg = () => {
  getVcode()
}
watch(
  () => currentRoute.value,
  (route: RouteLocationNormalizedLoaded) => {
    redirect.value = route?.query?.redirect as string
  },
  {
    immediate: true
  }
)
// 获取登录验证码
const getVcode = () => {
  loginVcodeApi()
    .then((res) => {
      // console.log(res.data, '验证码---', res.data.img)
      verifyCodeImg.value = res.data.image_data
      captchaId.value = res.data.captcha_id
      appStore.setLoginToken(res.data.token)
      // wsCache.set(appStore.getLoginToken, res.data)
      setStorage('token', res.data.token)
    })
    .catch((err) => {
      console.log(err)
    })
}
// 登录
const signIn = async () => {
  const formRef = await getElFormExpose()
  await formRef?.validate(async (isValid) => {
    if (isValid) {
      loading.value = true
      const formData = await getFormData<UserType>()
      let pswStr = formData.password + ':CNooEE'
      formData.password = CryptoJS.MD5(pswStr).toString(CryptoJS.enc.Hex).toLowerCase()
      formData.captcha_id = captchaId.value
      // debugger
      try {
        const res = await loginApi(formData)
        // console.log(res, '=======')
        if (res.code !== 200) {
          if (res.message == '验证码错误') {
            getVcode()
          }
          return
        }
        if (res) {
          setStorage(appStore.getUserInfo, res.data)
          appStore.setLoginToken(res.data.token)
          appStore.setDynamicRouter(true) //动态路由需要的
          // wsCache.set(appStore.getLoginToken, res.data)
          setStorage('token', res.data.token)
          // alarmWs.init(res.data.token)
          // console.log(appStore.getDynamicRouter, 'appStore.getDynamicRouter')
          // getProfileApi()
          // 是否使用动态路由
          // initWebSocket(res.data.token)
          if (appStore.getDynamicRouter) {
            getMenulist() // 动态路由需要的
          } else {
            await permissionStore.generateRoutes('static').catch(() => {})
            permissionStore.getAddRouters.forEach((route) => {
              addRoute(route as RouteRecordRaw) // 动态添加可访问路由表
            })
            permissionStore.setIsAddRouters(true)
            push({ path: redirect.value || permissionStore.addRouters[0].path })
          }
        }
      } finally {
        loading.value = false
      }
    }
  })
}
const getProfileApi = async () => {
  const res = await getProfileApi()
  if (res) {
  }
}
// 获取角色信息
// 重写 getMenulist：先获取完整 menuList，再执行存储、路由生成
const getMenulist = async () => {
  try {
    const menuRes = await getMenuApi() // 等待接口响应，避免异步嵌套
    if (menuRes?.code !== 200) {
      throw new Error(`菜单接口请求失败：${menuRes?.message || '未知错误'}`)
    }
    const rawMenuList = Array.isArray(menuRes.data) ? menuRes.data : Object.values(menuRes.data)
    if (rawMenuList.length === 0) {
      ElMessage.warning('未获取到任何菜单权限，无法加载路由')
      return // 无菜单数据时终止，避免后续无效操作
    }
    // 3. 第三步：转换为标准路由格式，生成完整 menuList（此时 menuList 已完整）
    const menuList = rawMenuList
      .map((item) => {
        const standardRoute = transformToStandardRoute(item)
        // console.log('转换后的标准路由：', standardRoute)
        // 额外校验：确保转换后的路由格式合法（避免无效路由导致崩溃）
        if (!standardRoute?.path || !standardRoute?.component) {
          // console.warn('跳过非法路由（缺少 path/component）：', item)
          return null // 标记非法路由，后续过滤
        }
        return standardRoute
      })
      .filter(Boolean) // 过滤掉 null 的非法路由，确保 menuList 纯净

    // 4. 第四步：确认拿到完整 menuList 后，再执行后续操作（存储、路由生成）
    if (menuList.length === 0) {
      ElMessage.error('所有菜单转换为路由失败，请检查路由转换函数')
      return
    }

    // 后续操作：存储路由 → 生成动态路由 → 添加路由（均在 menuList 完整后执行）
    // 4.1 存储完整 menuList 到本地（此时 menuList 已确保完整）
    setStorage('roleRouters', menuList)
    // console.log('已存储完整菜单路由：', menuList)

    // 4.2 生成动态路由（根据配置选择 server/frontEnd 模式）
    const routeMode =
      appStore.getDynamicRouter && appStore.getServerDynamicRouter ? 'server' : 'frontEnd'
    // 等待路由生成完成（关键：确保路由生成基于完整 menuList）
    await permissionStore.generateRoutes(routeMode, menuList)

    // 4.3 动态添加路由到路由器（从权限 store 中获取生成好的路由）
    const dynamicRoutes = permissionStore.getAddRouters
    if (dynamicRoutes.length === 0) {
      ElMessage.warning('权限中心未生成可访问的路由，请检查权限配置')
      return
    }
    // 遍历添加路由（确保每个路由格式合法）
    dynamicRoutes.forEach((route) => {
      addRoute(route as RouteRecordRaw)
      // console.log('成功添加动态路由：', route.path)
    })
    // 4.4 标记路由已添加，跳转页面（最终步骤）
    permissionStore.setIsAddRouters(true)
    // 跳转：优先跳登录前的重定向地址，无则跳第一个路由
    const targetPath = dynamicRoutes[0]?.redirect  || redirect.value || '/safety/EqMonitoring'
    console.log(
      redirect.value,
      '----,这个 redirect.value-',
      dynamicRoutes[0]?.redirect,
      '------dynamicRoutes[0]?.path',
      permissionStore.addRouters[0]
    )
    await push({ path: targetPath }) // 等待跳转完成
    // ElMessage.success('菜单路由加载成功，已跳转至目标页面')
  } catch (err) {
    // 捕获整个流程的错误（接口、转换、路由生成的所有异常）
    // console.error('获取菜单并加载路由失败：', err)
    ElMessage.error('页面加载失败，请刷新重试或联系管理员')
    // 错误时跳转回登录页（可选，根据业务需求
    await push({ path: '/login' })
  }
}
// 去注册页面
const toRegister = () => {
  emit('to-register')
}
</script>

<template>
  <div :class="(prefixCls, 'loginForm')">
    <Form
      :schema="schema"
      ref="formRegister"
      :rules="rules"
      label-position="top"
      hide-required-asterisk
      @register="formRegister"
      class=""
    />
    <span class="corner-bottom-left"></span>
    <span class="corner-bottom-right"></span>
  </div>
</template>

<style lang="less" scoped>
:deep(.loginTitle) {
  font-weight: 600;
  font-family: 'PingFang SC';
}
.loginForm {
  position: relative;
  background: rgba(0, 0, 0, 0.24) !important;
  border: 1px solid #203041 !important;
  border-radius: 8px;
}
/* 四个角的公共样式 */
.loginForm::before,
.loginForm::after,
.loginForm .corner-bottom-left,
.loginForm .corner-bottom-right {
  content: '';
  position: absolute;
  width: 26px;
  height: 26px;
  z-index: 1; /* 确保显示在容器上层 */
}
/* 左上角 */
.loginForm::before {
  top: -2px;
  left: -2px;
  border-top-left-radius: 8px;
  border-left: 4px solid var(--el-color-primary);
  border-top: 4px solid var(--el-color-primary);
}
/* 右下上角 */
.loginForm::after {
  top: -2px;
  right: -2px;
  border-top-right-radius: 8px;
  border-right: 4px solid var(--el-color-primary);
  border-top: 4px solid var(--el-color-primary);
}
/* 左下角 */
.corner-bottom-left {
  bottom: -2px;
  left: -2px;
  border-bottom-left-radius: 8px;
  border-left: 4px solid var(--el-color-primary);
  border-bottom: 4px solid var(--el-color-primary);
}
/* 右下角 */
.corner-bottom-right {
  display: inline-block;
  bottom: -2px;
  right: -2px;
  border-bottom-right-radius: 8px;
  border-right: 4px solid var(--el-color-primary);
  border-bottom: 4px solid var(--el-color-primary);
}
:deep(.loginBtn) {
  height: 40px !important;
}
:deep(.el-form-item__label) {
  color: var(--el-color-black);
}
:deep(.forgotPsd) {
  color: #919299 !important;
}
:deep(.el-input) {
  background: rgba(49, 51, 54, 0.35) !important;
  height: 38px;
}
:deep(.el-input__wrapper) {
  box-shadow: none;
  background: rgba(49, 51, 54, 0.35) !important;
  border: 1px solid rgba(38, 45, 56, 1);
  border-radius: 2px;
}
:deep(.el-checkbox__label) {
  // border-color: rgba(0, 0, 0, 0.25);
  color: #919299;
}
:deep(.el-input__inner) {
  color: #919299 !important;
}
:deep(input:-internal-autofill-selected) {
  background: none !important;
}
</style>
