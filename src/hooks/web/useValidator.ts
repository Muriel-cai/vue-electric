import { useI18n } from '@/hooks/web/useI18n'
import { FormItemRule } from 'element-plus'

const { t } = useI18n()

interface LengthRange {
  min: number
  max: number
  message?: string
}

export const useValidator = () => {
  const required = (message?: string): FormItemRule => {
    return {
      required: true,
      message: message || t('common.required')
    }
  }

  const lengthRange = (options: LengthRange): FormItemRule => {
    const { min, max, message } = options

    return {
      min,
      max,
      message: message || t('common.lengthRange', { min, max })
    }
  }
  const minLength = (options: MinLengthOptions): FormItemRule => {
    const { min, message } = options
    return {
      min: min,
      message: message || `密码不能少于${min}位`,
      // 可选优化：仅对字符串生效（数组不触发此规则）
      trigger: 'blur', // 失焦触发（输入框常用）
      validator: (rule, val, callback) => {
        // 若值为空（配合 required 规则使用），或值是字符串且长度 >= min，则通过
        if (!val || (typeof val === 'string' && val.length >= min)) {
          callback()
        } else {
          callback(new Error(message || `密码不能少于${min}位`))
        }
      }
    }
  }
  const notSpace = (message?: string): FormItemRule => {
    return {
      validator: (_, val, callback) => {
        if (val?.indexOf(' ') !== -1) {
          callback(new Error(message || t('common.notSpace')))
        } else {
          callback()
        }
      }
    }
  }

  const notSpecialCharacters = (message?: string): FormItemRule => {
    return {
      validator: (_, val, callback) => {
        if (/[`~!@#$%^&*()_+<>?:"{},.\/;'[\]]/gi.test(val)) {
          callback(new Error(message || t('common.notSpecialCharacters')))
        } else {
          callback()
        }
      }
    }
  }

  return {
    required,
    minLength,
    lengthRange,
    notSpace,
    notSpecialCharacters
  }
}
