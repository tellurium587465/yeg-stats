export type Database = {
  public: {
    Tables: {
      players: {
        Row: {
          id: string
          user_id: string | null
          name: string
          discord_id: string | null
          region: string | null
          bio: string | null
          avatar_url: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['players']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['players']['Insert']>
      }
      teams: {
        Row: {
          id: string
          name: string
          game_title: string
          region: string | null
          logo_url: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['teams']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['teams']['Insert']>
      }
      team_members: {
        Row: {
          id: string
          team_id: string
          player_id: string
          role: string | null
          joined_at: string
          left_at: string | null
          is_active: boolean
        }
        Insert: Omit<Database['public']['Tables']['team_members']['Row'], 'id'>
        Update: Partial<Database['public']['Tables']['team_members']['Insert']>
      }
      tournaments: {
        Row: {
          id: string
          name: string
          game_title: string
          held_at: string
          location: string | null
          organizer: string | null
          description: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['tournaments']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['tournaments']['Insert']>
      }
      matches: {
        Row: {
          id: string
          tournament_id: string
          round: string | null
          team_a_id: string | null
          team_b_id: string | null
          score_a: number | null
          score_b: number | null
          mvp_player_id: string | null
          notes: string | null
          played_at: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['matches']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['matches']['Insert']>
      }
      events: {
        Row: {
          id: string
          title: string
          event_date: string
          category: string | null
          description: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['events']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['events']['Insert']>
      }
      pr_metrics: {
        Row: {
          id: string
          recorded_at: string
          platform: 'twitter' | 'instagram' | 'tiktok'
          followers: number
          impressions: number
          engagements: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['pr_metrics']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['pr_metrics']['Insert']>
      }
      kpi_targets: {
        Row: {
          id: string
          month: string
          platform: string
          metric: string
          target_value: number
          actual_value: number | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['kpi_targets']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['kpi_targets']['Insert']>
      }
    }
  }
}

export type Player = Database['public']['Tables']['players']['Row']
export type Team = Database['public']['Tables']['teams']['Row']
export type TeamMember = Database['public']['Tables']['team_members']['Row']
export type Tournament = Database['public']['Tables']['tournaments']['Row']
export type Match = Database['public']['Tables']['matches']['Row']
export type Event = Database['public']['Tables']['events']['Row']
export type PrMetric = Database['public']['Tables']['pr_metrics']['Row']
export type KpiTarget = Database['public']['Tables']['kpi_targets']['Row']
