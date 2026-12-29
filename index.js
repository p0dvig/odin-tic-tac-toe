console.log("script loaded...");

const GAMEBOARD = function createGameBoard() {
    let state = [
        "-","-","-",
        "-","-","-",
        "-","-","-"
    ];

    let updateBoard = (pos, val) => {
        val = val.toLowerCase()
        if (val !== "x" && val !== "o") return false;
        if (!Number.isInteger(pos) || pos < 1 || pos > 9) return false;

        state[pos-1] = val;
        return true;
    };

    let resetBoard = () => {
        state.fill("-");
    };

    return { 
        state,
        updateBoard,
        resetBoard
    };
}();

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
    };

    if (playerSign !== "x" && playerSign !== "o") return false;

    return {
        type,
        playerSign
    };
}

const GAME = function createGame() {
    let playRound = (player) => {
        if (!GAMEBOARD.updateBoard(player.playerSign)) return false;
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

    return {
        playRound,
        checkWin
    };
}();

