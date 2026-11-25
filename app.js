// constants 

const button = document.querySelector(".play-button");

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const words = [
    // Easy words
    "cat", "dog", "sun", "car", "hat",
    "pen", "cup", "bus", "box", "egg",
    "fish", "bird", "book", "door", "milk",
    "tree", "cake", "ball", "shoe", "star",
    "moon", "rain", "snow", "fire", "frog",
    "duck", "lion", "bear", "boat", "king",
    "apple", "tiger", "house", "pizza", "chair",
    "beach", "water", "music", "horse", "bread",
    "table", "grape", "lemon", "mouse", "clock",
    "phone", "shirt", "plant", "train", "cloud",

    // Medium words
    "banana", "orange", "pencil", "school", "garden",
    "flower", "monkey", "rabbit", "summer", "winter",
    "doctor", "soccer", "camera", "guitar", "planet",
    "rocket", "window", "jungle", "castle", "island",
    "bottle", "cookie", "cheese", "coffee", "basket",
    "family", "friend", "purple", "yellow", "silver",
    "teacher", "kitchen", "chicken", "picture", "bedroom",
    "rainbow", "football", "computer", "elephant", "sandwich",
    "birthday", "umbrella", "mountain", "keyboard", "hospital",
    "dolphin", "penguin", "popcorn", "pancake", "airplane"
];

const maxWrongGuesses = 6;


// Game variable 

let chosenWord;
let guessedLetters = [];
let wrongGuesses = 0;
let isGameOver = false;


 //HTML Element 

const homeScreen = document.querySelector("#home-screen");
const gameScreen = document.querySelector("#game-screen");
const lettersContainer = document.querySelector("#letters");
const wordDisplay = document.querySelector("#word");
const message = document.querySelector("#message");
const attempts = document.querySelector("#attempts");
const restartButton = document.querySelector("#restart-button");


// Body part element

const bodyParts = [

    document.querySelector("#Head"),
     document.querySelector("#body"),
    document.querySelector("#right-hand"),
    document.querySelector("#left-hand"),
    document.querySelector("#right-leg"),
    document.querySelector("#left-leg")
];

button.addEventListener("click", function() { // addEvenListener waits for specific action to happen 
    homeScreen.classList.add("hidden"); // ClassList will allow to access and modify the css classes of html element 
    gameScreen.classList.remove("hidden");

    startGame(); //check with this code 
});

restartButton.addEventListener("click", () => {
    startGame();
});


// start the game function 

function startGame() {
    console.log("Game Started");

    guessedLetters = []; // to clear all the guessed letters previously 
    wrongGuesses = 0; // reset the number of wrong guesses 
    isGameOver = false; // check the game is active and other player can play 
    randomizeWord();
    message.textContent = "Guess the word";
    attempts.textContent = `Wrong guesses: 0 / ${maxWrongGuesses}`;
    restartButton.classList.add("hidden");

    // Hide all Hangman body parts
    bodyParts.forEach((part) => {
        part.style.display = "none";
    });

    render();
    createLetter();
}
// to get random words 
function randomizeWord() {
    chosenWord = words[Math.floor(Math.random() * words.length)];
} 


// display hidden word 


function render() {
    let displayWord = ""; // <-- to store the final result 

    for (let i = 0; i < chosenWord.length; i++) {
    if (guessedLetters.includes(chosenWord[i])) { // will check if the letter exist in the guessedLetter or no 
        displayWord += chosenWord[i].toUpperCase() + " "; // if guessed letter correct it will add it and make it uppercase 
        } else {
                displayWord += "_ ";    } // wrong guuesse will add underscore
 }
        wordDisplay.textContent = displayWord.trim();
}
            // function to create buttons for the letters 

function createLetter() { // the purpose of it is to create 26 clickable alphabet button 
    lettersContainer.innerHTML = ""; // removes everything inside the element 

    for (let letter of alphabet) { // <-- it will go through every character in the alphabet variable

        const letterButton = document.createElement("button"); // <-- will allow to create new HTML element like button 

        letterButton.textContent = letter;

        letterButton.addEventListener("click", () => { // this will excute the function when ever th player click on particular letter button 
                                                       // every letter will have it's own event listener 

            if (isGameOver) { // <-- if it's false the game still running otherwise the player lost or won 
                return;
            }
            checkLetter(letter);
            letterButton.disabled = true; // <-- cannot select the same letter again 
        });
        lettersContainer.appendChild(letterButton); // the button will be added in the website 
    }
}
// it will check all the alphabet letter

function checkLetter(letter) { // letter is parameter that recieve by the player

    letter = letter.toLowerCase();

    // Prevent repeated guesses 
    if (isGameOver || guessedLetters.includes(letter)) {
        return; 
    } 

    guessedLetters.push(letter); // will add new element to the end of an array whenv the player click on the letter

    if (!chosenWord.includes(letter)) { // this will check if the guess is wrong

        wrongGuesses++;

        
        bodyParts[wrongGuesses - 1].style.display = "block"; // this will display the next body part 
    }
    render();
    attempts.textContent =`Wrong guesses: ${wrongGuesses} / ${maxWrongGuesses}`; // will update the attempt counter

    checkGameStatus(); // function will check whether the player win or loses 
}
function checkGameStatus() {

    let hasWon = true;
    // Check if all letters have been guessed
    for (let letter of chosenWord) { // it will go through every letter inside the chosen word

        if (!guessedLetters.includes(letter)) { // it will check if the letter exist in the array or not 
            hasWon = false;
              break;
            }
    }
    // Player wins
    if (hasWon === true) {
        isGameOver = true;
        message.textContent = "Congratulations! You Won!";
        endGame(); 
        return;
    }

    // Player loses
    if (wrongGuesses >= maxWrongGuesses) {
        isGameOver = true;
        message.textContent =
            `Game Over! The word was ${chosenWord.toUpperCase()}`;
        endGame();
    }
}
function endGame() {

    // Disable all alphabet buttons
    const letterButtons =
        lettersContainer.querySelectorAll("button");

    letterButtons.forEach((letterButton) => {
        letterButton.disabled = true;
    });

    // Show restart button
    restartButton.classList.remove("hidden");
}