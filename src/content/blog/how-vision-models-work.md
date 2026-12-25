---
title: 'How vision-language models work'
description: 'What I learned about temperature, explanations and refusals, and what that means for the installation.'
pubDate: 2026-12-22
---

One of my goals is to understand the technology, not only use it. Today I learned how language models
work, and how some of them can also read images.

- **Temperature** changes how a model picks its words. A low temperature gives its strongest association. A higher one
  shows more of the range.
- **A model's explanation is new text.** When it explains why it chose a word, it writes a plausible
  story. That is not proof of what happened inside.
- **A model is a file with numbers** and an engine that runs it. So the installation is not tied to one
  programming language.

That led to two decisions. When the model **refuses** to describe someone, I keep that as data, because it says something too.
And I will not add a word filter right away. First I want to test if it is needed.

## Ideas

- Track a visitor's movement with the camera and draw it as a visible figure for view A, because I doubt
  that a bare skeleton is enough.
- Crop the image for view B to the visitor, so the model looks at the person and not at the room.
- Use interview techniques, such as Socratic questions, in the prompts.

## Deliverables

I made a first map of what I want to deliver:

- **Installation:** one model with two views, words floating on the wall, a screen with live data, a
  clothing rack and a plaque
- **Website:** the research, the method, the data, this blog and the project details
- **Also:** design documents, code, a showcase video and a final presentation

## Resources

- [Ollama](https://ollama.com) and [mlx-vlm](https://github.com/Blaizzy/mlx-vlm)

## Feedback

None today.

## Tech and benchmarks

I will start with Ollama, and then compare it with MLX using the same images and settings. The tool
doesn't change what a model learned. Details such as compression and image size can still change its
words, so both views need exactly the same setup.

## Difficulties

I found no reliable speed measurements for my laptop, so I have to measure it myself. The room is a
puzzle too: it has to be dark for the projector, but light enough for the camera.

## Next steps

Prepare the development environment. One question stays with me: will the words for view A change with the
way someone moves, or will they be the same for everyone?
