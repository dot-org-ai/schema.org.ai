---
$id: https://schema.org.ai
$context: https://schema.org.ai
name: schema.org.ai
license: CC-BY-SA-4.0
---

# schema.org.ai

[![License: CC BY-SA 4.0](https://img.shields.io/badge/License-CC%20BY--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-sa/4.0/)

Schema.org vocabulary ontology with 871 types for Business-as-Code.

## Overview

This repository contains MDX documentation for all Schema.org types, organized hierarchically from Thing through all subclasses, **plus schema.org.ai extensions** for AI-native Business-as-Code.

**Data Source**: [Schema.org](https://schema.org) (CC BY-SA 3.0)

## npm package

```bash
pnpm add schema.org.ai
```

```ts
import type { Person, Agent, Organization, ThingRef } from 'schema.org.ai'
```

The 0.1.x series ships hand-authored TypeScript types for the load-bearing
Things — `Thing`, `ThingRef`, `Person`, `Agent`, `Organization`, plus the
Agent-adjacent `Capability`, `Tool`, `Model`, `Workflow` and the digital specifications
below. The full 871-type
export, codegened from `things/*.mdx`, is targeted for 1.0.0.

## Digital specifications

Use the same fields in MDXLD frontmatter, YAML, JSON and TypeScript.

```yaml
$context: https://schema.org.ai
$type: Feature
$id: https://example.org/specs/publishing
feature: Read a published post
vocabulary:
  - pages@1
scenarios:
  - scenario: Read the launch announcement
    given: I am on the preview site
    when: { readPost: launch }
    then:
      - postTitle: Doors open Friday
      - the MCP tool returns the same post and title
```

| Purpose | Types |
| --- | --- |
| Specify behavior | [Feature](things/Feature.mdx), [Scenario](things/Scenario.mdx), [Assertion](things/Assertion.mdx), [Invariant](things/Invariant.mdx) |
| Describe commitments | [Objective](things/Objective.mdx), [KeyResult](things/KeyResult.mdx), [ServiceLevelAgreement](things/ServiceLevelAgreement.mdx) |
| Record results | [VerificationRun](things/VerificationRun.mdx), [Observation](things/Observation.mdx), [Evidence](things/Evidence.mdx), [Attestation](things/Attestation.mdx) |

Each phase accepts a phrase, a predicate map or a list. A map binds names
from the selected vocabulary to strings, numbers or booleans. Write one
action per `when` map and use a list for multiple actions. The verification
host checks the keys, input types and action count.

A scenario or [another assertion](things/Assertion.mdx) can reference an
approved assertion in `then`. Forward parameters using `<name>`.

```yaml
then:
  - use: performance/responds-within@1
    with:
      milliseconds: 100
```

Use `Feature` for a linked document and `ScenarioBody` for one of its inline
scenarios. In TypeScript the exported types work with MDXLD's `TypedData` and
`MDXLDDocument`, without importing the runtime in this package.

```ts
import type { Feature, Assertion } from 'schema.org.ai'
import type { MDXLDDocument } from 'mdxld'

type FeatureDocument = MDXLDDocument<Feature>

const timing = {
  $context: 'https://schema.org.ai',
  $type: 'Assertion',
  $id: 'https://example.org/assertions/responds-within',
  inputs: { milliseconds: 'number' },
  then: 'the response time is under <milliseconds>ms',
} as const satisfies Assertion
```

`$context` supplies stable term identities. The `vocabulary` and `use` references
are data. A verification host supplies the approved step definitions, reusable
assertions and expected revision. A document declaring an attestation still
requires an independent signature check. This package supplies types and
[context mappings](generator/README.md#digital-specifications). Execution
and verification belong to `digital-specs` and its host.

## Extensions to Schema.org

schema.org.ai extends the base Schema.org vocabulary with modern AI, web, and digital concepts:

### Digital Scoring Property

- **`digital`** (0.0-1.0) - Quantifies the digital maturity or digital-first nature of any Thing

### AI & Autonomous Agent Types

- **[`Agent`](things/Agent.mdx)** - Autonomous AI agents
- **[`Tool`](things/Tool.mdx)** - Tools that agents can use
- **[`Generation`](things/Generation.mdx)** - AI generation instances and outputs
- **[`Prompt`](things/Prompt.mdx)** - AI prompts and prompt templates
- **[`Model`](things/Model.mdx)** - AI/ML models
- **[`Workflow`](things/Workflow.mdx)** - Autonomous workflow definitions
- **[`Capability`](things/Capability.mdx)** - Agent capabilities and skills

### Modern Web & Landing Page Types

- **[`LandingPage`](things/LandingPage.mdx)** - Marketing landing pages optimized for conversion
- **[`HeroSection`](things/HeroSection.mdx)** - Hero sections with prominent CTAs
- **[`WPHero`](things/WPHero.mdx)** - WordPress hero sections/blocks
- **[`FeatureSection`](things/FeatureSection.mdx)** - Product/service feature highlights
- **[`CTASection`](things/CTASection.mdx)** - Call-to-action sections
- **[`TestimonialSection`](things/TestimonialSection.mdx)** - Customer testimonials and social proof
- **[`PricingSection`](things/PricingSection.mdx)** - Pricing tables and plans

### Business-as-Code Concepts

- **[`API`](things/API.mdx)** - API endpoints and services (REST, RPC, GraphQL)
- **[`Webhook`](things/Webhook.mdx)** - Webhook receivers for event-driven architecture
- **[`MCP`](things/MCP.mdx)** - Model Context Protocol servers (RPC-based)
- **[`SDK`](things/SDK.mdx)** - Software Development Kit packages
- **[`CLI`](things/CLI.mdx)** - Command-line interface tools

## Structure

```
schema.org.ai/
├── things/          # 871 MDX files
├── scripts/         # Generation and transformation scripts
├── site/            # Fumadocs documentation site
└── package/         # NPM package with mdxe build
```

## Features

- **871 MDX files** with complete type hierarchy
- Breadcrumb navigation (Thing > Action > CreateAction)
- Direct subclasses listing with links
- Business-as-Code usage examples
- Schema.org resource links
- AI-native extensions (Agent, Tool, Model, etc.)
- Digital scoring property (0.0-1.0)

## License

This work is licensed under [Creative Commons Attribution-ShareAlike 4.0 International](LICENSE) (CC BY-SA 4.0).

**Data Attribution**: Based on Schema.org (https://schema.org) licensed under CC BY-SA 3.0.

See [ATTRIBUTION.md](ATTRIBUTION.md) for complete data source details.

## Required Attribution

```
Based on schema.org.ai (https://schema.org.ai)
Data sourced from Schema.org (https://schema.org)
Licensed under CC BY-SA 4.0
```

## Installation

```bash
npm install schema.org.ai
# or
pnpm add schema.org.ai
# or
yarn add schema.org.ai
```

## Usage

```typescript
import {{ $ }} from 'sdk.do'
import type {{ Thing }} from 'schema.org.ai'

// Semantic patterns
const item = await $.Thing.create({{
  $type: 'Thing',
  name: 'Example'
}})

const result = await $.Thing.get('item-id')
```

## Links

- **Website**: https://schema.org.ai
- **GitHub**: https://github.com/dot-org-ai/schema.org.ai
- **Package**: https://www.npmjs.com/package/schema.org.ai
- **Original Source**: https://schema.org
- **.org.ai Ecosystem**: https://github.com/dot-org-ai

## Related Ontologies

- [schema.org.ai](https://schema.org.ai) - Schema.org vocabulary
- [verbs.org.ai](https://verbs.org.ai) - Business verbs and actions
- [process.org.ai](https://process.org.ai) - Business processes
- [graph.org.ai](https://graph.org.ai) - Semantic graph database

## Community

- **Issues**: https://github.com/dot-org-ai/schema.org.ai/issues
- **Discussions**: https://github.com/dot-org-ai/community/discussions
- **Discord**: https://discord.gg/dotdo
