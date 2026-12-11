// Mock data for development and demo purposes

import type { User, Client, Portfolio, Holding, Transaction, MarketData } from "./types"

export const mockUsers: User[] = [
  {
    id: "1",
    email: "john.doe@example.com",
    name: "John Doe",
    role: "client",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    email: "sarah.advisor@wealthfirm.com",
    name: "Sarah Johnson",
    role: "advisor",
    createdAt: new Date("2023-06-01"),
    updatedAt: new Date("2023-06-01"),
  },
  {
    id: "3",
    email: "admin@wealthfirm.com",
    name: "Admin User",
    role: "admin",
    createdAt: new Date("2023-01-01"),
    updatedAt: new Date("2023-01-01"),
  },
]

export const mockClients: Client[] = [
  {
    id: "1",
    userId: "1",
    advisorId: "2",
    riskProfile: "moderate",
    investmentGoals: ["Retirement", "Wealth Preservation", "Tax Optimization"],
    totalAssets: 2450000,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
]

export const mockPortfolios: Portfolio[] = [
  {
    id: "1",
    clientId: "1",
    name: "Primary Investment Portfolio",
    totalValue: 2450000,
    cashBalance: 125000,
    performance: {
      daily: 0.45,
      weekly: 2.1,
      monthly: 5.8,
      yearly: 12.4,
    },
    allocation: {
      stocks: 65,
      bonds: 25,
      cash: 5,
      alternatives: 5,
    },
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-12-20"),
  },
]

export const mockHoldings: Holding[] = [
  {
    id: "1",
    portfolioId: "1",
    symbol: "AAPL",
    name: "Apple Inc.",
    type: "stock",
    quantity: 1000,
    averageCost: 180.5,
    currentPrice: 195.25,
    marketValue: 195250,
    unrealizedGainLoss: 14750,
    unrealizedGainLossPercent: 8.17,
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-12-20"),
  },
  {
    id: "2",
    portfolioId: "1",
    symbol: "MSFT",
    name: "Microsoft Corporation",
    type: "stock",
    quantity: 800,
    averageCost: 320.0,
    currentPrice: 342.75,
    marketValue: 274200,
    unrealizedGainLoss: 18200,
    unrealizedGainLossPercent: 7.11,
    createdAt: new Date("2024-02-15"),
    updatedAt: new Date("2024-12-20"),
  },
  {
    id: "3",
    portfolioId: "1",
    symbol: "VTI",
    name: "Vanguard Total Stock Market ETF",
    type: "etf",
    quantity: 2500,
    averageCost: 220.0,
    currentPrice: 235.8,
    marketValue: 589500,
    unrealizedGainLoss: 39500,
    unrealizedGainLossPercent: 7.18,
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-12-20"),
  },
  {
    id: "4",
    portfolioId: "1",
    symbol: "BND",
    name: "Vanguard Total Bond Market ETF",
    type: "etf",
    quantity: 3000,
    averageCost: 82.5,
    currentPrice: 79.25,
    marketValue: 237750,
    unrealizedGainLoss: -9750,
    unrealizedGainLossPercent: -3.94,
    createdAt: new Date("2024-01-25"),
    updatedAt: new Date("2024-12-20"),
  },
]

export const mockTransactions: Transaction[] = [
  {
    id: "1",
    portfolioId: "1",
    type: "buy",
    symbol: "AAPL",
    quantity: 1000,
    price: 180.5,
    amount: 180500,
    fee: 9.95,
    description: "Purchase of Apple Inc. shares",
    executedAt: new Date("2024-02-01"),
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "2",
    portfolioId: "1",
    type: "dividend",
    symbol: "AAPL",
    amount: 2400,
    fee: 0,
    description: "Quarterly dividend payment",
    executedAt: new Date("2024-11-15"),
    createdAt: new Date("2024-11-15"),
  },
  {
    id: "3",
    portfolioId: "1",
    type: "deposit",
    amount: 50000,
    fee: 0,
    description: "Cash deposit",
    executedAt: new Date("2024-12-01"),
    createdAt: new Date("2024-12-01"),
  },
]

export const mockMarketData: MarketData[] = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 195.25,
    change: 2.45,
    changePercent: 1.27,
    volume: 45678900,
    marketCap: 3020000000000,
    pe: 28.5,
    dividend: 0.96,
    updatedAt: new Date("2024-12-20T16:00:00Z"),
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corporation",
    price: 342.75,
    change: -1.25,
    changePercent: -0.36,
    volume: 23456789,
    marketCap: 2540000000000,
    pe: 32.1,
    dividend: 3.0,
    updatedAt: new Date("2024-12-20T16:00:00Z"),
  },
  {
    symbol: "VTI",
    name: "Vanguard Total Stock Market ETF",
    price: 235.8,
    change: 1.85,
    changePercent: 0.79,
    volume: 3456789,
    marketCap: 0,
    pe: 0,
    dividend: 3.24,
    updatedAt: new Date("2024-12-20T16:00:00Z"),
  },
]

// Utility functions for data manipulation
export const getPortfolioByClientId = (clientId: string): Portfolio | undefined => {
  return mockPortfolios.find((p) => p.clientId === clientId)
}

export const getHoldingsByPortfolioId = (portfolioId: string): Holding[] => {
  return mockHoldings.filter((h) => h.portfolioId === portfolioId)
}

export const getTransactionsByPortfolioId = (portfolioId: string): Transaction[] => {
  return mockTransactions.filter((t) => t.portfolioId === portfolioId)
}

export const calculatePortfolioMetrics = (holdings: Holding[]) => {
  const totalValue = holdings.reduce((sum, h) => sum + h.marketValue, 0)
  const totalGainLoss = holdings.reduce((sum, h) => sum + h.unrealizedGainLoss, 0)
  const totalGainLossPercent = totalValue > 0 ? (totalGainLoss / (totalValue - totalGainLoss)) * 100 : 0

  return {
    totalValue,
    totalGainLoss,
    totalGainLossPercent,
  }
}
