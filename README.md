# Rugby Rookie

A browser game that teaches rugby to new players. You see a match moment, pick what to do, and watch it play out.

- 35 plays and 105 animated outcomes, for 15s and sevens
- Match mode: 10 random plays, one try each, with a score and a list of what to practise
- Guides on when to kick and how sevens differs from 15s
- Works on a phone, with sound made in the browser

## How to use it

A short tutorial opens on your first visit. Press **Help** to see it again. Then:

1. Read the match moment and pick what to do.
2. Watch it play out and read the rule behind it.
3. Press **Plays** to choose a topic, open a guide or start a match.

## Run it

```
python -m http.server    # then open http://localhost:8000
```

`plays.js` holds every play in a short text format explained at the top of the file. `index.html` draws them. No libraries.

Built with Claude Code.
