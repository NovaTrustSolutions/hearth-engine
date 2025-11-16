-- Harden profiles RLS and secure trigger helper function
BEGIN;

-- Ensure RLS is enabled (idempotent safety)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Drop overly permissive public SELECT policy
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;

-- Restrict SELECT to the authenticated user only
CREATE POLICY "Users can view their own profile"
ON public.profiles
FOR SELECT
USING (auth.uid() = id);

-- Recreate the timestamp helper with a fixed search_path
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

COMMIT;