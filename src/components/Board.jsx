import Square from "./Square.jsx";

/**
 * Componente Board - Tablero de Tic-Tac-Toe
 * 
 * @component
 * @description Renderiza el tablero de 3x3 y gestiona la lógica del juego,
 * incluyendo detección de ganadores y manejo de clicks en las casillas.
 * 
 * @param {Object} props - Propiedades del componente
 * @param {boolean} props.xIsNext - Indica si el siguiente turno es de X (true) o de O (false)
 * @param {Array<string|null>} props.squares - Array de 9 elementos que representa el estado del tablero
 * @param {Function} props.onPlay - Callback que se ejecuta cuando se realiza una jugada
 * 
 * @example
 * <Board 
 *   xIsNext={true} 
 *   squares={[null, "X", "O", null, null, null, null, null, null]}
 *   onPlay={(nextSquares) => console.log(nextSquares)}
 * />
 */
function Board({ xIsNext, squares, onPlay }) {
  
  // ==========================================
  // FUNCIÓN DE MANEJO DE CLICKS
  // ==========================================

  /**
   * Maneja el click en una casilla del tablero
   * 
   * @function
   * @param {number} i - Índice de la casilla clickeada (0-8)
   * @description
   * 1. Verifica si ya hay un ganador o si la casilla está ocupada
   * 2. Si no, crea una copia del tablero
   * 3. Coloca X u O según el turno
   * 4. Llama a onPlay para actualizar el estado en el componente padre
   * 
   * @example
   * handleClick(0) // Click en la primera casilla (esquina superior izquierda)
   * handleClick(4) // Click en la casilla central
   */
  function handleClick(i) {
    // Si ya hay un ganador O la casilla está ocupada, no hace nada
 
    if (calculateWinner(squares || squares[i])) {
      return;
    }
    
    // Crea una copia del array de casillas (inmutabilidad)
    const nextSquares = squares.slice();
    
    // Coloca X u O según el turno actual
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    
    // Notifica al componente padre del nuevo estado
    onPlay(nextSquares);
  }

  // ==========================================
  // FUNCIÓN DE DETECCIÓN DE GANADOR
  // ==========================================

  /**
   * Calcula si hay un ganador en el tablero
   * 
   * @function
   * @param {Array<string|null>} squares - Estado actual del tablero
   * @returns {string|null} - Retorna "X" o "O" si hay ganador, null si no hay
   * 
   * @description
   * Verifica todas las combinaciones ganadoras posibles:
   * - 3 filas horizontales
   * - 3 columnas verticales
   * - 2 diagonales
   * 
   * @example
   * calculateWinner(["X", "X", "X", null, null, null, null, null, null]) // returns "X"
   * calculateWinner([null, null, null, null, null, null, null, null, null]) // returns null
   */
  function calculateWinner(squares) {
    /**
     * Todas las combinaciones ganadoras posibles
     * @type {Array<Array<number>>}
     * @description Cada sub-array representa índices que forman una línea ganadora
     * 
     * Distribución visual del tablero:
     * [0, 1, 2]
     * [3, 4, 5]
     * [6, 7, 8]
     */
    const lines = [
      [0, 1, 2], // Fila superior
      [3, 4, 5], // Fila central
      [6, 7, 8], // Fila inferior
      [0, 3, 6], // Columna izquierda
      [1, 4, 7], // Columna central
      [2, 5, 8], // Columna derecha
      [0, 4, 8], // Diagonal principal (\)
      [2, 4, 6], // Diagonal secundaria (/)
    ];
    
    // Itera sobre cada posible línea ganadora
    for (let i = 0; i < lines.length; i++) {
      // Desestructura los índices de la línea actual
      const [a, b, c] = lines[i];
      
      // Verifica si:
      // 1. La primera casilla tiene un valor (no es null)
      // 2. Las tres casillas tienen el mismo valor
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        // Retorna el ganador ("X" o "O")
        return squares[a];
      }
    }
    
    // No hay ganador
    return null;
  }

  // ==========================================
  // DETERMINACIÓN DEL ESTADO DEL JUEGO
  // ==========================================

  /**
   * Ganador actual del juego
   * @type {string|null}
   * @description "X", "O" o null si no hay ganador
   */
  const winner = calculateWinner(squares);
  
  /**
   * Mensaje de estado del juego
   * @type {string}
   * @description Muestra quién ganó o de quién es el siguiente turno
   */
  let status;
  if (winner) {
    // Si hay ganador, muestra mensaje de victoria
    status = "Winner: " + winner;
  } else {
    // Si no hay ganador, muestra de quién es el turno
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  // ==========================================
  // RENDERIZADO DEL TABLERO
  // ==========================================

  return (
    <>
      {/* Mensaje de estado (ganador o turno actual) */}
      <div className="status">{status}</div>
      
      {/* Fila 1 del tablero (casillas 0, 1, 2) */}
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      
      {/* Fila 2 del tablero (casillas 3, 4, 5) */}
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      
      {/* Fila 3 del tablero (casillas 6, 7, 8) */}
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

export default Board;
