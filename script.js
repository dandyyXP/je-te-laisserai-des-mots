const lyrics = [
    "Je te laisserai des mots",
    "En-dessous de ta porte",
    "En-dessous de les murs qui chantent",
    "Tout près de la place où tes pieds passent",
    "Cachés dans les trous de ton divan",
    "Et quand tu es seule pendant un instant",
    "Ramasse-moi",
    "Quand tu voudras",
    "Embrasse-moi",
];

let index = 0;

const messagesDiv =
document.getElementById("messages");
const button =
document.getElementById("nextBtn");

button.addEventListener("click", () => {
    if (index < lyrics.length) {
        const msg =
document.createElement("div");
        msg.classList.add("message", "user");
        msg.textContent = lyrics[index];

        messagesDiv.appendChild(msg);
        messagesDiv.scrollTop =
messagesDiv.scrollHeight;
       index++;
    } else {
        button.textContent = "eu amo você";
        button.disabled = true;
    }
});