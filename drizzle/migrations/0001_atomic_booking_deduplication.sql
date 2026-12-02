CREATE OR REPLACE FUNCTION public.save_booking_request(request jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  existing_id uuid;
  new_id uuid;
  email_count integer;
  global_count integer;
  normalized_email text := lower(request->>'email');
BEGIN
  -- Serialize this short check-and-insert transaction to prevent racing clicks.
  PERFORM pg_advisory_xact_lock(724398201);
  SELECT id INTO existing_id FROM public.booking_requests
  WHERE created_at >= now() - interval '1 hour'
    AND email = normalized_email
    AND full_name = request->>'fullName'
    AND brand_name = request->>'brandName'
    AND service = request->>'service'
    AND description = request->>'description'
    AND coalesce(instagram, '') = coalesce(request->>'instagram', '')
    AND coalesce(profile_link, '') = coalesce(request->>'profileLink', '')
    AND coalesce(additional, '') = coalesce(request->>'additional', '')
  ORDER BY created_at DESC LIMIT 1;
  IF existing_id IS NOT NULL THEN
    RETURN jsonb_build_object('saved', true, 'duplicate', true);
  END IF;
  SELECT count(*) INTO email_count FROM public.booking_requests
    WHERE email = normalized_email AND created_at >= now() - interval '1 hour';
  SELECT count(*) INTO global_count FROM public.booking_requests
    WHERE created_at >= now() - interval '1 minute';
  IF email_count >= 3 THEN
    RETURN jsonb_build_object('saved', false, 'reason', 'email_limit');
  END IF;
  IF global_count >= 20 THEN
    RETURN jsonb_build_object('saved', false, 'reason', 'global_limit');
  END IF;
  INSERT INTO public.booking_requests(full_name, brand_name, email, instagram, service, description, profile_link, additional)
  VALUES(request->>'fullName', request->>'brandName', normalized_email, nullif(request->>'instagram', ''), request->>'service', request->>'description', nullif(request->>'profileLink', ''), nullif(request->>'additional', ''))
  RETURNING id INTO new_id;
  RETURN jsonb_build_object('saved', true, 'duplicate', false);
END;
$$;
REVOKE ALL ON FUNCTION public.save_booking_request(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.save_booking_request(jsonb) TO service_role;