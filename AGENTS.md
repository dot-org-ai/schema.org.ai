## Constitution (cross-repo canon)

Constitutional decisions — the four registers, the G1–G5 ladder, package/document placement, naming/binding — live in **[dot-org-ai/org.ai](https://github.com/dot-org-ai/org.ai)** (ADR 0000 charter, ADR 0001 constitution). Its ADRs supersede any conflicting local document. Before creating a package, repo, domain binding, or cross-repo document, run the placement procedure there (packages Q1–Q5, documents D1–D5). Repo-local decisions stay in this repo’s docs/adr/.

## Sketches and conviction

Thinking in this repo comes in two shapes. A **sketch** (any file whose first line is the sketch banner, wherever it lives) is throwaway exploration: the current best guess, nothing more. An **ADR** is a decision, and carries the conviction the owner stated when it was made.

- **sketch**, or any ADR with no `Conviction:` line: treat as the current default. Propose alternatives freely. Cite it as "sketch", never as binding.
- **ruling**: honor it. A counter-finding is welcome when it names the ADR's `Holds while` premise and shows the premise has fallen.
- **law**: honor it. Propose no alternative outside a grill session. `docs/adr/LAW.md` lists every law in one place; read it first.

Redefining a term that `CONTEXT.md` or a prior ADR already defines requires naming every prior definition and giving each a disposition. A redefinition that cites no prior definition is a sketch, whatever it calls itself; flag it.

To explore a concept without deciding it, use /grill-to-explore. To decide, use /grill-with-docs.
