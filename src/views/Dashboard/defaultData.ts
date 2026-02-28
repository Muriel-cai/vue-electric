// 头部设备数量信息
export const deviceList = [
  {
    url: new URL('@/assets/imgs/projectNum.png', import.meta.url).href,
    num: 755100,
    text: '项目数'
  },
  {
    url: new URL('@/assets/imgs/deviceNum.png', import.meta.url).href,
    num: 9850,
    text: '设备数'
  },
  {
    url: new URL('@/assets/imgs/onLineNum.png', import.meta.url).href,
    num: 7562,
    text: '在线数'
  },
  {
    url: new URL('@/assets/imgs/offLineNum.png', import.meta.url).href,
    num: 5850,
    text: '离线数'
  },
  {
    url: new URL('@/assets/imgs/alarmsNum.png', import.meta.url).href,
    num: 5850,
    text: '告警数'
  },
  {
    url: new URL('@/assets/imgs/processedNum.png', import.meta.url).href,
    num: 5850,
    text: '已处理'
  }
]
// 表格数据

export const policeList = {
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
    },
    {
      address: '1栋,1单元,B813322F82A8',
      channelTitle: '总路',
      chnlAddr: 1,
      classify: -100,
      createTime: '2023-11-21 15:36:40',
      equipmentType: 1,
      id: 233051702,
      info: '过压报警(A级)',
      linkman: '',
      linkmanTel: '',
      mac: 'B813322F82A8',
      macName: 'B813322F82A8',
      oc: true,
      onlineStatus: 1,
      passTime: '0',
      progress: 0.07,
      projectAddress: '广东省,深圳市,宝安区',
      projectCode: 'P00000069272',
      projectName: '曼顿石岩展厅',
      resId: 423468,
      stage: 0,
      status: true,
      time: '2023-11-21 15:36:34',
      typeNumber: 1007,
      valueDescribe: {
        unit: 'V',
        elecType: 5,
        threshold: '260',
        value: '288'
      }
    },
    {
      address: '1栋,1单元,B813322F82A8',
      channelTitle: '总路',
      chnlAddr: 1,
      classify: -100,
      createTime: '2023-11-21 15:35:32',
      equipmentType: 1,
      id: 233051823,
      info: '异常分闸',
      linkman: '',
      linkmanTel: '',
      mac: 'B813322F82A8',
      macName: 'B813322F82A8',
      oc: true,
      onlineStatus: 1,
      passTime: '0.1',
      progress: 0.1,
      projectAddress: '广东省,深圳市,宝安区',
      projectCode: 'P00000069272',
      projectName: '曼顿石岩展厅',
      resId: 423468,
      stage: 0,
      status: true,
      time: '2023-11-21 15:35:25',
      typeNumber: 1005,
      valueDescribe: ''
    }
  ],
  success: true,
  code: '0'
}
