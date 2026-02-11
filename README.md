# Unit Circle Fill Challenge

An interactive memorization game for learning the unit circle. See the full circle with blank segments—answer correctly to fill each one until the circle is complete!

## How to Play

1. Open `index.html` in a web browser, or run a local server:
   ```bash
   python3 -m http.server 8080
   ```
   Then go to http://localhost:8080

2. You'll see the full unit circle with 16 segments. Each segment corresponds to a major angle (0, π/6, π/4, etc.).

3. Answer each question by clicking the correct sin, cos, or tan value for the given angle.

4. Each correct answer fills in that segment on the circle (turns gold).

5. Fill all 16 segments to complete the circle and win!

## Tech Stack

- HTML5
- CSS3 (custom properties, flexbox, SVG animations)
- Vanilla JavaScript (no frameworks)

## Project Structure

```
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── quiz-data.js   # Unit circle values (special angles)
│   ├── circle.js      # Circle SVG & segment fill logic
│   └── main.js        # Game logic
└── README.md
```
