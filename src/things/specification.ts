import type { Thing, ThingRef } from './thing'

/** Standalone MDXLD records have an identity. Inline bodies inherit context. */
type Linked<T extends string> = Pick<Thing<T>, '$type' | '$id'> & {
  $context: 'https://schema.org.ai'
}

type List<T> = readonly [T, ...T[]]
type OneOrMore<T> = T | List<T>
type Step = `${'Given' | 'When' | 'Then' | 'And' | 'But'} ${string}`

export type Scalar = string | number | boolean

/** Predicate names come from the approved vocabulary. The host checks key names and arity. */
export type Predicate = Readonly<Record<string, Scalar>> & { use?: never; with?: never }
export type Condition = string | Predicate
export type Expectation = Condition | Use

/** The verification host resolves this key against its approved definitions. */
export type Use = {
  use: string
  with?: Readonly<Record<string, Scalar>>
}

export type AssertionBody = {
  inputs?: Readonly<Record<string, 'string' | 'number' | 'boolean'>>
  then: OneOrMore<Expectation>
}

export type Assertion = Linked<'Assertion'> & AssertionBody

/** One Examples row supplies string substitutions for one case. */
export type ScenarioBody = {
  scenario: string
  examples?: List<Readonly<Record<string, string>>>
} & (
  | {
      given?: OneOrMore<Condition>
      /** Each action map has a single key. Use a list for sequential actions. */
      when?: OneOrMore<Condition>
      then: OneOrMore<Expectation>
      steps?: never
    }
  | {
      steps: List<Step>
      given?: never
      when?: never
      then?: never
    }
)

export type Scenario = Linked<'Scenario'> & ScenarioBody

export type Feature = Linked<'Feature'> & {
  feature: string
  vocabulary: List<string>
  scenarios: List<ScenarioBody>
}

/** A claim over every state in the stated scope. */
export type Invariant = Linked<'Invariant'> & {
  scope: string
  then: OneOrMore<Expectation>
}

export type KeyResult = Linked<'KeyResult'> & {
  metric: string
  target: string | number
  window?: string
}

/** A result may be defined locally, included in full or cited by IRI. */
type Result = string | KeyResult | Omit<KeyResult, '$context' | '$id'>

export type Objective = Linked<'Objective'> & {
  name: string
  results: List<Result>
}

export type ServiceLevelAgreement = Linked<'ServiceLevelAgreement'> & {
  service: ThingRef
  results: List<Result>
}

export type Specification =
  | Feature
  | Scenario
  | Assertion
  | Invariant
  | Objective
  | KeyResult
  | ServiceLevelAgreement

/** The Schema.org measurement, using its original properties and IRI. */
export type Observation = Linked<'Observation'> & {
  observationAbout: ThingRef
  observationDate: string
  measuredProperty: string
  value: Scalar
}

export type Evidence = Linked<'Evidence'> & {
  observations: List<Observation | string>
}

/** Signature material requires independent verification against a trusted key. */
export type Attestation = Linked<'Attestation'> & {
  alg: string
  publicKey: string
  signature: string
  reportDigest: string
}

export type VerificationRun = Linked<'VerificationRun'> & {
  subject: ThingRef
  verifier: ThingRef
  spec: ThingRef
  specDigest: string
  verdict: 'pass' | 'fail' | 'inconclusive'
  evidence: readonly (Evidence | string)[]
  attestation?: Attestation | string
}
