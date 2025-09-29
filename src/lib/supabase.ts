import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      contacts: {
        Row: {
          id: string;
          first_name: string;
          last_name: string;
          email: string;
          phone: string | null;
          company: string;
          position: string;
          type: 'investor' | 'prospect' | 'consultant' | 'service_provider';
          status: 'active' | 'inactive' | 'prospect';
          aum: number | null;
          investment_preferences: string[] | null;
          last_contact: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          first_name: string;
          last_name: string;
          email: string;
          phone?: string | null;
          company: string;
          position: string;
          type: 'investor' | 'prospect' | 'consultant' | 'service_provider';
          status?: 'active' | 'inactive' | 'prospect';
          aum?: number | null;
          investment_preferences?: string[] | null;
          last_contact?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          first_name?: string;
          last_name?: string;
          email?: string;
          phone?: string | null;
          company?: string;
          position?: string;
          type?: 'investor' | 'prospect' | 'consultant' | 'service_provider';
          status?: 'active' | 'inactive' | 'prospect';
          aum?: number | null;
          investment_preferences?: string[] | null;
          last_contact?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      funds: {
        Row: {
          id: string;
          name: string;
          strategy: string;
          aum: number;
          vintage: number;
          status: 'fundraising' | 'investing' | 'harvesting' | 'closed';
          target_size: number;
          minimum_investment: number;
          management_fee: number;
          carried_interest: number;
          description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          strategy: string;
          aum?: number;
          vintage: number;
          status?: 'fundraising' | 'investing' | 'harvesting' | 'closed';
          target_size: number;
          minimum_investment: number;
          management_fee: number;
          carried_interest: number;
          description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          strategy?: string;
          aum?: number;
          vintage?: number;
          status?: 'fundraising' | 'investing' | 'harvesting' | 'closed';
          target_size?: number;
          minimum_investment?: number;
          management_fee?: number;
          carried_interest?: number;
          description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};