/* 
javascript.js
*/


// Enums
const Piece = Object.freeze({
    NONE: 0,
    X: 1,
    O: 2,
})


// Factories
function createGameCell() {
    let _piece = Piece.NONE;

    const getPiece = () => { return _piece; }
    const setPiece = (piece) => { _piece = piece; }

    return { getPiece, setPiece };
}

function createPlayer(name, piece) {
    let _name = name;
    let _piece = piece;

    const getName = () => { return _name };
    const getPiece = () => { return _piece };

    return { getName, getPiece };
}