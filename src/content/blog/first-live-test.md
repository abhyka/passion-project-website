---
title: 'The first live test'
description: 'View B looked through my webcam for the first time. It recognised me, and it also saw a man where there was only a jacket.'
pubDate: 2026-12-28
---

The plan for today was motion tracking. I changed it at the start of the evening: first I wanted to know if view B
works in front of a real camera. B is the view that sees the full video of a person. View A, which only gets the
movement, comes later.

So the question was simple. Does it recognise a person, and does it give keywords about them?

It does. With me in front of the webcam of my MacBook, the keywords were correct. But in the empty room, the model
saw a man. It was my jacket, hanging there.

For now I leave the question to the model as it is. I would rather set up the installation so that there is nothing
to see behind people.

The other problem was that the video froze every time the model was thinking. The answers don't have to be
real-time, but the video should keep playing. In the first version I also had to press the space bar for every
answer. Now it works by itself, in rounds.

![Diagram of one round. Watch: 4 seconds of video, 8 images. Think: the model needs 7 to 8 seconds, while the video keeps playing. Show: the keywords appear on the screen. Then a new round starts.](../../assets/one-round.png)

I tried that version too, and it was smooth. An answer took around 7 to 8 seconds. The keywords were similar every
time and mostly about physical appearance, but there were also guesses about mood, which we never asked for.

My biggest worry is whether we will get good answers about people. The model also sees only a few images of every
round, so it may miss the movement itself. That is why I will record a video on Wednesday or Thursday with different
movements and facial expressions. With the same video every time, we can compare different questions, and look for
one that says more about people than their clothes and movement.

I also have an idea to cut out the background and fill the image with the person instead of the room. We will try
that on the same video if it is needed.

The way of working changed as well. Claude was in two places, in our chat and on my Mac, and I was copying text from
one to the other. I had become a "meat proxy" between them. Now I only write in the chat, and Claude writes the code
on my Mac from there.

At the end of the evening we removed the stick figures and the tests we no longer use, and went through the code of
view B step by step, from the command that starts it to the last file. I had never used Python or this kind of model
in this way, and I want to be able to work on it myself. So from now on, we review the code together every day, before
we write the blog post.
