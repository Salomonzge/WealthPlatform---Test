// Core data types for the wealth management platform

export interface User {
  id: string
  email: string
  name: string
  role: "client" | "advisor" | "admin"
  createdAt: Date
  updatedAt: Date
}

export interface Client {
  id: string
  userId: string
  advisorId: string
  riskProfile: "conservative" | "moderate" | "aggressive"
  investmentGoals: string[]
  totalAssets: number
  createdAt: Date
  updatedAt: Date
}

export interface Portfolio {
  id: string
  clientId: string
  name: string
  totalValue: number
  cashBalance: number
  performance: {
    daily: number
    weekly: number
    monthly: number
    yearly: number
  }
  allocation: {
    stocks: number
    bonds: number
    cash: number
    alternatives: number
  }
  createdAt: Date
  updatedAt: Date
}

export interface Holding {
  id: string
  portfolioId: string
  symbol: string
  name: string
  type: "stock" | "bond" | "etf" | "mutual_fund" | "alternative"
  quantity: number
  averageCost: number
  currentPrice: number
  marketValue: number
  unrealizedGainLoss: number
  unrealizedGainLossPercent: number
  createdAt: Date
  updatedAt: Date
}

export interface Transaction {
  id: string
  portfolioId: string
  type: "buy" | "sell" | "dividend" | "deposit" | "withdrawal"
  symbol?: string
  quantity?: number
  price?: number
  amount: number
  fee: number
  description: string
  executedAt: Date
  createdAt: Date
}

export interface MarketData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: number
  pe: number
  dividend: number
  updatedAt: Date
}

export interface Report {
  id: string
  clientId: string
  type: "monthly" | "quarterly" | "annual"
  period: string
  data: {
    performance: Portfolio["performance"]
    allocation: Portfolio["allocation"]
    topHoldings: Holding[]
    transactions: Transaction[]
  }
  generatedAt: Date
}

export interface Order {
  id: string
  portfolioId: string
  symbol: string
  quantity: number
  side: "buy" | "sell"
  orderType: "market" | "limit"
  limitPrice?: number
  status: "pending" | "filled" | "rejected" | "cancelled"
  executedPrice?: number
  executedQuantity?: number
  createdAt: Date
  executedAt?: Date
  custodianOrderId?: string
}

export interface CustodianConnection {
  id: string
  userId: string
  custodianName: string
  accountNumber: string
  status: "connected" | "disconnected" | "error"
  lastSync: Date
  isActive: boolean
}

export interface PortfolioMetrics {
  totalReturn: number
  yearToDateReturn: number
  sharpeRatio: number
  maxDrawdown: number
  beta: number
}
