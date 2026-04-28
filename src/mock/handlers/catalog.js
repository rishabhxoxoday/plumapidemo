import { giftCards } from '../data/giftcards'

export function getVouchers(request) {
  const { categoryType, limit = 20, page = 1, filters = [], sort } = request?.variables?.data || {}

  let results = [...giftCards]

  // Apply category filter
  if (filters.length > 0) {
    const categoryFilters = filters
      .filter(f => f.filterGroupCode === 'CATEGORY')
      .map(f => f.filterCode.toLowerCase())

    if (categoryFilters.length > 0) {
      results = results.filter(gc =>
        categoryFilters.some(cf => gc.category.toLowerCase().replace('&', '').replace(' ', '_').includes(cf.replace('_', '')))
      )
    }
  }

  // Apply sort
  if (sort === 'price_asc') results.sort((a, b) => a.denominations[0] - b.denominations[0])
  if (sort === 'price_desc') results.sort((a, b) => b.denominations[0] - a.denominations[0])
  if (sort === 'popular') results.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0))

  // Paginate
  const start = (page - 1) * limit
  const paginated = results.slice(start, start + limit)

  return {
    status: 200,
    body: {
      data: {
        getVouchers: {
          vouchers: paginated.map(gc => ({
            productId: gc.productId,
            name: gc.name,
            imageUrl: gc.imageUrl,
            logoUrl: gc.logoUrl,
            exchangeRates: gc.denominations.map(d => ({
              denomination: d,
              currency: gc.currency,
              exchangeRate: 1,
            })),
            categories: [gc.category],
            country: gc.country,
            expiryMonths: gc.expiryMonths,
            terms: gc.terms,
            // Extra fields for frontend use
            brand: gc.brand,
            bannerColor: gc.bannerColor,
            bannerTextColor: gc.bannerTextColor,
            rating: gc.rating,
            popular: gc.popular,
            pointsPerDollar: gc.pointsPerDollar,
          })),
          totalCount: results.length,
          page,
          limit,
        },
      },
    },
  }
}
