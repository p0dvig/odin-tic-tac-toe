const GAMEBOARD = (function createGameBoard() {
    let state = [
        "-","-","-",
        "-","-","-",
        "-","-","-"
    ];

    let updateBoard = (pos, val) => {
        val = val.toLowerCase();
        if (val !== "x" && val !== "o") return false;
        if (!Number.isInteger(pos) || pos < 1 || pos > 9) return false;

        state[pos - 1] = val;
        return true;
    };

    let resetBoard = () => {
        state.fill("-");
    };

    let isCellEmpty = (pos) => state[pos - 1] === "-";

    let isFull = () => state.every(cell => cell !== "-");

    return {
        state,
        updateBoard,
        resetBoard,
        isCellEmpty,
        isFull
    };
})();

function createPlayer(playerType, playerSign) {
    playerType = playerType.toLowerCase();
    playerSign = playerSign.toLowerCase();
    let type = "";

    if (playerType === "human") {
        type = "human";
    } else if (playerType === "computer") {
        type = "computer";
    } else {
        return false;
    }

    if (playerSign !== "x" && playerSign !== "o") return false;

    return {
        type,
        playerSign
    };
}

const DISPLAY_CONTROLLER = (function createDisplayController() {
    const boardContainer = document.querySelector("#board");
    const statusText = document.querySelector("#status");
    const resetButton = document.querySelector("#reset");

    let renderBoard = (gameState) => {
        boardContainer.replaceChildren();
        gameState.forEach((cell, index) => {
            const block = document.createElement("div");
            const mark = cell === "-" ? "" : cell;
            block.innerText = mark;
            block.className = mark ? `cell ${mark}` : "cell";
            block.dataset.pos = index + 1;
            boardContainer.appendChild(block);
        });
    };

    let setStatus = (message) => {
        statusText.textContent = message;
    };

    let onCellClick = (handler) => {
        boardContainer.addEventListener("click", (event) => {
            const cell = event.target.closest("[data-pos]");
            if (!cell) return;
            handler(Number(cell.dataset.pos));
        });
    };

    let onResetClick = (handler) => {
        resetButton.addEventListener("click", handler);
    };

    return {
        renderBoard,
        setStatus,
        onCellClick,
        onResetClick
    };
})();

const GAME = (function createGame() {
    const players = [
        createPlayer("human", "x"),
        createPlayer("human", "o")
    ];

    let currentPlayerIndex = 0;
    let gameOver = false;

    let playRound = (pos, player) => {
        if (!GAMEBOARD.isCellEmpty(pos)) return false;
        if (!GAMEBOARD.updateBoard(pos, player.playerSign)) return false;
        return true;
    };

    let checkWin = (state, sign) => {
        sign = sign.toLowerCase();

        // check rows
        if (state[0] === sign && state[1] === sign && state[2] === sign) return true;
        if (state[3] === sign && state[4] === sign && state[5] === sign) return true;
        if (state[6] === sign && state[7] === sign && state[8] === sign) return true;

        // check columns
        if (state[0] === sign && state[3] === sign && state[6] === sign) return true;
        if (state[1] === sign && state[4] === sign && state[7] === sign) return true;
        if (state[2] === sign && state[5] === sign && state[8] === sign) return true;

        // check diagonals
        if (state[0] === sign && state[4] === sign && state[8] === sign) return true;
        if (state[2] === sign && state[4] === sign && state[6] === sign) return true;

        // no win yet
        return false;
    };

    let updateStatus = () => {
        const sign = players[currentPlayerIndex].playerSign.toUpperCase();
        DISPLAY_CONTROLLER.setStatus(`Player ${sign} to move`);
    };

    let handleCellClick = (pos) => {
        if (gameOver) return;

        const player = players[currentPlayerIndex];

        if (!playRound(pos, player)) {
            const sign = player.playerSign.toUpperCase();
            DISPLAY_CONTROLLER.setStatus(`Spot already taken — Player ${sign} to move`);
            return;
        }

        DISPLAY_CONTROLLER.renderBoard(GAMEBOARD.state);

        if (checkWin(GAMEBOARD.state, player.playerSign)) {
            gameOver = true;
            DISPLAY_CONTROLLER.setStatus(`Player ${player.playerSign.toUpperCase()} wins!`);
            return;
        }

        if (GAMEBOARD.isFull()) {
            gameOver = true;
            DISPLAY_CONTROLLER.setStatus("It's a draw!");
            return;
        }

        currentPlayerIndex = 1 - currentPlayerIndex;
        updateStatus();
    };

    let resetGame = () => {
        GAMEBOARD.resetBoard();
        currentPlayerIndex = 0;
        gameOver = false;
        DISPLAY_CONTROLLER.renderBoard(GAMEBOARD.state);
        updateStatus();
    };

    let init = () => {
        DISPLAY_CONTROLLER.onCellClick(handleCellClick);
        DISPLAY_CONTROLLER.onResetClick(resetGame);
        resetGame();
    };

    init();

    return {
        playRound,
        checkWin,
        resetGame
    };
})();
