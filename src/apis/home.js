import httpInstance from '@/utils/http'

export function getBannerAPI() {
  return httpInstance({
    url: '/home/banner'
  })
}

/**
 * 获取新鲜好物
 * @returns {*}
 * 完整如下：
 * export const findNewAPI = (params) => {
 *   return httpInstance({
 *     url: '/home/new',
 *     method: 'GET', // 可以显式指定
 *     params: params, // 传递 URL 查询参数
 *     headers: {
 *       'Content-Type': 'application/json'
 *     }
 *   })
 * }
 */
export const findNewAPI = () => {
  return httpInstance({
    url: '/home/new'
  })
}

export const findHotAPI = () => {
  return httpInstance({
    url: '/home/hot'
  })
}
// 和httpInstance的形参数量不一致，所以没起作用
// export const findHotAPI = () => {
//   return httpInstance('/home/hot','get',{})
// }

export const getGoodsAPI = () => {
  return httpInstance({
    url: '/home/goods'
  })
}
