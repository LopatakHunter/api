const button = document.getElementById("btn");
const jokeDiv = document.getElementById("joke");

button.addEventListener("click", getJoke);

async function getJoke() {
    try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await response.json();

        jokeDiv.innerHTML = `
            <strong>${data.setup}</strong><br>
            ${data.punchline}
        `;
    } catch (error) {
        jokeDiv.innerText = "Chyba při načítání vtipu.";
    }
}
