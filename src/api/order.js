import request from '@/utils/request'

export const checkOrder = (mode, obj) => {
  return request.get('/checkout/order', {
    mode,
    delivery: 10,
    couponid: 0,
    isUsePoints: 0,
    ...obj
  })
}
