/* Repaint Queenstown CMS — public configuration.

   Repaint's content lives in Supabase project wngtouiitdwxpndxnjnp (Sydney, since 12 Dec 2026), in its own
   table (repaint_site_content) and its own bucket (repaint-site-images); see
   supabase/schema.sql.

   The key below is a publishable key. It is safe in the browser: what it can
   actually do is fixed by row level security — anyone may read the content,
   only a user listed in repaint_site_editors may write it.
   Do NOT put the service_role key here. */
window.CMS_CONFIG = {
  url: 'https://wngtouiitdwxpndxnjnp.supabase.co',
  anonKey: 'sb_publishable_pLe03Xuv1NgBF7vb-eZO8Q_oOd8a7h4',
  bucket: 'repaint-site-images'
};
