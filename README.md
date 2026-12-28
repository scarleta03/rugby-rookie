# Rugby Rookie

**A browser game that teaches rugby to new players.** You see a match moment, pick what to do, and watch it play out.

**[Play it](https://rugby-rookie.vercel.app)**

![A rugby pitch from above. You have the ball with one defender to beat and three choices](preview.png)

## Why I made it

I play club rugby at Boston University. New players tend to struggle with the same things, like when to kick and how sevens is different from 15s. Those are hard to learn from being told, so here you learn by choosing.

## How to use it

A short tutorial opens on your first visit. Press **Help** to see it again. Then:

1. Read the match moment and pick what to do.
2. Watch it play out and read the rule behind it.
3. Press **Plays** to choose a topic, open a guide or start a match.

A match is 10 random plays with one try each. At the end you get a score and a list of what to practice.

## What's in it

- 35 plays and 105 animated outcomes, for 15s and sevens
- Guides on when to kick and how sevens differs from 15s
- Sound made in the browser
- Works on a phone

## How it works

`plays.js` holds every play in a short text format: where players stand, the three choices, and what moves for each one. `index.html` reads a play, draws the pitch as SVG and animates the outcome. To add a play, you only write a few lines in `plays.js`. The format is explained at the top of that file.

**Built with:** JavaScript, HTML, CSS, SVG, Web Audio, Claude Code

## Run it

```
python -m http.server    # then open http://localhost:8000
```

## Next

- Test it with new players on the team and fix what confuses them.
- Add more plays for forwards.
