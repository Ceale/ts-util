
/**
 * 异步地等待指定时间，基于Promise和setTimeout实现
 * @param time 时长，单位为毫秒
 * @returns void
 * @alias sleepAsync
 * 如果需要同步的等待方法，请使用`sleep`
 */
export const wait = async (time: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, time))
}

/**
 * @alias wait
 */
export const sleepAsync = wait

/**
 * 同步地等待指定时间，基于Atomics.wait实现
 * 
 * **(!)注意：仅在允许Atomics.wait且存在SharedArrayBuffer的环境可用！**
 * @param time 时长，单位为毫秒
 * @returns void
 * @alias waitSync
 * 如果需要异步的等待方法，请使用`wait`
 */
export const sleep = (time: number): void => {
    Atomics.wait(ia, 0, 0, time)
}
const ia = typeof SharedArrayBuffer !== "undefined" ? new Int32Array(new SharedArrayBuffer(4)) : null as never

/**
 * @alias sleep
 */
export const waitSync = sleep