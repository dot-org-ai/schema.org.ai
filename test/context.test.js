import { readFileSync } from 'node:fs'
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

  it('preserves order and literal data during JSON-LD expansion', () => {
    for (const field of ['vocabulary', 'scenarios', 'given', 'when', 'then', 'steps']) {
      expect(context[field]).toMatchObject({ '@id': ai + field, '@container': '@list' })
    }
    for (const field of ['examples', 'with', 'inputs']) {
      expect(context[field]).toEqual({ '@id': ai + field, '@type': '@json' })
    }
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
