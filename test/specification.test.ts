import { expect, expectTypeOf, it } from 'vitest'
import {
  refId,
  type Assertion,
  type Feature,
  type Objective,
  type Predicate,
  type ScenarioBody,
  type Specification,
  type Thing,
  type VerificationRun,
} from '../src/index'

const $context = 'https://schema.org.ai'
const timing = {
  $context,
  $id: 'https://example.org/assertions/responds-within',
  $type: 'Assertion',
  inputs: { milliseconds: 'number' },
  then: [
    { status: 200 },
    { use: 'performance/responds-within@1', with: { milliseconds: '<milliseconds>' } },
  ],
} as const satisfies Assertion

const feature = {
  $context,
  $id: 'https://example.org/specs/publishing',
  $type: 'Feature',
  feature: 'Published articles',
  vocabulary: ['pages@1', 'performance@1'],
  scenarios: [
    {
      scenario: 'Read the announcement on <surface>',
      given: { surface: '<surface>', signedIn: false },
      when: [{ readPost: 'launch' }, { retry: 1 }],
      then: [
        'the post API returns the title "<title>"',
        { 'response.empty': false, status: 200 },
        { use: 'performance/responds-within@1', with: { milliseconds: 100 } },
      ],
      examples: [{ surface: 'preview', title: 'Doors open Friday' }],
    },
    {
      scenario: 'Withdraw the announcement',
      steps: ['When I publish it', 'Then it is visible', 'When I withdraw it', 'Then it is hidden'],
    },
  ],
} as const satisfies Feature

it('composes data in grouped and ordered scenarios without changing identity', () => {
  expectTypeOf(feature).toMatchTypeOf<Thing>()
  expectTypeOf(timing).toMatchTypeOf<Specification>()
  // MDXLDDocument and TypedData require a Record without widening the public keys.
  expectTypeOf<Specification | VerificationRun>().toMatchTypeOf<Record<string, unknown>>()
  expect(refId(feature)).toEqual(feature.$id)
  expect(JSON.parse(JSON.stringify(feature))).toEqual(feature)
})

it('rejects mixed steps, empty tables, non-string cells and misplaced authority at compile time', () => {
  type Mixed = { scenario: 'A'; then: 'B'; steps: ['Then C'] }
  type Empty = { scenario: 'A'; then: 'B'; examples: [] }
  type Numeric = { scenario: 'A'; then: 'B'; examples: [{ id: 1 }] }
  expectTypeOf<Mixed>().not.toMatchTypeOf<ScenarioBody>()
  expectTypeOf<Empty>().not.toMatchTypeOf<ScenarioBody>()
  expectTypeOf<Numeric>().not.toMatchTypeOf<ScenarioBody>()
  expectTypeOf<{ use: string }>().not.toMatchTypeOf<Predicate>()
  expectTypeOf<{ latency: { lt: number } }>().not.toMatchTypeOf<Predicate>()
  expectTypeOf<{ status: null }>().not.toMatchTypeOf<Predicate>()
  expectTypeOf<{ scenario: 'A'; when: { use: string }; then: 'B' }>().not.toMatchTypeOf<ScenarioBody>()
  expectTypeOf<VerificationRun>().not.toMatchTypeOf<Specification>()
  expectTypeOf<Feature>().not.toHaveProperty('verdict')
})

it('keeps objectives distinct from verification results', () => {
  const objective: Objective = {
    $context, $type: 'Objective', $id: 'https://example.org/objectives/speed',
    name: 'Readers can open posts quickly',
    results: [{ $type: 'KeyResult', metric: 'p95 response time', target: '100ms', window: '30 days' }],
  }
  const run: VerificationRun = {
    $context, $type: 'VerificationRun', $id: 'https://example.org/runs/27',
    subject: 'https://example.org/releases/17',
    verifier: 'https://api.qa',
    spec: feature.$id,
    specDigest: '74b3b0981f91996ed074221158e45fac09cb4444011c9ea5163b4d422832acfe',
    verdict: 'inconclusive',
    evidence: [],
  }
  expectTypeOf(objective).toMatchTypeOf<Specification>()
  expect(run.attestation).toBeUndefined()
  expect(run.spec).toEqual(feature.$id)
})
