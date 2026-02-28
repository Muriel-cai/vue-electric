/**
 * 通用数值格式化工具：支持任意“数值+换算系数”场景（阈值、温度、湿度等）
 * 核心能力：自动提取换算系数小数位、数值换算、单位拼接、批量处理、反向换算
 */

/**
 * 通用数据源泛型接口：约束数据源需包含“数值字段、换算系数字段、单位字段”
 * @template T 数据源类型
 * @param valueKey 数值字段名（如max_value、temp、humidity）
 * @param unitKey 换算系数字段名（如unit、coeff）
 * @param unitCharKey 物理单位字段名（如unit_char、unit_symbol）
 */
export type GenericDataWithUnit<T = Record<string, any>> = T & {
  [K in keyof T]: T[K] extends string | number | null | undefined ? T[K] : never
}

/**
 * 批量格式化结果泛型：在原数据基础上追加格式化字段
 * @template T 数据源类型
 * @param formatKey 格式化后字段的前缀（如formatMax、formatTemp）
 */
export type FormattedResult<T, FormatKey extends string> = T & {
  [K in `${FormatKey}Value`]: number
} & {
  [K in `${FormatKey}Text`]: string
}

/**
 * 批量反向格式化结果泛型：追加反向换算字段
 * @template T 数据源类型
 * @param reverseKey 反向换算后字段的前缀（如reverseMax、reverseTemp）
 */
export type ReverseFormattedResult<T, ReverseKey extends string> = T & {
  [K in `${ReverseKey}Value`]: number
} & {
  [K in `${ReverseKey}Text`]?: string
}

/**
 * 通用格式化配置项
 */
export interface GenericFormatOptions {
  fixed?: number // 强制小数位数（优先级高于从unit提取，默认不强制）
  min?: number // 数值最小值校验（低于此值按min处理，默认不校验）
  max?: number // 数值最大值校验（高于此值按max处理，默认不校验）
  emptyPlaceholder?: string // 空值占位符（默认空字符串）
  unitSeparator?: string // 数值与单位的分隔符（默认无分隔符，如"2.00A"）
}

/**
 * 通用反向格式化配置项（继承基础配置，新增反向专用配置）
 */
export interface ReverseGenericFormatOptions extends GenericFormatOptions {
  appendUnit?: boolean // 反向结果文本是否拼接单位（默认false）
}

/**
 * 1. 从换算系数中提取小数位数（通用版）
 * @param unit 换算系数（如"1"→0位、"0.01"→2位、"0.1"→1位）
 * @returns 小数位数（空值/非字符串返回0）
 */
export const getDecimalPlacesByUnit = (unit: string | number | null | undefined): number => {
  // 统一转为字符串处理（支持unit为数字类型，如1、0.01）
  const unitStr = unit == null ? '' : String(unit)
  if (!unitStr) return 0

  const decimalPart = unitStr.split('.')[1]
  return decimalPart ? decimalPart.length : 0
}

/**
 * 2. 通用数值换算与格式化（单值处理）
 * @param value 原始数值（支持字符串/数字/空值，如"0"、123、null）
 * @param unit 换算系数（支持字符串/数字/空值，如"0.01"、0.1）
 * @param unitChar 物理单位（如"A"、"V"、"℃"，可选）
 * @param options 格式化配置项（可选）
 * @returns 格式化结果（{ formattedValue: 数字, formattedText: 文本 }）
 */
export const formatGenericValue = (
  value: string | number | null | undefined,
  unit: string | number | null | undefined,
  unitChar?: string | null | undefined,
  options: GenericFormatOptions = {}
) => {
  const { fixed, min, max, emptyPlaceholder = '', unitSeparator = '' } = options

  // 步骤1：空值处理
  if (value == null || value === '') {
    return {
      formattedValue: NaN,
      formattedText: emptyPlaceholder
    }
  }

  // 步骤2：原始数值转数字（容错处理）
  const rawVal = Number(value)
  if (isNaN(rawVal)) {
    return {
      formattedValue: NaN,
      formattedText: emptyPlaceholder
    }
  }

  // 步骤3：换算系数处理（默认系数为1）
  const coeff = unit == null ? 1 : Number(unit)
  const realVal = isNaN(coeff) ? rawVal : rawVal * coeff

  // 步骤4：数值范围校验（可选）
  let validatedVal = realVal
  if (min !== undefined && validatedVal < min) validatedVal = min
  if (max !== undefined && validatedVal > max) validatedVal = max

  // 步骤5：小数位数处理（优先用配置的fixed，否则从unit提取）
  const decimalPlaces = fixed ?? getDecimalPlacesByUnit(unit)
  const formattedValue = Number(validatedVal.toFixed(decimalPlaces))

  // 步骤6：拼接单位文本（处理空单位、分隔符）
  const unitStr = unitChar == null ? '' : String(unitChar)
  const formattedText = unitStr
    ? `${formattedValue}${unitSeparator}${unitStr}`
    : String(formattedValue)

  return { formattedValue, formattedText }
}

/**
 * 4. 通用数值反向换算（单值处理：格式化后数值 → 原始基准数值）
 * @param formattedValue 格式化后的数值（如50，对应系数0.01时需还原为5000）
 * @param unit 换算系数（如"0.01"、0.1，与正向换算一致）
 * @param unitChar 物理单位（可选，仅用于拼接文本）
 * @param options 反向格式化配置项（可选）
 * @returns 反向换算结果（{ reversedValue: 数字, reversedText: 文本（可选） }）
 */
export const reverseFormatGenericValue = (
  formattedValue: string | number | null | undefined,
  unit: string | number | null | undefined,
  unitChar?: string | null | undefined,
  options: ReverseGenericFormatOptions = {}
) => {
  const { fixed, min, max, emptyPlaceholder = '', unitSeparator = '', appendUnit = false } = options

  // 步骤1：空值处理
  if (formattedValue == null || formattedValue === '') {
    return {
      reversedValue: NaN,
      reversedText: emptyPlaceholder
    }
  }

  // 步骤2：格式化数值转数字（容错处理）
  const formattedVal = Number(formattedValue)
  if (isNaN(formattedVal)) {
    return {
      reversedValue: NaN,
      reversedText: emptyPlaceholder
    }
  }

  // 步骤3：换算系数处理（默认系数为1，除数不能为0）
  const coeff = unit == null ? 1 : Number(unit)
  const realVal = isNaN(coeff) || coeff === 0 ? formattedVal : formattedVal / coeff

  // 步骤4：数值范围校验（可选）
  let validatedVal = realVal
  if (min !== undefined && validatedVal < min) validatedVal = min
  if (max !== undefined && validatedVal > max) validatedVal = max

  // 步骤5：小数位数处理（优先用配置的fixed，否则从unit提取）
  const decimalPlaces = fixed ?? getDecimalPlacesByUnit(unit)
  const reversedValue = Number(validatedVal.toFixed(decimalPlaces))

  // 步骤6：拼接单位文本（仅当配置appendUnit为true时处理）
  let reversedText = emptyPlaceholder
  if (!isNaN(reversedValue)) {
    reversedText = String(reversedValue)
    if (appendUnit && unitChar) {
      const unitStr = String(unitChar)
      reversedText = `${reversedValue}${unitSeparator}${unitStr}`
    }
  }

  return { reversedValue, reversedText }
}

/**
 * 3. 通用批量格式化（多数据+多字段处理）
 * @template T 数据源类型（如ThresholdConfig、TempData、HumidityData）
 * @param list 原始数据列表
 * @param config 批量配置（指定字段名、单位、格式化选项）
 * @returns 追加格式化字段的数据列表
 */
export const formatGenericList = <T extends GenericDataWithUnit>(
  list: T[],
  config: {
    // 需格式化的数值字段配置（支持多字段，如[{ key: 'max_value', formatKey: 'formatMax' }, ...]）
    valueFields: Array<{
      key: keyof T // 原始数值字段名（如'max_value'、'temp'）
      formatKey: string // 格式化后字段的前缀（如'formatMax'→生成formatMaxValue/formatMaxText）
    }>
    // 换算系数字段名（单个数据源共享一个系数，如'unit'）
    unitKey: keyof T
    // 物理单位字段名（可选，如'unit_char'）
    unitCharKey?: keyof T
    // 全局格式化配置（可选）
    formatOptions?: GenericFormatOptions
  }
) => {
  const { valueFields, unitKey, unitCharKey, formatOptions } = config

  return list.map((item) => {
    // 提取当前数据的换算系数和单位
    const itemUnit = item[unitKey]
    const itemUnitChar = unitCharKey ? item[unitCharKey] : undefined

    // 逐个处理数值字段，追加格式化结果
    const formattedItem = valueFields.reduce(
      (acc, { key, formatKey }) => {
        const rawValue = item[key]
        const { formattedValue, formattedText } = formatGenericValue(
          rawValue,
          itemUnit,
          itemUnitChar,
          formatOptions
        )

        // 追加格式化字段（如formatMaxValue、formatMaxText）
        acc[`${formatKey}Value`] = formattedValue
        acc[`${formatKey}Text`] = formattedText
        return acc
      },
      {} as Record<string, any>
    )

    // 合并原数据与格式化字段，返回泛型结果
    return { ...item, ...formattedItem } as FormattedResult<
      T,
      (typeof valueFields)[number]['formatKey']
    >
  })
}

/**
 * 5. 通用批量反向格式化（多数据+多字段处理）
 * @template T 数据源类型（如ThresholdConfig、TempData、HumidityData）
 * @param list 已格式化的数据列表
 * @param config 批量反向配置（指定字段名、单位、反向配置项）
 * @returns 追加反向换算字段的数据列表
 */
export const reverseFormatGenericList = <T extends GenericDataWithUnit>(
  list: T[],
  config: {
    // 需反向换算的数值字段配置
    reversedFields: Array<{
      key: keyof T // 格式化后的数值字段名（如'formatMaxValue'）
      reverseKey: string // 反向换算后字段的前缀（如'reverseMax'→生成reverseMaxValue/reverseMaxText）
    }>
    // 换算系数字段名（单个数据源共享一个系数，如'unit'）
    unitKey: keyof T
    // 物理单位字段名（可选，如'unit_char'）
    unitCharKey?: keyof T
    // 全局反向格式化配置（可选）
    reverseFormatOptions?: ReverseGenericFormatOptions
  }
) => {
  const { reversedFields, unitKey, unitCharKey, reverseFormatOptions } = config

  return list.map((item) => {
    // 提取当前数据的换算系数和单位
    const itemUnit = item[unitKey]
    const itemUnitChar = unitCharKey ? item[unitCharKey] : undefined

    // 逐个处理反向换算字段，追加结果
    const reversedItem = reversedFields.reduce(
      (acc, { key, reverseKey }) => {
        const formattedValue = item[key]
        const { reversedValue, reversedText } = reverseFormatGenericValue(
          formattedValue,
          itemUnit,
          itemUnitChar,
          reverseFormatOptions
        )

        // 追加反向换算字段（如reverseMaxValue、reverseMaxText）
        acc[`${reverseKey}Value`] = reversedValue
        acc[`${reverseKey}Text`] = reversedText
        return acc
      },
      {} as Record<string, any>
    )

    // 合并原数据与反向换算字段，返回泛型结果
    return { ...item, ...reversedItem } as ReverseFormattedResult<
      T,
      (typeof reversedFields)[number]['reverseKey']
    >
  })
}

/**
 * 阈值配置专用批量格式化（基于通用方法封装，兼容历史调用）
 * @param list 原始阈值列表（ThresholdConfig类型）
 * @param options 格式化配置项（可选）
 * @returns 带formatMax/formatMin的阈值列表
 */
import type { ThresholdConfig } from './your-threshold-type-path' // 导入原有ThresholdConfig类型
export const formatThresholdList = (list: ThresholdConfig[], options?: GenericFormatOptions) => {
  return formatGenericList<ThresholdConfig>(list, {
    // 映射原有阈值的max_value/min_value字段
    valueFields: [
      { key: 'max_value', formatKey: 'formatMax' },
      { key: 'min_value', formatKey: 'formatMin' }
    ],
    unitKey: 'unit', // 原有换算系数字段
    unitCharKey: 'unit_char', // 原有物理单位字段
    formatOptions: options
  })
}

/**
 * 阈值配置专用批量反向格式化（基于通用反向方法封装）
 * @param list 已格式化的阈值列表（带formatMaxValue/formatMinValue）
 * @param options 反向格式化配置项（可选）
 * @returns 带reverseMax/reverseMin的阈值列表
 */
export const reverseFormatThresholdList = (
  list: ThresholdConfig[],
  options?: ReverseGenericFormatOptions
) => {
  return reverseFormatGenericList<ThresholdConfig>(list, {
    // 映射格式化后的数值字段
    reversedFields: [
      { key: 'formatMaxValue', reverseKey: 'reverseMax' },
      { key: 'formatMinValue', reverseKey: 'reverseMin' }
    ],
    unitKey: 'unit', // 原有换算系数字段
    unitCharKey: 'unit_char', // 原有物理单位字段
    reverseFormatOptions: options
  })
}
