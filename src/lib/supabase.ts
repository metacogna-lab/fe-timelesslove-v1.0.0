import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

// Type definitions
export type UserRole = 'adult' | 'teen' | 'child' | 'grandparent' | 'pet';
export type InviteStatus = 'pending' | 'accepted' | 'expired' | 'revoked';

export interface FamilyUnit {
  id: string;
  name: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  id: string;
  family_unit_id: string | null;
  role: UserRole;
  display_name: string;
  avatar_url: string | null;
  preferences: Record<string, any>;
  is_family_creator: boolean;
  created_at: string;
  updated_at: string;
}

export interface Invite {
  id: string;
  family_unit_id: string;
  invited_by: string;
  email: string;
  role: UserRole;
  token: string;
  status: InviteStatus;
  expires_at: string;
  accepted_at: string | null;
  created_at: string;
  updated_at: string;
}

// Additional type definitions
export interface Memory {
  id: string;
  family_unit_id: string;
  uploaded_by: string;
  caption: string;
  status: 'draft' | 'published' | 'archived';
  memory_date: string | null;
  tags: string[] | null;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: string;
  memory_id: string;
  user_id: string;
  parent_comment_id: string | null;
  content: string;
  depth: number;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
}

export interface Reaction {
  id: string;
  memory_id: string;
  user_id: string;
  type: string;
  created_at: string;
}

export interface Media {
  id: string;
  memory_id: string;
  storage_path: string;
  media_type: string;
  size: number;
  metadata: Record<string, any>;
  created_at: string;
}

// Database Interface for Typed Client
export interface Database {
  public: {
    Tables: {
      family_units: {
        Row: FamilyUnit;
        Insert: Omit<FamilyUnit, 'id' | 'created_at' | 'updated_at'> & { id?: string };
        Update: Partial<Omit<FamilyUnit, 'id' | 'created_at'>>;
        Relationships: [];
      };
      profiles: {
        Row: UserProfile;
        Insert: Omit<UserProfile, 'created_at' | 'updated_at'> & { id: string };
        Update: Partial<Omit<UserProfile, 'id' | 'created_at'>>;
        Relationships: [];
      };
      invites: {
        Row: Invite;
        Insert: Omit<Invite, 'id' | 'created_at' | 'updated_at' | 'accepted_at'> & { id?: string };
        Update: Partial<Omit<Invite, 'id' | 'created_at'>>;
        Relationships: [];
      };
      memories: {
        Row: Memory;
        Insert: Omit<Memory, 'id' | 'created_at' | 'updated_at'> & { id?: string };
        Update: Partial<Omit<Memory, 'id' | 'created_at'>>;
        Relationships: [];
      };
      comments: {
        Row: Comment;
        Insert: Omit<Comment, 'id' | 'created_at' | 'updated_at'> & { id?: string };
        Update: Partial<Omit<Comment, 'id' | 'created_at'>>;
        Relationships: [];
      };
      reactions: {
        Row: Reaction;
        Insert: Omit<Reaction, 'id' | 'created_at'> & { id?: string };
        Update: Partial<Omit<Reaction, 'id' | 'created_at'>>;
        Relationships: [];
      };
      media: {
        Row: Media;
        Insert: Omit<Media, 'id' | 'created_at'> & { id?: string };
        Update: Partial<Omit<Media, 'id' | 'created_at'>>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

// Create Supabase client
// Note: For full type safety, generate types using `supabase gen types typescript`
// Using untyped client for flexibility - types are enforced at component level
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Type-safe wrapper functions for common table operations
export function getTable<T extends keyof Database['public']['Tables']>(
  tableName: T
) {
  return supabase.from(tableName);
}
