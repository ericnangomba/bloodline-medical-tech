import assert from 'node:assert/strict'
import { test } from 'node:test'
import { resolvePage } from './routing.ts'
import { NAV_ITEMS } from './content.ts'

test('all header routes resolve to the intended page on the root static document', () => {
  for (const item of NAV_ITEMS.filter(item => item.id !== 'request-demo')) {
    const url = new URL(item.href, 'https://example.com')
    assert.equal(url.pathname, '/')
    assert.equal(resolvePage(url.pathname, url.search), item.id)
  }
})
test('legacy .html and host-normalized paths remain compatible', () => {
  for (const id of ['solutions','innovation','mobile-healthcare','our-story']) {
    assert.equal(resolvePage('/'+id+'.html'), id)
    assert.equal(resolvePage('/'+id), id)
    assert.equal(resolvePage('/'+id+'/'), id)
  }
  assert.equal(resolvePage('/index.html'), 'home')
  assert.equal(resolvePage('/','?page=not-a-page'), 'home')
  assert.equal(resolvePage('/solutions','?page=innovation'), 'innovation')
})
