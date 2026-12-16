# Ammnesia Studio — Open Agentic Web

A browser-run team of creator agents from a small AI content studio in Indonesia,
built for the Cognizant Open Agentic Web Challenge.

## What it does

- **studio_coordinator** (front agent) reads the live page catalog and delegates.
- **video_director** plans 25–40 second vertical emotional animal videos: hook,
  storyboard, character lock, camera, light, sound, ending, generator prompts.
- **viral_hunter** scores hooks with the page's own `score_hook` action and
  suggests repeatable formats with honest KPI rules. No virality guarantees.
- **bug_hunter** prepares a website health/security checklist for sites the
  visitor owns. It never helps attack or exploit a site.
- **picture_book_producer** plans bilingual five-episode picture e-books from
  one original character.

Page actions the agents can call: `get_studio_state` (read), `score_hook`
(read), `bug_checklist` (read), `create_brief` (write, visible draft brief on
the page). The public catalog read is also shared with other agent sites
through `bridge/bridge-actions.js`; writes are never shared.

The site cannot take payment, publish content, guarantee results, or scan
websites the visitor does not own. Agents say so plainly.

## Open agentic web conformance

- `agent-manifest.json` — site manifest (brand, network, front agent, BYOK
  router, peer policy, actions).
- `ammnesia_studio.hocon` — authored Neuro SAN agent network (5 agents).
- `ammnesia_studio.network.json` — resolved data-only network, built and
  validated with the official `build_network.mjs` from
  cognizant-ai-labs/agentic-web (`--check` passes).
- `runtime/` — the official nsdeploy browser runtime, copied unchanged
  (Apache-2.0, see `runtime/LICENSE.txt` and `LICENSE-APACHE-2.0.txt`).
- `.well-known/nsdeploy.json`, `.well-known/nsdeploy-agent.json`,
  `agent-mcp.json`, `bridge/` — discovery and cross-site bridge files written
  by the official build.
- Visitors bring their own LLM key (Mozilla Otari router by default); the
  studio pays nothing for inference and no key is stored server-side.

## Run locally

```shell
python3 -m http.server 8080
# open http://127.0.0.1:8080/
node --test tests/actions.test.mjs
```

Deploy as static files on any HTTPS host with CORS enabled for the public
JSON files (GitHub Pages works; `.nojekyll` is included so `.well-known/`
is served).

## License

Original site code, network and content: MIT (see `LICENSE`).
Browser runtime: Apache-2.0 (nsdeploy / Cognizant AI Lab), unchanged.
AI assistance was used to build this project and is disclosed in the
submission.
