CREATE TABLE public.course_outro_answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_slug text NOT NULL,
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 10),
  words text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, course_slug)
);

GRANT SELECT, INSERT, UPDATE ON public.course_outro_answers TO authenticated;
GRANT ALL ON public.course_outro_answers TO service_role;

ALTER TABLE public.course_outro_answers ENABLE ROW LEVEL SECURITY;

CREATE POLICY course_outro_answers_select_own
  ON public.course_outro_answers
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY course_outro_answers_insert_own
  ON public.course_outro_answers
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY course_outro_answers_update_own
  ON public.course_outro_answers
  FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));
