import dayjs from 'dayjs'
export type DateType = string | number | Date | dayjs.Dayjs

/**
 * 格式化日期
 * @param date 日期
 * @returns YYYY-MM-DD HH:mm:ss
 */
export const formatDateTime = (date: DateType) => {
  return dayjs(date).format('YYYY-MM-DD HH:mm:ss')
}
/**
 * 格式化日期
 * @param date 日期
 * @returns YYYY-MM-DD
 */
export const formatDate = (date: DateType) => {
  return dayjs(date).format('YYYY-MM-DD')
}
/**
 * 格式化时间
 * @param date 日期
 * @returns hh:mm:ss
 */
export const formatTime = (date: DateType) => {
  return dayjs(date).format('HH:mm:ss')
}

/**
 * 获取当前时间
 * @returns YYYY-MM-DD HH:mm:ss
 */
export const getDateTime = () => {
  return formatDateTime(new Date())
}