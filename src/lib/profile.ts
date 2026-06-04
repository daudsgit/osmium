// Customer profile data is stored in Supabase Auth user_metadata
// (no extra table needed). Shared, client-safe types.

export type Address = {
  id: string;
  line: string;
  city: string;
  postal?: string;
  phone?: string;
  isDefault?: boolean;
};

export type Profile = {
  name?: string;
  addresses?: Address[];
};
