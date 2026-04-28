import { filtersData } from '../data/filters'

export function getFilters(request) {
  const categoryType = request?.variables?.data?.categoryType || 'giftcard'
  return {
    status: 200,
    body: {
      data: {
        getFilters: {
          ...filtersData.data.getFilters,
          categoryType,
        },
      },
    },
  }
}
