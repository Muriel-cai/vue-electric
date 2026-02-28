<template>
  <el-dialog
    title="获取位置信息"
    v-model="mapDialog"
    width="50em"
    draggable
    :before-close="handleClose"
  >
    <div>
      <div class="mb-10px">
        <el-input
          v-model="data.keyPoi"
          placeholder="请输入关键地址"
          class="input-with-select"
          @keyup.enter="methods.getKeyPoi"
        >
          <template #append> <el-button @click="methods.getKeyPoi"> 查找</el-button></template>
        </el-input>
      </div>
      <div class="amap-page-container mapCon">
        <el-amap
          ref="map"
          class="amap-demo"
          :mapStyle="`amap://styles/darkblue`"
          :center="data.center"
          :zoom="data.zoom"
          @init="init"
          @click="clickMap"
        />
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer text-center">
        <el-button @click="mapDialog = false">关闭</el-button>
        <el-button type="primary" @click="methods.handleSave"> 保存 </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script lang="ts">
import { reactive, onMounted, ref, defineExpose, defineComponent } from 'vue'
// import { , ElDialog, ElMessage } from 'element-plus'
import { ElDialog, ElInput, ElButton } from 'element-plus'
// import { extend, pick } from 'lodash-es'
import { ElAmap, ElAmapMarker, lazyAMapApiLoaderInstance } from '@vuemap/vue-amap'
// const emit = defineEmits(['save'])
// let amapManager = new AMapManager()
export default defineComponent({
  name: 'Map',
  components: { ElDialog, ElInput, ElButton },
  props: {
    paramAddress: {
      type: String,
      default: () => ''
    },
    paramGps: {
      type: String,
      default: () => ''
    },
    editType: {
      type: Number,
      default: () => 1
    },
    getPositionFlag: {
      type: Boolean,
      default: false
    }
  },
  emits: ['save'],
  setup(props, context) {
    const data = reactive({
      zoom: 12,
      map: '',
      center: [121.5273285, 31.21515044],
      draggable: false,
      visible: true,
      edit: false,
      poiCenter: '',
      address: '',
      locationMsg: {},
      keyPoi: '',
      keycenter: ''
    })

    const mapDialog = ref()
    onMounted(() => {
      // console.log(props.paramAddress, '===props.paramAddress')
    })
    const init = (map) => {
      data.map = map
    }
    const setDialog = () => {
      console.log(props.paramGps, '---setDialog--00', props.paramAddress)
      data.keyPoi = props.paramAddress
      data.keycenter = props.paramGps
      mapDialog.value = true
      if (data.keyPoi.length > 1) {
        methods.getKeyPoi()
      }
      // getBaseparams()
    }
    const clickMap = (event) => {
      // console.log('click map', event.lnglat)
      const center = [event.lnglat.lng, event.lnglat.lat]
      var geocoder = new AMap.Geocoder({
        city: '全国' // city 指定进行编码查询的城市，支持传入城市名、adcode 和 citycode
      })
      geocoder.getAddress(center, function (status, result) {
        // data.address = result.regeocode.formattedAddress
        console.log(result, result.center, '= this.address ===', result.regeocode.formattedAddress)
        data.poiCenter = event.lnglat.lng + ',' + event.lnglat.lat
        data.address = result.regeocode.formattedAddress
        const marker = new AMap.Marker({
          map: Map,
          position: data.center,
          icon: new AMap.Icon({
            size: new AMap.Size(30, 40), //图标的大小
            imageSize: new AMap.Size(30, 40),
            image: '//a.amap.com/jsapi_demos/static/demo-center/icons/poi-marker-red.png',
            imageOffset: new AMap.Pixel(0, 0)
          })
        })
        marker.setPosition(event.lnglat)
        marker.setLabel({
          offset: new AMap.Pixel(0, 0), //设置文本标注偏移量
          content: `<div class="tips" style="
                      background: rgba(0, 0, 0, 0.5); 
                      padding: 10px; 
                      border-radius: 5px;
                      font-size: 14px;
                      line-height: 22px;
                      color: #ccc;"><p > 具体地址：${data.address}</p><p>经纬度：${data.poiCenter} </p></div> `, //信息窗体的内容可以是任意html片段
          direction: 'top' //设置文本标注方位
        })
        data.map.add(marker)
        data.map.setFitView(marker)
      })
    }

    const methods = {
      closeDialog: () => {
        mapDialog.value = false
      },
      getKeyPoi: () => {
        console.log(data.keyPoi, '=====keyPoi---', '=== data.keycenter')

        lazyAMapApiLoaderInstance.then(() => {
          var geocoder = new AMap.Geocoder({
            city: '全国' // city 指定进行编码查询的城市，支持传入城市名、adcode 和 citycode
          })
          //根据经纬度来获取具体地址
          // if(data.keycenter )
          // geocoder.getAddress([data.keycenter], (status, result) => {
          //   if (status === 'complete' && result.info === 'OK') {
          //   }
          // })
          //根据地址来获取经纬度
          geocoder.getLocation(data.keyPoi, function (status, result) {
            if (status === 'complete' && result.geocodes.length) {
              var lnglat = result.geocodes[0].location
              const marker = new AMap.Marker({
                map: Map,
                position: data.center,
                icon: new AMap.Icon({
                  size: new AMap.Size(30, 40), //图标的大小
                  imageSize: new AMap.Size(30, 40),
                  image: '//a.amap.com/jsapi_demos/static/demo-center/icons/poi-marker-red.png',
                  imageOffset: new AMap.Pixel(0, 0)
                })
              })
              // document.getElementById('lnglat').value = lnglat
              data.poiCenter = lnglat.lng + ',' + lnglat.lat
              data.address = result.geocodes[0].formattedAddress
              console.log(result, '====结果', lnglat, '===')
              marker.setPosition(lnglat)
              marker.setLabel({
                offset: new AMap.Pixel(0, 0), //设置文本标注偏移量
                content: `<div class="tips" style="
                      background: rgba(0, 0, 0, 0.5); 
                      padding: 10px; 
                      border-radius: 5px;
                      font-size: 14px;
                      line-height: 22px;
                      color: #ccc;"><p > 具体地址：${data.address}</p><p>经纬度：${data.poiCenter} </p></div> `, //信息窗体的内容可以是任意html片段
                direction: 'top' //设置文本标注方位
              })
              data.map.add(marker)
              data.map.setFitView(marker)
            } else {
              log.error('根据地址查询位置失败')
            }
          })
        })
      },
      handleSave() {
        let params = {
          address: data.address,
          poiCenter: data.poiCenter
        }
        context.emit('save', params)
        mapDialog.value = false
      }
      // onUnmounted() {
      //   data.map.destroy()
      //   data.map = null
      // }
    }

    defineExpose({ setDialog })
    return {
      init,
      clickMap,
      onMounted,
      mapDialog,
      data,
      methods,
      setDialog
    }
  }
})
</script>

<style lang="less" scoped>
.mapCon {
  position: relative;
  height: 560px;

  #map {
    position: relative;
    width: 100%;
    padding: 0px;
    margin: 0px;
  }

  .fenceBox {
    position: absolute;
    bottom: 15px;
    left: 10px;
    padding: 14px;
    background: #fff;
  }
}
:deep(.el-vue-search-box-container input) {
  background: rgba(250, 250, 250, 0.5);
}
:deep(.amap-marker-label) {
  background-color: none;
  border: none;
}
.tips {
  background: rgba(0, 0, 0, 0.5);
  padding: 10px;
  border-radius: 5px;
  font-size: 14px;
  line-height: 22px;
  color: #ccc;
}
</style>
