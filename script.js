let messageIndex = 0;
const messages = [
    "Are you sure?💔",
    "Really sure?",
    "Think again!",
    "Please?",
    "Don't break my heart!",
    "Last chance..."
];
function handleNoClick() {
    const noButton = document.querySelector(".no-button");

    const randomX = Math.floor(Math.random() * 300) - 150;
    const randomY = Math.floor(Math.random() * 300) - 150;

    noButton.style.position = "relative";
    noButton.style.left = randomX + "px";
    noButton.style.top =randomY + "px";

    noButton.innerText = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messageIndex.length;
}
function handleYesClick() {
    window.location.href = "yes.html";
}