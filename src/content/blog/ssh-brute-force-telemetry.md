---
title: "30 Days of Failed and Rejected SSH Logins on My VM"
description: "I counted 1,595 failed or rejected SSH login events from 64 source IPs and put them on a globe. I still have questions about Jacob."
date: 2026-04-25
category: "threat-intel"
tags: ["ssh", "brute-force", "fail2ban", "oracle-cloud", "telemetry"]
readTime: "6 min read"
cover: "/images/ssh-attacks-dashboard.webp"
coverAlt: "SSH attack telemetry dashboard — globe with attacker locations, top countries, and a live feed"
---

I have an ARM VM on Oracle Cloud. Among other things, it runs Jellyfin. Today I got curious about who else had been trying to log into my media server.

I pulled a month of SSH logs with `sudo journalctl -u ssh -S "30 days ago"` and counted **1,595 failed or rejected SSH login events from 64 source IPs**. That includes `[preauth]` disconnects. A connection can close before anyone submits a password, so I can't turn that into a count of password guesses, let alone people.

I expected `root`. I wasn't expecting fourteen attempts to log in as `jacob`.

* * *

## Who's knocking?

Top source IPs over 30 days, sorted by event count. IP geolocation put them in roughly 20 countries. Treat the city names as estimates for the network endpoints, not the whereabouts of whoever connected.

```
   582  190.123.65.197    Betim, Brazil           Gerencia Telecom
   186  193.32.162.151    Amsterdam, NL           Techoff SRV
   118  217.160.162.192   Berlin, DE              IONOS Cloud
    98  2.57.121.112      Rushden, UK             Unmanaged LTD
    96  2.57.121.25       Rushden, UK             Unmanaged LTD
    90  213.209.159.159   Augsburg, DE            Feo Prest SRL
    77  193.32.162.145    Amsterdam, NL           Techoff SRV
    46  111.52.249.29     Shanxi, CN              China Mobile
```

One address geolocated to Betim, Brazil, accounts for 582 attempts. That's more than a third of my month, right there in one row.

A few of the others belong to a provider in Rushden, England, called “Unmanaged LTD”. Their website promises “reliable hosting solutions”. Well, the connections certainly kept coming.

Further down I saw cloud providers, residential ISPs and a couple of mobile carriers. That's where the connections came from, as far as my server can tell. Who was on the other end is anyone's guess.

* * *

## The username wishlist

`sshd` only logs the username, never the password. But the username list itself tells you what bots are scanning for. Top hits in the last 24 hours:

```
   193  user
    49  debian
    49  admin
    17  tempusr
    17  postgres
    16  sol
    15  oracle
    15  controll
    14  jacob
    14  ansible
```

A few of these deserve a closer look.

**`user`**. 193 attempts. The most generic possible username, and by far the most popular. There is genuinely a small but non-zero chance that some sysadmin somewhere created a Linux user literally named `user`, with the password `user`, and forgot about it. The bots are betting on that chance, every five minutes, forever.

**`controll`**. 15 attempts. They misspelled "control" in the wordlist. I think this typo has been propagating through botnet codebases for the better part of a decade. Some kid copy-pasted it once in 2014 and now it is part of internet history. Future archaeologists will find `controll` in our digital sediment.

**`jacob`**. 14 attempts. I have no idea how Jacob got on the list. Somewhere in the world there might be a perfectly ordinary sysadmin called Jacob wondering why his name keeps turning up in posts like this one. Sorry, Jacob.

**`solana`, `sol`, `solv`, `jito`, `validator`, `raydium`, `shredstream`**. Combined ~109 hits this month. Bots have figured out that hobbyists are running Solana validators on commodity VMs with painfully predictable usernames. If you have a validator running and your SSH user is literally `sol`, please know that at this exact moment the entire internet is taking turns trying to crack your account. Make better choices.

The rest is just the regular DevOps list: `ansible`, `jenkins`, `nexus`, `moodle`, `n8n`, `odoo`, `azureuser`, `splunk`, `minioadmin`, `sonar`. Bots have noticed that self-hosted DevOps stacks tend to sprout dedicated Linux users with weak SSH passwords, and now those usernames are in everybody's wordlist. Sorry to whoever first set up `jenkins:jenkins` on a public box. You ruined it for the rest of us.

* * *

## What my SSH server allowed

Five lines of `/etc/ssh/sshd_config`:

```
PasswordAuthentication no
PermitRootLogin no
PubkeyAuthentication yes
ChallengeResponseAuthentication no
KbdInteractiveAuthentication no
```

Those are five lines in a file. What matters is what `sshd` actually applies. Check syntax with `sudo sshd -t` and the effective configuration with `sudo sshd -T`, using `-C` with your connection details if you have `Match` rules. After reloading, keep the original session open until a second key-based login works.

Fail2ban gave me another number: **132 distinct addresses banned over the month**. That's from the ban records, not the SSH journal filter that produced the 64 source IPs. I didn't reconcile the two lists, so I can't say how much they overlap or why the totals differ.

* * *

## I built a thing

Once I had the data, I had to look at it on a globe. I asked Claude to put together a dashboard with a spinning Earth, glowing dots at every attacker location, animated arcs from each IP back to my box in Mumbai, and live-feed widgets on the side. The texture is NASA's Black Marble (the city-lights one), the rendering is `globe.gl` on Three.js, and the JSON is regenerated by a Python script that parses `journalctl` and pings `ip-api.com` for geo data.

[**→ Live dashboard**](/ssh-attacks/)

![SSH attack telemetry dashboard — globe with attacker locations, side widgets showing top countries and live feed](/images/ssh-attacks-dashboard.webp)

What you are looking at:

- Red dots: attacker IPs, sized by hit count
- Animated arcs: attempts arriving at the box
- Pulsing green dot in Mumbai: the box itself
- Side widgets: top countries, top source IPs, top usernames tried, scrolling live feed

Is this objectively overkill for what amounts to a really fancy `tail -f`? Yes. But every time I open it I think *oh, hello Lagos. Hello Shanghai. Hello São Paulo. Hello whatever bot is having a bad day in Vietnam right now*, and it makes me feel something close to fondness for the people trying to break into my server. Not a healthy fondness. But still.

* * *

## What you should do if you have a VM

1. **Test key access first.** Before disabling password authentication, check that your key works and you have a recovery console.
2. **Review service accounts.** Disable interactive logins where they're unnecessary. An unusual username isn't a security control.
3. **Read the successful logins too.** A thousand rejections make for an entertaining globe. One successful login I can't explain would get my attention a lot faster.

The internet is a loud neighbourhood. Lock the door, install a peephole, and enjoy the show.
