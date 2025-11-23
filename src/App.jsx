import "./App.css";
import Square from "./components/Square.jsx";
import Board from "./components/Board.jsx";
import { useState } from "react";

/**
 * Componente Principal de Tic-Tac-Toe
 * 
 * @component
 * @description Componente padre que gestiona el estado global del juego,
 * incluyendo el historial de movimientos y la navegación entre estados del juego.
 * 
 * @example
 * return (
 *   <App />
 * )
 */
function App() {
  // ==========================================
  // ESTADOS DEL JUEGO
  // ==========================================

  /**
   * Historial de todos los estados del tablero
   * @type {Array<Array<string|null>>}
   * @description Array de arrays. Cada elemento representa un estado del tablero (9 casillas).
   * Ejemplo: [
   *   [null, null, null, null, null, null, null, null, null], // Estado inicial
   *   ["X", null, null, null, null, null, null, null, null],  // Después del primer movimiento
   *   ["X", "O", null, null, null, null, null, null, null]    // Después del segundo movimiento
   * ]
   */
  const [history, setHistory] = useState([Array(9).fill(null)]);

  /**
   * Índice del movimiento actual en el historial
   * @type {number}
   * @description Indica qué estado del historial se está mostrando actualmente.
   * 0 = inicio del juego, history.length - 1 = último movimiento
   */
  const [currentMove, setCurrentMove] = useState(0);

  // ==========================================
  // VARIABLES DERIVADAS DEL ESTADO
  // ==========================================

  /**
   * Determina si el siguiente turno es de X
   * @type {boolean}
   * @description true = turno de X, false = turno de O
   * Se calcula usando módulo: movimientos pares son X, impares son O
   */
  const xIsNext = currentMove % 2 === 0;

  /**
   * Estado actual del tablero
   * @type {Array<string|null>}
   * @description Array de 9 elementos que representa las casillas del tablero actual
   */
  const currentSquares = history[currentMove];

  // ==========================================
  // FUNCIONES DE GESTIÓN DEL JUEGO
  // ==========================================

  /**
   * Maneja una jugada (cuando se hace click en una casilla)
   * 
   * @function
   * @param {Array<string|null>} nextSquares - Nuevo estado del tablero después de la jugada
   * @description
   * 1. Crea un nuevo historial cortando desde el movimiento actual
   *    (elimina futuros movimientos si volvimos atrás en el tiempo)
   * 2. Añade el nuevo estado al historial
   * 3. Actualiza el movimiento actual al último del historial
   * 
   * @example
   * // Si estamos en el movimiento 2 de 5, y hacemos una nueva jugada:
   * // history = [estado0, estado1, estado2, estado3, estado4]
   * // Después de handlePlay:
   * // history = [estado0, estado1, estado2, nuevoEstado]
   */
  function handlePlay(nextSquares) {
    // Corta el historial hasta el movimiento actual + añade el nuevo estado
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    // Mueve el cursor al último elemento del nuevo historial
    setCurrentMove(nextHistory.length - 1);
  }

  /**
   * Salta a un movimiento específico del historial
   * 
   * @function
   * @param {number} nextMove - Índice del movimiento al que saltar (0 = inicio)
   * @description Permite viajar en el tiempo del juego, mostrando cualquier
   * estado anterior sin modificar el historial
   * 
   * @example
   * jumpTo(0) // Vuelve al inicio del juego
   * jumpTo(3) // Salta al tercer movimiento
   */
  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  // ==========================================
  // GENERACIÓN DE LA LISTA DE MOVIMIENTOS
  // ==========================================

  /**
   * Lista de botones para navegar por el historial
   * @type {Array<JSX.Element>}
   * @description Mapea el historial para crear un botón por cada movimiento
   */
  const moves = history.map((squares, move) => {
    // Variable para el texto del botón
    let description;
    
    // Si no es el movimiento 0 (inicio), muestra el número de movimiento
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      // Si es el movimiento 0, muestra mensaje de inicio
      description = "Go to game start";
    }
    
    // Retorna un elemento de lista con botón
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  // ==========================================
  // RENDERIZADO
  // ==========================================

  return (
    <div className="game">
      {/* Título del juego */}
      <h1>Tic-Tac-Toe</h1>
      
      <div className="game-board">
        {/* Sección del tablero de juego */}
        <div>
          <Board
            xIsNext={xIsNext}              // Indica de quién es el turno
            squares={currentSquares}       // Estado actual del tablero
            onPlay={handlePlay}            // Callback cuando se hace una jugada
          />
        </div>
        
        {/* Sección del historial de movimientos */}
        <div>
          <ol>{moves}</ol>
        </div>
      </div>
    </div>
  );
}

export default App;