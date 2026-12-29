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
        playerSign,
        name: `Player ${playerSign.toUpperCase()}`
    };
}

const DISPLAY_CONTROLLER = (function createDisplayController() {
    const boardContainer = document.querySelector("#board");
    const statusText = document.querySelector("#status");
    const controlButton = document.querySelector("#game-control");
    const resultDisplay = document.querySelector("#result");
    const playerXInput = document.querySelector("#player-x-name");
    const playerOInput = document.querySelector("#player-o-name");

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

    let getPlayerNames = () => [
        playerXInput.value.trim() || "Player X",
        playerOInput.value.trim() || "Player O"
    ];

    let setControlLabel = (label) => {
        controlButton.textContent = label;
    };

    let onControlClick = (handler) => {
        controlButton.addEventListener("click", handler);
    };

    let showResult = (message) => {
        resultDisplay.textContent = message;
        resultDisplay.hidden = false;
    };

    let hideResult = () => {
        resultDisplay.hidden = true;
        resultDisplay.textContent = "";
    };

    let setBoardActive = (active) => {
        boardContainer.classList.toggle("is-inactive", !active);
        boardContainer.setAttribute("aria-disabled", String(!active));
    };

    return {
        renderBoard,
        setStatus,
        onCellClick,
        getPlayerNames,
        setControlLabel,
        onControlClick,
        showResult,
        hideResult,
        setBoardActive
    };
})();

const GAME = (function createGame() {
    const players = [
        createPlayer("human", "x"),
        createPlayer("human", "o")
    ];

    let currentPlayerIndex = 0;
    let gameOver = false;
    let gameActive = false;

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
        const player = players[currentPlayerIndex];
        const sign = player.playerSign.toUpperCase();
        DISPLAY_CONTROLLER.setStatus(`${player.name} (${sign}) to move`);
    };

    let handleCellClick = (pos) => {
        if (!gameActive || gameOver) return;

        const player = players[currentPlayerIndex];

        if (!playRound(pos, player)) {
            const sign = player.playerSign.toUpperCase();
            DISPLAY_CONTROLLER.setStatus(
                `Spot already taken — ${player.name} (${sign}) to move`
            );
            return;
        }

        DISPLAY_CONTROLLER.renderBoard(GAMEBOARD.state);

        if (checkWin(GAMEBOARD.state, player.playerSign)) {
            gameActive = false;
            gameOver = true;
            DISPLAY_CONTROLLER.setStatus("Game over");
            DISPLAY_CONTROLLER.showResult(`${player.name} wins!`);
            DISPLAY_CONTROLLER.setBoardActive(false);
            return;
        }

        if (GAMEBOARD.isFull()) {
            gameActive = false;
            gameOver = true;
            DISPLAY_CONTROLLER.setStatus("Game over");
            DISPLAY_CONTROLLER.showResult("It's a draw!");
            DISPLAY_CONTROLLER.setBoardActive(false);
            return;
        }

        currentPlayerIndex = 1 - currentPlayerIndex;
        updateStatus();
    };

    let startGame = () => {
        const [xName, oName] = DISPLAY_CONTROLLER.getPlayerNames();
        players[0].name = xName;
        players[1].name = oName;

        GAMEBOARD.resetBoard();
        currentPlayerIndex = 0;
        gameActive = true;
        gameOver = false;
        DISPLAY_CONTROLLER.hideResult();
        DISPLAY_CONTROLLER.setBoardActive(true);
        DISPLAY_CONTROLLER.setControlLabel("Restart Game");
        DISPLAY_CONTROLLER.renderBoard(GAMEBOARD.state);
        updateStatus();
    };

    let prepareSetup = () => {
        GAMEBOARD.resetBoard();
        currentPlayerIndex = 0;
        gameActive = false;
        gameOver = false;
        DISPLAY_CONTROLLER.hideResult();
        DISPLAY_CONTROLLER.setBoardActive(false);
        DISPLAY_CONTROLLER.setControlLabel("Start Game");
        DISPLAY_CONTROLLER.renderBoard(GAMEBOARD.state);
        DISPLAY_CONTROLLER.setStatus("Enter names and start the game");
    };

    let init = () => {
        DISPLAY_CONTROLLER.onCellClick(handleCellClick);
        DISPLAY_CONTROLLER.onControlClick(startGame);
        prepareSetup();
    };

    init();

    return {
        playRound,
        checkWin,
        startGame
    };
})();
