import assert from 'node:assert/strict'
import { test } from 'node:test'

for (const action of ['list', 'mkdir', 'move', 'rename', 'delete', 'upload']) {
  const handler = await import('./functions/api/' + action + '.js')
  const invoke = (env, token) => (handler.onRequestPost || handler.onRequestGet)({
    env,
    request: new Request('https://example.test/api/' + action, {
      method: action === 'list' ? 'GET' : 'POST',
      headers: token === undefined ? {} : { 'x-auth': token }
    })
  })
  test(action + ' requires a configured secret and a matching header', async () => {
    for (const [secret, header] of [[undefined, undefined], ['', ''], ['   ', ''], ['test-only', undefined], ['test-only', 'other']]) {
      assert.equal((await invoke({ UPLOAD_TOKEN: secret }, header)).status, 401)
    }
    const env = { UPLOAD_TOKEN: 'test-only', R2: { list: async () => ({ objects: [] }) } }
    // A write with no body must reach input validation without touching R2.
    assert.equal((await invoke(env, 'test-only')).status, action === 'list' ? 200 : 400)
    assert.equal((await invoke({ ...env, LIST_PUBLIC: '1' })).status, action === 'list' ? 200 : 401)
  })
}
