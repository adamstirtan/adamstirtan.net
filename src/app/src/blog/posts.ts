// Blog posts — FALLBACK COPY.
//
// The live blog now reads from the Airtable Posts table via GET /api/blog
// (see README.md in this folder). This file is only used when the API is
// unreachable, so the blog never renders blank — the list and article views
// fall back to the posts below on any fetch error.
//
// TO PUBLISH A NEW ARTICLE: add a row to the Airtable Posts table (no code,
// no deploy — see README.md). Then ALSO append the article here, newest
// first, so the fallback stays current: if Airtable is ever down, readers
// still see the latest articles. Fields:
//   slug    — the URL part after /blog/ (lowercase, hyphens, no spaces)
//   title   — the article headline
//   date    — ISO date, e.g. '2026-11-18'
//   excerpt — one or two sentences, shown on the list page and under the title
//   body    — Markdown text (headings, lists, tables, code fences supported)
//   image   — header image path, e.g. '/blog/my-article.jpg' (see below)
//   sources — optional list of { label, url } shown at the end of the article
//
// ARTICLE IMAGES: every article gets a header image, shown at the top of
// the article page and as the thumbnail on the /blog list. Images live in
// `public/blog/` and are referenced by path, e.g. '/blog/my-article.jpg'.
//   - Size: wide landscape, 2736×912 (3:1) works well; the views crop with
//     object-fit: cover, so anything roughly 3:1 or 16:9 is fine.
//   - Style: a generic illustration for the topic — never present a
//     generated image as a photograph of a specific real place, building,
//     or facility. The article page labels it "Illustrative image".
//   - FOR THE MON/WED/FRI 7AM BLOG CRON: generate one image per article
//     with the media tools (prompt: wide landscape banner illustration of
//     the topic, flat illustration style, muted indigo palette, no text),
//     save it as `public/blog/<slug>.jpg`, set the `image` field to
//     `/blog/<slug>.jpg`, and check the image visually before committing.
//     If image generation is unavailable in a run, leave `image` unset —
//     the views render the article without one — and say so in the report
//     rather than shipping a mismatched or placeholder image.
//
// Every article must be grounded in real, verifiable sources. No invented
// facts, dates, or quotes — if a detail can't be sourced, leave it out.

export interface BlogSource {
  label: string
  // A source is listed with a link only when we have its exact URL.
  // Never guess or reconstruct a URL — a label with no link is honest.
  url?: string
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  excerpt: string
  body: string | string[]
  image?: string
  sources?: BlogSource[]
}

export const posts: BlogPost[] = [
  {
    slug: "particle-swarm-optimization-painter",
    title: "Particle swarm optimization, painted with triangles",
    date: "2026-12-02",
    excerpt: "Particle Swarm Painter rebuilds an uploaded image from semi-transparent triangles. It is a small, visual way to see how a swarm balances memory, momentum, and the best idea in the room.",
    image: "/blog/particle-swarm-optimization-painter.jpg",
    body: "Particle swarm optimization sounds abstract until you make it paint.\n\nParticle Swarm Painter is my small browser experiment for that. You upload an image, and a swarm tries to rebuild it from semi-transparent triangles. Each particle is not a dot on the screen. It is a whole candidate picture: a set of triangles with positions, colours, and opacity values.\n\n## Try it here\n\nUpload an image, press Start, and watch the reconstruction improve. The fitness score is pixel error, so lower is better.\n\n[demo: Particle Swarm Painter live demo](https://adamstirtan.github.io/particle-swarm-painter/)\n\nThe controls are the interesting part. You can change the number of triangles, the swarm size, inertia, the cognitive weight, the social weight, and the maximum triangle opacity. There is also an option to add triangles when progress stagnates, which lets the picture start coarse and gain detail later.\n\n## What the swarm is searching\n\nPSO was introduced by James Kennedy and Russell Eberhart in 1995. In the painter, a particle position is a flattened list of triangle numbers. One triangle contributes ten numbers: `x1`, `y1`, `x2`, `y2`, `x3`, `y3`, `r`, `g`, `b`, and `a`. At 50 triangles, one particle is already a 500-number guess.\n\nFitness is simple and strict. The app renders the triangles, compares the result with the source image pixel by pixel, adds up squared red, green, and blue differences, then divides by the pixel count. A prettier arrangement only wins if it is also closer to the source.\n\n| Term | Plain meaning |\n|---|---|\n| Particle | One complete triangle arrangement |\n| Position | All triangle numbers for that arrangement |\n| Velocity | How those numbers change next step |\n| Personal best | The best arrangement that particle has found |\n| Global best | The best arrangement any particle has found |\n| Inertia | Momentum from the previous move |\n| Cognitive pull | Pull toward the particle's own best |\n| Social pull | Pull toward the swarm's best |\n\n## The update is small\n\nHere is the core update, simplified from the painter's JavaScript. The real code applies it to every number in every triangle, then clamps coordinates and colours back into range.\n\n```javascript title=\"Simplified PSO update\"\nfor (let i = 0; i < position.length; i++) {\n  const r1 = Math.random();\n  const r2 = Math.random();\n\n  velocity[i] =\n    inertia * velocity[i] +\n    cognitive * r1 * (personalBest[i] - position[i]) +\n    social * r2 * (globalBest[i] - position[i]);\n\n  position[i] += velocity[i];\n}\n```\n\nThat is the whole personality of the algorithm. Inertia keeps a particle moving. The cognitive term says, remember what worked for you. The social term says, pay attention to the best result in the swarm. The two random numbers keep the pulls from becoming perfectly predictable.\n\n> PSO is memory plus momentum, repeated until the picture stops improving.\n\n## Why triangles make it visible\n\nTriangles are a good teaching tool because the search space becomes visible. Early particles look like confetti. As fitness improves, overlapping translucent shapes start to carry edges, shadows, and broad colour regions. It is not tracing the image. It is negotiating with pixel error.\n\nThe knobs change that negotiation. More triangles can hold more detail, but each iteration has more numbers to move. A larger swarm explores more arrangements, but it also does more rendering. Higher inertia favours exploration. Lower inertia is better for fine tuning. Raise the social weight and the swarm follows the current champion more closely. Raise the cognitive weight and particles trust their own history more.\n\n## What I take from it\n\nI like PSO because it is honest about tradeoffs. It does not know what a face, a roofline, or a sunset is. It only knows that one arrangement of triangles scored better than another. The picture emerges because many weak guesses share two kinds of memory: what worked for me, and what worked for us.\n\nThat is a useful pattern beyond painting. When the search space is too large to inspect by hand, a swarm gives you a practical way to keep exploring without throwing away the best ideas found so far.",
    sources: [
      { label: "Particle Swarm Painter live demo", url: "https://adamstirtan.github.io/particle-swarm-painter/" },
      { label: "GitHub repository, adamstirtan/particle-swarm-painter", url: "https://github.com/adamstirtan/particle-swarm-painter" },
      { label: "Kennedy and Eberhart, Particle Swarm Optimization, 1995", url: "https://www.asc.ohio-state.edu/statistics/comp_exp/jour.club/KenEbe1995.pdf" },
      { label: "ScienceDirect Topics, PSO Algorithm overview", url: "https://www.sciencedirect.com/topics/computer-science/pso-algorithm" },
    ],
  },
  {
    slug: "genetic-creatures-3d",
    title: "Genetic Creatures 3D: evolution you can poke",
    date: "2026-12-01",
    excerpt: "Genetic Creatures 3D is a browser simulation where open-ended creatures evolve body plans and sine-wave muscles to travel farther. The live demo is embedded in the article.",
    image: "/blog/genetic-creatures-3d.jpg",
    body: "Genetic Creatures 3D is one of my favourite kinds of project: a simple rule, a physics sandbox, and enough time for weirdness to win.\n\nThe rule is distance. A population of open-ended 3D creatures tries to travel as far as it can. The ones that go farther get to pass on their body plans. The ones that flop in place mostly do not.\n\n## Try it here\n\nPress Run and give it a few generations. The early creatures are usually terrible, which is part of the fun.\n\n[demo: Genetic Creatures 3D live demo](https://adamstirtan.github.io/genetic-creatures-3d/)\n\n## What a creature is\n\nEach creature is not drawn by hand. It is encoded in a genome:\n\n| Genome part | What it controls |\n|---|---|\n| Body nodes | The points that make up the creature |\n| Links | Which nodes are connected |\n| Muscle timing | Which links pulse, and when |\n\nThe simulation treats the creature as connected point masses with distance constraints. Muscle links change length with sine waves. That pulsing is what makes the creatures crawl, flop, roll, and occasionally discover a gait that looks almost intentional.\n\n> Nobody designs the gait. The gait is what survives.\n\n## Fitness is just distance\n\nFitness is distance travelled during one generation. That is the whole score.\n\nI like that constraint because it keeps the experiment honest. There is no bonus for looking elegant, no penalty for moving strangely, and no hand-written idea of what a leg should be. If a tangled knot of nodes rolls farther than a tidy walker, the knot wins.\n\nSelection uses elitism plus tournament selection. Children are made with crossover and mutation. The mutations are deliberately structural:\n\n- Add or remove body nodes\n- Rewire links between nodes\n- Move nodes into new positions\n- Occasionally introduce fresh body plans to keep the population varied\n\nThat last part matters. Without enough structural change, the population can settle into one decent trick too early. With too much, every generation starts over. The interesting behaviour lives in between.\n\n## Ways to poke it\n\nThe demo gives you a few knobs:\n\n```text title=\"Things to try\"\nRun              Watch the population race in real time\nVisuals off      Run generations as fast as possible\nPopulation       Change how many creatures compete\nMutation rate    Trade stability for stranger body plans\nObstacles        Add walls and boulders to the track\n```\n\nMy favourite way to use it is to let a population settle on flat ground first, then make the environment harder. A creature that was excellent at rolling may be useless against a wall. A slower crawler may suddenly look brilliant.\n\nCompletion can be based on target distance, maximum generations, or stagnant generations, depending on whether you want a race, a fixed experiment, or a sign that evolution has stopped finding better answers.\n\n## Built small on purpose\n\nThe project is a static browser app using Three.js for the 3D view, hosted on GitHub Pages. There is no server doing the evolution for you. Your browser runs the population, the physics, and the rendering.\n\nThat constraint is part of the charm. Genetic algorithms can sound abstract until you watch a population of nonsense creatures slowly argue with physics and come out the other side with something that moves.\n\n## What I take from it\n\nThe creatures are not smart. They do not understand the track, plan a route, or know what a leg is. They just vary, get measured, and keep what works.\n\nThat is why I keep coming back to projects like this. A tiny fitness function, applied patiently, can produce behaviour nobody explicitly programmed. Sometimes it is elegant. Sometimes it is a vibrating lump that wins by rolling downhill. Either way, evolution gets the last word.",
    sources: [
      { label: "Genetic Creatures 3D live demo", url: "https://adamstirtan.github.io/genetic-creatures-3d/" },
      { label: "GitHub repository, adamstirtan/genetic-creatures-3d", url: "https://github.com/adamstirtan/genetic-creatures-3d" },
    ],
  },
  {
    slug: "team-ai-context-in-the-repo",
    title: "AI guidelines need a home in the repo",
    date: "2026-12-01",
    excerpt: "A recent CODE Magazine article makes the right case for team-level AI coding guidelines. The missing piece is plumbing: for a .NET team in VS Code, the shared context should live in git, in files the tools actually read and checks the build actually enforces.",
    image: "/blog/team-ai-context-in-the-repo.jpg",
    body: "I read a CODE Magazine article this week called Building Team-Level AI Coding Guidelines, and I agree with its central idea. AI use on a team usually starts quietly, one developer at a time. The problem shows up later, when each person has given the tool different instructions and the codebase starts to drift. The fix is not to lock AI down. The fix is to give it the same engineering context you would give a human developer.\n\n## The missing plumbing\n\nWhere the article left me wanting more was the plumbing. It talks about guidelines, prompt examples, architecture boundaries, testing expectations, and pull request templates. All good. But a guideline in a wiki does not reach the prompt, and a prompt example in a slide deck does not survive contact with a deadline.\n\n> If the context matters, it should live in git, in files the tools read automatically and in checks the build enforces.\n\nHere is the setup I would propose for a .NET team working in VS Code, with developers, an architect, testers, and a team lead all pulling in the same direction.\n\n## Start with one shared context repo\n\nCall it `engineering-context`. It holds the material that should be identical across every app: architecture principles, security rules, testing standards, the dependency policy, the approved package list, architecture decision records, and a small library of prompt files for common jobs. It is versioned like code, because it is code, just written for humans and models at the same time.\n\n```text title=\"engineering-context/\"\nengineering-context/\n  architecture/\n    principles.md\n    decisions/\n  security/\n    rules.md\n  testing/\n    standards.md\n  dependencies/\n    approved-packages.md\n  prompts/\n    add-endpoint.prompt.md\n    behaviour-tests.prompt.md\n    security-review.prompt.md\n```\n\nEach application repo then vendors that context at a pinned version, for example as a git submodule under `docs/engineering-context`. Pinning matters. A repo should know exactly which version of the team rules it was built against, and upgrading should be a pull request someone reviews, not a silent change on a Tuesday. A scheduled job can open those upgrade pull requests across repos, the same way teams already handle dependency updates.\n\nLocal rules live in the app repo and only in the app repo. Nobody edits the vendored copy by hand.\n\n## Put instructions where VS Code looks\n\nNext, put the instructions where VS Code and GitHub Copilot actually look. Copilot's repository-wide instruction file, `.github/muse-instructions.md`, carries the repo-wide rules: where business logic belongs, how errors are represented, what tests must cover, and the instruction to explain any new dependency.\n\nPath-specific files under `.github/instructions` go further:\n\n```markdown title=\".github/instructions/csharp.instructions.md\"\n---\napplyTo: \"src/**/*.cs\"\n---\n\n- Keep business rules in domain services, not controllers.\n- Use the existing Result pattern for expected failures.\n- Do not add a NuGet package without explaining why the\n  current platform and packages are not enough.\n- Add tests for success, failure, and boundary cases.\n```\n\nAn `AGENTS.md` at the root gives the same guidance to other AI tools, so the team is not locked to one vendor's file format.\n\nReusable prompts deserve the same treatment. Put them in `.github/prompts` as prompt files:\n\n- `add-endpoint.prompt.md` for new API endpoints\n- `behaviour-tests.prompt.md` for test generation\n- `security-review.prompt.md` for a pre-review pass\n- `explain-module.prompt.md` for onboarding and investigation\n\nA tester can own the test prompt. The architect can own the review prompt. When a prompt works well, it gets committed. When it produces the same mistake twice, it gets fixed in a pull request, and everyone benefits the next morning.\n\n## Let the build enforce it\n\nThen make the build enforce what prose cannot. This is where .NET teams have an advantage, because so much of the toolchain already runs from files in the repo.\n\n- `.editorconfig` sets formatting and naming rules that VS Code, Visual Studio, and `dotnet format` all honour.\n- `Directory.Build.props` turns on nullable reference types, the recommended analyzers, and warnings as errors for every project at once.\n- `Directory.Packages.props` centralizes NuGet versions, so an AI suggestion to add a package has to go through one reviewed list.\n- `global.json` pins the SDK, so every developer and every CI run builds with the same compiler.\n\n```xml title=\"Directory.Build.props\"\n<Project>\n  <PropertyGroup>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>enable</ImplicitUsings>\n    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>\n    <AnalysisLevel>latest-recommended</AnalysisLevel>\n    <EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>\n  </PropertyGroup>\n</Project>\n```\n\nArchitecture boundaries can be enforced the same way. A small architecture test project can assert that the domain layer does not reference the web layer, or that controllers do not talk to the database directly. The guideline says business logic stays out of controllers. The test makes it true.\n\n> AI tools are much better at following rules that fail the build than rules that live in a document nobody opened.\n\n## How the team uses it\n\nThe human workflow wraps around those files:\n\n| Role | Owns |\n|---|---|\n| Architect | Decision records, architecture boundaries, shared context changes |\n| Team lead | Risk tiers, review routing, rollout of context updates |\n| Testers | Test prompts, behaviour coverage, edge-case standards |\n| Developers | Their pull requests, including every AI-assisted line |\n\nThe team lead owns risk tiers: routine work can move fast, while authentication, payments, cryptography, and infrastructure changes need senior review no matter who or what wrote the first draft. Testers own the rule that tests verify behaviour, not implementation details. Developers own their pull requests outright.\n\nThe pull request template asks for assumptions, new dependencies, security-sensitive areas, and tests added. It does not ask whether AI was used, because that is not the interesting question. Can you explain this change is the interesting question.\n\nPicture a normal ticket in this setup:\n\n1. A developer picks up a story to add a validation rule.\n2. The prompt file for the job already carries the team's error format and test expectations.\n3. Copilot reads the repo instructions before it writes anything.\n4. The build runs the analyzers and the architecture tests.\n5. The pull request template asks what changed and why.\n6. `CODEOWNERS` routes the review to the right people because the touched paths say so.\n\nNobody had to remember the guideline at the perfect moment. The repo remembered it for them.\n\n## Keeping many repos consistent\n\nAcross multiple apps, consistency comes from the pin and the sync, not from hope:\n\n- One context repo with tagged releases\n- A submodule bump pull request per app\n- A CI check that fails when local instructions contradict the shared ones\n- A CI check that fails when the pinned context version falls too far behind\n\nGitHub also supports organization-level defaults through a `.github` repository, which is a good home for shared pull request templates and contribution guidance. The context repo handles the engineering content. The `.github` repo handles the process defaults. Together they cover most of what the article asks for.\n\n## Start small\n\nNone of this needs a big rollout. Start with one page of instructions, three prompt files, a pull request template, and the build settings you probably should have had anyway. Add the context repo when the second app needs the same rules.\n\nThen treat the whole thing as a living artifact. When reviewers see the same AI mistake twice, that is a bug in the context, and it gets fixed like any other bug.\n\nThe article is right that consistency is the real goal. I would just add that consistency is a tooling problem before it is a writing problem. Write the rules down, yes. Then put them where the editor reads them, where the build enforces them, and where git can version them. That is how a guideline becomes a workflow.",
    sources: [
      { label: "CODE Magazine, Building Team-Level AI Coding Guidelines", url: "https://www.codemag.com/Article/2612031/Building-Team-Level-AI-Coding-Guidelines" },
      { label: "Visual Studio Code, Custom instructions reference", url: "https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference" },
      { label: "GitHub Docs, Adding repository custom instructions for GitHub Copilot in your IDE", url: "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide?tool=vscode" },
      { label: "GitHub Docs, Creating a default community health file", url: "https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file#about-security-policies" },
    ],
  },
  {
    slug: 'artex-small-gaps-tested-at-machine-speed',
    title: 'ARTEX shows why small gaps get tested at machine speed',
    date: '2026-11-30',
    excerpt:
      'The FBI says an AI-driven testing tool called ARTEX has been used in real intrusions, some reaching privileged access in under three hours. For anyone running systems in Halton, the lesson is speed: ordinary gaps now get found and retried faster.',
    body: "On November 13, 2026, the FBI published a warning about a tool called ARTEX. It is an open-source penetration testing framework driven by large language models.\n\nPenetration testing means authorized attempts to break into a system to find weak spots before criminals do. The FBI says threat actors have weaponized ARTEX to automate phases of real intrusions, from reconnaissance through data exfiltration, at machine speed.\n\n## The number that matters is time\n\n> Some intrusions progressed from initial targeting to privileged access in under three hours.\n\nPrivileged access means the attacker can act with high-level permissions, the kind that can read mailboxes, change accounts, or reach cloud data. Work that used to need a person sitting at a keyboard can now run on its own.\n\n## How ARTEX spread\n\nARTEX was released on GitHub in July 2026 by a developer using the name Autumn-27, and the FBI says it was presented as a tool for authorized security testing. After reports of abuse, the repository was made unavailable on October 8, 2026.\n\nThat did not end the story:\n\n- Forks keep the framework available.\n- Archived copies keep the framework available.\n- A commercial version keeps the framework available.\n- Researchers identified over 1,600 publicly exposed ARTEX console instances in early November 2026.\n\n## Ordinary doors, tested faster\n\nHere is the part I keep coming back to. The FBI says ARTEX does well against peripheral systems that get less security attention than the main application:\n\n- Partner and supplier portals\n- Self-service portals\n- Legacy services\n- Third-party integrations\n\nOstorlab, summarizing incident response work by Unit 42, reports that operators turned password-reset pages and exposed APIs into cloud access in as little as a day, without exploiting a software vulnerability.\n\nIn plain language, the weak point was not always a dramatic flaw in the code. It was an ordinary door left easier to open than it should have been.\n\nThat changes the defensive job. You do not need to assume ARTEX is aimed at your business specifically. The FBI reports campaigns across many sectors, and the practical lesson is broader: automated tools can now try ordinary weaknesses again and again, across many targets at once. Ostorlab makes a useful point here. Most attempts fail. The danger is the cost of trying again, and that cost keeps falling.\n\n## Close the boring gaps first\n\n```text title=\"Close these first\"\nMFA        Email, banking, cloud admin, remote access\nPasswords  Unique, ideally in a password manager\nAccounts   Remove former staff and old suppliers\nPatching   Website, plugins, and public apps\nAccess     Review third-party apps that can read mail or files\nPortals    Every public portal has an owner and a review date\n```\n\nNone of that requires buying an AI tool of your own. It requires a short list of what is exposed, who can sign in, and what has not been touched in a year.\n\nThat is the kind of cleanup I like doing: find the forgotten doors, close the ones that should not be open, and make the rest harder to retry.",
    sources: [
      {
        label: 'FBI, Threat Overview of ARTEX Autonomous Penetration Testing Framework, FLASH-20261113-001, November 13, 2026',
        url: 'https://www.ic3.gov/CSA/2026/261113.pdf',
      },
      {
        label: 'Ostorlab, ARTEX: How a Free AI Pentest Framework Became an Attacker Staple, November 13, 2026',
        url: 'https://blog.ostorlab.co/artex-ai-pentest-framework-threat.html',
      },
    ],
  },
  {
    slug: 'bell-breach-fake-call-sound-real',
    title: 'Bell did not lose passwords. It lost the details that make a fake call sound real.',
    date: '2026-11-27',
    excerpt:
      'Bell says its November 17 breach exposed account numbers and last payment details, but not credit card or bank account information. For a small business, the risk now is a convincing impersonation call.',
    image: '/blog/bell-breach-fake-call-sound-real.jpg',
    body: "Bell says an unknown party got into an internal system on November 17, 2026.\n\n## What may have been affected\n\nThe information that may have been affected includes:\n\n- Names and mailing addresses\n- Phone numbers and email addresses\n- Account numbers and product information\n- Business names, where applicable\n- The date and amount of the last payment\n\nBell says no credit card number or bank account information was impacted.\n\nThat last sentence matters, but it should not be the end of the story. A caller who knows your account number and what you paid last month sounds more convincing than a stranger guessing. For a small business, that is the practical risk: not a password leak, but better material for impersonation.\n\n## The business side has a second layer\n\nBleepingComputer reported that Bell told enterprise customers an unauthorized party reached a pre-production environment of Maximo, a system used to order and provision network connections.\n\nBell warned that business contact details may have been stolen, including names, job titles, corporate email addresses, phone numbers, and business addresses. Ticket titles and some IP addresses tied to network elements may also have been exposed. Bell said that dataset did not contain credentials, highly sensitive personal information, PDFs, or file attachments.\n\nBell says it removed the threat actor, contained the incident, and saw no impact to customer services. It has engaged the RCMP cybercrime unit and says it is sharing indicators of compromise with enterprise customers and the Canadian Centre for Cyber Security. Bell has not disclosed how many enterprise customers were impacted, and it says it does not know who was responsible.\n\n## What is worth doing this week\n\nStart by changing what counts as proof.\n\n> If someone quotes real account details, treat that as information, not identity.\n\n```text title=\"Verification rules\"\nStop       Do not keep talking to the caller or replying\nCall back  Use a number or portal you already trust\nType it    Enter bell.ca/cybernotice yourself\nTell       Brief the people who answer phones and pay bills\n```\n\nHang up or stop replying, then contact Bell through a number or portal you already trust, such as the number on your bill. Type bell.ca/cybernotice yourself instead of using a link from a message.\n\nTell the people who answer phones and pay bills. Bell says it will never contact you to ask for bank account information, passwords, or PINs. It also advises customers to avoid links and attachments in suspicious messages and to review accounts for suspicious activity. If you received an enterprise notice or indicators from Bell, pass them to whoever looks after your network rather than leaving them in an inbox.\n\nThis is the part that sticks with me: the breach can happen somewhere else, but the attempted fraud arrives at your front desk. Simple verification rules help, so people know when to stop, hang up, and call back on a trusted number.",
    sources: [
      {
        label: 'Bell, Important Cyber Security Update',
        url: 'https://www.bell.ca/cybernotice',
      },
      {
        label: 'BleepingComputer, Bell Canada says ‘agentic’ hacker stole enterprise customer data, November 20, 2026',
        url: 'https://www.bleepingcomputer.com/news/security/bell-canada-says-agentic-hacker-stole-enterprise-customer-data/',
      },
    ],
  },
  {
    slug: 'email-compromised-what-to-do-next',
    title: 'Someone got into his email. Here is what we did next.',
    date: '2026-11-25',
    excerpt:
      'Someone got into his email, hid the evidence with filters, and used it to shop. Here is the list we worked through to close every door, account by account.',
    image: '/blog/email-compromised-what-to-do-next.jpg',
    body: "A family member called me recently because something was wrong with his email. His personal information had been released, and someone had used it to get into his account. By the time we looked, the damage was done, and it was stranger than either of us expected.\n\n## What the intruder did\n\nThey had not just read his mail. They had set up filters to send anything from Amazon straight to the trash, so he would never see it. Then they got into his Amazon account and ordered expensive computer parts, to be delivered to themselves.\n\nOrder confirmations, shipping notices, all of it went to the trash folder, out of sight. If he had not called me, he might not have noticed for weeks.\n\n> It was not a dramatic break-in. It was quiet. Someone sat in his inbox, hid the evidence, and used it to shop.\n\nThe first worry, once we saw what had happened, was not the orders. It was the question nobody can answer on their own: what else do they have access to?\n\nAn email account is the key to everything else. With it, someone can reset the password on your Amazon account, your bank, your Facebook, anything that sends a reset link to your inbox. That is the part that keeps people up at night, and it is the part most advice skips over. The articles tell you to change your password. They do not tell you how to work out what the intruder touched.\n\n## What we did, in order\n\nSo here is what we actually did, in order. It is the same list I would walk any small business through, because the steps are the same whether the account belongs to a family member or your company.\n\n### 1. Lock the front door\n\nFirst, we changed the email password, from a device we trusted, and turned on two-factor authentication. Two-factor means a password alone is no longer enough to get in. It is the single most useful thing you can do, and it takes five minutes.\n\n### 2. Check filters and forwarding\n\nSecond, we checked the filters and forwarding rules. This is the step everyone misses.\n\nThe attackers had set up a rule to hide Amazon emails, and there could have been more. In Gmail, that is Settings, then Filters and Blocked Addresses. In Outlook, it is Rules. We deleted every rule we did not recognise, and checked that no forwarding address had been added.\n\n> A forwarding rule is the quietest trick of all: a copy of every email, sent somewhere else, forever.\n\n### 3. Check recovery options\n\nThird, we checked the recovery options. The recovery email and phone number on the account have to be yours. If an attacker changed them, they can lock you out later, even after you change the password.\n\nOurs were still correct. If they had not been, that would have been the next fix.\n\n### 4. Go account by account\n\nFourth, we went through the accounts tied to that email, starting with the ones that can spend money:\n\n1. Amazon first, because that was where the orders were.\n2. Change the password and turn on two-factor there too.\n3. Check the order history and cancel what you can.\n4. Then the bank.\n5. Then anything else that sends password resets to that inbox.\n\n### 5. Hunt reused passwords\n\nFifth, we checked for the same password elsewhere. If one password was used in more than one place, every one of those places is now at risk. That is how a single leaked password becomes five compromised accounts. We changed the reused ones.\n\n## The whole list\n\n```text title=\"Email compromise checklist\"\n1  Change the email password from a trusted device\n2  Turn on two-factor authentication\n3  Delete filters and rules you do not recognise\n4  Check forwarding addresses\n5  Confirm recovery email and phone are yours\n6  Secure accounts that can spend money first\n7  Change every reused password\n```\n\nThat is the whole list. Nothing on it is complicated, and nothing on it needs special software. What it needs is someone who knows to look, and the time to go through it carefully. That is the part people skip when they are on their own, because they are rattled and they want it to be over.\n\nIt is also the part I can help with. If something like this happens to you or someone in your family, you do not have to work out what the intruder touched on your own. Go account by account, and make sure the doors are actually closed. The first question is always the same: what are you worried they can get into?",
  },
  {
    slug: 'ai-vulnerability-window-days-not-weeks',
    title: 'AI finds website flaws in days now. The fix has hours, not weeks.',
    date: '2026-11-23',
    excerpt:
      'AI can now find flaws in code and websites in days, and the window before a flaw is exploited has shrunk from weeks to hours. Here is what that means if you are responsible for keeping systems updated.',
    image: '/blog/ai-vulnerability-window-days-not-weeks.jpg',
    body: "This week felt like the internet was falling apart. Outlook went dark. Chase had problems. Apple systems had problems. Air traffic control systems had problems.\n\nIt is tempting to see one big attack behind it all. Jon Reed at CNET, writing this week, says it is probably not one attack. It is a lot of separate failures in an internet that is getting more fragile, and AI is a big reason why.\n\n## The number that stuck with me\n\n| New vulnerability reports | Count |\n|---|---:|\n| October, a year earlier | Fewer than 5,000 |\n| October this year | More than 17,000 |\n| November so far | More than 10,000 |\n\nAI can now comb through code and websites for flaws, including code nobody used to look at closely. What once needed a trained team can now be done by one person with an AI model and the right tools. The flaws are being found faster than ever.\n\nThat sounds like good news for defence, and partly it is. Defenders use the same tools. But Reed's line is the one that matters:\n\n> Before, it might have taken weeks before a newly discovered vulnerability could be exploited. Now it might take days, even hours.\n\nFaster discovery helps everyone, including the people who want to use the flaw. The window between a flaw being found and a flaw being used has shrunk from weeks to days, even hours.\n\n## Keeping things updated is now a race\n\nThat changes what \"keeping things updated\" means. It used to mean getting around to updates when you had time. Now the update is a race, and the people running the race are automated.\n\nIf you are responsible for a website, a booking system, or any of the things connected to the internet that may or may not still be maintained by their creators, you may not be paying attention and know you should update. You may find yourself liable if a breach leads to a leak of customer data. You may not have the know-how to fix it. That is the part of Reed's article that hits closest to home for me.\n\n## It is wider than websites\n\nThe same AI tools can pick apart firmware in refrigerators, smart home gadgets, and grocery store freezers, code that far fewer eyes ever reviewed. Reed cites a Swedish supermarket attack in which freezers were raised to 50 degrees Celsius and staff had to empty them.\n\nThe backlog of critical fixes is now so large that companies are swamped, which is one reason your software seems to update constantly. Sometimes the patch itself causes the outage. Several recent high profile outages, including Apple's, are believed to have been caused by software updates.\n\n## The second twist\n\nAI is now writing a lot of the code itself, and some of it never gets reviewed by a human. Smaller teams, more AI-written code, and more junior developers leaning on AI without senior experience may mean new vulnerabilities are being written into new software and patches.\n\nThe same technology is causing the problem, providing the solution, and complicating that solution.\n\n## What you actually do\n\nThe advice from the security people Reed quotes is simple and unglamorous: patch promptly. One of them compares it to a flu shot or preventative healthcare.\n\n```text title=\"The unglamorous list\"\nKnow       What you have connected to the internet\nAssign     Who maintains each piece\nWatch      Someone is watching for updates\nApply      Updates go in quickly\nAvoid      Services that do not maintain their systems\n```\n\nThat is not a technology strategy. It is housekeeping, and it is now the difference between a quiet week and a breach.\n\n## The hopeful note\n\nOne researcher Reed quotes expects two years of growing pains as vulnerabilities are found and patched, then software an order of magnitude more secure in a year or two. The flood of flaws being found now is, in a way, the system cleaning itself out.\n\nBut those two years are exactly when smaller teams are most exposed, because the flaws are being found fast and the fixes still depend on someone paying attention.\n\nThat is the unglamorous work I care about: keeping systems updated and connected, so the fix happens before the exploit. If you are not sure what you have connected, who maintains it, or when it was last updated, that is a good place to start.",
    sources: [
      {
        label: 'Jon Reed, "Everything Is Falling Apart, and AI’s Fingerprints Are All Over It", CNET, November 20, 2026',
        url: 'https://www.cnet.com/tech/services-and-software/outages-and-cyberattacks-everything-is-breaking-is-it-ai/',
      },
    ],
  },
  {
    slug: 'steeltech-rhysida-ransomware-lesson',
    title: 'A Canadian manufacturer was listed by a ransomware gang this week. Here’s what I take from it',
    date: '2026-11-20',
    excerpt:
      'Rhysida listed a Manitoba manufacturer on its leak site on November 18, claiming 1.5 TB of stolen data. The attack pattern is the same one aimed at businesses of every size, and the defences are mostly unglamorous.',
    image: '/blog/steeltech-rhysida-ransomware-lesson.jpg',
    body: "On November 18, the ransomware group Rhysida published SteelTech Inc., a Manitoba manufacturer of outdoor wood furnaces trading as HeatMaster SS, on its leak site. The group claimed to have taken about 1.5 terabytes of data, including accounting records, mail archives, and employee information.\n\nThe company has not confirmed the claims, and the details so far come from the group itself, so treat them as claims rather than established fact. What is not in doubt is the pattern. This is the same group, using the same playbook, that has listed hundreds of victims since it emerged in May 2023.\n\n## Double extortion changes the math\n\nThat playbook is called double extortion:\n\n1. Attackers steal a copy of your data.\n2. They encrypt your systems.\n3. They demand payment to unlock the systems.\n4. They demand payment again to keep the stolen data from being published.\n\n> A good backup gets your systems back. It does nothing about the data the attackers already hold.\n\nThat is why prevention matters so much. Backups answer the first demand. Only stopping the break-in answers the second.\n\n## Small businesses are in scope\n\nCIRA's 2025 Cybersecurity Survey found that 24 percent of Canadian organizations had been hit by ransomware in the preceding twelve months, and 74 percent of victims paid the ransom. The Canadian Centre for Cyber Security calls ransomware the top cybercrime threat facing Canada's critical infrastructure, and notes that the ransomware-as-a-service model has lowered the technical barrier so far that any organization is a viable target.\n\nMost victims are not chosen for who they are. They are chosen because a door was open.\n\n## The doors Rhysida uses\n\nA joint advisory from CISA, the FBI, and the Multi-State Information Sharing and Analysis Center (AA23-319A) lists three ways in:\n\n- Valid accounts on external-facing remote services such as VPNs, where multi-factor authentication was not enabled\n- The Zerologon vulnerability in older domain controllers\n- Phishing\n\nNone of those requires a sophisticated target. Just an unpatched system, a reused password, or one convincing email.\n\n## What actually stops it\n\nWhat stops it is the unglamorous list the Cyber Centre recommends:\n\n```text title=\"Ransomware basics\"\nBackups      3 copies, 2 kinds of media, 1 off site, 1 offline\nRestores     Tested, not assumed\nSign-ins     MFA on email, VPN, and cloud admin accounts\nPatching     Prompt, especially internet-facing systems\nPlan         Written down before you need it\n```\n\nTest your restores. A backup that has never been restored is a hope, not a plan.\n\nWrite down an incident response plan before you need one: who is in charge, who you call, and what you do first. Your call list should include your IT provider, your insurer, and the Canadian Centre for Cyber Security at 1-833-CYBER-88.\n\n## If it happens anyway\n\nSpeed is everything:\n\n1. Call your bank immediately if money has moved.\n2. Report it to your local police.\n3. Report it to the Canadian Anti-Fraud Centre at 1-888-495-8501.\n\nAnd remember the timing. The week to check your backups is the week before you need them, not the week a ransomware gang publishes your name.",
    sources: [
      {
        label: 'Cyber Threat Intelligence — “SteelTech Inc. Ransomware Attack by Rhysida (2026)”',
        url: 'https://cyberthreatintelligence.net/ransomware-victim/steeltech-inc-rhysida-2026',
      },
      {
        label: 'Alberta Radio — “Canada War & Cyber: Java Alert, Breach Claims”, November 18, 2026 (notes the claims are unverified)',
        url: 'https://www.albertaradio.ca/post/canada-war-cyber-briefing-breach-claims-global-flashpoints-november-18-2026',
      },
      {
        label: 'CISA, FBI and MS-ISAC — “#StopRansomware: Rhysida Ransomware” (AA23-319A)',
      },
      {
        label: 'Cybersecurity Canada — “Ransomware: What Canadian Businesses Need to Know Before, During, and After an Attack”',
        url: 'https://cybersecuritycanada.ca/news/posts/ransomware-what-canadian-businesses-need-to-know-before-during-and-after-an-attack/',
      },
      {
        label: 'Cloudforces — “Ransomware Hit 24% of Canadian Organizations in 2025” (citing CIRA’s 2025 Cybersecurity Survey)',
        url: 'https://www.cloudforces.ca/blog/ransomware-preparedness-playbook-canadian-smbs-2026',
      },
    ],
  },
  {
    slug: 'oakville-data-centre-pause-buzz-ai-campus',
    title: 'Oakville’s data-centre pause is now appeal-proof — while a 320 MW AI campus waits in the wings',
    date: '2026-11-18',
    excerpt:
      'Oakville’s one-year freeze on data centres survived its appeal period untouched, and the town’s planning review is now underway — even as BUZZ HPC advances plans for a 320-megawatt AI campus in north Oakville.',
    image: '/blog/oakville-data-centre.jpg',
    body: "Oakville's one-year pause on data centres is now on firm legal footing. The Town announced in early November that the appeal period for Interim Control By-law 2026-129 closed with no appeals received, and its review of planning rules for data centres and similar facilities is moving into its next phase.\n\nThe by-law, passed on August 11, 2026, temporarily restricts new data centres, enterprise computing facilities, and similar high-intensity digital processing facilities on employment lands while staff study them.\n\n## Why Oakville is different\n\nWhat makes Oakville's approach different from its neighbour's is timing.\n\n|  | Burlington | Oakville |\n|---|---|---|\n| Proposal | Arrived first at 3110 South Service Road | No formal application yet |\n| Process | Permitted use, technical site plan review | Pause put in place before an application |\n| Public meeting | Not required | Review first, applications later |\n| Moratorium | Council voted one down in July | One-year pause now appeal-proof |\n\nOakville acted before any application existed. The Town says it still has not received a formal data centre application, only preliminary industry discussions. Mayor Rob Burton put it this way: \"The decision to act first means the appeal period is behind us, the by-law is secure, and the review now moves into its next phase.\"\n\n## What the review will study\n\nThe review will look at:\n\n- Land use compatibility\n- Infrastructure capacity\n- Electricity and water demands\n- Noise and environmental impacts\n- Which level of government is responsible for what\n\nUnder Ontario's Planning Act, the pause can run for up to one year, with the option to extend it to two, while the study is completed. It is not a permanent ban. The Town has said so repeatedly.\n\n## The campus waiting in the wings\n\nMeanwhile, the proposal everyone is watching got more detailed last week. BUZZ High Performance Computing, a subsidiary of HIVE Digital Technologies, outlined its power and cooling plans for a proposed 320-megawatt AI campus in Oakville, according to Structure Research on November 13.\n\n| BUZZ proposal | Detail |\n|---|---|\n| Utility capacity | About 320 MW |\n| Graphics processors | More than 100,000 at full build-out |\n| Investment | Roughly $3.5 billion |\n| Target online | Second half of 2027 |\n| Reported site | 3480 Ninth Line, about 25 acres |\n| Reported land cost | $58 million combined |\n\nBUZZ has been answering the obvious questions in advance. In an interview published in October, BUZZ president and COO Craig Tavares said the company would privately fund the electrical connection, transformer infrastructure, required grid expansions, and a new fibre-optic backbone, and that none of those costs would fall on municipal taxpayers or be recovered through a project-specific increase to residential electricity rates.\n\nThe campus would connect to the provincial transmission grid rather than Oakville's local distribution system, with the transformer station on BUZZ's own property. The company also says it will use closed-loop cooling with no continuous municipal water use for cooling.\n\n## The open question is timing\n\nNone of this is approved yet. No formal application has been filed, the Town's freeze runs to August 11, 2027, and the province's draft Data Centre Playbook is still a draft, with comments having closed in September and no decision posted.\n\n> The rules for the biggest infrastructure projects in the region are still being written, in Oakville and at Queen's Park alike.\n\nFor people watching Halton tech, the practical takeaway is simple: the next year is when those rules get decided. If your work touches AI infrastructure, power, or data-heavy systems, that is a process worth watching.",
    sources: [
      {
        label: 'Town of Oakville — “Oakville moves forward with data centre planning review”',
        url: 'https://www.oakville.ca/town-hall/news-notices/2026-news-releases-archive/oakville-moves-forward-with-data-centre-planning-review/',
      },
      {
        label: 'Town of Oakville — “Oakville Council approves Interim Control By-law to support further study related to data centres”',
        url: 'https://www.oakville.ca/town-hall/news-notices/2026-news-releases-archive/oakville-council-approves-interim-control-by-law-to-support-further-study-related-to-data-centres/',
      },
      {
        label: 'GTA Construction Report — “Oakville continues data centre planning review”, November 2, 2026',
        url: 'https://www.gtaconstructionreport.com/oakville-continues-data-centre-planning-review/',
      },
      {
        label: 'Structure Research — “BUZZ HPC outlines power and cooling plans for proposed Oakville AI campus”, November 13, 2026',
        url: 'https://www.structureresearch.net/2026/11/13/buzz-hpc-outlines-power-and-cooling-plans-for-proposed-oakville-ai-campus/',
      },
      {
        label: 'HIVE Digital Technologies / BUZZ HPC — company announcement, May 18, 2026',
        url: 'https://www.buzzhpc.ai/company/news/hives-buzz-hpc-announces-320-mw-sovereign-ai-infrastructure-in-greater-toronto-area/',
      },
      {
        label: 'FourWeekMBA — “BUZZ HPC Says It Will Pay Grid Costs for 320MW Oakville Site” (Capacity interview, October 2026)',
        url: 'https://fourweekmba.com/ai-buzz-hpc-says-it-will-pay-grid-costs-for-320mw-oakville-site/',
      },
      {
        label: 'OakvilleIQ — “A 320 MW data centre meets Oakville’s Toronto-fed grid”',
        url: 'https://oakvilleiq.ca/news/oakville-data-centre-320-mw-grid/',
      },
    ],
  },
  {
    slug: 'burlington-data-centre-proposal',
    title: 'A data centre is proposed for Burlington’s South Service Road. Here’s what’s actually happening',
    date: '2026-11-17',
    excerpt:
      'A two-storey, 20-megawatt data centre is proposed for the former Tucker’s Marketplace site — and the debate around it says a lot about how Ontario cities handle new infrastructure.',
    image: '/blog/burlington-data-centre.jpg',
    body: "A data centre is proposed for 3110 South Service Road, on the former Mother Tucker's / Tucker's Marketplace site.\n\n| The proposal | Detail |\n|---|---|\n| Building | Two storeys, about 5,163 square metres |\n| Electricity | Around 20 MW total: 17 MW for the facility, 3 MW for general use |\n| Cooling | Air, not water |\n| Uses | Colocation, cloud computing, data storage, data processing |\n| City note | Not an AI or hyperscale facility |\n\nWhere it stands: the application was deemed complete by the City on July 6, 2026, and the City's project page now says it has received site plan approval, subject to conditions.\n\n## Why the process is the controversy\n\nWhy it is controversial has as much to do with the process as the building. Data centres are a permitted use under Burlington's Official Plan and zoning bylaw, so no public meeting is required. Under Ontario's Planning Act, site plan approval is a technical review decided by staff, not council. Council has no legal authority to refuse a site plan for a permitted use.\n\nResidents who objected raised familiar concerns:\n\n- Electricity demand\n- Noise\n- Water use\n- Property values\n- Health\n\nMany were frustrated to learn they had no formal say in the decision.\n\n## Council's one vote\n\nCouncil did get a chance to weigh in, of a sort. On July 21, 2026, after hearing 16 delegations, council voted down a one-year moratorium on new data centre applications, 4 to 2.\n\nThe motion came from Ward 2 Councillor Lisa Kearns, who argued residents would not accept a process with no notice, comment, or impact assessment. Mayor Marianne Meed Ward backed it. Ward 3 Councillor Rory Nisan called the result a victory for balanced development, saying \"common sense has prevailed over a campaign of fear.\"\n\nCouncil directed staff to review the city's data-centre rules through the Official Plan process and to keep pressing the province and Ottawa for a coordinated regulatory framework.\n\n## The electricity answer\n\nThe electricity question got a partial answer from Burlington Hydro. The utility says:\n\n- The facility would pay for its own electrical infrastructure.\n- That includes two new breaker positions at Hydro One's Cumberland Transformer Station and two distribution feeders to the site.\n- The station has enough available capacity.\n- Nearby homes and businesses are not expected to see higher electricity rates as a result, since Ontario rates are regulated through the Ontario Energy Board.\n\n## Burlington is not alone\n\nHamilton debated a moratorium of its own, and Oakville, Mississauga, Lakeshore, and Sault Ste. Marie have pauses in effect. Ontario released a draft Data Centre Playbook in August 2026, with comments closing September 12. As of early November, no decision had been posted.\n\nWhatever happens at 3110 South Service Road, the rules for the next proposal are still being written.",
    sources: [
      {
        label: 'City of Burlington — 3110 South Service Rd. development project page',
        url: 'https://www.burlington.ca/news-and-notices/posts/current-development-projects/3110-south-service-rd/',
      },
      {
        label: 'The Reporter (Local Journalism Initiative) — “Burlington Data Centre Proposal Advances as Hydro Details Address Key Concerns”, Aug 8, 2026',
        url: 'https://thereporter.ca/2026/08/08/burlington-data-centre-proposal-advances-as-hydro-details-address-key-concerns/',
      },
      {
        label: 'Quirrely — “These Towns around the World signed-off on Data Centres. Then they found out what they’d agreed to.” (Hamilton and Burlington moratorium votes)',
        url: 'https://www.quirrely.ca/briefs/towns-signed-off-data-centres-then-found-out/',
      },
      {
        label: 'Lisa Kearns for Mayor — campaign update on the data centre motion',
        url: 'https://lisakearns.ca/campaign-recap-whats-next/',
      },
      {
        label: 'LSG Realty — Ontario data centre policy tracker (draft Data Centre Playbook, municipal pauses)',
        url: 'https://lsgrealty.ca/data-centres',
      },
    ],
  },
  {
    slug: 'hamilton-halton-smart-mobility-funding',
    title: 'Hamilton–Halton’s smart mobility hub just got $4.5M more. Here’s why I’m watching it',
    date: '2026-11-17',
    excerpt:
      'The Centre for Integrated Transportation and Mobility was renewed as an Ontario Vehicle Innovation Network site — with fresh funding for the region’s small tech firms.',
    image: '/blog/hamilton-halton-mobility.jpg',
    body: "On May 15, 2026, the Centre for Integrated Transportation and Mobility (CITM), an initiative of Innovation Factory, was renewed as one of nine Regional Technology Development Sites in the Ontario Vehicle Innovation Network (OVIN).\n\n## The funding\n\n| Hamilton region site | Amount |\n|---|---:|\n| Through OVIN | $2 million |\n| Other public sector matching | Over $330,000 |\n| Private sector contributions | $2.2 million |\n| Total for the site | $4.5 million |\n\nIt is part of a bigger provincial bet: over $69.6 million into Ontario's automotive and mobility ecosystem.\n\n| Provincial total | Amount |\n|---|---:|\n| Government of Ontario | $17.5 million |\n| Matching industry investment | $32.8 million |\n| Broader public sector | $19.3 million |\n\n## What CITM actually does\n\nWhat CITM actually does is the interesting part. It gives start-ups and SMEs specialized business and technical help to develop, validate, and scale connected and electrified vehicle technology:\n\n- Powertrains\n- Charging and hydrogen infrastructure\n- Connected and autonomous vehicle systems\n- Smart transportation infrastructure\n- Transportation-as-a-Service\n\nThat help includes access to McMaster University, Mohawk College, Sheridan College, and CanmetMATERIALS for prototyping and testing, 5G network access through Rogers, telematics data through Geotab, and real-world pilot environments at HOPA Ports and John C. Munro Hamilton International Airport.\n\n## Why I am watching it\n\nHalton's tech story is not only data centres. There is funded, practical support here for small firms building mobility and industrial technology, and the ecosystem is close enough to use.\n\nIf you build tech or manufacturing systems in the area, programs like this are worth knowing about. And one of the partners will look familiar to anyone who has followed local tech: Geotab.",
    sources: [
      {
        label: 'Innovation Factory — “CITM Renewed as OVIN Regional Technology Development Site”, May 15, 2026',
        url: 'https://innovationfactory.ca/citm-renewed-as-ovin-regional-technology-development-site-supporting-smart-mobility-innovation-in-hamilton-halton-regions/',
      },
    ],
  },
  {
    slug: 'spear-phishing-small-business-canada',
    title: 'The $68-million email: spear phishing is now the costliest scam aimed at Canadian businesses',
    date: '2026-11-17',
    excerpt:
      'Targeted impersonation emails cost Canadians $67.9 million in 2025 — and the first half of 2026 was already worse. Here’s how the scam works, and what stops it.',
    image: '/blog/spear-phishing.jpg',
    body: "The numbers are stark.\n\n| Canadian fraud, 2025 | Reported |\n|---|---:|\n| Total fraud losses | More than $704 million |\n| Spear phishing losses | $67.9 million |\n| Spear phishing reports | 813 |\n| Spear phishing in first half of 2026 | About $57.7 million |\n\nCanadians reported more than $704 million in fraud losses in 2025, the highest year on record, according to the Canadian Anti-Fraud Centre's annual statistics, released in March 2026. Spear phishing, meaning targeted impersonation including business email compromise, accounted for $67.9 million of that across 813 reports, making it the second-largest fraud category by dollar loss.\n\nAnd 2026 started worse: about $57.7 million in spear phishing losses in the first six months alone. The Anti-Fraud Centre estimates only 5 to 10 percent of fraud is ever reported, so the real totals are several times higher.\n\n## How it usually plays out\n\nA criminal impersonates someone trusted, such as a boss, a supplier, a lawyer, or an employee, and convinces someone to send money or change banking details.\n\nThe classic version is invoice fraud:\n\n1. A \"supplier\" emails new payment instructions.\n2. The invoice is real.\n3. The bank account is not.\n\nConstruction, contracting, and real estate are frequent targets. In May 2026, the Anti-Fraud Centre said it helped recover about $3.5 million for a Quebec business that had wired money on fraudulent instructions, and that the fast report was what made recovery possible.\n\n## What actually stops it\n\nWhat actually stops it is mostly unglamorous:\n\n```text title=\"Payment-change rules\"\nVerify      Call a number you already trust, never the one in the email\nApprove     Two people for wires and payment changes\nProtect     DMARC on your email domain\nTrain       Urgency plus secrecy is a red flag\n```\n\nReal suppliers do not mind being double-checked.\n\n## If money has already gone out\n\nSpeed is everything:\n\n1. Call your bank immediately.\n2. Report it to your local police.\n3. Report it to the Canadian Anti-Fraud Centre, online or at 1-888-495-8501.\n\nThe faster it is reported, the better the chance of getting any of it back.",
    sources: [
      {
        label: 'Canadian Anti-Fraud Centre — Top 10 frauds in 2025 (February 2026)',
      },
      {
        label: 'Cybersecurity Canada — Cybersecurity Canada Report 2026: Canadian SMB Statistics',
        url: 'https://cybersecuritycanada.ca/cybersecurity-canada-report-2026/',
      },
      {
        label: 'Cybersecurity News — “How to protect your business from email compromise and payment fraud”',
        url: 'http://cybersecuritynews.ca/guides/how-protect-your-business-email-compromise-and-payment-fraud',
      },
    ],
  },
]

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug)
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
