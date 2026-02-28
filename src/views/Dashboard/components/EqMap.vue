<script lang="ts">
import { reactive, ref, onMounted, nextTick, defineComponent } from 'vue'
import { ElAmap, ElAmapMarker, registerMixin, lazyAMapApiLoaderInstance } from '@vuemap/vue-amap'

import img1 from '@/assets/imgs/project.png'
import { relative } from 'path'
export default defineComponent({
  name: 'Test',
  mixins: [registerMixin],
  setup() {
    const data = reactive({
      isMode: 'isEQ',
      zoom: 4.5,
      map: '',
      center: [108.16961, 30.276835],
      draggable: false,
      visible: true,
      styles: [
        {
          icon: {
            image: img1,
            fitZoom: 10, //最合适的级别
            scaleFactor: 2, //地图放大一级的缩放比例系数
            maxScale: 2, //最大放大比例
            minScale: 1 //最小放大比例
          }
        }
      ]
    })
    const markers = ref<any>([])
    const methods = {
      setView(type) {
        data.isMode = type
      }
    }
    const initMap = (map: any) => {
      console.log(map)
      lazyAMapApiLoaderInstance.then(() => {
        markers.value = [
          {
            position: [120.16961, 30.276835],
            id: 1,
            icon: new AMap.Icon({
              size: new AMap.Size(51, 56), //图标的大小
              imageSize: new AMap.Size(51, 56),
              image: img1,
              imageOffset: new AMap.Pixel(0, 0)
            })
          },
          {
            position: [116.488271, 39.986251],
            id: 2,
            icon: new AMap.Icon({
              size: new AMap.Size(51, 56), //图标的大小
              imageSize: new AMap.Size(51, 56),
              image: img1,
              imageOffset: new AMap.Pixel(0, 0)
            })
          }
        ]
      })
    }

    return {
      data,
      methods,
      markers,
      initMap
    }
  }
})
</script>

<template>
  <!--设备概况-->
  <div class="overview mb-16px bg-[var(--conteng-bg-color)]">
    <!-- <p class="flex justify-space-between items-center mb-4">
      <span
        class="text-14px textTab"
        :class="data.isMode == 'isEQ' ? `active` : ''"
        @click="methods.setView('isEQ')"
        >设备概况</span
      >
      <span
        class="text-14px textTab"
        :class="data.isMode == 'isProject' ? `active` : ''"
        @click="methods.setView('isProject')"
        >项目概况</span
      >
    </p> -->
    <div class="eqMap">
      <div id="app" style="height: 400px">
        <p class="eqMapTitle">项目分布情况</p>
        <el-amap
          :show-label="false"
          :center="data.center"
          :zoom="data.zoom"
          :mapStyle="`amap://styles/darkblue`"
          view-mode="3D"
          :pitch="20"
          @click="clickMap"
          @init="initMap"
          :plugin="plugin"
        >
          <el-amap-marker
            v-for="(marker, index) in markers"
            :key="index"
            :position="marker.position"
            :icon="marker.icon"
            @click="clickMarker"
          />
        </el-amap>
      </div>
    </div>
  </div>
</template>
<style scoped lang="less">
.overview {
  .textTab {
    position: relative;
    display: inline-block;
    padding: 10px;
    margin-left: 10px;
    cursor: pointer;
  }
  .active {
    position: relative;
    color: var(--el-color-primary);
    &::after {
      position: absolute;
      content: '';
      width: 100%;
      height: 2px;
      background: var(--el-color-primary);
      bottom: 0;
      left: 0;
    }
  }
  .eqMap {
    min-height: 300px;
    position: relative;
    .eqMapTitle {
      position: absolute;
      top: 16px;
      left: 24px;
      font-size: 16px;
      color: #ffffff;
      z-index: 3;
    }
  }
}
</style>
