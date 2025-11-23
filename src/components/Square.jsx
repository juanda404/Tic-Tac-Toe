/**
 * Componente Square - Casilla del Tablero de Tic-Tac-Toe
 * 
 * @component
 * @description Componente presentacional que renderiza una casilla individual
 * del tablero. Es un componente "tonto" (presentational component) que solo
 * se encarga de mostrar contenido y delegar eventos al componente padre.
 * 
 * @param {Object} props - Propiedades del componente
 * @param {string|null} props.value - Contenido de la casilla ("X", "O" o null si está vacía)
 * @param {Function} props.onSquareClick - Callback que se ejecuta cuando se hace click en la casilla
 * 
 * @example
 * // Casilla vacía
 * <Square value={null} onSquareClick={() => handleClick(0)} />
 * 
 * @example
 * // Casilla con X
 * <Square value="X" onSquareClick={() => handleClick(0)} />
 * 
 * @example
 * // Casilla con O
 * <Square value="O" onSquareClick={() => handleClick(0)} />
 */
function Square({ value, onSquareClick }) {
  // ==========================================
  // RENDERIZADO
  // ==========================================
  
  return (
    <button 
      className="square"      // Clase CSS para estilos de la casilla
      onClick={onSquareClick} // Evento de click delegado al componente padre
    >
      {value}                 {/* Muestra "X", "O" o nada (null) */}
    </button>
  );
}

export default Square;