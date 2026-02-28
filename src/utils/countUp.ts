/**
 * 数字滚动动画
 * @param targetNum 目标数值
 * @param callback 每帧更新的回调函数
 * @param duration 动画时长(ms)，默认2000ms
 * @param step 步长（可选，不传则自动计算）
 */
export const countUp = (
  targetNum: number,
  callback: (num: number) => void,
  duration = 2000,
  step?: number
) => {
  let currentNum = 0 // 初始值
  const startTime = Date.now() // 动画开始时间

  // 自动计算步长（保证动画流畅）
  const autoStep = step || Math.max(1, Math.ceil(targetNum / (duration / 16)))

  // 动画帧函数
  const update = () => {
    const elapsedTime = Date.now() - startTime
    const progress = Math.min(elapsedTime / duration, 1) // 进度（0-1）

    // 计算当前值
    if (progress < 1) {
      currentNum = Math.min(targetNum, Math.floor(progress * targetNum))
      // 手动步长兜底（避免最后一步跳变）
      if (targetNum - currentNum < autoStep) {
        currentNum = targetNum
      } else {
        currentNum = Math.floor(currentNum / autoStep) * autoStep
      }
      callback(currentNum)
      requestAnimationFrame(update) // 继续下一帧
    } else {
      callback(targetNum) // 最后一帧直接设为目标值
    }
  }

  // 启动动画
  requestAnimationFrame(update)
}

