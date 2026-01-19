import { supabase } from '../lib/supabase';
import type { UserProfile, RegisterAdultRequest, LoginRequest } from '../../../contracts/types';

export interface LoginCredentials extends LoginRequest {}

export interface RegisterData extends Omit<RegisterAdultRequest, 'familyName'> {
  familyName: string;
  role?: string;
  familyUnitId?: string;
}

export const authService = {
  // Green Path: Direct to Supabase
  async login({ email, password }: LoginCredentials) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  async register({ email, password, displayName, familyName, role = 'ADULT', familyUnitId }: RegisterData) {
    // 1. Sign up with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          displayName,
          role
        }
      }
    });

    if (authError) throw authError;
    if (!authData.user) throw new Error('Failed to create user');

    // 2. Create or Link Family Unit
    let finalFamilyId = familyUnitId || null;

    // If no family ID provided, and familyName provided (or we imply new family creation)
    if (!finalFamilyId && familyName) {
        const { data: familyData, error: familyError } = await supabase
          .from('family_units')
          .insert({
            createdBy: authData.user.id,
            name: familyName
          })
          .select()
          .single();

        if (familyError) {
            console.error("Family creation failed", familyError);
        } else {
            finalFamilyId = familyData.id;
        }
    }

    // 3. Update Profile
    const { error: profileError } = await supabase.from('user_profiles').upsert({
        id: authData.user.id,
        familyUnitId: finalFamilyId,
        role: role as any,
        displayName: displayName,
        isFamilyCreator: !!familyName, // If we created a family name, we are creator
        preferences: {},
    });

    if (profileError) {
       // Log but don't fail the whole registration if auth succeeded?
       // Better to throw so UI knows something went wrong.
       console.error("Profile creation failed", profileError);
       throw profileError;
    }

    return authData;
  },

  // Alias for backward compatibility if needed, or remove
  async registerAdult(data: RegisterData) {
      return this.register({ ...data, role: 'adult' });
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async resetPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) throw error;
  },

  // Example of Orange Path integration if we needed to call backend for something specific
  // e.g. Provisioning a child account that doesn't have an email/password in the traditional sense
  // async provisionChildAccount(details: any) { ... }
};
