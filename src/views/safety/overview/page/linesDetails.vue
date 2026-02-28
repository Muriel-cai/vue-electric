<template>
  <div class="application">
    <!--表格树内容栏-->
    <div class="tableBox bg-[var(--conteng-bg-color)]">
      <div class="">
        <ElTable
          style="width: 100%"
          rowKey="id"
          :data="policeList.data"
          element-loading-text="加载中"
          class="listTable"
          :header-cell-style="{
            background: '#292D37  !important'
          }"
          :cell-style="{
            background: '#1F2229 !important'
          }"
        >
          <ElTableColumn
            prop="macName"
            label="设备别名"
            header-align="center"
            align="center"
            minWidth="110"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="mac"
            label="设备号"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="id"
            label="事件ID"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="address"
            label="地点"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="channelTitle"
            label="线路"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="info"
            label="报警类型"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="time"
            label="报警时间"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="progress"
            label="进度"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />
          <ElTableColumn
            prop="state"
            label="状态"
            header-align="center"
            align="center"
            minWidth="150"
            show-overflow-tooltip
          />

          <ElTableColumn fixed="right" header-align="center" align="center" width="65" label="操作">
            <template #default="scope">
              <ElButton
                link
                label="催促"
                size="small"
                perms="sys:menu:delete"
                type="primary"
                @click="handle(scope.row)"
                >催促
              </ElButton>
            </template>
          </ElTableColumn>
        </ElTable>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElButton, ElTable, ElTableColumn, ElTag } from 'element-plus'
const policeList = reactive({
  data: [
    {
      address: '1栋,1单元,B813322F82A8',
      channelTitle: '总路',
      chnlAddr: 1,
      classify: -100,
      createTime: '2023-11-21 15:37:30',
      equipmentType: 1,
      id: 233051891,
      info: '漏电报警',
      linkman: '',
      linkmanTel: '',
      mac: 'B813322F82A8',
      macName: 'B813322F82A8',
      oc: true,
      onlineStatus: 1,
      passTime: '0',
      progress: 0.03,
      projectAddress: '广东省,深圳市,宝安区',
      projectCode: 'P00000069272',
      projectName: '曼顿石岩展厅',
      resId: 423468,
      stage: 0,
      status: true,
      time: '2023-11-21 15:37:25',
      typeNumber: 2,
      valueDescribe: ''
    },
    {
      address: '1栋,1单元,B813322F82A8',
      channelTitle: '总路',
      chnlAddr: 1,
      classify: -200,
      createTime: '2023-11-21 15:37:27',
      equipmentType: 1,
      id: 233051504,
      info: '漏电预警',
      linkman: '',
      linkmanTel: '',
      mac: 'B813322F82A8',
      macName: 'B813322F82A8',
      oc: true,
      onlineStatus: 1,
      passTime: '0',
      progress: 0.0,
      projectAddress: '广东省,深圳市,宝安区',
      projectCode: 'P00000069272',
      projectName: '曼顿石岩展厅',
      resId: 423468,
      stage: 2,
      status: true,
      time: '2023-11-21 15:37:20',
      typeNumber: 12,
      valueDescribe: {
        unit: 'mA',
        elecType: 3,
        threshold: '15',
        value: '17.6'
      }
    },
    {
      address: '1栋,1单元,B813322F82A8',
      channelTitle: '总路',
      chnlAddr: 1,
      classify: -200,
      createTime: '2023-11-21 15:36:40',
      equipmentType: 1,
      id: 233051701,
      info: '过压预警',
      linkman: '',
      linkmanTel: '',
      mac: 'B813322F82A8',
      macName: 'B813322F82A8',
      oc: true,
      onlineStatus: 1,
      passTime: '0',
      progress: 0.0,
      projectAddress: '广东省,深圳市,宝安区',
      projectCode: 'P00000069272',
      projectName: '曼顿石岩展厅',
      resId: 423468,
      stage: 2,
      status: true,
      time: '2023-11-21 15:36:34',
      typeNumber: 14,
      valueDescribe: {
        unit: 'V',
        elecType: 5,
        threshold: '250',
        value: '288'
      }
    }
  ],
  success: true,
  code: '0'
})
</script>

<style lang="less" scoped></style>
