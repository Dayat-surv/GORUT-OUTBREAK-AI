// PREVIEW ONLY — isolated browser config for PR #102 regression testing.
// Uses the separate GORUT-OUTBREAK-AI-STAGING Supabase project.
// Do not merge this branch into main or the production release branch.
// NEVER use a service_role/secret key in the browser.
window.GORUT_BACKEND = {
  provider: 'supabase',
  url: 'https://xeqdhwqylutntphlkmqe.supabase.co',
  anonKey: 'sb_publishable_y2Sc8AOuQ0AqLDWMxRVlXA_0OIo1P54',
  enabled: true,
  publicSurveyEnabled: false
};
