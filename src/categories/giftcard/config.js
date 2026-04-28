export const giftcardConfig = {
  label: 'Gift Cards',
  icon: '🎁',
  categoryType: 'giftcard',
  description: 'Global gift card brands — Amazon, Netflix, Apple, and 17 more',
  flows: [
    'validateToken → getFilters → getVouchers',
    'getBalance',
    'placeOrder → getOrderDetails',
    'getOrderHistory',
    'paymentHistory',
  ],
}
