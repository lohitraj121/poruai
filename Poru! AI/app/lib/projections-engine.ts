export interface ProjectionInput {
  businessModel: string
  targetMarket: string
  initialFunding: number
  targetCac: number
  targetLtv: number
  monthlyGrowthRate: number
  churnRate: number
}

export interface MonthlyProjection {
  month: number
  users: number
  revenue: number
  expenses: number
  cashPosition: number
  mrr: number
  burnRate: number
}

export class ProjectionsEngine {
  private input: ProjectionInput
  private projections: MonthlyProjection[] = []

  constructor(input: ProjectionInput) {
    this.input = input
  }

  generate(months = 24): MonthlyProjection[] {
    this.projections = []
    const businessModel = this.input.businessModel.toLowerCase()

    for (let month = 1; month <= months; month++) {
      const projection = this.calculateMonth(month, businessModel)
      this.projections.push(projection)
    }

    return this.projections
  }

  private calculateMonth(month: number, model: string): MonthlyProjection {
    const previousMonth = this.projections[this.projections.length - 1]

    // Base calculations
    const monthlyGrowth = Math.pow(1 + this.input.monthlyGrowthRate, month)
    const baseUsers = 10 * monthlyGrowth
    const churnedUsers = previousMonth ? previousMonth.users * this.input.churnRate : 0
    const newUsers = baseUsers - churnedUsers
    const totalUsers = Math.max(0, (previousMonth?.users || 0) + newUsers)

    // Revenue based on business model
    const mrr = this.calculateMrr(totalUsers, model)
    const revenue = mrr

    // Expenses
    const expenses = this.calculateExpenses(totalUsers, month, model)

    // Cash position
    const previousCash = previousMonth?.cashPosition || this.input.initialFunding * 1000
    const burnRate = expenses - revenue
    const cashPosition = previousCash - burnRate

    return {
      month,
      users: Math.round(totalUsers),
      revenue: Math.round(revenue),
      expenses: Math.round(expenses),
      cashPosition: Math.round(cashPosition),
      mrr: Math.round(mrr),
      burnRate: Math.round(burnRate),
    }
  }

  private calculateMrr(users: number, model: string): number {
    const conversionRate = 0.05 + (users > 100 ? 0.02 : 0)
    const paidUsers = users * conversionRate

    switch (model) {
      case "saas":
      case "saas platform":
        return paidUsers * 99 // $99/month ARPU
      case "marketplace":
        return users * 15 // $15/month average transaction value
      case "content":
        return paidUsers * 49 // $49/month subscription
      case "b2b":
        return paidUsers * 299 // $299/month B2B ARPU
      case "freemium":
        return paidUsers * 79 // $79/month freemium ARPU
      default:
        return paidUsers * 99
    }
  }

  private calculateExpenses(users: number, month: number, model: string): number {
    // Fixed costs (in dollars)
    const fixedCosts = {
      salaries: 25000, // 2.5 engineers at $50k/year split
      infrastructure: 2000,
      tools: 1000,
      office: 2000,
    }

    const totalFixed = Object.values(fixedCosts).reduce((a, b) => a + b, 0)

    // Variable costs (scale with users)
    const variableCostsPerUser = {
      saas: 5,
      marketplace: 3,
      content: 2,
      b2b: 8,
      freemium: 4,
    }

    const costPerUser = variableCostsPerUser[model as keyof typeof variableCostsPerUser] || 5
    const variableCosts = users * costPerUser

    // CAC spending (customer acquisition)
    const cacBudget = month <= 12 ? 3000 : 5000 // Increase after first year

    return totalFixed + variableCosts + cacBudget
  }

  getKeyMetrics() {
    const lastMonth = this.projections[this.projections.length - 1]
    const breakEvenMonth = this.projections.findIndex((p) => p.cashPosition > 0)

    return {
      month24Revenue: lastMonth?.revenue || 0,
      month24Users: lastMonth?.users || 0,
      month24Mrr: lastMonth?.mrr || 0,
      breakEvenMonth: breakEvenMonth > -1 ? breakEvenMonth + 1 : null,
      totalRunway: this.calculateRunway(),
      avgChurnRate: this.input.churnRate,
      ltv: this.input.targetLtv,
      cac: this.input.targetCac,
    }
  }

  private calculateRunway(): number {
    const avgBurnRate = this.projections.reduce((sum, p) => sum + p.burnRate, 0) / this.projections.length
    const initialCash = this.input.initialFunding * 1000
    return Math.round(initialCash / avgBurnRate)
  }

  getProjectionData() {
    return {
      monthlyRevenue: this.projections.map((p) => p.revenue),
      monthlyUsers: this.projections.map((p) => p.users),
      monthlyCash: this.projections.map((p) => p.cashPosition),
      monthlyBurn: this.projections.map((p) => p.burnRate),
    }
  }
}

export function createProjectionsFromVenture(ventureData: any): MonthlyProjection[] {
  const engine = new ProjectionsEngine({
    businessModel: ventureData.businessModel,
    targetMarket: ventureData.targetMarket,
    initialFunding: 250, // $250K seed
    targetCac: 500,
    targetLtv: 5000,
    monthlyGrowthRate: 0.15, // 15% monthly growth
    churnRate: 0.05, // 5% monthly churn
  })

  return engine.generate(24)
}
