---
title: 'A way of working'
description: 'How Claude and I will build the installation: design first, then short rounds of developing, testing and analysing.'
pubDate: 2026-12-26
---

Today was about how to build the installation, before building it.

It started with a video by Matt Pocock, a
[full walkthrough of his workflow for coding with AI](https://www.youtube.com/watch?v=-QFHIoCo-Ko). The part I
liked most is a skill he calls [grill-me](https://www.aihero.dev/skills-grill-me). You bring an idea, and the AI
keeps asking you questions about it until the idea is clear. I want to use that for Seen Twice, but only after I
have done more design and planning myself.

This is the way of working that came out of it. Abh is me, and Claude is the AI I work with.

![Flowchart in three rows. Plan: Abh designs the experience, Claude asks questions about it, and together they write issues. Repeat: one day to develop, one day to test, one day to analyse, then the next round. Every evening: Claude drafts the blog post, Abh checks it, and Claude publishes it after Abh says yes.](../../assets/how-we-work.png)

I first design the experience the way I think it will work. Then comes the grilling, and what is left becomes a
list of small tasks. Each task is written as **Given, When, Then**. For example: given a visitor in front of the
camera, when the model has looked at them, then five keywords appear.

After that we work in rounds: one day to develop, one day to test and one day to analyse. That gives at least two
test sessions and one new version every week. Claude writes the code, starting with the tests, while I work on the
experience, the visuals and the whole setup.

Matt also lets AI agents work on their own while he is away. I don't want that right now, because I am still
learning. I want to see how Claude works, so the coding will happen in VS Code on my MacBook, open right next to
the desktop where I plan and research.

I also picked one model to focus on until there is a working experience: **Qwen3.5**, running in MLX. In
[yesterday's tests](/blog/testing-vision-models/) it was better at saying what people do. Gemma 4 was about twice as
fast in MLX, which is tempting, so I want to come back to it later and try to get better results from it.

The website is live now, with the posts from the first week. The code for the installation also has a second Claude
that reads every new change and comments on problems. To try it out, two bugs were hidden in a test change. The
automatic checks missed both, and the reviewer found both. One of them would have saved the visitor's camera image,
which should never happen.

On Monday we try out motion tracking, and by 30 December I want to have the first design ready. After 4 January I
will test the models again and compare the results with the first ones. My goal for the first coaching is a working
prototype, those comparisons and a plan.
