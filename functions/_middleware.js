const REDIRECT_HOSTS = new Set(['esim.whytobe.com', 'esim.isamare.app']);
const CANONICAL_HOST = 'simpainai.isamare.app';

export function onRequest(context) {
  const url = new URL(context.request.url);
  if (REDIRECT_HOSTS.has(url.hostname.toLowerCase())) {
    url.protocol = 'https:';
    url.hostname = CANONICAL_HOST;
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
