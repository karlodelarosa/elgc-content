import assert from 'node:assert/strict'
import {test} from 'node:test'
import process from 'node:process'
import {getStudioConfig} from '@sanity/cli-core'

test('resolved Studio offers language-specific devotionals and hides internal metadata creation', async () => {
  const [workspace] = await getStudioConfig(process.cwd(), {resolvePlugins: true})
  const templates = workspace.templates
  assert.deepEqual(
    templates
      .filter(({schemaType}) => schemaType === 'devotion')
      .map(({id, value}) => ({id, value})),
    [
      {id: 'devotion-en', value: {language: 'en'}},
      {id: 'devotion-tl', value: {language: 'tl'}},
    ],
  )
  assert.ok(!templates.some(({schemaType}) => schemaType === 'translation.metadata'))
  assert.ok(templates.some(({schemaType}) => schemaType === 'devotionCategory'))
  assert.ok(templates.some(({schemaType}) => schemaType === 'reusableImage'))
})
