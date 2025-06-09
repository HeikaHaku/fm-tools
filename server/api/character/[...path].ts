export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path', { decode: true });

  // Check if the path starts with 'class'
  if (Array.isArray(path) && path[0] === 'class') {
    // Let Nuxt handle /api/character/class separately
    return;
  }

  // Construct the new path for proxying
  const newPath = Array.isArray(path) ? path.join('/') : '';
  if (!newPath) return;

  const targetUrl = `/api/user/me/character/${newPath}`;

  // Proxy the request to the new target.
  return proxyRequest(event, targetUrl);
});
