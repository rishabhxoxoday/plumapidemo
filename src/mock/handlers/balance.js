export function getBalance() {
  return {
    status: 200,
    body: {
      data: {
        getBalance: {
          balance: 2500.00,
          currency: 'USD',
          points: 250000,
          pointsCurrency: 'PTS',
          lastUpdated: new Date().toISOString(),
        },
      },
    },
  }
}
