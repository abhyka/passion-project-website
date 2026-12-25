---
title: 'Testing what AI sees in people'
description: 'Setting up the project, comparing two vision models, and a first look at movement without appearance.'
pubDate: 2026-12-25
---

Today I set up the project and ran the first tests. The main question was simple: can an AI
model that runs on my own laptop recognise people, what they are doing and how they look?

The installation will look at each visitor twice. View A only gets the movement. View B gets the
full image, with the appearance. Both views use the same model and the same prompt, so only the
input changes. Most of today was about B.

I worked with Claude Code, which wrote most of the code and ran the tests on my laptop. I chose
what to test and which direction to take.

## Resources

- [Qwen3.5](https://ollama.com/library/qwen3.5), a vision model by Alibaba, from China
- [Gemma 4](https://ollama.com/library/gemma4), a vision model by Google, from the US
- [Ollama](https://ollama.com) and [MLX](https://github.com/Blaizzy/mlx-vlm), two ways to run models
  on a Mac
- [Human Action Recognition dataset](https://www.kaggle.com/datasets/meetnagadia/human-action-recognition-har-dataset)
  by Meet Nagadia. I used 30 of its photos. I don't show them here, because they belong to
  their original makers.
- [Mixamo](https://www.mixamo.com), for a dancing 3D character

## Feedback

No feedback from coaches today, because of the holidays.

## Tech and benchmarks

The installation will use Python and JavaScript. This website is made with Astro and React.

I compared an "eastern" and a "western" model, each in Ollama and in MLX, on a MacBook Air M3 with
16 GB of memory.

| Model | Runs in | Action named | Time per photo |
| --- | --- | --- | --- |
| Qwen3.5 9B | Ollama | 22 of 30 | 13.0 s |
| Qwen3.5 9B | MLX | 20 of 30 | 9.9 s |
| Gemma 4 E4B | MLX | 17 of 30 | 4.5 s |
| Gemma 4 E4B | Ollama | 9 of 30 | 3.4 s |

Qwen3.5 was better at saying what people do, but slower. I also asked for five keywords per
person, and none of the models did that reliably.

The most interesting result came from the dancing Mixamo character. From a single frame,
Qwen3.5 said the figure was **standing**. From four seconds of video, it said the figure was
**dancing**. So view A needs video.

The character has no face, hair or clothes, but most keywords were still about how it looks:
"pink", "human", "robot", "dancing" and "3D". Even a plain figure has an appearance.

The question changes the answer. When I asked what the movement expresses, the words became "dancing",
"energetic", "rhythmic", "graceful" and "expressive". But the model also invents things. It called a stick
figure that stood completely still "tired", "stiff" and "exhausted".

## Difficulties

- **Memory:** Qwen4 was my first idea, but its smallest version is 36 GB. That does not fit on my
  laptop.
- **Battery:** my laptop dropped to 1% during a test, and everything became very slow. The times
  above are approximate too, because that test also ran on battery.
- **Stick figures:** the model knew which way a drawn figure walked, but it missed waving, jumping
  and squatting.
- **Checking the answers:** the score for actions is a rough word match. I still have to check by eye
  if the clothing, hair and skin descriptions are right.

These tests don't say anything about bias yet. The people in the photos do different things in
different places, so comparing them would not be fair.

## Next steps

- Check if my laptop stays fast enough when it runs for a long time
- Next week: test with my laptop webcam, in my own room
- Try motion tracking for view A
- Write one short prompt that works for both views
- Later: show the model people who look different but do the same thing, and compare what it says
