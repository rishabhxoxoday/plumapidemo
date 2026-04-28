import { giftCards } from '../data/giftcards'
import { orderHistoryData } from '../data/orders'

let sessionOrders = []

function generateVoucherCode(brand) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const seg = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `${brand.substring(0, 4).toUpperCase()}-${seg()}-${seg()}-${seg()}`
}

function generatePin() {
  return String(Math.floor(1000 + Math.random() * 9000))
}

function generateRedemptionToken() {
  return Array.from({ length: 24 }, () => 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)]).join('')
}

export function placeOrder(request) {
  const { productId, quantity = 1, denomination, poNumber, email, contact, tag, notifyReceiverEmail } = request?.variables?.data || {}

  if (!productId || !denomination || !email) {
    return {
      status: 400,
      body: { errors: [{ message: 'Missing required fields: productId, denomination, email', code: 400 }] },
    }
  }

  const product = giftCards.find(gc => gc.productId === productId)
  if (!product) {
    return { status: 404, body: { errors: [{ message: 'Product not found', code: 404 }] } }
  }

  const qty = parseInt(quantity) || 1
  const denom = parseFloat(denomination)
  const orderId = `ORD-${Date.now()}`

  const vouchers = Array.from({ length: qty }, () => {
    const token = generateRedemptionToken()
    return {
      voucherCode: generateVoucherCode(product.brand),
      pin: generatePin(),
      validity: product.expiryMonths > 0
        ? new Date(Date.now() + product.expiryMonths * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        : 'No expiry',
      redemptionUrl: `https://plum.gift/${token}`,
      redemptionToken: token,
    }
  })

  const order = {
    orderId,
    poNumber: poNumber || `PO-${Date.now()}`,
    productId,
    productName: product.name,
    brand: product.brand,
    bannerColor: product.bannerColor,
    logoUrl: product.logoUrl,
    denomination: denom,
    currency: product.currency,
    quantity: qty,
    totalAmount: denom * qty,
    status: 'DELIVERED',
    tag: tag || '',
    email,
    contact: contact || '',
    notifyReceiverEmail: notifyReceiverEmail || 0,
    createdAt: new Date().toISOString(),
    deliveredAt: new Date().toISOString(),
    vouchers,
  }

  sessionOrders.unshift(order)

  return {
    status: 200,
    body: {
      data: {
        placeOrder: {
          orderId: order.orderId,
          status: 'DELIVERED',
          totalAmount: order.totalAmount,
          currency: order.currency,
          email: order.email,
          vouchers: order.vouchers,
          message: 'Order placed successfully. Vouchers delivered to recipient email.',
        },
      },
    },
  }
}

export function getOrderDetails(request) {
  const { orderId } = request?.variables?.data || {}
  const order = sessionOrders.find(o => o.orderId === orderId)
    || orderHistoryData.find(o => o.orderId === orderId)

  if (!order) {
    return { status: 404, body: { errors: [{ message: 'Order not found', code: 404 }] } }
  }

  return { status: 200, body: { data: { getOrderDetails: order } } }
}

export function getOrderHistory(request) {
  const { page = 1, limit = 10 } = request?.variables?.data || {}
  const allOrders = [...sessionOrders, ...orderHistoryData]
  const start = (page - 1) * limit

  return {
    status: 200,
    body: {
      data: {
        getOrderHistory: {
          orders: allOrders.slice(start, start + limit),
          totalCount: allOrders.length,
          page, limit,
        },
      },
    },
  }
}
