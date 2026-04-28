export const filtersData = {
  data: {
    getFilters: {
      filterGroups: [
        {
          filterGroupCode: 'CATEGORY',
          filterGroupName: 'Category',
          filters: [
            { filterCode: 'shopping', filterName: 'Shopping', count: 2 },
            { filterCode: 'entertainment', filterName: 'Entertainment', count: 5 },
            { filterCode: 'gaming', filterName: 'Gaming', count: 3 },
            { filterCode: 'travel', filterName: 'Travel', count: 2 },
            { filterCode: 'food_drink', filterName: 'Food & Drink', count: 1 },
            { filterCode: 'fashion', filterName: 'Fashion', count: 3 },
            { filterCode: 'home', filterName: 'Home', count: 1 },
            { filterCode: 'universal', filterName: 'Universal', count: 3 },
          ],
        },
        {
          filterGroupCode: 'DENOMINATION',
          filterGroupName: 'Denomination (USD)',
          filters: [
            { filterCode: 'denom_10', filterName: 'Under $25', count: 8 },
            { filterCode: 'denom_25', filterName: '$25 – $50', count: 12 },
            { filterCode: 'denom_100', filterName: '$50 – $100', count: 15 },
            { filterCode: 'denom_200', filterName: 'Above $100', count: 6 },
          ],
        },
        {
          filterGroupCode: 'COUNTRY',
          filterGroupName: 'Country',
          filters: [
            { filterCode: 'global', filterName: 'Global', count: 20 },
            { filterCode: 'us', filterName: 'United States', count: 15 },
            { filterCode: 'uk', filterName: 'United Kingdom', count: 10 },
            { filterCode: 'eu', filterName: 'Europe', count: 8 },
          ],
        },
      ],
    },
  },
}
