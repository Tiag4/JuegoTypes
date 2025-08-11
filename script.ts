let randomNumber: number = Math.floor(Math.random() * 100) + 1;

const guesses = document.querySelector(".guesses") as HTMLParagraphElement | null;
const lastResult = document.querySelector(".lastResult") as HTMLParagraphElement | null;
const lowOrHi = document.querySelector(".lowOrHi") as HTMLParagraphElement | null;

const guessSubmit = document.querySelector(".guessSubmit") as HTMLButtonElement | null;
const guessField = document.querySelector(".guessField") as HTMLInputElement | null;

let guessCount: number = 1;
let resetButton: HTMLButtonElement | null = null;

function checkGuess(): void {
    if (!guesses || !lastResult || !lowOrHi || !guessField) return;

    const userGuess: number = Number(guessField.value);

    if (guessCount === 1) {
        guesses.textContent = "Intentos anteriores: ";
    }
    guesses.textContent += userGuess + " ";

    if (userGuess === randomNumber) {
        lastResult.textContent = "¡Felicidades! ¡Lo adivinaste!";
        lastResult.style.backgroundColor = "green";
        lowOrHi.textContent = "";
        setGameOver();
    } else if (guessCount === 10) {
        lastResult.textContent = "¡¡¡Fin del juego!!!";
        setGameOver();
    } else {
        lastResult.textContent = "Incorrecto!";
        lastResult.style.backgroundColor = "red";
        lowOrHi.textContent = userGuess < randomNumber
            ? "¡El número es más alto!"
            : "¡El número es más bajo!";
    }

    guessCount++;
    guessField.value = "";
    guessField.focus();
}

if (guessSubmit) {
    guessSubmit.addEventListener("click", checkGuess);
}

function setGameOver(): void {
    if (!guessField || !guessSubmit) return;

    guessField.disabled = true;
    guessSubmit.disabled = true;
    resetButton = document.createElement("button");
    resetButton.textContent = "Iniciar nuevo juego";
    document.body.appendChild(resetButton);
    resetButton.addEventListener("click", resetGame);
}

function resetGame(): void {
    if (!guesses || !lastResult || !lowOrHi || !guessField || !guessSubmit) return;

    guessCount = 1;

    const resetParas = document.querySelectorAll(".resultParas p");
    resetParas.forEach(p => p.textContent = "");

    resetButton?.remove();

    guessField.disabled = false;
    guessSubmit.disabled = false;
    guessField.value = "";
    guessField.focus();

    lastResult.style.backgroundColor = "white";
    randomNumber = Math.floor(Math.random() * 100) + 1;
}
