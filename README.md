# Tic-Tac-Toe Game 🎮

Classic Tic-Tac-Toe game built with React. Features move history functionality that allows time travel to any point in the game.

![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## 📋 Table of Contents

- [Features](#features)
- [Demo](#demo)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Components](#components)
- [Architecture](#architecture)
- [Winner Detection Algorithm](#winner-detection-algorithm)
- [Known Bugs](#known-bugs)
- [Future Improvements](#future-improvements)
- [Technologies](#technologies)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

✅ **Complete Tic-Tac-Toe game** - Two players (X and O)  
✅ **Winner detection** - Automatically checks all 8 winning combinations  
✅ **Move history** - Saves all game states  
✅ **Time travel** - Jump back to any previous move  
✅ **Intuitive interface** - Clean and easy-to-use design  
✅ **Responsive** - Works on desktop and mobile  
✅ **No external dependencies** - Pure React only  

## 🎬 Demo

```
[X] [O] [ ]
[ ] [X] [ ]
[ ] [ ] [O]

Next player: X

History:
• Go to game start
• Go to move #1
• Go to move #2
• Go to move #3
```

## 🚀 Installation

### Prerequisites

- Node.js 14+ 
- npm or yarn

### Installation Steps

```bash
# Clone the repository
git clone https://github.com/your-username/tic-tac-toe.git

# Navigate to directory
cd tic-tac-toe

# Install dependencies
npm install

# Start development server
npm run dev
```

The game will be available at `http://localhost:5173`

## 💻 Usage

### How to Play

1. **Make a move**: Click on any empty square
2. **Player turns**: X and O alternate automatically
3. **Win**: Get 3 identical symbols in a row (horizontal, vertical, or diagonal)
4. **Time travel**: Click any history button to return to that state

### Keyboard Shortcuts (Future)

| Key | Action |
|-----|--------|
| `R` | Restart game |
| `←` | Previous move |
| `→` | Next move |

## 📁 Project Structure

```
tic-tac-toe/
├── public/
├── src/
│   ├── components/
│   │   ├── Square.jsx          # Individual square component
│   │   └── Board.jsx            # 3x3 board component
│   ├── App.jsx                  # Main component (game logic)
│   ├── App.css                  # Game styles
│   └── main.jsx                 # Entry point
├── package.json
└── README.md
```

## 🧩 Components

### 1. App.jsx (Main Component)

**Responsibilities:**
- Global game state management
- History of all moves
- Navigation between game states
- Rendering board and move list

**States:**
```javascript
const [history, setHistory] = useState([Array(9).fill(null)]);
const [currentMove, setCurrentMove] = useState(0);
```

**Props passed to Board:**
| Prop | Type | Description |
|------|------|-------------|
| `xIsNext` | `boolean` | Indicates if next turn is X |
| `squares` | `Array<string\|null>` | Current board state |
| `onPlay` | `Function` | Callback to handle moves |

---

### 2. Board.jsx (Board)

**Responsibilities:**
- Render 3x3 board
- Detect winners
- Handle square clicks
- Display game status

**Main functions:**
```javascript
handleClick(i)        // Handles square click
calculateWinner()     // Detects if there's a winner
```

**Props received:**
| Prop | Type | Description |
|------|------|-------------|
| `xIsNext` | `boolean` | Current turn |
| `squares` | `Array` | Board state |
| `onPlay` | `Function` | Callback for moves |

---

### 3. Square.jsx (Square)

**Responsibilities:**
- Render individual square
- Display "X", "O", or empty
- Handle click events

**Props received:**
| Prop | Type | Description |
|------|------|-------------|
| `value` | `string\|null` | Square content |
| `onSquareClick` | `Function` | Click handler |

**Component type:** Presentational (stateless)

## 🏗️ Architecture

### Data Flow (One-way Data Flow)

```
┌─────────────────────────────────────────┐
│              App (Parent)               │
│  - Manages history                      │
│  - Controls global state                │
│  - Calculates current turn              │
└──────────────┬──────────────────────────┘
               │ Props ↓
               │ (xIsNext, squares, onPlay)
               ↓
┌──────────────────────────────────────────┐
│           Board (Container)              │
│  - Renders 3x3 board                     │
│  - Detects winners                       │
│  - Handles clicks                        │
└──────────────┬───────────────────────────┘
               │ Props ↓
               │ (value, onSquareClick)
               ↓
┌──────────────────────────────────────────┐
│         Square (Presentational)          │
│  - Renders square                        │
│  - Delegates events                      │
└──────────────────────────────────────────┘
```

### Click Flow

```
1. User clicks on Square
   ↓
2. Square executes onSquareClick()
   ↓
3. Board.handleClick(i) processes the move
   ↓
4. Board calls onPlay(nextSquares)
   ↓
5. App.handlePlay() updates history
   ↓
6. App updates currentMove
   ↓
7. React re-renders components
   ↓
8. UI shows new state
```

## 🎯 Winner Detection Algorithm

### Board (Indices)

```
[0] [1] [2]
[3] [4] [5]
[6] [7] [8]
```

### Winning Combinations

```javascript
const lines = [
  [0, 1, 2], // Row 1
  [3, 4, 5], // Row 2
  [6, 7, 8], // Row 3
  [0, 3, 6], // Column 1
  [1, 4, 7], // Column 2
  [2, 5, 8], // Column 3
  [0, 4, 8], // Diagonal \
  [2, 4, 6], // Diagonal /
];
```

### Logic

```javascript
function calculateWinner(squares) {
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && 
        squares[a] === squares[b] && 
        squares[a] === squares[c]) {
      return squares[a]; // Returns "X" or "O"
    }
  }
  return null; // No winner
}
```

**Complexity:** O(1) - Always checks 8 lines

## 🐛 Known Bugs

### 1. Syntax Error in Board.jsx

**Location:** `Board.jsx` line ~6

**Current code (INCORRECT):**
```javascript
if (calculateWinner(squares || squares[i])) {
  return;
}
```

**Problem:**  
The `||` operator is misused. The expression `squares || squares[i]` always evaluates to `squares` (which always exists), so it never checks if the square is occupied.

**Solution:**
```javascript
if (calculateWinner(squares) || squares[i]) {
  return;
}
```

**Impact:**  
⚠️ Medium - Allows overwriting occupied squares

**Status:**  
🔴 Unresolved

---

### 2. No draw detection

**Description:**  
The game doesn't detect when the board is full without a winner.

**Suggested solution:**
```javascript
function isDraw(squares) {
  return squares.every(square => square !== null) && !calculateWinner(squares);
}

// In rendering:
if (winner) {
  status = "Winner: " + winner;
} else if (isDraw(squares)) {
  status = "Draw! No winner.";
} else {
  status = "Next player: " + (xIsNext ? "X" : "O");
}
```

**Status:**  
🟡 Pending improvement

---

### 3. Typo in title

**Location:** `App.jsx`

**Current code:**
```jsx
<h1>Tic-Tac-Toc</h1>
```

**Should be:**
```jsx
<h1>Tic-Tac-Toe</h1>
```

**Status:**  
🟢 Easy to fix

## 🚀 Future Improvements

### Short Term

- [ ] **Bug fixes** - Fix the `||` operator bug
- [ ] **Draw detection** - Show message when board is full
- [ ] **Disable occupied squares** - Prevent clicks on used squares
- [ ] **Highlight winning line** - Highlight the 3 winning squares
- [ ] **Animations** - Add smooth transitions

### Medium Term

- [ ] **AI mode** - Implement Minimax algorithm
- [ ] **Difficulty levels** - Easy, Medium, Hard
- [ ] **Statistics** - Win counter per player
- [ ] **Themes** - Dark mode / Light mode
- [ ] **Sounds** - Audio effects for moves and wins
- [ ] **Persistence** - Save game in localStorage

### Long Term

- [ ] **Online multiplayer** - WebSocket for online play
- [ ] **Larger boards** - 4x4, 5x5
- [ ] **Account system** - Login and user profiles
- [ ] **Global ranking** - Leaderboard
- [ ] **Tournaments** - Competition system
- [ ] **Live chat** - Communication between players

## 🛠️ Technologies

### Core

- **React** 18.3.1 - UI Library
- **Vite** 5.0+ - Build tool
- **JavaScript** ES6+ - Programming language

### Development

- **ESLint** - Code linter
- **Prettier** - Code formatter

### Hosting (Suggested)

- **Vercel** - Hosting and deployment
- **Netlify** - Hosting alternative
- **GitHub Pages** - Free hosting

## 📊 Project Statistics

| Metric | Value |
|--------|-------|
| Components | 3 |
| Lines of code | ~150 |
| Functions | 5 |
| States | 2 |
| Dependencies | 0 (React only) |

## 🧪 Testing (Future)

### Commands

```bash
# Run tests
npm test

# Test with coverage
npm run test:coverage

# Test in watch mode
npm run test:watch
```

### Suggested Test Cases

- ✅ Initial empty board rendering
- ✅ Alternating X and O placement
- ✅ Horizontal win detection
- ✅ Vertical win detection
- ✅ Diagonal win detection
- ✅ Preventing square overwrite
- ✅ History functionality
- ✅ Time travel

## 🤝 Contributing

Contributions are welcome! To contribute:

1. **Fork** the project
2. **Create a branch** for your feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add: Draw detection'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

### Style Guide

- Use descriptive names for variables and functions
- Comment complex code
- Follow React conventions
- Write tests for new features
- Keep components small and focused

## 📚 Learning Resources

- [Official React Tutorial - Tic-Tac-Toe](https://react.dev/learn/tutorial-tic-tac-toe)
- [React Hooks](https://react.dev/reference/react/hooks)
- [Thinking in React](https://react.dev/learn/thinking-in-react)
- [Minimax Algorithm](https://www.geeksforgeeks.org/minimax-algorithm-in-game-theory-set-1-introduction/)

## 📄 License

MIT License

Copyright (c) 2024 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## 👤 Author

**Juan David Santamaría**

- GitHub: [@juanda404] https://github.com/juanda404
- LinkedIn: [/in/juan-david-santamaria/] https://www.linkedin.com/in/juan-david-santamaria/
- Portfolio: https://jdsantamaria.netlify.app/
- Email: juandavidsantamariag@gmail.com

## 🙏 Acknowledgments

- Inspired by the [official React tutorial](https://react.dev/learn/tutorial-tic-tac-toe)
- React community for their excellent documentation
- All project contributors

## 📞 Support

Have questions or issues?

- 📧 **Email**: your-email@example.com
- 💬 **Issues**: [GitHub Issues](https://github.com/your-username/tic-tac-toe/issues)
- 💡 **Discussions**: [GitHub Discussions](https://github.com/your-username/tic-tac-toe/discussions)

---

⭐ **If you liked this project, give it a star on GitHub!**

🎮 **Enjoy playing Tic-Tac-Toe!**