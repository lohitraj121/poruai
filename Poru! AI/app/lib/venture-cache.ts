export class VentureCache {
  private static readonly KEY = "poru_ventures"
  private static readonly CURRENT_KEY = "poru_current_venture"

  static save(ventureId: string, data: any): void {
    if (typeof window === "undefined") return

    const ventures = this.getAll()
    ventures[ventureId] = {
      ...data,
      cachedAt: new Date().toISOString(),
    }

    sessionStorage.setItem(this.KEY, JSON.stringify(ventures))
  }

  static get(ventureId: string): any {
    if (typeof window === "undefined") return null

    const ventures = this.getAll()
    return ventures[ventureId] || null
  }

  static getAll(): Record<string, any> {
    if (typeof window === "undefined") return {}

    const stored = sessionStorage.getItem(this.KEY)
    return stored ? JSON.parse(stored) : {}
  }

  static setCurrent(ventureId: string): void {
    if (typeof window === "undefined") return

    sessionStorage.setItem(this.CURRENT_KEY, ventureId)
  }

  static getCurrent(): string | null {
    if (typeof window === "undefined") return null

    return sessionStorage.getItem(this.CURRENT_KEY)
  }

  static getCurrentData(): any {
    if (typeof window === "undefined") return null

    const currentId = this.getCurrent()
    return currentId ? this.get(currentId) : null
  }

  static clear(): void {
    if (typeof window === "undefined") return

    sessionStorage.removeItem(this.KEY)
    sessionStorage.removeItem(this.CURRENT_KEY)
  }
}
