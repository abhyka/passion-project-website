---
title: 'Coding with AI agents'
description: 'How I want to use AI to write code without losing control of the project.'
pubDate: 2026-12-23
---

I use Claude Code in this project. Today I looked at how to do that well: how can AI agents write code, while I
still decide what gets built?

My first idea was four agents: one to manage the others, one to write tests, one to write code and one
to review it. I ended up with **three roles**:

1. A **test writer** describes in code what "done" means.
2. A **coder** writes code until the tests pass, and may not change the tests.
3. A **reviewer** looks at the result with fresh eyes.

I left out the manager. The project is small, and if the agents work too fast, I become the bottleneck.

This way of working has a name: **test-driven development**. The tests come first, and the code
follows.

Tests can't judge everything. Whether the model's words about a person are right, fair or hurtful is
something I have to look at myself.

## Resources

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Claude Code with GitHub Actions](https://code.claude.com/docs/en/github-actions)

## Feedback

None today.

## Tech and benchmarks

I wrote the setup down, but it is not in the project yet. I also noticed that the website was still
publishing to GitHub Pages, while I had chosen Vercel.

## Difficulties

It is easy to plan too much process for a one-person project. The hard part is finding the smallest
version that still helps.

## Next steps

Choose the programming language for the installation, then add this way of working step by step.
