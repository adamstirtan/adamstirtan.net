---
title: "A Canadian manufacturer was listed by a ransomware gang this week. Here’s what I take from it"
slug: "steeltech-rhysida-ransomware-lesson"
date: "2026-11-20"
excerpt: "Rhysida listed a Manitoba manufacturer on its leak site on November 18, claiming 1.5 TB of stolen data. The attack pattern is the same one aimed at businesses of every size, and the defences are mostly unglamorous."
image: "/blog/steeltech-rhysida-ransomware-lesson.jpg"
status: "Published"
sources:
  - label: "Cyber Threat Intelligence — “SteelTech Inc. Ransomware Attack by Rhysida (2026)”"
    url: "https://cyberthreatintelligence.net/ransomware-victim/steeltech-inc-rhysida-2026"
  - label: "Alberta Radio — “Canada War & Cyber: Java Alert, Breach Claims”, November 18, 2026 (notes the claims are unverified)"
    url: "https://www.albertaradio.ca/post/canada-war-cyber-briefing-breach-claims-global-flashpoints-november-18-2026"
  - label: "CISA, FBI and MS-ISAC — “#StopRansomware: Rhysida Ransomware” (AA23-319A)"
  - label: "Cybersecurity Canada — “Ransomware: What Canadian Businesses Need to Know Before, During, and After an Attack”"
    url: "https://cybersecuritycanada.ca/news/posts/ransomware-what-canadian-businesses-need-to-know-before-during-and-after-an-attack/"
  - label: "Cloudforces — “Ransomware Hit 24% of Canadian Organizations in 2025” (citing CIRA’s 2025 Cybersecurity Survey)"
    url: "https://www.cloudforces.ca/blog/ransomware-preparedness-playbook-canadian-smbs-2026"
---

On November 18, the ransomware group Rhysida published SteelTech Inc., a Manitoba manufacturer of outdoor wood furnaces trading as HeatMaster SS, on its leak site. The group claimed to have taken about 1.5 terabytes of data, including accounting records, mail archives, and employee information.

The company has not confirmed the claims, and the details so far come from the group itself, so treat them as claims rather than established fact. What is not in doubt is the pattern. This is the same group, using the same playbook, that has listed hundreds of victims since it emerged in May 2023.

## Double extortion changes the math

That playbook is called double extortion:

1. Attackers steal a copy of your data.
2. They encrypt your systems.
3. They demand payment to unlock the systems.
4. They demand payment again to keep the stolen data from being published.

> A good backup gets your systems back. It does nothing about the data the attackers already hold.

That is why prevention matters so much. Backups answer the first demand. Only stopping the break-in answers the second.

## Small businesses are in scope

CIRA's 2025 Cybersecurity Survey found that 24 percent of Canadian organizations had been hit by ransomware in the preceding twelve months, and 74 percent of victims paid the ransom. The Canadian Centre for Cyber Security calls ransomware the top cybercrime threat facing Canada's critical infrastructure, and notes that the ransomware-as-a-service model has lowered the technical barrier so far that any organization is a viable target.

Most victims are not chosen for who they are. They are chosen because a door was open.

## The doors Rhysida uses

A joint advisory from CISA, the FBI, and the Multi-State Information Sharing and Analysis Center (AA23-319A) lists three ways in:

- Valid accounts on external-facing remote services such as VPNs, where multi-factor authentication was not enabled
- The Zerologon vulnerability in older domain controllers
- Phishing

None of those requires a sophisticated target. Just an unpatched system, a reused password, or one convincing email.

## What actually stops it

What stops it is the unglamorous list the Cyber Centre recommends:

```text title="Ransomware basics"
Backups      3 copies, 2 kinds of media, 1 off site, 1 offline
Restores     Tested, not assumed
Sign-ins     MFA on email, VPN, and cloud admin accounts
Patching     Prompt, especially internet-facing systems
Plan         Written down before you need it
```

Test your restores. A backup that has never been restored is a hope, not a plan.

Write down an incident response plan before you need one: who is in charge, who you call, and what you do first. Your call list should include your IT provider, your insurer, and the Canadian Centre for Cyber Security at 1-833-CYBER-88.

## If it happens anyway

Speed is everything:

1. Call your bank immediately if money has moved.
2. Report it to your local police.
3. Report it to the Canadian Anti-Fraud Centre at 1-888-495-8501.

And remember the timing. The week to check your backups is the week before you need them, not the week a ransomware gang publishes your name.
