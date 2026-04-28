/**
 * Mock API Router
 * Maps Xoxoday query names → mock handler functions
 *
 * TO UPDATE WHEN API DOCS CHANGE:
 * 1. Update handler files in src/mock/handlers/
 * 2. Update mock data in src/mock/data/
 * 3. Add new query mappings below if new endpoints are added
 */

import { validateToken, refreshToken } from './handlers/auth'
import { getFilters } from './handlers/filters'
import { getVouchers } from './handlers/catalog'
import { getBalance } from './handlers/balance'
import { placeOrder, getOrderDetails, getOrderHistory } from './handlers/orders'
import { paymentHistory } from './handlers/payments'

export const mockRouter = {
  // Auth
  validateToken,
  refreshToken,

  // Catalog
  getFilters,
  getVouchers,

  // Account
  getBalance,

  // Orders
  placeOrder,
  getOrderDetails,
  getOrderHistory,

  // Payments
  paymentHistory,
}
