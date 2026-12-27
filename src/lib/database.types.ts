export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          id: string;
          name: string;
          preferred_language: string;
          created_at: string;
        };
        Insert: {
          id: string;
          name?: string;
          preferred_language?: string;
        };
        Update: {
          name?: string;
          preferred_language?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          slug: string;
          image: string | null;
          display_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          image?: string | null;
          display_order?: number;
          is_active?: boolean;
        };
        Update: {
          slug?: string;
          image?: string | null;
          display_order?: number;
          is_active?: boolean;
        };
      };
      category_translations: {
        Row: {
          id: string;
          category_id: string;
          language_code: string;
          name: string;
          description: string | null;
        };
        Insert: {
          id?: string;
          category_id: string;
          language_code: string;
          name: string;
          description?: string | null;
        };
        Update: {
          name?: string;
          description?: string | null;
        };
      };
      products: {
        Row: {
          id: string;
          category_id: string;
          price: number | null;
          price_unit: string;
          price_verified: boolean;
          image: string | null;
          image_source: string;
          display_order: number;
          is_available: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          price?: number | null;
          price_unit?: string;
          price_verified?: boolean;
          image?: string | null;
          image_source?: string;
          display_order?: number;
          is_available?: boolean;
        };
        Update: {
          category_id?: string;
          price?: number | null;
          price_unit?: string;
          price_verified?: boolean;
          image?: string | null;
          image_source?: string;
          display_order?: number;
          is_available?: boolean;
        };
      };
      product_translations: {
        Row: {
          id: string;
          product_id: string;
          language_code: string;
          name: string;
          ingredients: string | null;
          description: string | null;
        };
        Insert: {
          id?: string;
          product_id: string;
          language_code: string;
          name: string;
          ingredients?: string | null;
          description?: string | null;
        };
        Update: {
          name?: string;
          ingredients?: string | null;
          description?: string | null;
        };
      };
      restaurant_settings: {
        Row: {
          id: string;
          setting_key: string;
          setting_value: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          setting_key: string;
          setting_value?: string | null;
        };
        Update: {
          setting_value?: string | null;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
