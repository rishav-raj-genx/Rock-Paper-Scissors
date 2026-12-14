# Rock Paper Scissors

A clean, dark-themed Rock Paper Scissors browser game built with HTML, CSS, and vanilla JavaScript featuring live Player/Tie/Computer scoreboards, round pick summaries, and instant reset controls.

**Live Demo:** [https://rishav-raj-genx.github.io/Rock-Paper-Scissors/](https://rishav-raj-genx.github.io/Rock-Paper-Scissors/)

## Features

- **Interactive Round Play:** Play `Rock`, `Paper`, or `Scissors` against randomized computer selections via `Math.random()`.
- **Scoreboard & Move Summary:** Updates Player, Ties, and Computer score counters alongside `You picked` / `Computer picked` cards every round.
- **Instant Reset:** Clears all counters and move cards back to initial state with `Reset Scores`.

## Tech Stack

- HTML5 & CSS3 (Grid scoreboard and responsive mobile rules)
- Vanilla JavaScript (`ES6+`, DOM `.textContent` rendering)

## Project Structure

```text
Rock-Paper-Scissors/
├── index.html   # Game markup, move buttons, scoreboard, and move cards
├── index.css    # Dark slate layout and mobile breakpoint rules
├── index.js     # Round resolution, scoreboard updates, and reset handler
└── LICENSE      # MIT License
```

## Running Locally

No build step is required. Serve the directory over HTTP:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Limitations

- Scores live in memory for the current session only (`localStorage` persistence and best-of-N match targets are not included).
- No automated test suite is configured.

## License

Licensed under the [MIT License](LICENSE).
