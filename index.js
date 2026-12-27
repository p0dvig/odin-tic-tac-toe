console.log("script loaded...");

function createGameBoard() {
    let gameBoardArr = [
        "-","-","-",
        "-","-","-",
        "-","-","-"
    ];

    let updateBoard = (pos, val) => {
        val = val.toLowerCase()
        if (val !== "x" && val !== "o") return false;
        // TODO: check if pos is number first
        if (pos < 1 || pos > 9) return false;

        gameBoardArr[pos-1] = val;
        return true;
    }

    let resetBoard = () => {
        gameBoardArr.fill("-");
    }

    return { 
        gameBoardArr,
        updateBoard,
        resetBoard
    };
}

function createPlayer(playerType) {
    playerType = playerType.toLowerCase();
    let name = "";

    if (playerType === "human") {
        name = "human";
    } else if (playerType === "computer") {
        name = "computer";
    } else {
        return false;
    }

    return {
        name
    };
}

function createGame() {
    return {  };
}

const gameBoard = createGameBoard();

const human = createPlayer("human");
const computer = createPlayer("computer");
const GAME = createGame();


// debugging
console.log(gameBoard);

console.log(GAME);
console.log(human.name);
console.log(computer.name);