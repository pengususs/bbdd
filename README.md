# Waddle & Toss 🐧❤️🐧

A cozy duo penguin co-op platformer built with HTML5 Canvas, vanilla JavaScript, and both **Local Co-op** and **Online Co-op**.

## Features
- **Chibi Sticker Penguin Duo**: Play as **Pingu** and **Pip**, complete with squash-and-stretch physics, belly-flop sliding, blinking & expressive faces, waddle animations, and sticker heart emotes.
- **Stack, Carry & Toss Mechanics**:
  - **Head-Stacking & Head-Boing**: Jump on your partner's head, ride along as they walk, and bounce off with an extra springy boost.
  - **Grab, Carry & Toss**: Scoop up your partner (or wooden crates) and toss them across chasms or lob them high onto ledges (with a live dotted trajectory arc!).
  - **Escape Hop**: Press Jump while being carried to hop out anytime.
- **5 Handcrafted Co-op Levels**:
  1. *Boost Buddies* — Stacking & head-bounce intro
  2. *Yeet the Penguin* — Carry & toss across icy water + Golden Fish Key
  3. *Lift & Crate* — Elevator button teamwork & crate tossing
  4. *Twin Tracks* — Split-path gate relays
  5. *The Grand Waddle* — Final co-op gauntlet combining every mechanic

## How to Play

### 1. Local Co-op (Instant — Zero Install!)
Just double-click `index.html` in your browser (or serve this folder with any static server) and click **Local Co-op**.
- **Mochi (P1)**: `A` / `D` move, `W` jump / aim lob, `E` or `F` grab & toss, `Q` emote
- **Pebble (P2)**: `←` / `→` move, `↑` jump / aim lob, `Right Shift` / `Enter` / `K` grab & toss, `M` emote
- **Gamepads**: Plug in 1 or 2 controllers — Gamepad 1 controls Mochi, Gamepad 2 controls Pebble!
- **Restart level**: `R`

### 2. Online Co-op (Two Options)
- **Instant Room Code (No Server Needed)**: Open `index.html`, click **Online Co-op → Host Room**, and share the 4-letter room code with your friend. Uses PeerJS WebRTC P2P directly in the browser!
- **Self-Hosted WebSocket Server** (requires Node.js):
  ```bash
  npm install
  npm start
  ```
  Then open `http://localhost:3000`, choose **WebSocket Server** in the Online Co-op panel, and host/join using `ws://localhost:3000` (or your LAN IP).
