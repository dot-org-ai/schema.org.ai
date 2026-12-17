import { readFileSync } from 'node:fs'
import jsonld from 'jsonld'
import { describe, expect, it } from 'vitest'
import { IRIS } from '../src/index'

const read = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'))
const doc = read('site/public/context.jsonld')
const context = doc['@context']
const schema = 'https://schema.org/'
const ai = 'https://schema.org.ai/'

describe('digital specification context', () => {
  it('resolves every public class to the same IRI as the package', () => {
    for (const [term, iri] of Object.entries(IRIS)) {
      expect(context[term]).toBe(iri)
    }
  })

  it('keeps measurements, services and organizations at their established IRIs', () => {
    expect(context.Observation).toBe(schema + 'Observation')
    for (const field of ['measuredProperty', 'observationAbout', 'observationDate', 'value']) {
      expect(context[field]).toBe(schema + field)
    }
    expect(context.Service).toBe(ai + 'Service')
    expect(context.Company).toBe(ai + 'Company')
    expect(context).not.toHaveProperty('Business')
  })

  it('separates ordered nodes from opaque, vocabulary-specific data', () => {
    for (const field of ['vocabulary', 'scenarios', 'steps']) {
      expect(context[field]).toMatchObject({ '@id': ai + field, '@container': '@list' })
    }
    for (const field of ['given', 'when', 'then', 'with', 'inputs']) {
      expect(context[field]).toEqual({ '@id': ai + field, '@type': '@json' })
    }
    expect(context.examples).toEqual({ '@id': ai + 'examples', '@type': '@json', '@container': '@set' })
    expect(context.use).toEqual({ '@id': ai + 'use' })
    expect(context.observations).toEqual({ '@id': ai + 'observations', '@type': '@id' })
  })

  it('distinguishes execution steps and metric targets from the Schema.org meanings', () => {
    for (const term of ['steps', 'target']) {
      expect(context[term]['@id']).toBe(ai + term)
      expect(doc._generated.shadowedTerms.shadows[term]).toBe(schema + term)
    }
  })
})

// Exercise a real JSON-LD 1.1 processor using the generated context offline.
const options = {
  safe: true,
  documentLoader: async url => {
    if (url !== doc.$id) throw new Error('Unexpected context ' + url)
    return { documentUrl: url, document: doc }
  },
}

async function roundTrip({ $context, ...data }) {
  const expanded = await jsonld.expand({ '@context': $context, ...data }, options)
  const serialized = JSON.parse(JSON.stringify(expanded))
  const compact = await jsonld.compact(serialized, $context, options)
  expect(compact).toStrictEqual({ '@context': $context, ...data })
  return expanded[0]
}

it('preserves repeated actions, predicate types, bindings and a single Examples row', async () => {
  const scenario = {
    scenario: 'Read the launch post',
    given: { surface: '<site>', signedIn: false },
    when: [{ readPost: 'launch' }, { retry: 1 }, { readPost: 'launch' }],
    then: [
      { status: 200, 'response.empty': false, subject: '001' },
      'the same post appears on the home page',
      { use: 'pages/visible@1', with: { title: '<title>', includeDrafts: false, limit: 0 } },
    ],
    examples: [{ site: 'preview', title: 'Doors open Friday' }],
  }
  const expanded = await roundTrip({
    $context: doc.$id,
    $type: 'Feature',
    $id: 'https://example.org/specs/publishing',
    vocabulary: ['pages@1'],
    feature: 'Published articles',
    scenarios: [scenario, { scenario: 'Check title', steps: ['Then the post has a title'] }],
  })
  const [first] = expanded[ai + 'scenarios'][0]['@list']
  for (const phase of ['given', 'when', 'then', 'examples']) {
    expect(first[ai + phase]).toStrictEqual([{ '@type': '@json', '@value': scenario[phase] }])
  }
})

it('retains typed parameters, predicates and a forwarded input in a composed assertion', async () => {
  await roundTrip({
    $context: doc.$id,
    $type: 'Assertion',
    $id: 'https://example.org/assertions/fast-response',
    inputs: { milliseconds: 'number' },
    then: [
      { status: 200 },
      { use: 'performance/responds-within@1', with: { milliseconds: '<milliseconds>' } },
    ],
  })
})
