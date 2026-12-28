export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      action_events: {
        Row: {
          action_id: string
          completed_at: string | null
          created_at: string
          duration: number | null
          id: string
          metadata: NonNullable<Json>
          mode: string | null
          profile_id: string
          qol_domain: string | null
          selected_at: string | null
          source: string | null
          vector: string | null
        }
        ComputedFields: never
        Insert: {
          action_id: string
          completed_at?: string | null
          created_at?: string
          duration?: number | null
          id?: string
          metadata?: NonNullable<Json>
          mode?: string | null
          profile_id: string
          qol_domain?: string | null
          selected_at?: string | null
          source?: string | null
          vector?: string | null
        }
        Update: {
          action_id?: string
          completed_at?: string | null
          created_at?: string
          duration?: number | null
          id?: string
          metadata?: NonNullable<Json>
          mode?: string | null
          profile_id?: string
          qol_domain?: string | null
          selected_at?: string | null
          source?: string | null
          vector?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "action_events_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_boost_purchases: {
        Row: {
          created_at: string
          id: string
          source: string | null
          stripe_session_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          source?: string | null
          stripe_session_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          source?: string | null
          stripe_session_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      anonymous_genius_rate_limits: {
        Row: {
          email_lower: string
          hit_count: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          email_lower: string
          hit_count?: number
          window_start: string
        }
        Update: {
          email_lower?: string
          hit_count?: number
          window_start?: string
        }
        Relationships: []
      }
      anonymous_genius_results: {
        Row: {
          assessment_version: string
          claimed_at: string | null
          claimed_user_id: string | null
          created_at: string
          email: string
          id: string
          result_payload: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assessment_version?: string
          claimed_at?: string | null
          claimed_user_id?: string | null
          created_at?: string
          email: string
          id?: string
          result_payload: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          assessment_version?: string
          claimed_at?: string | null
          claimed_user_id?: string | null
          created_at?: string
          email?: string
          id?: string
          result_payload?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      artifact_improvements: {
        Row: {
          accepted: boolean
          artifact_after_id: string | null
          artifact_before_id: string | null
          artifact_key: string
          created_at: string
          crystallized_action: string | null
          diminishing_returns: boolean
          id: string
          model_used: string
          roast_findings: NonNullable<Json>
          specificity_after: number | null
          specificity_before: number | null
          specificity_delta: number | null
          user_id: string
          what_changed: string | null
        }
        ComputedFields: never
        Insert: {
          accepted: boolean
          artifact_after_id?: string | null
          artifact_before_id?: string | null
          artifact_key: string
          created_at?: string
          crystallized_action?: string | null
          diminishing_returns?: boolean
          id?: string
          model_used?: string
          roast_findings: NonNullable<Json>
          specificity_after?: number | null
          specificity_before?: number | null
          specificity_delta?: number | null
          user_id: string
          what_changed?: string | null
        }
        Update: {
          accepted?: boolean
          artifact_after_id?: string | null
          artifact_before_id?: string | null
          artifact_key?: string
          created_at?: string
          crystallized_action?: string | null
          diminishing_returns?: boolean
          id?: string
          model_used?: string
          roast_findings?: NonNullable<Json>
          specificity_after?: number | null
          specificity_before?: number | null
          specificity_delta?: number | null
          user_id?: string
          what_changed?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "artifact_improvements_artifact_after_id_fkey"
            columns: ["artifact_after_id"]
            isOneToOne: false
            referencedRelation: "user_business_artifacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "artifact_improvements_artifact_before_id_fkey"
            columns: ["artifact_before_id"]
            isOneToOne: false
            referencedRelation: "user_business_artifacts"
            referencedColumns: ["id"]
          },
        ]
      }
      business_dna_budget: {
        Row: {
          month: string
          notified: boolean
          spent: number
        }
        ComputedFields: never
        Insert: {
          month: string
          notified?: boolean
          spent?: number
        }
        Update: {
          month?: string
          notified?: boolean
          spent?: number
        }
        Relationships: []
      }
      business_dna_runs: {
        Row: {
          artifacts: NonNullable<Json>
          cost_usd: number
          created_at: string
          cycle_start: string
          door: string | null
          id: string
          lease_until: string | null
          linkedin: string | null
          model_a: string
          model_b: string
          page: string | null
          page_text: string | null
          pasted: string | null
          readiness_id: string | null
          scores: NonNullable<Json>
          sent_at: string | null
          sources: Json | null
          status: string
          tokens_in: number
          tokens_out: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          artifacts?: NonNullable<Json>
          cost_usd?: number
          created_at?: string
          cycle_start: string
          door?: string | null
          id?: string
          lease_until?: string | null
          linkedin?: string | null
          model_a: string
          model_b: string
          page?: string | null
          page_text?: string | null
          pasted?: string | null
          readiness_id?: string | null
          scores?: NonNullable<Json>
          sent_at?: string | null
          sources?: Json | null
          status?: string
          tokens_in?: number
          tokens_out?: number
          user_id: string
        }
        Update: {
          artifacts?: NonNullable<Json>
          cost_usd?: number
          created_at?: string
          cycle_start?: string
          door?: string | null
          id?: string
          lease_until?: string | null
          linkedin?: string | null
          model_a?: string
          model_b?: string
          page?: string | null
          page_text?: string | null
          pasted?: string | null
          readiness_id?: string | null
          scores?: NonNullable<Json>
          sent_at?: string | null
          sources?: Json | null
          status?: string
          tokens_in?: number
          tokens_out?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_dna_runs_readiness_id_fkey"
            columns: ["readiness_id"]
            isOneToOne: true
            referencedRelation: "excalibur_readiness"
            referencedColumns: ["id"]
          },
        ]
      }
      business_dna_sources: {
        Row: {
          linkedin: string
          page: string
          page_text: string
          pasted: string
          profile_id: string
          revision: string
        }
        ComputedFields: never
        Insert: {
          linkedin: string
          page: string
          page_text: string
          pasted: string
          profile_id: string
          revision: string
        }
        Update: {
          linkedin?: string
          page?: string
          page_text?: string
          pasted?: string
          profile_id?: string
          revision?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_dna_sources_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      canvas_snapshots: {
        Row: {
          artifact_status: Json | null
          created_at: string | null
          facilitator: string | null
          id: string
          lead_magnet: Json | null
          myth: Json | null
          notes: string | null
          pain: Json | null
          profile_id: string | null
          promise: Json | null
          session_date: string | null
          session_number: number | null
          tagline: string | null
          tribe: Json | null
          uniqueness: Json | null
          updated_at: string | null
          user_id: string | null
          value_ladder: Json | null
          version: string | null
        }
        ComputedFields: never
        Insert: {
          artifact_status?: Json | null
          created_at?: string | null
          facilitator?: string | null
          id?: string
          lead_magnet?: Json | null
          myth?: Json | null
          notes?: string | null
          pain?: Json | null
          profile_id?: string | null
          promise?: Json | null
          session_date?: string | null
          session_number?: number | null
          tagline?: string | null
          tribe?: Json | null
          uniqueness?: Json | null
          updated_at?: string | null
          user_id?: string | null
          value_ladder?: Json | null
          version?: string | null
        }
        Update: {
          artifact_status?: Json | null
          created_at?: string | null
          facilitator?: string | null
          id?: string
          lead_magnet?: Json | null
          myth?: Json | null
          notes?: string | null
          pain?: Json | null
          profile_id?: string | null
          promise?: Json | null
          session_date?: string | null
          session_number?: number | null
          tagline?: string | null
          tribe?: Json | null
          uniqueness?: Json | null
          updated_at?: string | null
          user_id?: string | null
          value_ladder?: Json | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "canvas_snapshots_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      chest_keys: {
        Row: {
          ai: number
          answered_at: string
          profile_id: string
          self: number
        }
        ComputedFields: never
        Insert: {
          ai: number
          answered_at?: string
          profile_id: string
          self: number
        }
        Update: {
          ai?: number
          answered_at?: string
          profile_id?: string
          self?: number
        }
        Relationships: [
          {
            foreignKeyName: "chest_keys_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      circle_handoffs: {
        Row: {
          accepted_at: string | null
          created_at: string
          event_id: string | null
          from_user: string
          id: string
          series_id: string | null
          to_user: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          event_id?: string | null
          from_user: string
          id?: string
          series_id?: string | null
          to_user: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          event_id?: string | null
          from_user?: string
          id?: string
          series_id?: string | null
          to_user?: string
        }
        Relationships: [
          {
            foreignKeyName: "circle_handoffs_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      circle_lines: {
        Row: {
          body: string
          created_at: string
          event_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          event_id: string
          id?: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          event_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "circle_lines_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      circle_notices: {
        Row: {
          audience: string
          event_id: string | null
          id: string
          kind: string
          sent_at: string
          series_id: string | null
          week_of: string | null
        }
        ComputedFields: never
        Insert: {
          audience?: string
          event_id?: string | null
          id?: string
          kind: string
          sent_at?: string
          series_id?: string | null
          week_of?: string | null
        }
        Update: {
          audience?: string
          event_id?: string | null
          id?: string
          kind?: string
          sent_at?: string
          series_id?: string | null
          week_of?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "circle_notices_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      circle_steps: {
        Row: {
          claimed_done_at: string | null
          confirmed_at: string | null
          created_at: string
          done_when: string
          id: string
          series_id: string
          step: string
          user_id: string
          week_of: string
          witness_id: string | null
          witness_note: string | null
        }
        ComputedFields: never
        Insert: {
          claimed_done_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          done_when: string
          id?: string
          series_id: string
          step: string
          user_id: string
          week_of: string
          witness_id?: string | null
          witness_note?: string | null
        }
        Update: {
          claimed_done_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          done_when?: string
          id?: string
          series_id?: string
          step?: string
          user_id?: string
          week_of?: string
          witness_id?: string | null
          witness_note?: string | null
        }
        Relationships: []
      }
      commercial_outbound_actions: {
        Row: {
          action_type: string
          completed_at: string | null
          created_at: string
          error: string | null
          id: string
          status: string
          target_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          status?: string
          target_id: string
        }
        Update: {
          action_type?: string
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          status?: string
          target_id?: string
        }
        Relationships: []
      }
      communities: {
        Row: {
          created_at: string | null
          id: string
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          slug: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      community_members: {
        Row: {
          community_id: string
          created_at: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          community_id: string
          created_at?: string | null
          id?: string
          user_id: string
        }
        Update: {
          community_id?: string
          created_at?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_members_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
        ]
      }
      course_outro_answers: {
        Row: {
          course_slug: string
          created_at: string
          id: string
          rating: number
          user_id: string
          words: string
        }
        ComputedFields: never
        Insert: {
          course_slug: string
          created_at?: string
          id?: string
          rating: number
          user_id: string
          words?: string
        }
        Update: {
          course_slug?: string
          created_at?: string
          id?: string
          rating?: number
          user_id?: string
          words?: string
        }
        Relationships: []
      }
      deed_seen: {
        Row: {
          created_at: string
          doer_id: string
          event_key: string
          id: string
          line: string | null
          seer_id: string
          seer_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doer_id: string
          event_key: string
          id?: string
          line?: string | null
          seer_id?: string
          seer_name?: string | null
        }
        Update: {
          created_at?: string
          doer_id?: string
          event_key?: string
          id?: string
          line?: string | null
          seer_id?: string
          seer_name?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      entitlement_cron_log: {
        Row: {
          duration_ms: number | null
          error_message: string | null
          id: string
          ran_at: string
          reverted_count: number
        }
        ComputedFields: never
        Insert: {
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          ran_at?: string
          reverted_count?: number
        }
        Update: {
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          ran_at?: string
          reverted_count?: number
        }
        Relationships: []
      }
      entitlement_grants: {
        Row: {
          created_at: string
          expires_at: string | null
          granted_by: string | null
          id: string
          new_tier: Database["public"]["Enums"]["entitlement_tier"]
          note: string | null
          previous_tier: Database["public"]["Enums"]["entitlement_tier"] | null
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          granted_by?: string | null
          id?: string
          new_tier: Database["public"]["Enums"]["entitlement_tier"]
          note?: string | null
          previous_tier?: Database["public"]["Enums"]["entitlement_tier"] | null
          profile_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          granted_by?: string | null
          id?: string
          new_tier?: Database["public"]["Enums"]["entitlement_tier"]
          note?: string | null
          previous_tier?: Database["public"]["Enums"]["entitlement_tier"] | null
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entitlement_grants_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      equilibrium_cycle_entries: {
        Row: {
          created_at: string
          created_by: string
          cycle_start: string
          id: string
          kind: string
          phase: number
          tag: string | null
          text: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string
          cycle_start: string
          id?: string
          kind: string
          phase: number
          tag?: string | null
          text: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          cycle_start?: string
          id?: string
          kind?: string
          phase?: number
          tag?: string | null
          text?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      equilibrium_do_now: {
        Row: {
          id: string
          owner: string
          position: number
          promoted_at: string
          promoted_by: string
          subtask_id: string | null
          task_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          owner: string
          position?: number
          promoted_at?: string
          promoted_by?: string
          subtask_id?: string | null
          task_id?: string | null
          user_id: string
        }
        Update: {
          id?: string
          owner?: string
          position?: number
          promoted_at?: string
          promoted_by?: string
          subtask_id?: string | null
          task_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "equilibrium_do_now_subtask_id_fkey"
            columns: ["subtask_id"]
            isOneToOne: false
            referencedRelation: "equilibrium_subtasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equilibrium_do_now_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "equilibrium_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      equilibrium_focus: {
        Row: {
          position: number
          promoted_at: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          position: number
          promoted_at?: string
          task_id: string
          user_id: string
        }
        Update: {
          position?: number
          promoted_at?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "equilibrium_focus_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "equilibrium_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      equilibrium_state: {
        Row: {
          birthday: string | null
          last_synthesis_at: string | null
          last_synthesis_text: string | null
          mission_override_text: string | null
          moon_focus_text: string | null
          role_override_text: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          birthday?: string | null
          last_synthesis_at?: string | null
          last_synthesis_text?: string | null
          mission_override_text?: string | null
          moon_focus_text?: string | null
          role_override_text?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          birthday?: string | null
          last_synthesis_at?: string | null
          last_synthesis_text?: string | null
          mission_override_text?: string | null
          moon_focus_text?: string | null
          role_override_text?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      equilibrium_strategies: {
        Row: {
          alignment_reasoning: string | null
          alignment_score: number | null
          alignment_scored_at: string | null
          position: number
          set_at: string
          text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alignment_reasoning?: string | null
          alignment_score?: number | null
          alignment_scored_at?: string | null
          position: number
          set_at?: string
          text: string
          user_id: string
        }
        Update: {
          alignment_reasoning?: string | null
          alignment_score?: number | null
          alignment_scored_at?: string | null
          position?: number
          set_at?: string
          text?: string
          user_id?: string
        }
        Relationships: []
      }
      equilibrium_strategy_completions: {
        Row: {
          alignment_reasoning: string | null
          alignment_score: number | null
          done_at: string
          id: string
          original_position: number | null
          set_at: string
          text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alignment_reasoning?: string | null
          alignment_score?: number | null
          done_at?: string
          id?: string
          original_position?: number | null
          set_at: string
          text: string
          user_id: string
        }
        Update: {
          alignment_reasoning?: string | null
          alignment_score?: number | null
          done_at?: string
          id?: string
          original_position?: number | null
          set_at?: string
          text?: string
          user_id?: string
        }
        Relationships: []
      }
      equilibrium_subtasks: {
        Row: {
          created_at: string
          created_by: string
          done_at: string | null
          external_ref: string | null
          id: string
          note: string | null
          owner: string
          position: number
          priority: number | null
          status: string
          task_id: string
          text: string
          updated_at: string
          user_id: string
          waiting_on: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string
          done_at?: string | null
          external_ref?: string | null
          id?: string
          note?: string | null
          owner?: string
          position?: number
          priority?: number | null
          status?: string
          task_id: string
          text: string
          updated_at?: string
          user_id: string
          waiting_on?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          done_at?: string | null
          external_ref?: string | null
          id?: string
          note?: string | null
          owner?: string
          position?: number
          priority?: number | null
          status?: string
          task_id?: string
          text?: string
          updated_at?: string
          user_id?: string
          waiting_on?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "equilibrium_subtasks_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "equilibrium_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      equilibrium_synthesis_log: {
        Row: {
          cycle_snapshot_json: NonNullable<Json>
          generated_at: string
          id: string
          reading_text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cycle_snapshot_json: NonNullable<Json>
          generated_at?: string
          id?: string
          reading_text: string
          user_id: string
        }
        Update: {
          cycle_snapshot_json?: NonNullable<Json>
          generated_at?: string
          id?: string
          reading_text?: string
          user_id?: string
        }
        Relationships: []
      }
      equilibrium_tasks: {
        Row: {
          created_at: string
          do_now_at: string | null
          done_at: string | null
          id: string
          owner: string
          position: number
          status: string
          text: string
          workstream_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          do_now_at?: string | null
          done_at?: string | null
          id?: string
          owner?: string
          position: number
          status?: string
          text: string
          workstream_id: string
        }
        Update: {
          created_at?: string
          do_now_at?: string | null
          done_at?: string | null
          id?: string
          owner?: string
          position?: number
          status?: string
          text?: string
          workstream_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "equilibrium_tasks_workstream_id_fkey"
            columns: ["workstream_id"]
            isOneToOne: false
            referencedRelation: "equilibrium_workstreams"
            referencedColumns: ["id"]
          },
        ]
      }
      equilibrium_users: {
        Row: {
          birthday: string
          chat_id: number
          created_at: string
          id: string
          timezone: number | null
        }
        ComputedFields: never
        Insert: {
          birthday: string
          chat_id: number
          created_at?: string
          id?: string
          timezone?: number | null
        }
        Update: {
          birthday?: string
          chat_id?: number
          created_at?: string
          id?: string
          timezone?: number | null
        }
        Relationships: []
      }
      equilibrium_workstreams: {
        Row: {
          archived_at: string | null
          created_at: string
          id: string
          position: number
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          id?: string
          position: number
          title: string
          user_id: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          id?: string
          position?: number
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      event_rsvps: {
        Row: {
          came: boolean
          came_marked_at: string | null
          created_at: string | null
          email: string | null
          event_id: string | null
          id: string
          note: string | null
          status: string | null
          user_id: string | null
          wants_reminder: boolean | null
        }
        ComputedFields: never
        Insert: {
          came?: boolean
          came_marked_at?: string | null
          created_at?: string | null
          email?: string | null
          event_id?: string | null
          id?: string
          note?: string | null
          status?: string | null
          user_id?: string | null
          wants_reminder?: boolean | null
        }
        Update: {
          came?: boolean
          came_marked_at?: string | null
          created_at?: string | null
          email?: string | null
          event_id?: string | null
          id?: string
          note?: string | null
          status?: string | null
          user_id?: string | null
          wants_reminder?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "event_rsvps_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          after_photo_url: string | null
          cancelled_at: string | null
          capacity: number | null
          cohost_id: string | null
          community_id: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          end_time: string | null
          event_date: string
          event_time: string
          host_id: string | null
          id: string
          kind: string
          location: string | null
          online_url: string | null
          photo_url: string | null
          repeat_rule: string
          requires_approval: boolean
          series_id: string | null
          timezone: string | null
          title: string
          visibility: string | null
        }
        ComputedFields: never
        Insert: {
          after_photo_url?: string | null
          cancelled_at?: string | null
          capacity?: number | null
          cohost_id?: string | null
          community_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_time?: string | null
          event_date: string
          event_time: string
          host_id?: string | null
          id?: string
          kind?: string
          location?: string | null
          online_url?: string | null
          photo_url?: string | null
          repeat_rule?: string
          requires_approval?: boolean
          series_id?: string | null
          timezone?: string | null
          title: string
          visibility?: string | null
        }
        Update: {
          after_photo_url?: string | null
          cancelled_at?: string | null
          capacity?: number | null
          cohost_id?: string | null
          community_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_time?: string | null
          event_date?: string
          event_time?: string
          host_id?: string | null
          id?: string
          kind?: string
          location?: string | null
          online_url?: string | null
          photo_url?: string | null
          repeat_rule?: string
          requires_approval?: boolean
          series_id?: string | null
          timezone?: string | null
          title?: string
          visibility?: string | null
        }
        Relationships: []
      }
      excalibur_readiness: {
        Row: {
          created_at: string
          crossing: string
          cycle_start: string
          door: string | null
          edit_count: number
          id: string
          myth: string
          notified_edit_count: number | null
          player_lang: string
          player_name: string
          shift: string
          signal_a: string
          signal_b: string
          signal_c: string
          signal_d: string
          tribe: string
          uniqueness: string
          updated_at: string
          user_id: string
          verdict: string | null
          verdict_at: string | null
          verdict_emailed_at: string | null
          verdict_line: string
          verdict_signal: string | null
          why_now: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          crossing: string
          cycle_start: string
          door?: string | null
          edit_count?: number
          id?: string
          myth: string
          notified_edit_count?: number | null
          player_lang?: string
          player_name?: string
          shift: string
          signal_a?: string
          signal_b?: string
          signal_c?: string
          signal_d?: string
          tribe: string
          uniqueness: string
          updated_at?: string
          user_id: string
          verdict?: string | null
          verdict_at?: string | null
          verdict_emailed_at?: string | null
          verdict_line?: string
          verdict_signal?: string | null
          why_now?: string
        }
        Update: {
          created_at?: string
          crossing?: string
          cycle_start?: string
          door?: string | null
          edit_count?: number
          id?: string
          myth?: string
          notified_edit_count?: number | null
          player_lang?: string
          player_name?: string
          shift?: string
          signal_a?: string
          signal_b?: string
          signal_c?: string
          signal_d?: string
          tribe?: string
          uniqueness?: string
          updated_at?: string
          user_id?: string
          verdict?: string | null
          verdict_at?: string | null
          verdict_emailed_at?: string | null
          verdict_line?: string
          verdict_signal?: string | null
          why_now?: string
        }
        Relationships: []
      }
      excalibur_signals: {
        Row: {
          evidence: string
          id: string
          logged_at: string
          signal: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          evidence: string
          id?: string
          logged_at?: string
          signal: string
          updated_at?: string
          user_id: string
        }
        Update: {
          evidence?: string
          id?: string
          logged_at?: string
          signal?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      first_time_actions: {
        Row: {
          action_id: string
          completed_at: string
          id: string
          profile_id: string
          xp_bonus_awarded: number
        }
        ComputedFields: never
        Insert: {
          action_id: string
          completed_at?: string
          id?: string
          profile_id: string
          xp_bonus_awarded?: number
        }
        Update: {
          action_id?: string
          completed_at?: string
          id?: string
          profile_id?: string
          xp_bonus_awarded?: number
        }
        Relationships: [
          {
            foreignKeyName: "first_time_actions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      founder_canvases: {
        Row: {
          archetype: string
          color_bg: string
          color_border: string
          color_glow: string
          color_primary: string
          consent_given: boolean
          created_at: string
          id: string
          is_active: boolean
          myth_lie: string
          myth_line: string
          myth_truth: string
          name: string
          pain: string
          promise: string
          session_date: string
          session_number: string
          sigil: string
          sort_order: number
          status: string
          tagline: string
          tribe: string
          uniqueness: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archetype: string
          color_bg?: string
          color_border?: string
          color_glow?: string
          color_primary?: string
          consent_given?: boolean
          created_at?: string
          id?: string
          is_active?: boolean
          myth_lie: string
          myth_line: string
          myth_truth: string
          name: string
          pain: string
          promise: string
          session_date: string
          session_number: string
          sigil?: string
          sort_order?: number
          status?: string
          tagline: string
          tribe: string
          uniqueness: string
          updated_at?: string
        }
        Update: {
          archetype?: string
          color_bg?: string
          color_border?: string
          color_glow?: string
          color_primary?: string
          consent_given?: boolean
          created_at?: string
          id?: string
          is_active?: boolean
          myth_lie?: string
          myth_line?: string
          myth_truth?: string
          name?: string
          pain?: string
          promise?: string
          session_date?: string
          session_number?: string
          sigil?: string
          sort_order?: number
          status?: string
          tagline?: string
          tribe?: string
          uniqueness?: string
          updated_at?: string
        }
        Relationships: []
      }
      founder_corpus_docs: {
        Row: {
          content: string
          path: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          path: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          content?: string
          path?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      funnel_events: {
        Row: {
          created_at: string
          id: string
          metadata: Json | null
          page_url: string | null
          referrer: string | null
          session_id: string | null
          source: string | null
          step: string
          timestamp: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata?: Json | null
          page_url?: string | null
          referrer?: string | null
          session_id?: string | null
          source?: string | null
          step: string
          timestamp?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: Json | null
          page_url?: string | null
          referrer?: string | null
          session_id?: string | null
          source?: string | null
          step?: string
          timestamp?: string | null
        }
        Relationships: []
      }
      game_profiles: {
        Row: {
          access_token: string | null
          activation_stripe_session_id: string | null
          activation_unlocked_at: string | null
          ai_upgrade_access: boolean | null
          avatar_url: string | null
          created_at: string
          current_streak_days: number
          dashboard_visited_at: string | null
          email: string | null
          entitlement_expires_at: string | null
          entitlement_granted_at: string | null
          entitlement_granted_by: string | null
          entitlement_note: string | null
          entitlement_tier: Database["public"]["Enums"]["entitlement_tier"]
          first_name: string | null
          first_time_actions: Json | null
          genius_stage: string | null
          id: string
          last_canvas_snapshot_id: string | null
          last_name: string | null
          last_practice_at: string | null
          last_qol_snapshot_id: string | null
          last_quest_completed_at: string | null
          last_quest_title: string | null
          last_zog_snapshot_id: string | null
          level: number
          linkedin_extracted_at: string | null
          linkedin_pdf_url: string | null
          location: string | null
          longest_streak_days: number
          main_quest_progress: Json | null
          main_quest_stage: string
          main_quest_status: string
          main_quest_updated_at: string
          match_digest_opt_in: boolean
          match_digest_paused_until: string | null
          match_explainer_seen_at: string | null
          match_headsup_opt_out: boolean
          mission_discovered_at: string | null
          mission_id: string | null
          mission_statement: string | null
          multiple_intelligences_completed: boolean | null
          onboarding_completed: boolean
          onboarding_stage: string | null
          onboarding_step: number
          path_visited_at: string | null
          personality_tests: Json | null
          playbook_visited_at: string | null
          practice_count: number
          preferred_language: string | null
          preferred_skin: string | null
          profile_visibility: string
          pulse_email_opt_out: boolean
          qol_priorities: Json | null
          qol_priority_order: Json | null
          resources_mapped_at: string | null
          show_location: boolean | null
          show_mission: boolean | null
          show_offer: boolean | null
          spoken_languages: string[] | null
          total_quests_completed: number
          updated_at: string
          user_id: string | null
          username: string | null
          village_presence_on: boolean
          village_show_name: boolean
          visibility: string | null
          visible_community_ids: string[]
          xp_body: number
          xp_emotions: number
          xp_mind: number
          xp_spirit: number
          xp_total: number
          xp_uniqueness: number
          zog_profile_read_at: string | null
          zone_of_genius_completed: boolean | null
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          activation_stripe_session_id?: string | null
          activation_unlocked_at?: string | null
          ai_upgrade_access?: boolean | null
          avatar_url?: string | null
          created_at?: string
          current_streak_days?: number
          dashboard_visited_at?: string | null
          email?: string | null
          entitlement_expires_at?: string | null
          entitlement_granted_at?: string | null
          entitlement_granted_by?: string | null
          entitlement_note?: string | null
          entitlement_tier?: Database["public"]["Enums"]["entitlement_tier"]
          first_name?: string | null
          first_time_actions?: Json | null
          genius_stage?: string | null
          id?: string
          last_canvas_snapshot_id?: string | null
          last_name?: string | null
          last_practice_at?: string | null
          last_qol_snapshot_id?: string | null
          last_quest_completed_at?: string | null
          last_quest_title?: string | null
          last_zog_snapshot_id?: string | null
          level?: number
          linkedin_extracted_at?: string | null
          linkedin_pdf_url?: string | null
          location?: string | null
          longest_streak_days?: number
          main_quest_progress?: Json | null
          main_quest_stage?: string
          main_quest_status?: string
          main_quest_updated_at?: string
          match_digest_opt_in?: boolean
          match_digest_paused_until?: string | null
          match_explainer_seen_at?: string | null
          match_headsup_opt_out?: boolean
          mission_discovered_at?: string | null
          mission_id?: string | null
          mission_statement?: string | null
          multiple_intelligences_completed?: boolean | null
          onboarding_completed?: boolean
          onboarding_stage?: string | null
          onboarding_step?: number
          path_visited_at?: string | null
          personality_tests?: Json | null
          playbook_visited_at?: string | null
          practice_count?: number
          preferred_language?: string | null
          preferred_skin?: string | null
          profile_visibility?: string
          pulse_email_opt_out?: boolean
          qol_priorities?: Json | null
          qol_priority_order?: Json | null
          resources_mapped_at?: string | null
          show_location?: boolean | null
          show_mission?: boolean | null
          show_offer?: boolean | null
          spoken_languages?: string[] | null
          total_quests_completed?: number
          updated_at?: string
          user_id?: string | null
          username?: string | null
          village_presence_on?: boolean
          village_show_name?: boolean
          visibility?: string | null
          visible_community_ids?: string[]
          xp_body?: number
          xp_emotions?: number
          xp_mind?: number
          xp_spirit?: number
          xp_total?: number
          xp_uniqueness?: number
          zog_profile_read_at?: string | null
          zone_of_genius_completed?: boolean | null
        }
        Update: {
          access_token?: string | null
          activation_stripe_session_id?: string | null
          activation_unlocked_at?: string | null
          ai_upgrade_access?: boolean | null
          avatar_url?: string | null
          created_at?: string
          current_streak_days?: number
          dashboard_visited_at?: string | null
          email?: string | null
          entitlement_expires_at?: string | null
          entitlement_granted_at?: string | null
          entitlement_granted_by?: string | null
          entitlement_note?: string | null
          entitlement_tier?: Database["public"]["Enums"]["entitlement_tier"]
          first_name?: string | null
          first_time_actions?: Json | null
          genius_stage?: string | null
          id?: string
          last_canvas_snapshot_id?: string | null
          last_name?: string | null
          last_practice_at?: string | null
          last_qol_snapshot_id?: string | null
          last_quest_completed_at?: string | null
          last_quest_title?: string | null
          last_zog_snapshot_id?: string | null
          level?: number
          linkedin_extracted_at?: string | null
          linkedin_pdf_url?: string | null
          location?: string | null
          longest_streak_days?: number
          main_quest_progress?: Json | null
          main_quest_stage?: string
          main_quest_status?: string
          main_quest_updated_at?: string
          match_digest_opt_in?: boolean
          match_digest_paused_until?: string | null
          match_explainer_seen_at?: string | null
          match_headsup_opt_out?: boolean
          mission_discovered_at?: string | null
          mission_id?: string | null
          mission_statement?: string | null
          multiple_intelligences_completed?: boolean | null
          onboarding_completed?: boolean
          onboarding_stage?: string | null
          onboarding_step?: number
          path_visited_at?: string | null
          personality_tests?: Json | null
          playbook_visited_at?: string | null
          practice_count?: number
          preferred_language?: string | null
          preferred_skin?: string | null
          profile_visibility?: string
          pulse_email_opt_out?: boolean
          qol_priorities?: Json | null
          qol_priority_order?: Json | null
          resources_mapped_at?: string | null
          show_location?: boolean | null
          show_mission?: boolean | null
          show_offer?: boolean | null
          spoken_languages?: string[] | null
          total_quests_completed?: number
          updated_at?: string
          user_id?: string | null
          username?: string | null
          village_presence_on?: boolean
          village_show_name?: boolean
          visibility?: string | null
          visible_community_ids?: string[]
          xp_body?: number
          xp_emotions?: number
          xp_mind?: number
          xp_spirit?: number
          xp_total?: number
          xp_uniqueness?: number
          zog_profile_read_at?: string | null
          zone_of_genius_completed?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_last_qol_snapshot"
            columns: ["last_qol_snapshot_id"]
            isOneToOne: false
            referencedRelation: "qol_snapshots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_last_zog_snapshot"
            columns: ["last_zog_snapshot_id"]
            isOneToOne: false
            referencedRelation: "zog_snapshots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_profiles_last_canvas_snapshot_id_fkey"
            columns: ["last_canvas_snapshot_id"]
            isOneToOne: false
            referencedRelation: "canvas_snapshots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_profiles_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      genius_offer_requests: {
        Row: {
          ai_summary_raw: string | null
          best_client_story: string | null
          best_clients: string | null
          created_at: string
          email: string
          extra_notes: string | null
          has_ai_assistant: boolean
          id: string
          intelligences_note: string | null
          name: string
          no_ai_genius_description: string | null
          offers_sold: string | null
          pdf_url: string | null
          products_sold: string | null
          source_branch: string | null
          status: string
          summary_promise: string | null
          summary_title: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ai_summary_raw?: string | null
          best_client_story?: string | null
          best_clients?: string | null
          created_at?: string
          email: string
          extra_notes?: string | null
          has_ai_assistant: boolean
          id?: string
          intelligences_note?: string | null
          name: string
          no_ai_genius_description?: string | null
          offers_sold?: string | null
          pdf_url?: string | null
          products_sold?: string | null
          source_branch?: string | null
          status?: string
          summary_promise?: string | null
          summary_title?: string | null
          user_id?: string | null
        }
        Update: {
          ai_summary_raw?: string | null
          best_client_story?: string | null
          best_clients?: string | null
          created_at?: string
          email?: string
          extra_notes?: string | null
          has_ai_assistant?: boolean
          id?: string
          intelligences_note?: string | null
          name?: string
          no_ai_genius_description?: string | null
          offers_sold?: string | null
          pdf_url?: string | null
          products_sold?: string | null
          source_branch?: string | null
          status?: string
          summary_promise?: string | null
          summary_title?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      genius_offer_wizard_progress: {
        Row: {
          ai_knows_offers: boolean | null
          ai_summary: string | null
          best_clients: string | null
          created_at: string | null
          current_step: number | null
          email: string | null
          has_ai_assistant: boolean | null
          id: string
          multiple_intelligences_completed: boolean | null
          name: string | null
          products_sold: string | null
          updated_at: string | null
          user_id: string
          zone_of_genius_completed: boolean | null
        }
        ComputedFields: never
        Insert: {
          ai_knows_offers?: boolean | null
          ai_summary?: string | null
          best_clients?: string | null
          created_at?: string | null
          current_step?: number | null
          email?: string | null
          has_ai_assistant?: boolean | null
          id?: string
          multiple_intelligences_completed?: boolean | null
          name?: string | null
          products_sold?: string | null
          updated_at?: string | null
          user_id: string
          zone_of_genius_completed?: boolean | null
        }
        Update: {
          ai_knows_offers?: boolean | null
          ai_summary?: string | null
          best_clients?: string | null
          created_at?: string | null
          current_step?: number | null
          email?: string | null
          has_ai_assistant?: boolean | null
          id?: string
          multiple_intelligences_completed?: boolean | null
          name?: string | null
          products_sold?: string | null
          updated_at?: string | null
          user_id?: string
          zone_of_genius_completed?: boolean | null
        }
        Relationships: []
      }
      journey_victories: {
        Row: {
          created_at: string
          id: string
          rating: number
          step_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          rating: number
          step_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          rating?: number
          step_id?: string
          user_id?: string
        }
        Relationships: []
      }
      knowledge_note_chunks: {
        Row: {
          chunk_index: number
          content: string
          embedding: string
          id: string
          note_id: string
        }
        ComputedFields: never
        Insert: {
          chunk_index: number
          content: string
          embedding: string
          id?: string
          note_id: string
        }
        Update: {
          chunk_index?: number
          content?: string
          embedding?: string
          id?: string
          note_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_note_chunks_note_id_fkey"
            columns: ["note_id"]
            isOneToOne: false
            referencedRelation: "knowledge_notes"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_note_links: {
        Row: {
          from_note_id: string
          to_title_key: string
        }
        ComputedFields: never
        Insert: {
          from_note_id: string
          to_title_key: string
        }
        Update: {
          from_note_id?: string
          to_title_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_note_links_from_note_id_fkey"
            columns: ["from_note_id"]
            isOneToOne: false
            referencedRelation: "knowledge_notes"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_notes: {
        Row: {
          body: string
          content_hash: string
          id: string
          is_public: boolean
          path: string
          source: string
          synced_at: string
          title: string
          title_key: string
        }
        ComputedFields: never
        Insert: {
          body: string
          content_hash: string
          id?: string
          is_public?: boolean
          path: string
          source?: string
          synced_at?: string
          title: string
          title_key: string
        }
        Update: {
          body?: string
          content_hash?: string
          id?: string
          is_public?: boolean
          path?: string
          source?: string
          synced_at?: string
          title?: string
          title_key?: string
        }
        Relationships: []
      }
      marketplace_products: {
        Row: {
          blueprint_content: Json | null
          created_at: string | null
          cta_config: Json | null
          id: string
          is_live: boolean | null
          landing_html: string | null
          published_at: string | null
          slug: string
          snapshot_id: string | null
          title: string
          updated_at: string | null
          user_id: string
          views: number | null
        }
        ComputedFields: never
        Insert: {
          blueprint_content?: Json | null
          created_at?: string | null
          cta_config?: Json | null
          id?: string
          is_live?: boolean | null
          landing_html?: string | null
          published_at?: string | null
          slug: string
          snapshot_id?: string | null
          title: string
          updated_at?: string | null
          user_id: string
          views?: number | null
        }
        Update: {
          blueprint_content?: Json | null
          created_at?: string | null
          cta_config?: Json | null
          id?: string
          is_live?: boolean | null
          landing_html?: string | null
          published_at?: string | null
          slug?: string
          snapshot_id?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
          views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_products_snapshot_id_fkey"
            columns: ["snapshot_id"]
            isOneToOne: false
            referencedRelation: "product_builder_snapshots"
            referencedColumns: ["id"]
          },
        ]
      }
      match_interests: {
        Row: {
          ai_why_text: string | null
          compound_type: string | null
          consent_responded_at: string | null
          consent_response: string | null
          created_at: string
          from_user_id: string
          headsup_email_sent_at: string | null
          headsup_email_status: string | null
          headsup_sent_count: number
          id: string
          match_score: number | null
          to_user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_why_text?: string | null
          compound_type?: string | null
          consent_responded_at?: string | null
          consent_response?: string | null
          created_at?: string
          from_user_id: string
          headsup_email_sent_at?: string | null
          headsup_email_status?: string | null
          headsup_sent_count?: number
          id?: string
          match_score?: number | null
          to_user_id: string
        }
        Update: {
          ai_why_text?: string | null
          compound_type?: string | null
          consent_responded_at?: string | null
          consent_response?: string | null
          created_at?: string
          from_user_id?: string
          headsup_email_sent_at?: string | null
          headsup_email_status?: string | null
          headsup_sent_count?: number
          id?: string
          match_score?: number | null
          to_user_id?: string
        }
        Relationships: []
      }
      match_intros: {
        Row: {
          ai_why_text: string | null
          compound_type: string | null
          id: string
          intro_sent_at: string
          match_score: number | null
          user_a_id: string
          user_b_id: string
        }
        ComputedFields: never
        Insert: {
          ai_why_text?: string | null
          compound_type?: string | null
          id?: string
          intro_sent_at?: string
          match_score?: number | null
          user_a_id: string
          user_b_id: string
        }
        Update: {
          ai_why_text?: string | null
          compound_type?: string | null
          id?: string
          intro_sent_at?: string
          match_score?: number | null
          user_a_id?: string
          user_b_id?: string
        }
        Relationships: []
      }
      match_proposals: {
        Row: {
          created_at: string
          gift_type: string
          id: string
          match_interest_id: string | null
          proposed_at: string
          proposed_user_id: string
          responded_at: string | null
          response: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gift_type: string
          id?: string
          match_interest_id?: string | null
          proposed_at?: string
          proposed_user_id: string
          responded_at?: string | null
          response?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          gift_type?: string
          id?: string
          match_interest_id?: string | null
          proposed_at?: string
          proposed_user_id?: string
          responded_at?: string | null
          response?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_proposals_match_interest_id_fkey"
            columns: ["match_interest_id"]
            isOneToOne: false
            referencedRelation: "match_interests"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_challenges: {
        Row: {
          created_at: string
          description: string
          focus_area_id: string
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          focus_area_id: string
          id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          focus_area_id?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_challenges_focus_area_id_fkey"
            columns: ["focus_area_id"]
            isOneToOne: false
            referencedRelation: "mission_focus_areas"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_focus_areas: {
        Row: {
          created_at: string
          description: string
          id: string
          pillar_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id: string
          pillar_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          pillar_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_focus_areas_pillar_id_fkey"
            columns: ["pillar_id"]
            isOneToOne: false
            referencedRelation: "mission_pillars"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_outcomes: {
        Row: {
          challenge_id: string
          created_at: string
          description: string
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          created_at?: string
          description: string
          id: string
          title: string
          updated_at?: string
        }
        Update: {
          challenge_id?: string
          created_at?: string
          description?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_outcomes_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "mission_challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_participants: {
        Row: {
          challenge_id: string | null
          created_at: string
          email: string
          email_frequency: string
          first_name: string | null
          focus_area_id: string | null
          id: string
          intro_text: string | null
          mission_id: string
          mission_title: string
          notified_at: string | null
          notify_level: string
          outcome_id: string | null
          pillar_id: string | null
          share_consent: boolean
          user_id: string
          wants_to_integrate: boolean
          wants_to_lead: boolean
        }
        ComputedFields: never
        Insert: {
          challenge_id?: string | null
          created_at?: string
          email: string
          email_frequency?: string
          first_name?: string | null
          focus_area_id?: string | null
          id?: string
          intro_text?: string | null
          mission_id: string
          mission_title: string
          notified_at?: string | null
          notify_level?: string
          outcome_id?: string | null
          pillar_id?: string | null
          share_consent?: boolean
          user_id: string
          wants_to_integrate?: boolean
          wants_to_lead?: boolean
        }
        Update: {
          challenge_id?: string | null
          created_at?: string
          email?: string
          email_frequency?: string
          first_name?: string | null
          focus_area_id?: string | null
          id?: string
          intro_text?: string | null
          mission_id?: string
          mission_title?: string
          notified_at?: string | null
          notify_level?: string
          outcome_id?: string | null
          pillar_id?: string | null
          share_consent?: boolean
          user_id?: string
          wants_to_integrate?: boolean
          wants_to_lead?: boolean
        }
        Relationships: []
      }
      mission_pillars: {
        Row: {
          color: string | null
          created_at: string
          description: string
          icon: string | null
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          description: string
          icon?: string | null
          id: string
          title: string
          updated_at?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string
          icon?: string | null
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      mission_search: {
        Row: {
          challenge_id: string | null
          existing_projects: Json | null
          focus_area_id: string | null
          mission_id: string
          mission_statement: string
          mission_title: string
          outcome_id: string | null
          pillar_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          challenge_id?: string | null
          existing_projects?: Json | null
          focus_area_id?: string | null
          mission_id: string
          mission_statement: string
          mission_title: string
          outcome_id?: string | null
          pillar_id?: string | null
          updated_at?: string | null
        }
        Update: {
          challenge_id?: string | null
          existing_projects?: Json | null
          focus_area_id?: string | null
          mission_id?: string
          mission_statement?: string
          mission_title?: string
          outcome_id?: string | null
          pillar_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_mission_search_challenge"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "mission_challenges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_mission_search_focus_area"
            columns: ["focus_area_id"]
            isOneToOne: false
            referencedRelation: "mission_focus_areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_mission_search_outcome"
            columns: ["outcome_id"]
            isOneToOne: false
            referencedRelation: "mission_outcomes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_mission_search_pillar"
            columns: ["pillar_id"]
            isOneToOne: false
            referencedRelation: "mission_pillars"
            referencedColumns: ["id"]
          },
        ]
      }
      missions: {
        Row: {
          categories: string[] | null
          created_at: string | null
          id: string
          profile_id: string | null
          statement: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          categories?: string[] | null
          created_at?: string | null
          id?: string
          profile_id?: string | null
          statement?: string | null
          updated_at?: string | null
        }
        Update: {
          categories?: string[] | null
          created_at?: string | null
          id?: string
          profile_id?: string | null
          statement?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "missions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      module_choices: {
        Row: {
          choice_text: string
          created_at: string
          followup: string | null
          followup_at: string | null
          id: string
          step_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          choice_text: string
          created_at?: string
          followup?: string | null
          followup_at?: string | null
          id?: string
          step_id: string
          user_id: string
        }
        Update: {
          choice_text?: string
          created_at?: string
          followup?: string | null
          followup_at?: string | null
          id?: string
          step_id?: string
          user_id?: string
        }
        Relationships: []
      }
      multiple_intelligences_assessments: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          ranking: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          ranking: NonNullable<Json>
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          ranking?: NonNullable<Json>
        }
        Relationships: []
      }
      multiple_intelligences_results: {
        Row: {
          created_at: string | null
          id: string
          ordered_intelligences: NonNullable<Json>
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          ordered_intelligences: NonNullable<Json>
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          ordered_intelligences?: NonNullable<Json>
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      next_thing_recommendations: {
        Row: {
          id: string
          item_id: string
          kind: string
          node: string
          offered_at: string
          resolved_at: string | null
          status: string
          user_id: string
          why_text: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          item_id: string
          kind: string
          node: string
          offered_at?: string
          resolved_at?: string | null
          status?: string
          user_id: string
          why_text?: string | null
        }
        Update: {
          id?: string
          item_id?: string
          kind?: string
          node?: string
          offered_at?: string
          resolved_at?: string | null
          status?: string
          user_id?: string
          why_text?: string | null
        }
        Relationships: []
      }
      nurture_email_queue: {
        Row: {
          attempts: number
          created_at: string
          email: string
          email_type: string
          id: string
          last_error: string | null
          payload: NonNullable<Json>
          profile_id: string | null
          scheduled_for: string
          sent_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          email: string
          email_type: string
          id?: string
          last_error?: string | null
          payload?: NonNullable<Json>
          profile_id?: string | null
          scheduled_for: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          email?: string
          email_type?: string
          id?: string
          last_error?: string | null
          payload?: NonNullable<Json>
          profile_id?: string | null
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "nurture_email_queue_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      nurture_opt_outs: {
        Row: {
          email: string
          opted_out_at: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          email: string
          opted_out_at?: string
          reason?: string | null
        }
        Update: {
          email?: string
          opted_out_at?: string
          reason?: string | null
        }
        Relationships: []
      }
      partner_submissions: {
        Row: {
          accepted_social_contract: boolean
          created_at: string
          email: string
          id: string
          modules: NonNullable<Json>
          name: string
          project_name: string
          project_url: string
          status: string
        }
        ComputedFields: never
        Insert: {
          accepted_social_contract: boolean
          created_at?: string
          email: string
          id?: string
          modules: NonNullable<Json>
          name: string
          project_name: string
          project_url: string
          status?: string
        }
        Update: {
          accepted_social_contract?: boolean
          created_at?: string
          email?: string
          id?: string
          modules?: NonNullable<Json>
          name?: string
          project_name?: string
          project_url?: string
          status?: string
        }
        Relationships: []
      }
      player_cards: {
        Row: {
          card: NonNullable<Json>
          card_version: number
          content_hash: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          card: NonNullable<Json>
          card_version: number
          content_hash: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          card?: NonNullable<Json>
          card_version?: number
          content_hash?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      player_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          read_at: string | null
          recipient_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          read_at?: string | null
          recipient_id: string
          sender_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          read_at?: string | null
          recipient_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      player_reflections: {
        Row: {
          answer: string
          created_at: string
          id: string
          line: string | null
          player_user_id: string
          read_at: string | null
          visitor_name: string
          visitor_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          id?: string
          line?: string | null
          player_user_id: string
          read_at?: string | null
          visitor_name: string
          visitor_user_id?: string | null
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          line?: string | null
          player_user_id?: string
          read_at?: string | null
          visitor_name?: string
          visitor_user_id?: string | null
        }
        Relationships: []
      }
      player_traces: {
        Row: {
          at: string
          id: string
          kind: string
          outcome: string
          payload_id: string
          surface: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          at?: string
          id?: string
          kind: string
          outcome?: string
          payload_id: string
          surface?: string
          user_id: string
        }
        Update: {
          at?: string
          id?: string
          kind?: string
          outcome?: string
          payload_id?: string
          surface?: string
          user_id?: string
        }
        Relationships: []
      }
      player_upgrades: {
        Row: {
          completed_at: string | null
          id: string
          profile_id: string
          status: string
          upgrade_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          id?: string
          profile_id: string
          status?: string
          upgrade_id: string
        }
        Update: {
          completed_at?: string | null
          id?: string
          profile_id?: string
          status?: string
          upgrade_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "player_upgrades_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_upgrades_upgrade_id_fkey"
            columns: ["upgrade_id"]
            isOneToOne: false
            referencedRelation: "upgrade_catalog"
            referencedColumns: ["id"]
          },
        ]
      }
      product_builder_snapshots: {
        Row: {
          blueprint_content: Json | null
          created_at: string | null
          cta_config: Json | null
          current_step: number | null
          deep_icp: Json | null
          deep_pain: Json | null
          deep_tp: Json | null
          id: string
          is_complete: boolean | null
          landing_content: Json | null
          resonance_ratings: Json | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blueprint_content?: Json | null
          created_at?: string | null
          cta_config?: Json | null
          current_step?: number | null
          deep_icp?: Json | null
          deep_pain?: Json | null
          deep_tp?: Json | null
          id?: string
          is_complete?: boolean | null
          landing_content?: Json | null
          resonance_ratings?: Json | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          blueprint_content?: Json | null
          created_at?: string | null
          cta_config?: Json | null
          current_step?: number | null
          deep_icp?: Json | null
          deep_pain?: Json | null
          deep_tp?: Json | null
          id?: string
          is_complete?: boolean | null
          landing_content?: Json | null
          resonance_ratings?: Json | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      pulse_briefs: {
        Row: {
          bottom_line: string | null
          content: NonNullable<Json>
          created_at: string
          id: string
          kind: string
          markdown: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          bottom_line?: string | null
          content: NonNullable<Json>
          created_at?: string
          id?: string
          kind: string
          markdown: string
          title?: string | null
        }
        Update: {
          bottom_line?: string | null
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          kind?: string
          markdown?: string
          title?: string | null
        }
        Relationships: []
      }
      qol_snapshots: {
        Row: {
          created_at: string
          growth_stage: number
          happiness_stage: number
          health_stage: number
          home_stage: number
          id: string
          impact_stage: number
          love_relationships_stage: number
          profile_id: string | null
          social_ties_stage: number
          wealth_stage: number
          xp_awarded: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          growth_stage: number
          happiness_stage: number
          health_stage: number
          home_stage: number
          id?: string
          impact_stage: number
          love_relationships_stage: number
          profile_id?: string | null
          social_ties_stage: number
          wealth_stage: number
          xp_awarded?: boolean
        }
        Update: {
          created_at?: string
          growth_stage?: number
          happiness_stage?: number
          health_stage?: number
          home_stage?: number
          id?: string
          impact_stage?: number
          love_relationships_stage?: number
          profile_id?: string | null
          social_ties_stage?: number
          wealth_stage?: number
          xp_awarded?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "fk_profile"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      quests: {
        Row: {
          completed_at: string
          duration_minutes: number | null
          id: string
          intention: string | null
          path: string | null
          practice_type: string | null
          profile_id: string
          title: string
          xp_awarded: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          duration_minutes?: number | null
          id?: string
          intention?: string | null
          path?: string | null
          practice_type?: string | null
          profile_id: string
          title: string
          xp_awarded?: number
        }
        Update: {
          completed_at?: string
          duration_minutes?: number | null
          id?: string
          intention?: string | null
          path?: string | null
          practice_type?: string | null
          profile_id?: string
          title?: string
          xp_awarded?: number
        }
        Relationships: [
          {
            foreignKeyName: "quests_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_email_signups: {
        Row: {
          created_at: string
          email: string
          id: string
          locale: string | null
          source: string
          stage: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          locale?: string | null
          source?: string
          stage?: number | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          locale?: string | null
          source?: string
          stage?: number | null
        }
        Relationships: []
      }
      resonance_events: {
        Row: {
          artifact_id: string | null
          artifact_kind: string
          client_session_id: string | null
          context_json: Json | null
          created_at: string
          id: string
          matrix_source: string
          matrix_version: string | null
          message_seen: string | null
          profile_id: string | null
          rating: number
          tier: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          artifact_id?: string | null
          artifact_kind: string
          client_session_id?: string | null
          context_json?: Json | null
          created_at?: string
          id?: string
          matrix_source?: string
          matrix_version?: string | null
          message_seen?: string | null
          profile_id?: string | null
          rating: number
          tier: string
          user_id?: string | null
        }
        Update: {
          artifact_id?: string | null
          artifact_kind?: string
          client_session_id?: string | null
          context_json?: Json | null
          created_at?: string
          id?: string
          matrix_source?: string
          matrix_version?: string | null
          message_seen?: string | null
          profile_id?: string | null
          rating?: number
          tier?: string
          user_id?: string | null
        }
        Relationships: []
      }
      sales_events: {
        Row: {
          amount_cents: number | null
          buyer_first_name: string | null
          created_at: string
          currency: string | null
          external_ref: string | null
          id: string
          occurred_at: string
          offer_ref: string | null
          seller_user_id: string
          source: string
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number | null
          buyer_first_name?: string | null
          created_at?: string
          currency?: string | null
          external_ref?: string | null
          id?: string
          occurred_at?: string
          offer_ref?: string | null
          seller_user_id: string
          source: string
        }
        Update: {
          amount_cents?: number | null
          buyer_first_name?: string | null
          created_at?: string
          currency?: string | null
          external_ref?: string | null
          id?: string
          occurred_at?: string
          offer_ref?: string | null
          seller_user_id?: string
          source?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      telegram_founder_messages: {
        Row: {
          chat_id: number
          content: string
          created_at: string
          id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          content: string
          created_at?: string
          id?: string
          role: string
        }
        Update: {
          chat_id?: number
          content?: string
          created_at?: string
          id?: string
          role?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          created_at: string
          full_quote: string
          id: string
          is_active: boolean
          person_name: string
          short_quote: string
          sort_order: number
          surface: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_quote: string
          id?: string
          is_active?: boolean
          person_name: string
          short_quote: string
          sort_order?: number
          surface?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_quote?: string
          id?: string
          is_active?: boolean
          person_name?: string
          short_quote?: string
          sort_order?: number
          surface?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      transition_quiz_results: {
        Row: {
          aspect_derived_stage: number | null
          bottleneck_aspect: string | null
          buying_frame: string | null
          clarity_unlock: string | null
          completed_at: string
          created_at: string
          direction_call_shown: boolean | null
          driver_aspect: string | null
          economy_score: number | null
          email: string | null
          emerging_work_stage: string | null
          ext_metadata: Json | null
          fit_score: number | null
          has_stage_gap: boolean | null
          id: string
          identity_score: number | null
          locale: string | null
          means: string | null
          not_yet: boolean
          pattern: string | null
          recognition_delta: number | null
          result_template: string | null
          result_version: string | null
          route_shown: string | null
          stage: number
          uniqueness_category: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          aspect_derived_stage?: number | null
          bottleneck_aspect?: string | null
          buying_frame?: string | null
          clarity_unlock?: string | null
          completed_at?: string
          created_at?: string
          direction_call_shown?: boolean | null
          driver_aspect?: string | null
          economy_score?: number | null
          email?: string | null
          emerging_work_stage?: string | null
          ext_metadata?: Json | null
          fit_score?: number | null
          has_stage_gap?: boolean | null
          id?: string
          identity_score?: number | null
          locale?: string | null
          means?: string | null
          not_yet?: boolean
          pattern?: string | null
          recognition_delta?: number | null
          result_template?: string | null
          result_version?: string | null
          route_shown?: string | null
          stage: number
          uniqueness_category?: string | null
          user_id?: string | null
        }
        Update: {
          aspect_derived_stage?: number | null
          bottleneck_aspect?: string | null
          buying_frame?: string | null
          clarity_unlock?: string | null
          completed_at?: string
          created_at?: string
          direction_call_shown?: boolean | null
          driver_aspect?: string | null
          economy_score?: number | null
          email?: string | null
          emerging_work_stage?: string | null
          ext_metadata?: Json | null
          fit_score?: number | null
          has_stage_gap?: boolean | null
          id?: string
          identity_score?: number | null
          locale?: string | null
          means?: string | null
          not_yet?: boolean
          pattern?: string | null
          recognition_delta?: number | null
          result_template?: string | null
          result_version?: string | null
          route_shown?: string | null
          stage?: number
          uniqueness_category?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      unique_business_dossiers: {
        Row: {
          artifact_snapshot: NonNullable<Json>
          dossier_rendered_html: string | null
          id: string
          is_live: boolean
          landing_page_rendered_html: string | null
          landing_page_version: string | null
          published_at: string
          slug: string
          specificity_avg: number
          title: string
          updated_at: string
          user_id: string
          views: number
        }
        ComputedFields: never
        Insert: {
          artifact_snapshot: NonNullable<Json>
          dossier_rendered_html?: string | null
          id?: string
          is_live?: boolean
          landing_page_rendered_html?: string | null
          landing_page_version?: string | null
          published_at?: string
          slug: string
          specificity_avg: number
          title: string
          updated_at?: string
          user_id: string
          views?: number
        }
        Update: {
          artifact_snapshot?: NonNullable<Json>
          dossier_rendered_html?: string | null
          id?: string
          is_live?: boolean
          landing_page_rendered_html?: string | null
          landing_page_version?: string | null
          published_at?: string
          slug?: string
          specificity_avg?: number
          title?: string
          updated_at?: string
          user_id?: string
          views?: number
        }
        Relationships: []
      }
      upgrade_catalog: {
        Row: {
          branch: string
          code: string
          created_at: string
          description: string
          id: string
          is_paid: boolean
          path_slug: string
          short_label: string
          sort_order: number
          title: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          branch: string
          code: string
          created_at?: string
          description: string
          id?: string
          is_paid?: boolean
          path_slug: string
          short_label: string
          sort_order?: number
          title: string
          xp_reward?: number
        }
        Update: {
          branch?: string
          code?: string
          created_at?: string
          description?: string
          id?: string
          is_paid?: boolean
          path_slug?: string
          short_label?: string
          sort_order?: number
          title?: string
          xp_reward?: number
        }
        Relationships: []
      }
      user_assets: {
        Row: {
          category_id: string | null
          created_at: string | null
          description: string | null
          id: string
          source: string | null
          sub_type_id: string | null
          title: string
          type_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          source?: string | null
          sub_type_id?: string | null
          title: string
          type_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          source?: string | null
          sub_type_id?: string | null
          title?: string
          type_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_business_artifacts: {
        Row: {
          artifact_key: string
          content: string | null
          content_json: Json | null
          created_at: string
          id: string
          input_version_at_lock: string | null
          is_locked: boolean
          output_language: string | null
          parent_version_id: string | null
          precision_score: number | null
          prompt_version_at_lock: string | null
          roast_findings: Json | null
          specificity_score: number | null
          step_number: number
          updated_at: string
          user_id: string
          version: string
          what_changed: string | null
        }
        ComputedFields: never
        Insert: {
          artifact_key: string
          content?: string | null
          content_json?: Json | null
          created_at?: string
          id?: string
          input_version_at_lock?: string | null
          is_locked?: boolean
          output_language?: string | null
          parent_version_id?: string | null
          precision_score?: number | null
          prompt_version_at_lock?: string | null
          roast_findings?: Json | null
          specificity_score?: number | null
          step_number: number
          updated_at?: string
          user_id: string
          version?: string
          what_changed?: string | null
        }
        Update: {
          artifact_key?: string
          content?: string | null
          content_json?: Json | null
          created_at?: string
          id?: string
          input_version_at_lock?: string | null
          is_locked?: boolean
          output_language?: string | null
          parent_version_id?: string | null
          precision_score?: number | null
          prompt_version_at_lock?: string | null
          roast_findings?: Json | null
          specificity_score?: number | null
          step_number?: number
          updated_at?: string
          user_id?: string
          version?: string
          what_changed?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_business_artifacts_parent_version_id_fkey"
            columns: ["parent_version_id"]
            isOneToOne: false
            referencedRelation: "user_business_artifacts"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vector_progress: {
        Row: {
          created_at: string
          draft_skipped_at: string | null
          id: string
          profile_id: string
          step_index: number
          updated_at: string
          vector: string
          version: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          draft_skipped_at?: string | null
          id?: string
          profile_id: string
          step_index?: number
          updated_at?: string
          vector: string
          version?: string
        }
        Update: {
          created_at?: string
          draft_skipped_at?: string | null
          id?: string
          profile_id?: string
          step_index?: number
          updated_at?: string
          vector?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "vector_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      village_particles: {
        Row: {
          avatar_url: string
          created_at: string
          display_name: string
          id: string
          place_key: string
          status: string
          text: string
          uniqueness: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url: string
          created_at?: string
          display_name: string
          id?: string
          place_key: string
          status?: string
          text: string
          uniqueness?: string | null
          user_id: string
        }
        Update: {
          avatar_url?: string
          created_at?: string
          display_name?: string
          id?: string
          place_key?: string
          status?: string
          text?: string
          uniqueness?: string | null
          user_id?: string
        }
        Relationships: []
      }
      village_window_lights: {
        Row: {
          id: number
          ip_hash: string
          lit_at: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          ip_hash: string
          lit_at?: string
        }
        Update: {
          id?: never
          ip_hash?: string
          lit_at?: string
        }
        Relationships: []
      }
      village_windows: {
        Row: {
          display_name: string | null
          lit_at: string
          moon_phase: string
          n: number
          released: boolean
          token: string
          top_talent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          display_name?: string | null
          lit_at?: string
          moon_phase: string
          n?: never
          released?: boolean
          token?: string
          top_talent?: string | null
          user_id?: string | null
        }
        Update: {
          display_name?: string | null
          lit_at?: string
          moon_phase?: string
          n?: never
          released?: boolean
          token?: string
          top_talent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      visibility_settings: {
        Row: {
          created_at: string
          data_type: string
          id: string
          updated_at: string
          user_id: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_type: string
          id?: string
          updated_at?: string
          user_id: string
          visibility?: string
        }
        Update: {
          created_at?: string
          data_type?: string
          id?: string
          updated_at?: string
          user_id?: string
          visibility?: string
        }
        Relationships: []
      }
      your_ai_daily_usage: {
        Row: {
          day: string
          turns: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          day: string
          turns?: number
          user_id: string
        }
        Update: {
          day?: string
          turns?: number
          user_id?: string
        }
        Relationships: []
      }
      zog_snapshots: {
        Row: {
          ai_response_raw: string | null
          appleseed_data: Json | null
          appleseed_generated_at: string | null
          archetype_title: string
          core_pattern: string
          created_at: string
          excalibur_data: Json | null
          excalibur_generated_at: string | null
          id: string
          mastery_action: string | null
          output_language: string | null
          profile_id: string | null
          resonance_rating: number | null
          share_slug: string | null
          top_ten_talents: NonNullable<Json>
          top_three_talents: NonNullable<Json>
          xp_awarded: boolean
        }
        ComputedFields: never
        Insert: {
          ai_response_raw?: string | null
          appleseed_data?: Json | null
          appleseed_generated_at?: string | null
          archetype_title: string
          core_pattern: string
          created_at?: string
          excalibur_data?: Json | null
          excalibur_generated_at?: string | null
          id?: string
          mastery_action?: string | null
          output_language?: string | null
          profile_id?: string | null
          resonance_rating?: number | null
          share_slug?: string | null
          top_ten_talents: NonNullable<Json>
          top_three_talents: NonNullable<Json>
          xp_awarded?: boolean
        }
        Update: {
          ai_response_raw?: string | null
          appleseed_data?: Json | null
          appleseed_generated_at?: string | null
          archetype_title?: string
          core_pattern?: string
          created_at?: string
          excalibur_data?: Json | null
          excalibur_generated_at?: string | null
          id?: string
          mastery_action?: string | null
          output_language?: string | null
          profile_id?: string | null
          resonance_rating?: number | null
          share_slug?: string | null
          top_ten_talents?: NonNullable<Json>
          top_three_talents?: NonNullable<Json>
          xp_awarded?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "fk_profile"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      founder_state_v1: {
        Row: {
          current_step: number | null
          days_to_first_paid: number | null
          display_name: string | null
          email: string | null
          has_build: boolean | null
          has_ignition: boolean | null
          has_paid: boolean | null
          has_top_talent: boolean | null
          joined_at: string | null
          last_touch_at: string | null
          latest_qol_snapshot_at: string | null
          latest_zog_snapshot_at: string | null
          latest_zog_top_talent: string | null
          nurture_status: string | null
          onboarding_stage: string | null
          revenue_total_usd: number | null
          slug: string | null
          top_talent_resonance: number | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      match_active_declines: {
        Row: {
          consent_responded_at: string | null
          from_user_id: string | null
          to_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          consent_responded_at?: string | null
          from_user_id?: string | null
          to_user_id?: string | null
        }
        Update: {
          consent_responded_at?: string | null
          from_user_id?: string | null
          to_user_id?: string | null
        }
        Relationships: []
      }
      match_consent_funnel: {
        Row: {
          bounced: number | null
          consented: number | null
          day: string | null
          declined: number | null
          expired: number | null
          headsups_sent: number | null
          opted_out_skips: number | null
          pending: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      mission_participants_public: {
        Row: {
          challenge_id: string | null
          created_at: string | null
          email_frequency: string | null
          first_name: string | null
          focus_area_id: string | null
          id: string | null
          intro_text: string | null
          mission_id: string | null
          mission_title: string | null
          notified_at: string | null
          notify_level: string | null
          outcome_id: string | null
          pillar_id: string | null
          share_consent: boolean | null
          user_id: string | null
          wants_to_integrate: boolean | null
          wants_to_lead: boolean | null
        }
        ComputedFields: never
        Insert: {
          challenge_id?: string | null
          created_at?: string | null
          email_frequency?: string | null
          first_name?: string | null
          focus_area_id?: string | null
          id?: string | null
          intro_text?: string | null
          mission_id?: string | null
          mission_title?: string | null
          notified_at?: string | null
          notify_level?: string | null
          outcome_id?: string | null
          pillar_id?: string | null
          share_consent?: boolean | null
          user_id?: string | null
          wants_to_integrate?: boolean | null
          wants_to_lead?: boolean | null
        }
        Update: {
          challenge_id?: string | null
          created_at?: string | null
          email_frequency?: string | null
          first_name?: string | null
          focus_area_id?: string | null
          id?: string | null
          intro_text?: string | null
          mission_id?: string | null
          mission_title?: string | null
          notified_at?: string | null
          notify_level?: string | null
          outcome_id?: string | null
          pillar_id?: string | null
          share_consent?: boolean | null
          user_id?: string | null
          wants_to_integrate?: boolean | null
          wants_to_lead?: boolean | null
        }
        Relationships: []
      }
    }
    Functions: {
      accept_circle_handoff: {
        Args: { p_handoff_id: string }
        Returns: undefined
      }
      admin_founder_states: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_lookup_entitlement: {
        Args: { p_email: string }
        Returns: {
          email: string
          expires_at: string
          granted_at: string
          granted_by_email: string
          note: string
          tier: Database["public"]["Enums"]["entitlement_tier"]
        }[]
      }
      admin_recent_grants: {
        Args: { p_limit?: number }
        Returns: {
          created_at: string
          expires_at: string
          granted_by_email: string
          id: string
          new_tier: Database["public"]["Enums"]["entitlement_tier"]
          note: string
          previous_tier: Database["public"]["Enums"]["entitlement_tier"]
          target_email: string
        }[]
      }
      admin_rollback_entitlement: {
        Args: { p_reason?: string; p_target_email: string }
        Returns: {
          email: string
          new_tier: Database["public"]["Enums"]["entitlement_tier"]
          previous_tier: Database["public"]["Enums"]["entitlement_tier"]
        }[]
      }
      can_message_player: { Args: { p_recipient: string }; Returns: boolean }
      can_see_player_deeds: { Args: { p_target: string }; Returns: boolean }
      circle_face_visible: { Args: { p_user: string }; Returns: boolean }
      circle_going_faces: {
        Args: { p_event_ids: string[] }
        Returns: {
          avatar_url: string
          event_id: string
          first_name: string
          going_count: number
          user_id: string
        }[]
      }
      circle_notify: {
        Args: {
          p_audience?: string
          p_body: string
          p_event_id: string
          p_kind?: string
          p_recipients: string[]
        }
        Returns: number
      }
      circle_people: {
        Args: { p_event_id: string }
        Returns: {
          avatar_url: string
          came: boolean
          face_visible: boolean
          first_name: string
          last_name: string
          role: string
          status: string
          user_id: string
          username: string
        }[]
      }
      circle_search_villagers: {
        Args: { p_query: string }
        Returns: {
          avatar_url: string
          first_name: string
          last_name: string
          user_id: string
        }[]
      }
      circle_send_notices: { Args: Record<PropertyKey, never>; Returns: number }
      circle_step_notify: {
        Args: { p_body: string; p_step_id: string; p_to_witness: boolean }
        Returns: undefined
      }
      claim_window: {
        Args: { p_token: string }
        Returns: {
          lit_at: string
          moon_phase: string
          n: number
          token: string
        }[]
      }
      deed_first_name: { Args: { p_name: string }; Returns: string }
      dna_budget: {
        Args: {
          p_adjust?: number
          p_cap: number
          p_month: string
          p_reserve: number
        }
        Returns: Json
      }
      eq_complete_task: { Args: { p_task_id: string }; Returns: undefined }
      eq_promote_do_now: {
        Args: { p_item_id: string; p_item_type: string; p_owner: string }
        Returns: Json
      }
      generate_profile_username: {
        Args: {
          p_first_name: string
          p_last_name: string
          p_profile_id?: string
        }
        Returns: string
      }
      get_message_partners: {
        Args: { p_user_ids: string[] }
        Returns: {
          avatar_url: string
          first_name: string
          last_name: string
          user_id: string
          username: string
        }[]
      }
      get_public_profile_by_username: {
        Args: { p_username: string }
        Returns: {
          appleseed_data: Json
          avatar_url: string
          excalibur_data: Json
          first_name: string
          last_name: string
          location: string
          show_location: boolean
          show_mission: boolean
          show_offer: boolean
          top_three_talents: Json
          user_id: string
          username: string
          visibility: string
        }[]
      }
      get_public_zog_snapshot: {
        Args: { p_slug: string }
        Returns: {
          appleseed_data: Json
          appleseed_generated_at: string
          archetype_title: string
          core_pattern: string
          created_at: string
          mastery_action: string
          share_slug: string
        }[]
      }
      get_village_feed: {
        Args: { p_limit?: number }
        Returns: {
          detail: string
          doer_id: string
          doer_name: string
          event_key: string
          is_own: boolean
          kind: string
          occurred_at: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_circle_member: {
        Args: { p_series: string; p_user: string }
        Returns: boolean
      }
      knowledge_retrieve: {
        Args: { p_k?: number; p_neighbours?: number; p_query: string }
        Returns: {
          distance: number
          excerpt: string
          hop: number
          note_id: string
          path: string
          title: string
        }[]
      }
      leave_reflection: {
        Args: {
          p_answer: string
          p_line: string
          p_username: string
          p_visitor_name: string
        }
        Returns: undefined
      }
      light_window: {
        Args: { p_phase: string; p_token?: string; p_top_talent: string }
        Returns: {
          lit_at: string
          moon_phase: string
          n: number
          token: string
        }[]
      }
      list_directory_players: {
        Args: { p_limit?: number }
        Returns: {
          archetype: string
          avatar_url: string
          can_write: boolean
          first_name: string
          last_name: string
          location: string
          show_location: boolean
          show_mission: boolean
          tagline: string
          top_talent: string
          user_id: string
          username: string
          visibility: string
        }[]
      }
      lit_windows_count: { Args: Record<PropertyKey, never>; Returns: number }
      normalize_profile_username: { Args: { p_value: string }; Returns: string }
      profile_username_is_reserved: {
        Args: { p_username: string }
        Returns: boolean
      }
      profile_username_is_valid: {
        Args: { p_username: string }
        Returns: boolean
      }
      reserve_commercial_outbound_action: {
        Args: {
          p_action_type: string
          p_daily_cap?: number
          p_target_id: string
          p_weekly_cap?: number
        }
        Returns: string
      }
      revert_expired_entitlement_grants: {
        Args: Record<PropertyKey, never>
        Returns: {
          duration_ms: number
          error_message: string
          ran_at: string
          reverted_count: number
        }[]
      }
      set_entitlement_tier: {
        Args: {
          p_expires_at?: string
          p_new_tier: Database["public"]["Enums"]["entitlement_tier"]
          p_note?: string
          p_target_email: string
        }
        Returns: {
          granted_at: string
          new_tier: Database["public"]["Enums"]["entitlement_tier"]
          previous_tier: Database["public"]["Enums"]["entitlement_tier"]
          profile_id: string
        }[]
      }
      set_my_public_profile_username: {
        Args: { p_username: string }
        Returns: string
      }
      window_public: {
        Args: { p_n: number }
        Returns: {
          display_name: string
          lit_at: string
          moon_phase: string
          n: number
          top_talent: string
        }[]
      }
      your_ai_take_turn: {
        Args: { p_cap: number; p_user: string }
        Returns: number
      }
    }
    Enums: {
      app_role: "admin" | "user"
      entitlement_tier:
        | "tasting"
        | "builder"
        | "locked_in"
        | "gifted_builder"
        | "gifted_locked_in"
        | "founders_50"
        | "ignition"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      entitlement_tier: [
        "tasting",
        "builder",
        "locked_in",
        "gifted_builder",
        "gifted_locked_in",
        "founders_50",
        "ignition",
      ],
    },
  },
} as const
