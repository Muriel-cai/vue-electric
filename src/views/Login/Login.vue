<script setup lang="ts">
import { LoginForm, RegisterForm } from './components'
// import { ThemeSwitch } from '@/components/ThemeSwitch'
// import { LocaleDropdown } from '@/components/LocaleDropdown'
import { useI18n } from '@/hooks/web/useI18n'
import { underlineToHump } from '@/utils'
import { useAppStore } from '@/store/modules/app'
import { useDesign } from '@/hooks/web/useDesign'
import { ref } from 'vue'
import { ElScrollbar } from 'element-plus'

const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('login')

const appStore = useAppStore()

const { t } = useI18n()

const isLogin = ref(true)

const toRegister = () => {
  isLogin.value = false
}

const toLogin = () => {
  isLogin.value = true
}
</script>

<template>
  <div
    :class="prefixCls"
    class="h-[100%] relative lt-xl:bg-[var(--login-bg-color)] lt-sm:px-10px lt-xl:px-10px lt-md:px-10px"
  >
    <div class="relative" style="z-index: 2">
      <ElScrollbar class="h-full">
        <div class="relative flex mx-auto min-h-100vh">
          <div class="flex-1 p-30px lt-sm:p-10px relative">
            <div
              class="flex justify-between items-center text-white at-2xl:justify-end at-xl:justify-end"
            >
              <!-- <div class="flex items-center at-2xl:hidden at-xl:hidden">
                <img src="@/assets/imgs/logo.png" alt="" class="w-48px h-48px mr-10px" />
                <span class="text-20px font-bold">{{ underlineToHump(appStore.getTitle) }}</span>
              </div> -->

              <!-- <div class="flex justify-end items-center space-x-10px">
              <ThemeSwitch />
              <LocaleDropdown class="lt-xl:text-white dark:text-white" />
            </div> -->
            </div>
            <!-- <div class="flex justify-center items-center h-[calc(100%-60px)]">
              <TransitionGroup
                appear
                tag="div"
                enter-active-class="animate__animated animate__bounceInRight"
              >
                <img src="@/assets/imgs/login_bg.png" alt="" />
              </TransitionGroup>
            </div> -->
          </div>
          <div :class="`${prefixCls}__right flex-1  relative p-30px `">
            <Transition appear enter-active-class="animate__animated animate__bounceInLeft">
              <div
                class="h-full flex items-center m-auto w-[100%] at-2xl:max-w-450px at-xl:max-w-400px at-md:max-w-400px at-lg:max-w-400px"
              >
                <LoginForm
                  v-if="isLogin"
                  class="px-40px pt-30px h-auto m-auto lt-xl:light:bg-white"
                  @to-register="toRegister"
                />
                <RegisterForm
                  v-else
                  class="p-20px h-auto m-auto lt-xl:rounded-3xl lt-xl:light:bg-white"
                  @to-login="toLogin"
                />
              </div>
            </Transition>
          </div>
        </div>
      </ElScrollbar>
    </div>
  </div>
</template>

<style lang="less" scoped>
@prefix-cls: ~'@{namespace}-login';

.@{prefix-cls} {
  position: relative;
  overflow: auto;
  background: url('@/assets/imgs/login_bg.png') no-repeat left center;
  background-size: cover;
}
</style>
