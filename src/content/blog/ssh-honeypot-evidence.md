---
title: "What My SSH Honeypot Can Actually Prove"
description: "If someone asked me for the evidence behind one of my honeypot numbers, what could I actually hand them?"
date: 2026-12-23
category: "research"
tags: ["ssh", "honeypot", "cowrie", "shardlure", "telemetry", "data-integrity"]
---

The first number I cared about was **1,595**. That was how much failed SSH login activity I counted in a month on my VM. Then I put Cowrie on port 22, gave visitors a pretend shell, and started counting commands, uploads, and payloads.

Eventually I hit a question none of those totals could answer: **If someone asked me for the evidence behind one of these numbers, what could I actually hand them?**

That’s what [ShardLure v4](https://github.com/hett-patell/ShardLure/releases/tag/v4.0.0) is about. The globe is still there. This time, the interesting part is what happens between an event in the log and a claim I’m willing to make in public.

![ShardLure’s Activity dashboard showing the connection globe, live feed and session counts by SSH port.](/images/shardlure-v4-activity.webp)

*My ARM sensor recorded 3,016 Cowrie sessions in the last 24 hours. The “actors” at the top are ShardLure’s groupings, not a count of people. I’ve masked source addresses and actor IDs.*

## An upload is not an archive

Say Cowrie logs an SFTP upload. That tells me the sensor observed a transfer event. It doesn’t tell me that ShardLure preserved the bytes, that the sender finished what they intended to send, or that the file is malware.

Here’s the difference using an **illustrative example**, not a production finding. A session uploads a file. ShardLure queues an archive job tied to that event. The job records a SHA-256 digest and a byte count, and they match the archive receipt for that transfer. Now I can say: *the sensor observed this transfer, and the archive ledger records matching bytes for it.* If I need to verify what’s on disk today, I still have to rehash the file. If I want to call it malware, I need an analyst verdict.

The weaker cases matter just as much. A URL in a command is a lead, not proof anything downloaded. An upload event without a matching receipt is an observed transfer without a verified archive outcome. And a shell command that writes a file locally isn’t a network upload just because both leave a file behind.

I used to want those cases in one big number. Now I want them in separate rows, because they tell me to fix different things.

## Zero is a result. Unknown isn’t.

My sensor listens on several SSH ports now. Comparing the totals is tempting: put the ports side by side, sort by connections, declare a winner. But if one listener was down for part of the week, or the collector missed reads, the comparison is measuring my deployment as much as anybody connecting to it.

The seven-day yield report uses **seven complete UTC days**. When passive listener sampling is enabled, it compares connection starts only in shared five-minute windows where every compared port had a verified Cowrie bind and the collector had healthy log reads. If nobody connected in those observed windows, that’s **zero**. If there are no qualifying shared windows, the comparison is **unavailable**. A verified bind still doesn’t prove somebody on the public internet could reach that port.

The same discipline applies after login. A client can request SFTP without opening a shell, so the session paths overlap. A missing shell request isn’t proof the bot spotted the honeypot. A common SSH fingerprint isn’t proof that two connections came from the same operator. The report describes what this sensor observed, not why the client did it.

## A receipt isn’t always a contribution

There’s one more count I wanted to get right: how much useful intel I’d actually shared.

A hash first seen in my retained data isn’t necessarily new to anyone else. A provider saying “already listed” is useful feedback, but it isn’t a new contribution. And a captured sample doesn’t become eligible to publish just because its hash looks nice in a table. The yield report keeps locally recorded provider acceptances and duplicates separate. It reads the evidence; it doesn’t submit anything.

The decoys made this distinction especially obvious. When I set up an HTTP Canarytoken and a mock AI key on ARM, I deliberately triggered them to verify that the alerts reached the dashboard. Those receipts proved the test path worked. **They weren’t attacker activity.** The AI endpoint returned a canned response; no model ran. If I ever show a screenshot of those first alerts, that’s what its caption should say.

## What I’ll measure next

Not “how many hits did I get?” I want to know **how many reviewable archives I got per 1,000 observed connection starts**, and where the rest fell out. Did I see fewer transfer attempts? Were files missing before the archive worker could copy them? Did I preserve the bytes but lack enough evidence to share them?

I’d compare complete weeks with comparable coverage, report the gaps, and change one sensor setting at a time. If a change gives me more connections but no more reviewable evidence, that’s a result too. I don’t need to dress it up as an improvement.

In the first post I called the dashboard a peephole. I still like that description. The difference now is that when I see something through it, I can tell you which part I saw, which part I saved, and which part I’m still guessing about.
