CREATE TABLE public.booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  brand_name text NOT NULL,
  email text NOT NULL,
  instagram text,
  service text NOT NULL,
  description text NOT NULL,
  profile_link text,
  additional text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX booking_requests_email_created_idx ON public.booking_requests (email, created_at DESC);
CREATE INDEX booking_requests_created_idx ON public.booking_requests (created_at DESC);
GRANT ALL ON public.booking_requests TO service_role;
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;