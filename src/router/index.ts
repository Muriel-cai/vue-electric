import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import type { App } from 'vue'
import { Layout, getParentLayout } from '@/utils/routerHelper'
import { useI18n } from '@/hooks/web/useI18n'

const { t } = useI18n()

export const constantRouterMap: AppRouteRecordRaw[] = [
  {
    path: '/',
    component: Layout,
    redirect: '/safety/EqMonitoring',
    name: 'Root',
    meta: {
      hidden: true
    }
  },
  // {
  //   path: '/redirect',
  //   component: Layout,
  //   name: 'Redirect',
  //   children: [
  //     {
  //       path: '/redirect/:path(.*)',
  //       name: 'Redirect',
  //       component: () => import('@/views/Redirect/Redirect.vue'),
  //       meta: {}
  //     }
  //   ],
  //   meta: {
  //     hidden: true,
  //     noTagsView: true
  //   }
  // },
  {
    path: '/login',
    component: () => import('@/views/Login/Login.vue'),
    name: 'Login',
    meta: {
      hidden: true,
      title: t('router.login'),
      noTagsView: true
    }
  },
  {
    path: '/404',
    component: () => import('@/views/Error/404.vue'),
    name: 'NoFind',
    meta: {
      hidden: true,
      title: '404',
      noTagsView: true
    }
  }
]

export const asyncRouterMap: AppRouteRecordRaw[] = [
  // {
  //   path: '/dashboard',
  //   component: Layout,
  //   redirect: '/dashboard/analysis',
  //   name: 'Dashboard',
  //   meta: {
  //     title: '主控台',
  //     icon: 'ant-design:desktop-outlined',
  //     alwaysShow: true
  //   },
  //   children: [
  //     {
  //       path: 'analysis',
  //       component: () => import('@/views/Dashboard/Analysis.vue'),
  //       name: 'Analysis',
  //       meta: {
  //         title: '项目主页',
  //         noCache: true,
  //         affix: true //  是否显示在 页头的TagsView中 并不能被手动删除
  //       }
  //     }
  //   ]
  // },
  // {
  //   path: '/Management',
  //   component: Layout,
  //   redirect: '/Management/ProjectView/index',
  //   name: 'Management',
  //   meta: {
  //     title: '基本数据',
  //     icon: 'ant-design:appstore-outlined',
  //     alwaysShow: true
  //   },
  //   children: [
  //     {
  //       path: 'projectView',
  //       component: () => import('@/views/Management/ProjectView/view.vue'),
  //       name: 'ProjectView',
  //       meta: {
  //         title: '项目管理',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'projectTeam',
  //       component: () => import('@/views/Management/ProjectTeam/index.vue'),
  //       name: 'ProjectTeam',
  //       meta: {
  //         title: '项目组管理',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'electricBox',
  //       component: () => import('@/views/Management/ElectricBox/index.vue'),
  //       name: 'ElectricBox',
  //       meta: {
  //         title: '电箱设备管理',
  //         noCache: true
  //       }
  //     },
  //     // {
  //     //   path: 'device',
  //     //   component: () => import('@/views/Management/Device/index.vue'),
  //     //   name: 'Device',
  //     //   meta: {
  //     //     title: '设备管理',
  //     //     noCache: true
  //     //   }
  //     // },
  //     {
  //       path: 'SIMCard',
  //       component: () => import('@/views/Management/SIMCard/index.vue'),
  //       name: 'SIMCard',
  //       meta: {
  //         title: 'SIM卡管理',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'SIMCardBind',
  //       component: () => import('@/views/Management/SIMCardBind/index.vue'),
  //       name: 'SIMCardBind',
  //       meta: {
  //         title: '设备SIM卡绑定信息',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'deviceModel',
  //       component: () => import('@/views/Management/DeviceModel/index.vue'),
  //       name: 'DeviceModel',
  //       meta: {
  //         title: '设备型号管理',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'factory',
  //       component: () => import('@/views/Management/Factory/index.vue'),
  //       name: 'Factory',
  //       meta: {
  //         title: '厂家信息',
  //         noCache: true
  //       }
  //     }
  //   ]
  // },
  // {
  //   path: '/safety',
  //   component: Layout,
  //   redirect: '/safety/EqMonitoring/index',
  //   name: 'Safety',
  //   meta: {
  //     title: '安全监控',
  //     icon: 'ant-design:appstore-outlined',
  //     alwaysShow: true
  //   },
  //   children: [
  //     {
  //       path: 'eqMonitoring',
  //       component: () => import('@/views/safety/EqMonitoring/index.vue'),
  //       name: 'EqMonitoring',
  //       meta: {
  //         title: '设备监控',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'workOrder',
  //       component: () => import('@/views/safety/WorkOrder/index.vue'),
  //       name: 'WorkOrder',
  //       meta: {
  //         title: '工单管理',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'abnormalVoltage',
  //       component: () => import('@/views/safety/abnormalVoltage.vue'),
  //       name: 'AbnormalVoltage',
  //       meta: {
  //         title: '过欠压',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'overcurrentOverload',
  //       component: () => import('@/views/safety/overcurrentOverload.vue'),
  //       name: 'OvercurrentOverload',
  //       meta: {
  //         title: '过流过载',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'leakageAlarm',
  //       component: () => import('@/views/safety/leakageAlarm.vue'),
  //       name: 'LeakageAlarm',
  //       meta: {
  //         title: '漏电流',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'allAlarms',
  //       component: () => import('@/views/safety/allAlarms.vue'),
  //       name: 'AllAlarms',
  //       meta: {
  //         title: '全部报警',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'temperatureAlarm',
  //       component: () => import('@/views/safety/temperatureAlarm.vue'),
  //       name: 'TemperatureAlarm',
  //       meta: {
  //         title: '温度报警',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'shortCircuitAlarm',
  //       component: () => import('@/views/safety/shortCircuitAlarm.vue'),
  //       name: 'ShortCircuitAlarm',
  //       meta: {
  //         title: '短路报警',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'phaseWarn',
  //       component: () => import('@/views/safety/phaseWarn.vue'),
  //       name: 'PhaseWarn',
  //       meta: {
  //         title: '三相报警',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'ocWarn',
  //       component: () => import('@/views/safety/ocWarn.vue'),
  //       name: 'OcWarn',
  //       meta: {
  //         title: '开合闸报警',
  //         noCache: true
  //       }
  //     }
  //   ]
  // },
  // {
  //   path: '/Energy',
  //   component: Layout,
  //   redirect: '/Energy/electricity',
  //   name: 'energy',
  //   meta: {
  //     title: '数据统计',
  //     icon: 'ant-design:bar-chart-outlined',
  //     alwaysShow: true
  //   },
  //   children: [
  //     {
  //       path: 'electricity',
  //       component: () => import('@/views/Energy/electricity.vue'),
  //       name: 'Electricity',
  //       meta: {
  //         title: '电量统计',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'Maintenance',
  //       component: () => import('@/views/Energy/Maintenance/index.vue'),
  //       name: 'maintenance',
  //       meta: {
  //         title: '维护统计',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'load',
  //       component: () => import('@/views/Energy/load.vue'),
  //       name: 'Load',
  //       meta: {
  //         title: '负载统计',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'alarmCount',
  //       component: () => import('@/views/Energy/AlarmCount/index.vue'),
  //       name: 'AlarmCount',
  //       meta: {
  //         title: '告警统计',
  //         noCache: true
  //       }
  //     }
  //   ]
  // },

  // {
  //   path: '/Equipment',
  //   component: Layout,
  //   redirect: '/Equipment/Device/index',
  //   name: 'Equipment',
  //   meta: {
  //     title: '设备概况',
  //     icon: 'ant-design:file-text-outlined',
  //     alwaysShow: true
  //   },
  //   children: [
  //     {
  //       path: 'projectOverview',
  //       component: () => import('@/views/Equipment/ProjectOverview/index.vue'),
  //       name: 'ProjectOverview',
  //       meta: {
  //         title: '项目概况',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'deviceOverview',
  //       component: () => import('@/views/Equipment/DeviceOverview/index.vue'),
  //       name: 'DeviceOverview',
  //       meta: {
  //         title: '设备概况',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'ydWaring',
  //       component: () => import('@/views/Equipment/YdWaring/index.vue'),
  //       name: 'YdWaring',
  //       meta: {
  //         title: '设备告警记录',
  //         noCache: true
  //       }
  //     }
  //   ]
  // },
  // {
  //   path: '/safety',
  //   component: Layout,
  //   redirect: '/safety/overview/index.vue',
  //   name: 'Safety',
  //   meta: {
  //     title: '安全监控',
  //     icon: 'ant-design:safety-outlined',
  //     alwaysShow: true
  //   },
  // children: [
  // {
  //   path: 'overview',
  //   component: () => import('@/views/safety/overview/index.vue'),
  //   name: 'Overview',
  //   meta: {
  //     title: '配电箱概况',
  //     noCache: true
  //   }
  // },
  //     {
  //       path: 'allAlarms',
  //       component: () => import('@/views/safety/allAlarms.vue'),
  //       name: 'AllAlarms',
  //       meta: {
  //         title: '所有告警',
  //         noCache: true
  //       }
  //     },

  //     {
  //       path: 'voltageAlarms',
  //       component: () => import('@/views/safety/voltageAlarms.vue'),
  //       name: 'VoltageAlarms',
  //       meta: {
  //         title: '电压告警',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'electricAlarms',
  //       component: () => import('@/views/safety/electricAlarms.vue'),
  //       name: 'ElectricAlarms',
  //       meta: {
  //         title: '电流告警',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'leakageAlarm',
  //       component: () => import('@/views/safety/leakageAlarm.vue'),
  //       name: 'LeakageAlarm',
  //       meta: {
  //         title: '漏电流报警',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'temperatureAlarm',
  //       component: () => import('@/views/safety/temperatureAlarm.vue'),
  //       name: 'TemperatureAlarm',
  //       meta: {
  //         title: '温度告警',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'temperature',
  //       component: () => import('@/views/safety/temperature.vue'),
  //       name: 'Temperature',
  //       meta: {
  //         title: '温度',
  //         noCache: true
  //       }
  //     },

  //     {
  //       path: 'electricityTheft',
  //       component: () => import('@/views/safety/electricityTheft.vue'),
  //       name: 'ElectricityTheft',
  //       meta: {
  //         title: '窃电报警',
  //         noCache: true
  //       }
  //     },

  //     {
  //       path: 'leakageInspection',
  //       component: () => import('@/views/safety/leakageInspection.vue'),
  //       name: 'LeakageInspection',
  //       meta: {
  //         title: '漏保自检',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'shortCircuitAlarm',
  //       component: () => import('@/views/safety/shortCircuitAlarm.vue'),
  //       name: 'ShortCircuitAlarm',
  //       meta: {
  //         title: '短路报警',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'abnormalVoltage',
  //       component: () => import('@/views/safety/abnormalVoltage.vue'),
  //       name: 'AbnormalVoltage',
  //       meta: {
  //         title: '过欠压',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'overcurrentOverload',
  //       component: () => import('@/views/safety/overcurrentOverload.vue'),
  //       name: 'OvercurrentOverload',
  //       meta: {
  //         title: '过流过载',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'electricFloatAlarm',
  //       component: () => import('@/views/safety/electricFloatAlarm.vue'),
  //       name: 'ElectricFloatAlarm',
  //       meta: {
  //         title: '电弧报警',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'phaseWarn',
  //       component: () => import('@/views/safety/phaseWarn.vue'),
  //       name: 'PhaseWarn',
  //       meta: {
  //         title: '三相报警',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'abnormalState',
  //       component: () => import('@/views/safety/abnormalState.vue'),
  //       name: 'AbnormalState',
  //       meta: {
  //         title: '异常状态',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'ocWarn',
  //       component: () => import('@/views/safety/ocWarn.vue'),
  //       name: 'ocWarn',
  //       meta: {
  //         title: '分合闸警示',
  //         noCache: true
  //       }
  //     }
  //   ]
  // },
  // {
  //   path: '/energy',
  //   component: Layout,
  //   redirect: '/energy/electricity',
  //   name: 'Energy',
  //   meta: {
  //     title: '能耗监管',
  //     icon: 'ant-design:bulb-outlined',
  //     alwaysShow: true
  //   },
  //   children: [
  //     {
  //       path: 'electricity',
  //       component: () => import('@/views/energy/electricity.vue'),
  //       name: 'Electricity',
  //       meta: {
  //         title: '电量',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'load',
  //       component: () => import('@/views/energy/load.vue'),
  //       name: 'Load',
  //       meta: {
  //         title: '负载',
  //         noCache: true
  //       }
  //     },
  //     {
  //       path: 'period',
  //       component: () => import('@/views/energy/period.vue'),
  //       name: 'Period',
  //       meta: {
  //         title: '电费统计',
  //         noCache: true
  //       }
  //     }

  // {
  //   path: 'price',
  //   component: () => import('@/views/energy/price.vue'),
  //   name: 'Price',
  //   meta: {
  //     title: '单价配置',
  //   }
  // },
  // {
  //   path: 'table',
  //   component: () => import('@/views/energy/table.vue'),
  //   name: 'Table',
  //   meta: {
  //     title: '表单测试',
  //     noCache: true
  //   }
  // }
  //   ]
  // },

  {
    path: '/authorization',
    component: Layout,
    redirect: '/authorization/user',
    name: 'Authorization',
    meta: {
      title: '系统管理',
      icon: 'ant-design:setting-outlined',
      alwaysShow: true
    },
    children: [
      {
        path: 'user',
        component: () => import('@/views/Authorization/User/User.vue'),
        name: 'User',
        meta: {
          title: t('router.user'),
          noCache: false
        }
      },
      {
        path: 'menu',
        component: () => import('@/views/Authorization/Menu/Menu.vue'),
        name: 'Menu',
        meta: {
          title: t('router.menuManagement'),
          noCache: true
        }
      },
      {
        path: 'department',
        component: () => import('@/views/Authorization/Department/Department.vue'),
        name: 'Department',
        meta: {
          title: t('router.department'),
          noCache: false
        }
      },
      {
        path: 'role',
        component: () => import('@/views/Authorization/Role/Role.vue'),
        name: 'Role',
        meta: {
          title: t('router.role')
        }
      },
      {
        path: 'Operation',
        component: () => import('@/views/Authorization/Operation/index.vue'),
        name: 'operation',
        meta: {
          title: '操作权限管理'
        }
      },
      {
        path: 'OperationList',
        component: () => import('@/views/Authorization/OperationList/index.vue'),
        name: 'operationList',
        meta: {
          title: '操作权限目录管理'
        }
      },
      {
        path: 'Gateway',
        component: () => import('@/views/Authorization/Gateway/index.vue'),
        name: 'gateway',
        meta: {
          title: '设备网关信息'
        }
      }
    ]
  }
  // // {
  //   path: '/WorkOrder',
  //   component: Layout,
  //   redirect: '/WorkOrder/maintenance',
  //   name: 'WorkOrder',
  //   meta: {
  //     title: '工单管理',
  //     icon: 'ant-design:schedule-outlined',
  //     alwaysShow: true
  //   },
  //   children: [
  //     {
  //       path: 'maintenance',
  //       component: () => import('@/views/WorkOrder/maintenance.vue'),
  //       name: 'Maintenance',
  //       meta: {
  //         title: '维保工单',
  //         noCache: true
  //       }
  //     }
  //   ]
  // },
  // {
  //   path: '/multiManage',
  //   component: Layout,
  //   redirect: '/multiManage/builtInTimer',
  //   name: 'MultiManage',
  //   meta: {
  //     title: '综合管控',
  //     icon: 'ant-design:dashboard-filled',
  //     alwaysShow: true
  //   },
  //   children: [
  //     {
  //       path: 'threShold',
  //       component: () => import('@/views/multiManage/threShold.vue'),
  //       name: 'ThreShold',
  //       meta: {
  //         title: '智能阀值配置',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'stealingElectricity',
  //       component: () => import('@/views/multiManage/stealingElectricity.vue'),
  //       name: 'StealingElectricity',
  //       meta: {
  //         title: '窃电监测配置',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'sceneControl',
  //       component: () => import('@/views/multiManage/sceneControl.vue'),
  //       name: 'SceneControl',
  //       meta: {
  //         title: '场景控制',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'builtInTimer',
  //       component: () => import('@/views/multiManage/builtInTimer.vue'),
  //       name: 'BuiltInTimer',
  //       meta: {
  //         title: '内置定时配置',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'latlongTimer',
  //       component: () => import('@/views/multiManage/latlongTimer.vue'),
  //       name: 'LatlongTimer',
  //       meta: {
  //         title: '内置经纬定时',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'batchConfig',
  //       component: () => import('@/views/multiManage/batchConfig.vue'),
  //       name: 'BatchConfig',
  //       meta: {
  //         title: '批量配置',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'contrlTasks',
  //       component: () => import('@/views/multiManage/contrlTasks.vue'),
  //       name: 'ContrlTasks',
  //       meta: {
  //         title: '控制任务清单',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'groupConfig',
  //       component: () => import('@/views/multiManage/groupConfig.vue'),
  //       name: 'GroupConfig',
  //       meta: {
  //         title: '分组管理',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'loadManagement',
  //       component: () => import('@/views/multiManage/loadManagement.vue'),
  //       name: 'LoadManagement',
  //       meta: {
  //         title: '负载管理',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'deviceListControl',
  //       component: () => import('@/views/multiManage/deviceListControl.vue'),
  //       name: 'DeviceListControl',
  //       meta: {
  //         title: '设备列表与控制',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'dayExecuteList',
  //       component: () => import('@/views/multiManage/dayExecuteList.vue'),
  //       name: 'DayExecuteList',
  //       meta: {
  //         title: '每日执行列表',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'abnormalStateConfig',
  //       component: () => import('@/views/multiManage/abnormalStateConfig.vue'),
  //       name: 'AbnormalStateConfig',
  //       meta: {
  //         title: '异常状态监测配置',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'runningTense',
  //       component: () => import('@/views/multiManage/runningTense.vue'),
  //       name: 'RunningTense',
  //       meta: {
  //         title: '运行时态',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'linkageScene',
  //       component: () => import('@/views/multiManage/linkageScene.vue'),
  //       name: 'LinkageScene',
  //       meta: {
  //         title: '联动配置',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'workOrder',
  //       component: () => import('@/views/multiManage/workOrder.vue'),
  //       name: 'WorkOrder',
  //       meta: {
  //         title: '工单管理',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'charging',
  //       component: () => import('@/views/multiManage/charging.vue'),
  //       name: 'Charging',
  //       meta: {
  //         title: '计费系统',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'trafficRenewal',
  //       component: () => import('@/views/multiManage/trafficRenewal.vue'),
  //       name: 'TrafficRenewal',
  //       meta: {
  //         title: 'SIM卡管理',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'nurseList',
  //       component: () => import('@/views/multiManage/nurseList.vue'),
  //       name: 'NurseList',
  //       meta: {
  //         title: '用电看护',
  //         noCache: true,
  //         affix: true
  //       }
  //     },
  //     {
  //       path: 'report',
  //       component: () => import('@/views/multiManage/report.vue'),
  //       name: 'Report',
  //       meta: {
  //         title: '统计报告',
  //         noCache: true,
  //         affix: true
  //       }
  //     }
  //   ]
  // }
]

const router = createRouter({
  history: createWebHashHistory(),
  strict: true,
  routes: constantRouterMap as RouteRecordRaw[],
  scrollBehavior: () => ({ left: 0, top: 0 })
})

export const resetRouter = (): void => {
  const resetWhiteNameList = ['Redirect', 'Login', 'NoFind', 'Root']
  router.getRoutes().forEach((route) => {
    const { name } = route
    if (name && !resetWhiteNameList.includes(name as string)) {
      router.hasRoute(name) && router.removeRoute(name)
    }
  })
}

export const setupRouter = (app: App<Element>) => {
  app.use(router)
}

export default router
