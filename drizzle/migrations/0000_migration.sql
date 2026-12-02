CREATE TABLE public.lead_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  desafio text NOT NULL,
  faturamento text NOT NULL,
  usuarios_ativos text NOT NULL,
  nome text NOT NULL,
  whatsapp text NOT NULL,
  email text NOT NULL,
  site text NOT NULL
);
GRANT INSERT ON public.lead_submissions TO anon, authenticated;
GRANT ALL ON public.lead_submissions TO service_role;
ALTER TABLE public.lead_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a lead" ON public.lead_submissions FOR INSERT TO anon, authenticated
WITH CHECK (length(nome) BETWEEN 2 AND 200 AND length(email) BETWEEN 5 AND 255 AND length(whatsapp) BETWEEN 8 AND 30 AND length(desafio) BETWEEN 2 AND 2000 AND length(site) <= 500);