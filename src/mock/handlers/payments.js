export function paymentHistory(request) {
  const { page = 1, limit = 10 } = request?.variables?.data || {}

  const transactions = [
    { invoiceNumber: 'INV-2024-0045', type: 'DEBIT', amount: 100.00, currency: 'USD', description: 'Amazon Gift Card x2 @ $50', date: '2024-11-15T10:30:45Z', closingBalance: 2500.00 },
    { invoiceNumber: 'INV-2024-0044', type: 'DEBIT', amount: 30.00, currency: 'USD', description: 'Netflix Gift Card x1 @ $30', date: '2024-11-10T14:20:30Z', closingBalance: 2600.00 },
    { invoiceNumber: 'INV-2024-0043', type: 'DEBIT', amount: 50.00, currency: 'USD', description: 'PlayStation Store Gift Card x1 @ $50', date: '2024-11-05T09:15:28Z', closingBalance: 2630.00 },
    { invoiceNumber: 'INV-2024-0042', type: 'CREDIT', amount: 1000.00, currency: 'USD', description: 'Wallet Top-up', date: '2024-10-30T12:00:00Z', closingBalance: 2680.00 },
    { invoiceNumber: 'INV-2024-0041', type: 'DEBIT', amount: 300.00, currency: 'USD', description: 'Visa Gift Card x3 @ $100', date: '2024-10-28T16:45:52Z', closingBalance: 1680.00 },
  ]

  return {
    status: 200,
    body: {
      data: {
        paymentHistory: {
          transactions,
          totalCount: transactions.length,
          page,
          limit,
        },
      },
    },
  }
}
