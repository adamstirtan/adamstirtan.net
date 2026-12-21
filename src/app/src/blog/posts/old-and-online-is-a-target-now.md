---
title: "If it is old and online, assume someone is testing it"
slug: "old-and-online-is-a-target-now"
date: "2026-12-21"
excerpt: "The hack attacks in the news lately are not mostly about brilliant new tricks. They are about old, connected, human-written systems being tested at machine speed, and the hopeful part is that defenders are starting to use the same kind of models."
image: "/blog/old-and-online-is-a-target-now.jpg"
status: "Published"
sources:
  - label: "CERT-EU: AI-driven attacks are here. Close the doors before the break (December 16, 2026)"
    url: "https://cert.europa.eu/blog/close-the-doors-before-the-break"
  - label: "OpenAI: Dynamic Weird Machine Programming (December 15, 2026)"
    url: "https://openai.com/index/dynamic-weird-machine-programming/"
  - label: "OpenAI: OpenAI and AWS expand partnership at re:Invent (December 1, 2026)"
    url: "https://openai.com/index/openai-aws-reinvent-2026/"
  - label: "Greenbone: NemesIIS .NET Framework Flaw: Exploited a Day After Patch (December 2026)"
    url: "https://www.greenbone.net/en/blog/nemesiis-net-framework-flaw-cve-2026-142748/"
---

I keep coming back to a simple sentence about the hack attacks in the news lately: anything old and connected to the internet is going to be attacked.

Not might be. Is going to be.

That sounds dramatic until you read what the defenders are actually seeing. CERT-EU, the cybersecurity service for European Union institutions, published a warning on December 16 saying attackers are now using AI to run intrusions largely on their own, from reconnaissance to data theft. The line that stuck with me was not about AI at all. It was this:

> The techniques are not new. The speed and scale are.

The doors are ordinary. A default password. A forgotten application facing the internet. An unused account that still works. A token left where it should not be. Those are not exotic failures. They are the normal residue of systems built by humans, maintained by busy humans, and then left running while everyone moved on to the next thing.

## Old code is not quiet anymore

The clearest recent example is NemesIIS, a critical flaw in classic ASP.NET on the .NET Framework. Microsoft shipped the fix on December 8. Attacks followed within about a day. By December 15, Huntress had counted at least 3,722 compromised servers across about 3,354 organizations, according to Greenbone's summary of the reporting. Windows Server 2012 and 2012 R2 were reported to have no fix, which is the part that should make anyone with a legacy server sit up.

That is the pattern I mean. The vulnerable thing does not have to be your main product. It can be the old portal, the vendor box, the test server that became production by accident, or the service nobody wants to touch because it still works. In the past, some of those systems survived because there were not enough skilled attackers to bother with every forgotten corner. AI agents remove that bottleneck. They are patient in the way only software can be.

OpenAI made the same point from the other side on December 15. In its NGINX test, a conventional exploit stopped in every observed run on a heavily loaded server. A model-guided version, using GPT-6 Cyber, reached code execution in every run under the same conditions. The important idea is not the brand name. It is that an exploit no longer has to be finished before it runs. It can adapt while it runs.

For defenders, that changes triage. A bug that looks hard to exploit reliably may not stay hard. The gap between "vulnerable" and "reliably exploitable" used to buy time. That time is shrinking.

## The hopeful part is real, but it is not magic

My hope is that the models and harnesses catch up on defence too. That is starting to happen in a concrete way. On December 1, OpenAI said eligible AWS customers can access GPT-6 Cyber through Daybreak Red, and GPT-6 Sol and GPT-6 Luna through Daybreak Blue, to find exploitable flaws and test defences. In plain terms: one side is tuned for authorized attack simulation, the other for defensive work like review, triage, and patch validation.

| Side | What it is for | Why it matters |
|---|---|---|
| Daybreak Red | Finding exploitable weaknesses and reproducing attacks with permission | Shows what a bug can actually do, not just that it exists |
| Daybreak Blue | Code review, patch verification, triage, and investigation | Helps teams fix the right things faster |
| Your own checklist | Inventory, patching, turning things off | Still the part nobody can outsource completely |

That last row is the unglamorous truth. A defensive model can help you find and fix problems in code you control. It cannot decide for you that the old server in the corner should finally be unplugged. It cannot know that the account belonging to a former supplier should have been deleted in March. Those are ownership decisions.

CERT-EU's advice is blunt for a reason. Patch exposed systems within one day or less. Take offline what does not need to be reachable. Remove default passwords and dormant accounts. Keep admin interfaces off the public internet. Before the holiday break, decide what gets switched off and who is allowed to pull the plug without waiting for a meeting.

## My holiday version of the checklist

If I were doing a quick pass at home or for a small team this week, I would keep it short enough to actually finish:

```text title="Before the break"
1. List everything reachable from the internet.
2. Patch it, or take it offline until it is patched.
3. Delete dormant accounts and default passwords.
4. Turn off what nobody needs until January.
5. Name one person who can isolate a system fast.
```

That is not a security program. It is a way to stop offering easy doors to tools that check doors all day.

I do not think the answer is to panic about every old system. Some old systems are fine because they are isolated, patched, monitored, or simply not reachable. The dangerous combination is old, connected, and forgotten.

That combination used to hide in the noise. Now the noise has a search function.

So yes, build with these models. Use them to review code, test defences, and make secure stuff. But also go looking for the thing you meant to retire two years ago. If it is still online, assume someone, or something, is already testing it.
