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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      badges: {
        Row: {
          description: string
          icon: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          description: string
          icon?: string | null
          id: string
          name: string
        }
        Update: {
          description?: string
          icon?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      batches: {
        Row: {
          created_at: string | null
          current_semester_id: string | null
          id: string
          name: string
          program_id: string | null
          start_date: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_semester_id?: string | null
          id?: string
          name: string
          program_id?: string | null
          start_date?: string | null
        }
        Update: {
          created_at?: string | null
          current_semester_id?: string | null
          id?: string
          name?: string
          program_id?: string | null
          start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "batches_current_semester_id_fkey"
            columns: ["current_semester_id"]
            isOneToOne: false
            referencedRelation: "semesters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "batches_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      chapter_progress: {
        Row: {
          attempts: number | null
          chapter_id: string
          completed_at: string | null
          last_attempt_at: string | null
          mastery_score: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number | null
          chapter_id: string
          completed_at?: string | null
          last_attempt_at?: string | null
          mastery_score?: number | null
          user_id: string
        }
        Update: {
          attempts?: number | null
          chapter_id?: string
          completed_at?: string | null
          last_attempt_at?: string | null
          mastery_score?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chapter_progress_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      chapter_resources: {
        Row: {
          channel_id: string | null
          channel_title: string | null
          chapter_id: string
          created_at: string
          display_order: number
          duration_seconds: number | null
          embeddable: boolean
          external_id: string
          id: string
          instructor_note: string | null
          kind: string
          last_checked_at: string | null
          provider: string
          region_blocked: boolean
          search_query: string | null
          source: string
          status: string
          thumbnail_url: string | null
          title: string
          updated_at: string
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          channel_id?: string | null
          channel_title?: string | null
          chapter_id: string
          created_at?: string
          display_order?: number
          duration_seconds?: number | null
          embeddable?: boolean
          external_id: string
          id?: string
          instructor_note?: string | null
          kind?: string
          last_checked_at?: string | null
          provider?: string
          region_blocked?: boolean
          search_query?: string | null
          source?: string
          status?: string
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          view_count?: number | null
        }
        Update: {
          channel_id?: string | null
          channel_title?: string | null
          chapter_id?: string
          created_at?: string
          display_order?: number
          duration_seconds?: number | null
          embeddable?: boolean
          external_id?: string
          id?: string
          instructor_note?: string | null
          kind?: string
          last_checked_at?: string | null
          provider?: string
          region_blocked?: boolean
          search_query?: string | null
          source?: string
          status?: string
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "chapter_resources_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      chapters: {
        Row: {
          created_at: string | null
          display_order: number | null
          id: string
          status: string | null
          subject_id: string | null
          summary_md: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          display_order?: number | null
          id?: string
          status?: string | null
          subject_id?: string | null
          summary_md?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          id?: string
          status?: string | null
          subject_id?: string | null
          summary_md?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chapters_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      client_errors: {
        Row: {
          app_version: string | null
          created_at: string
          id: number
          kind: string
          message: string
          path: string | null
          stack: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          app_version?: string | null
          created_at?: string
          id?: never
          kind: string
          message: string
          path?: string | null
          stack?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          app_version?: string | null
          created_at?: string
          id?: never
          kind?: string
          message?: string
          path?: string | null
          stack?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      content_reports: {
        Row: {
          chapter_id: string | null
          created_at: string
          id: string
          item_id: string
          kind: string
          note: string | null
          reason: string
          resolved_at: string | null
          resolved_by: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chapter_id?: string | null
          created_at?: string
          id?: string
          item_id: string
          kind: string
          note?: string | null
          reason: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          user_id: string
        }
        Update: {
          chapter_id?: string | null
          created_at?: string
          id?: string
          item_id?: string
          kind?: string
          note?: string | null
          reason?: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_reports_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      diagram_labels: {
        Row: {
          base_image_path: string | null
          chapter_id: string
          created_at: string
          display_order: number
          id: string
          image_path: string
          pins: NonNullable<Json>
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_image_path?: string | null
          chapter_id: string
          created_at?: string
          display_order?: number
          id?: string
          image_path: string
          pins?: NonNullable<Json>
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          base_image_path?: string | null
          chapter_id?: string
          created_at?: string
          display_order?: number
          id?: string
          image_path?: string
          pins?: NonNullable<Json>
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "diagram_labels_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_attempts: {
        Row: {
          answers: Json | null
          chapter_breakdown: Json | null
          chapter_ids: string[]
          duration_seconds: number
          expires_at: string
          flagged_ids: string[]
          id: string
          mode: string
          question_ids: string[]
          score: number | null
          started_at: string
          subject_id: string
          submitted_at: string | null
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: Json | null
          chapter_breakdown?: Json | null
          chapter_ids: string[]
          duration_seconds: number
          expires_at: string
          flagged_ids?: string[]
          id?: string
          mode: string
          question_ids: string[]
          score?: number | null
          started_at?: string
          subject_id: string
          submitted_at?: string | null
          total_questions: number
          user_id: string
        }
        Update: {
          answers?: Json | null
          chapter_breakdown?: Json | null
          chapter_ids?: string[]
          duration_seconds?: number
          expires_at?: string
          flagged_ids?: string[]
          id?: string
          mode?: string
          question_ids?: string[]
          score?: number | null
          started_at?: string
          subject_id?: string
          submitted_at?: string | null
          total_questions?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exam_attempts_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      flashcard_reviews: {
        Row: {
          difficulty: number | null
          due_at: string | null
          elapsed_days: number | null
          flashcard_id: string
          lapses: number | null
          last_review: string | null
          learning_steps: number | null
          next_review_at: string | null
          reps: number | null
          scheduled_days: number | null
          stability: number | null
          state: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          difficulty?: number | null
          due_at?: string | null
          elapsed_days?: number | null
          flashcard_id: string
          lapses?: number | null
          last_review?: string | null
          learning_steps?: number | null
          next_review_at?: string | null
          reps?: number | null
          scheduled_days?: number | null
          stability?: number | null
          state?: string | null
          user_id: string
        }
        Update: {
          difficulty?: number | null
          due_at?: string | null
          elapsed_days?: number | null
          flashcard_id?: string
          lapses?: number | null
          last_review?: string | null
          learning_steps?: number | null
          next_review_at?: string | null
          reps?: number | null
          scheduled_days?: number | null
          stability?: number | null
          state?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "flashcard_reviews_flashcard_id_fkey"
            columns: ["flashcard_id"]
            isOneToOne: false
            referencedRelation: "flashcards"
            referencedColumns: ["id"]
          },
        ]
      }
      flashcards: {
        Row: {
          back: string
          card_type: string | null
          chapter_id: string | null
          created_at: string | null
          front: string
          hint: string | null
          id: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          back: string
          card_type?: string | null
          chapter_id?: string | null
          created_at?: string | null
          front: string
          hint?: string | null
          id?: string
          status?: string | null
        }
        Update: {
          back?: string
          card_type?: string | null
          chapter_id?: string | null
          created_at?: string | null
          front?: string
          hint?: string | null
          id?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "flashcards_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      invite_codes: {
        Row: {
          batch_id: string | null
          code: string
          created_at: string | null
          expires_at: string | null
          max_uses: number | null
          used_count: number | null
        }
        ComputedFields: never
        Insert: {
          batch_id?: string | null
          code: string
          created_at?: string | null
          expires_at?: string | null
          max_uses?: number | null
          used_count?: number | null
        }
        Update: {
          batch_id?: string | null
          code?: string
          created_at?: string | null
          expires_at?: string | null
          max_uses?: number | null
          used_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "invite_codes_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "batches"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          batch_id: string | null
          created_at: string | null
          display_name: string | null
          email: string | null
          id: string
          role: string | null
          student_type: string | null
        }
        ComputedFields: never
        Insert: {
          batch_id?: string | null
          created_at?: string | null
          display_name?: string | null
          email?: string | null
          id: string
          role?: string | null
          student_type?: string | null
        }
        Update: {
          batch_id?: string | null
          created_at?: string | null
          display_name?: string | null
          email?: string | null
          id?: string
          role?: string | null
          student_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "batches"
            referencedColumns: ["id"]
          },
        ]
      }
      programs: {
        Row: {
          created_at: string | null
          id: string
          name: string
          total_semesters: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          total_semesters?: number
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          total_semesters?: number
        }
        Relationships: []
      }
      question_answers: {
        Row: {
          answered_at: string
          chapter_id: string | null
          correct: boolean
          id: string
          question_id: string
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answered_at?: string
          chapter_id?: string | null
          correct: boolean
          id?: string
          question_id: string
          source: string
          user_id: string
        }
        Update: {
          answered_at?: string
          chapter_id?: string | null
          correct?: boolean
          id?: string
          question_id?: string
          source?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_answers_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "question_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          chapter_id: string | null
          correct_index: number
          created_at: string | null
          difficulty: string | null
          explanation: string | null
          id: string
          options: NonNullable<Json>
          prompt: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          chapter_id?: string | null
          correct_index: number
          created_at?: string | null
          difficulty?: string | null
          explanation?: string | null
          id?: string
          options: NonNullable<Json>
          prompt: string
          status?: string | null
        }
        Update: {
          chapter_id?: string | null
          correct_index?: number
          created_at?: string | null
          difficulty?: string | null
          explanation?: string | null
          id?: string
          options?: NonNullable<Json>
          prompt?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "questions_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_attempts: {
        Row: {
          answers: Json | null
          attempted_at: string | null
          chapter_id: string | null
          id: string
          score: number
          total_questions: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          answers?: Json | null
          attempted_at?: string | null
          chapter_id?: string | null
          id?: string
          score: number
          total_questions: number
          user_id?: string | null
        }
        Update: {
          answers?: Json | null
          attempted_at?: string | null
          chapter_id?: string | null
          id?: string
          score?: number
          total_questions?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_sessions: {
        Row: {
          chapter_id: string
          created_at: string
          id: string
          locked_answers: NonNullable<Json>
          question_ids: string[]
          submitted_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chapter_id: string
          created_at?: string
          id?: string
          locked_answers?: NonNullable<Json>
          question_ids: string[]
          submitted_at?: string | null
          user_id: string
        }
        Update: {
          chapter_id?: string
          created_at?: string
          id?: string
          locked_answers?: NonNullable<Json>
          question_ids?: string[]
          submitted_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_sessions_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      semesters: {
        Row: {
          created_at: string | null
          id: string
          name: string
          number: number
          program_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          number: number
          program_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          number?: number
          program_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "semesters_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      server_timings: {
        Row: {
          created_at: string
          duration_ms: number
          fn: string
          id: number
          ok: boolean
          supabase_calls: number
          supabase_waits: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms: number
          fn: string
          id?: never
          ok?: boolean
          supabase_calls?: number
          supabase_waits?: number
        }
        Update: {
          created_at?: string
          duration_ms?: number
          fn?: string
          id?: never
          ok?: boolean
          supabase_calls?: number
          supabase_waits?: number
        }
        Relationships: []
      }
      streaks: {
        Row: {
          current_streak: number | null
          freezes_available: number | null
          last_active_date: string | null
          longest_streak: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          current_streak?: number | null
          freezes_available?: number | null
          last_active_date?: string | null
          longest_streak?: number | null
          user_id: string
        }
        Update: {
          current_streak?: number | null
          freezes_available?: number | null
          last_active_date?: string | null
          longest_streak?: number | null
          user_id?: string
        }
        Relationships: []
      }
      student_settings: {
        Row: {
          reminder_enabled: boolean
          reminder_time: string
          show_in_circles: boolean
          updated_at: string
          user_id: string
          whatsapp_opt_in: boolean
        }
        ComputedFields: never
        Insert: {
          reminder_enabled?: boolean
          reminder_time?: string
          show_in_circles?: boolean
          updated_at?: string
          user_id: string
          whatsapp_opt_in?: boolean
        }
        Update: {
          reminder_enabled?: boolean
          reminder_time?: string
          show_in_circles?: boolean
          updated_at?: string
          user_id?: string
          whatsapp_opt_in?: boolean
        }
        Relationships: []
      }
      study_circle_members: {
        Row: {
          circle_id: string
          joined_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          circle_id: string
          joined_at?: string
          user_id: string
        }
        Update: {
          circle_id?: string
          joined_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "study_circle_members_circle_id_fkey"
            columns: ["circle_id"]
            isOneToOne: false
            referencedRelation: "study_circles"
            referencedColumns: ["id"]
          },
        ]
      }
      study_circles: {
        Row: {
          code: string
          created_at: string
          created_by: string
          id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by: string
          id?: string
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string
          id?: string
        }
        Relationships: []
      }
      subjects: {
        Row: {
          colour: string
          created_at: string | null
          description: string | null
          display_order: number | null
          icon: string | null
          id: string
          name: string
          semester_id: string | null
        }
        ComputedFields: never
        Insert: {
          colour?: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          name: string
          semester_id?: string | null
        }
        Update: {
          colour?: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          name?: string
          semester_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subjects_semester_id_fkey"
            columns: ["semester_id"]
            isOneToOne: false
            referencedRelation: "semesters"
            referencedColumns: ["id"]
          },
        ]
      }
      tutor_messages: {
        Row: {
          chapter_id: string | null
          content: string
          created_at: string | null
          id: string
          role: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          chapter_id?: string | null
          content: string
          created_at?: string | null
          id?: string
          role: string
          user_id?: string | null
        }
        Update: {
          chapter_id?: string | null
          content?: string
          created_at?: string | null
          id?: string
          role?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tutor_messages_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      user_badges: {
        Row: {
          badge_id: string
          earned_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge_id: string
          earned_at?: string
          user_id: string
        }
        Update: {
          badge_id?: string
          earned_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
        ]
      }
      xp_events: {
        Row: {
          amount: number
          id: string
          occurred_at: string | null
          source: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          id?: string
          occurred_at?: string | null
          source?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number
          id?: string
          occurred_at?: string | null
          source?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role_admin: { Args: { _user_id: string }; Returns: boolean }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      redeem_invite_code: {
        Args: { p_code: string; p_user_id: string }
        Returns: string
      }
      server_timing_summary: {
        Args: { p_since: string }
        Returns: {
          calls: number
          failures: number
          fn: string
          max_ms: number
          median_ms: number
          median_supabase_calls: number
          median_supabase_waits: number
          p95_ms: number
        }[]
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
