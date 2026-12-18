---
title: "AI guidelines need a home in the repo"
slug: "team-ai-context-in-the-repo"
date: "2026-12-01"
excerpt: "A recent CODE Magazine article makes the right case for team-level AI coding guidelines. The missing piece is plumbing: for a .NET team in VS Code, the shared context should live in git, in files the tools actually read and checks the build actually enforces."
image: "/blog/team-ai-context-in-the-repo.jpg"
status: "Published"
sources:
  - label: "CODE Magazine, Building Team-Level AI Coding Guidelines"
    url: "https://www.codemag.com/Article/2612031/Building-Team-Level-AI-Coding-Guidelines"
  - label: "Visual Studio Code, Custom instructions reference"
    url: "https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference"
  - label: "GitHub Docs, Adding repository custom instructions for GitHub Copilot in your IDE"
    url: "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide?tool=vscode"
  - label: "GitHub Docs, Creating a default community health file"
    url: "https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file#about-security-policies"
---

I read a CODE Magazine article this week called Building Team-Level AI Coding Guidelines, and I agree with its central idea. AI use on a team usually starts quietly, one developer at a time. The problem shows up later, when each person has given the tool different instructions and the codebase starts to drift. The fix is not to lock AI down. The fix is to give it the same engineering context you would give a human developer.

## The missing plumbing

Where the article left me wanting more was the plumbing. It talks about guidelines, prompt examples, architecture boundaries, testing expectations, and pull request templates. All good. But a guideline in a wiki does not reach the prompt, and a prompt example in a slide deck does not survive contact with a deadline.

> If the context matters, it should live in git, in files the tools read automatically and in checks the build enforces.

Here is the setup I would propose for a .NET team working in VS Code, with developers, an architect, testers, and a team lead all pulling in the same direction.

## Start with one shared context repo

Call it `engineering-context`. It holds the material that should be identical across every app: architecture principles, security rules, testing standards, the dependency policy, the approved package list, architecture decision records, and a small library of prompt files for common jobs. It is versioned like code, because it is code, just written for humans and models at the same time.

```text title="engineering-context/"
engineering-context/
  architecture/
    principles.md
    decisions/
  security/
    rules.md
  testing/
    standards.md
  dependencies/
    approved-packages.md
  prompts/
    add-endpoint.prompt.md
    behaviour-tests.prompt.md
    security-review.prompt.md
```

Each application repo then vendors that context at a pinned version, for example as a git submodule under `docs/engineering-context`. Pinning matters. A repo should know exactly which version of the team rules it was built against, and upgrading should be a pull request someone reviews, not a silent change on a Tuesday. A scheduled job can open those upgrade pull requests across repos, the same way teams already handle dependency updates.

Local rules live in the app repo and only in the app repo. Nobody edits the vendored copy by hand.

## Put instructions where VS Code looks

Next, put the instructions where VS Code and GitHub Copilot actually look. Copilot's repository-wide instruction file, `.github/muse-instructions.md`, carries the repo-wide rules: where business logic belongs, how errors are represented, what tests must cover, and the instruction to explain any new dependency.

Path-specific files under `.github/instructions` go further:

```markdown title=".github/instructions/csharp.instructions.md"
---
applyTo: "src/**/*.cs"
---

- Keep business rules in domain services, not controllers.
- Use the existing Result pattern for expected failures.
- Do not add a NuGet package without explaining why the
  current platform and packages are not enough.
- Add tests for success, failure, and boundary cases.
```

An `AGENTS.md` at the root gives the same guidance to other AI tools, so the team is not locked to one vendor's file format.

Reusable prompts deserve the same treatment. Put them in `.github/prompts` as prompt files:

- `add-endpoint.prompt.md` for new API endpoints
- `behaviour-tests.prompt.md` for test generation
- `security-review.prompt.md` for a pre-review pass
- `explain-module.prompt.md` for onboarding and investigation

A tester can own the test prompt. The architect can own the review prompt. When a prompt works well, it gets committed. When it produces the same mistake twice, it gets fixed in a pull request, and everyone benefits the next morning.

## Let the build enforce it

Then make the build enforce what prose cannot. This is where .NET teams have an advantage, because so much of the toolchain already runs from files in the repo.

- `.editorconfig` sets formatting and naming rules that VS Code, Visual Studio, and `dotnet format` all honour.
- `Directory.Build.props` turns on nullable reference types, the recommended analyzers, and warnings as errors for every project at once.
- `Directory.Packages.props` centralizes NuGet versions, so an AI suggestion to add a package has to go through one reviewed list.
- `global.json` pins the SDK, so every developer and every CI run builds with the same compiler.

```xml title="Directory.Build.props"
<Project>
  <PropertyGroup>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
    <AnalysisLevel>latest-recommended</AnalysisLevel>
    <EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>
  </PropertyGroup>
</Project>
```

Architecture boundaries can be enforced the same way. A small architecture test project can assert that the domain layer does not reference the web layer, or that controllers do not talk to the database directly. The guideline says business logic stays out of controllers. The test makes it true.

> AI tools are much better at following rules that fail the build than rules that live in a document nobody opened.

## How the team uses it

The human workflow wraps around those files:

| Role | Owns |
|---|---|
| Architect | Decision records, architecture boundaries, shared context changes |
| Team lead | Risk tiers, review routing, rollout of context updates |
| Testers | Test prompts, behaviour coverage, edge-case standards |
| Developers | Their pull requests, including every AI-assisted line |

The team lead owns risk tiers: routine work can move fast, while authentication, payments, cryptography, and infrastructure changes need senior review no matter who or what wrote the first draft. Testers own the rule that tests verify behaviour, not implementation details. Developers own their pull requests outright.

The pull request template asks for assumptions, new dependencies, security-sensitive areas, and tests added. It does not ask whether AI was used, because that is not the interesting question. Can you explain this change is the interesting question.

Picture a normal ticket in this setup:

1. A developer picks up a story to add a validation rule.
2. The prompt file for the job already carries the team's error format and test expectations.
3. Copilot reads the repo instructions before it writes anything.
4. The build runs the analyzers and the architecture tests.
5. The pull request template asks what changed and why.
6. `CODEOWNERS` routes the review to the right people because the touched paths say so.

Nobody had to remember the guideline at the perfect moment. The repo remembered it for them.

## Keeping many repos consistent

Across multiple apps, consistency comes from the pin and the sync, not from hope:

- One context repo with tagged releases
- A submodule bump pull request per app
- A CI check that fails when local instructions contradict the shared ones
- A CI check that fails when the pinned context version falls too far behind

GitHub also supports organization-level defaults through a `.github` repository, which is a good home for shared pull request templates and contribution guidance. The context repo handles the engineering content. The `.github` repo handles the process defaults. Together they cover most of what the article asks for.

## Start small

None of this needs a big rollout. Start with one page of instructions, three prompt files, a pull request template, and the build settings you probably should have had anyway. Add the context repo when the second app needs the same rules.

Then treat the whole thing as a living artifact. When reviewers see the same AI mistake twice, that is a bug in the context, and it gets fixed like any other bug.

The article is right that consistency is the real goal. I would just add that consistency is a tooling problem before it is a writing problem. Write the rules down, yes. Then put them where the editor reads them, where the build enforces them, and where git can version them. That is how a guideline becomes a workflow.
