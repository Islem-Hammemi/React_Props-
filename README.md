# FIFA Player Cards

A small React app that renders FIFA-style player cards using react-bootstrap.

## What is included
- React components: `Player.js` and `PlayersList.js`
- Data file: `players.js` with at least four players
- Uses `react-bootstrap` + `bootstrap` for styling

## Setup & run (Windows PowerShell)
1. Install dependencies:

```powershell
npm install
```

2. Start the development server:

```powershell
npm start
```

The app will open on http://localhost:3000 by default.

### Toggle images
The app includes a small toggle control at the top of the roster that lets you switch between the local SVG assets and remote photos for each player — use it to compare how the app looks with local vs remote images.

### Persisting choice and uploads
- The Local/Remote toggle is persisted in your browser's localStorage so your preference survives page reloads.
- You can also upload a custom image for each player using the Upload button on the card; custom images are stored in localStorage and will be used until you hit Reset for that player.

---
Feel free to add more players into `src/players.js` and tweak `src/Player.js` styles.
