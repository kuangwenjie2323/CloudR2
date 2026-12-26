// The pages.dev host does not inherit the custom domain's firewall rules.
const anthropic = /claudebot|claude-searchbot|claude-user|claude-web|anthropic-ai/i

export function onRequest({ request, next }) {
  if (anthropic.test(request.headers.get('user-agent') || '')) {
    return new Response('Forbidden', {
      status: 403,
      headers: { 'Cache-Control': 'no-store', 'Content-Type': 'text/plain; charset=utf-8' }
    })
  }
  return next()
}
