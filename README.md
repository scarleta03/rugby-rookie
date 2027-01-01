# Rugby Rookie

I play club rugby at BU. New players get stuck on the same things, mostly when to kick and how sevens is different from 15s, and it's hard to explain in the middle of practice. So this is a game for that. It shows you a moment from a match, you pick what to do, and it plays out.

Play it here: https://rugby-rookie.vercel.app

![A rugby pitch from above, with three choices for what to do next](preview.png)

There are 35 moments, and each one has three choices. Wrong answers come with a video of somebody doing it right. If you press Plays you can jump to a topic, read the two guides, or play a match, which is 10 random moments with one try each.

On a keyboard, 1, 2 and 3 pick an answer and N goes to the next one.

## The code

There are no libraries. `plays.js` is the part to look at first. Every moment is written there in a short format: where each player stands, the choices, and who moves where after each one. The top of the file explains it. `game.js` reads that and draws the pitch, and `sound.js` makes the whistle and the crowd.

To run it, start a web server in this folder and open http://localhost:8000

    python -m http.server

I designed it and built it with Claude Code.

## Still to do

- Have new players on the team try it and see where they get confused
- More moments for forwards
