// Existing files are served directly by Cloudflare Static Assets.
export default {
  fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
