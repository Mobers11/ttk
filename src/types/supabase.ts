export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string | null
          email: string | null
          phone: string | null
          country: string | null
          preferred_currency: string
          balance: number
          is_verified: boolean
          joined_at: string
          role: string
          tier: string
          completed_tasks: number
          pending_withdrawal: number
          updated_at: string
        }
        Insert: {
          id: string
          name?: string | null
          email?: string | null
          phone?: string | null
          country?: string | null
          preferred_currency?: string
          balance?: number
          is_verified?: boolean
          joined_at?: string
          role?: string
          tier?: string
          completed_tasks?: number
          pending_withdrawal?: number
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string | null
          email?: string | null
          phone?: string | null
          country?: string | null
          preferred_currency?: string
          balance?: number
          is_verified?: boolean
          joined_at?: string
          role?: string
          tier?: string
          completed_tasks?: number
          pending_withdrawal?: number
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}