$(document).ready(function () {

    const boardSize = 20;
    let snake = [{ x: 10, y: 10 }];
    let direction = "right";
    let food = {};
    let score = 0;
    let speed = 200;
    let gameInterval;

    function createBoard() {
        $("#game-board").empty();
        for (let i = 0; i < boardSize * boardSize; i++) {
            $("#game-board").append('<div class="cell"></div>');
        }
    }

    function draw() {
        $(".cell").removeClass("snake food");

        snake.forEach(segment => {
            getCell(segment.x, segment.y).addClass("snake");
        });

        getCell(food.x, food.y).addClass("food");
    }

    function getCell(x, y) {
        return $(".cell").eq(y * boardSize + x);
    }

    function moveSnake() {
        let head = { ...snake[0] };

        if (direction === "right") head.x++;
        if (direction === "left") head.x--;
        if (direction === "up") head.y--;
        if (direction === "down") head.y++;

        // Wall collision
        if (head.x < 0 || head.x >= boardSize || head.y < 0 || head.y >= boardSize) {
            gameOver();
            return;
        }

        // Self collision
        if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            gameOver();
            return;
        }

        snake.unshift(head);

        // Food collision
        if (head.x === food.x && head.y === food.y) {
            score++;
            $("#score").text(score);
            generateFood();
            increaseSpeed();
        } else {
            snake.pop();
        }

        draw();
    }

    function generateFood() {
        food = {
            x: Math.floor(Math.random() * boardSize),
            y: Math.floor(Math.random() * boardSize)
        };
    }

    function increaseSpeed() {
        clearInterval(gameInterval);
        speed = Math.max(50, speed - 10);
        gameInterval = setInterval(moveSnake, speed);
    }

    function gameOver() {
        clearInterval(gameInterval);
        alert("Game Over! Your Score: " + score);
    }

    function startGame() {
        snake = [{ x: 10, y: 10 }];
        direction = "right";
        score = 0;
        speed = 200;
        $("#score").text(score);
        generateFood();
        clearInterval(gameInterval);
        gameInterval = setInterval(moveSnake, speed);
    }

    $(document).keydown(function (e) {
        if (e.key === "ArrowUp" && direction !== "down") direction = "up";
        if (e.key === "ArrowDown" && direction !== "up") direction = "down";
        if (e.key === "ArrowLeft" && direction !== "right") direction = "left";
        if (e.key === "ArrowRight" && direction !== "left") direction = "right";
    });

    $("#restart").click(function () {
        startGame();
    });

    createBoard();
    startGame();

});
