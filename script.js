let value = ["🥰","🍕","🍗","🍰","✨","🍓","🗝️","🌻","✈️","🍒"];

let Fullvalue = [...value,...value,...value,...value];
Fullvalue.sort(() => Math.random() - 0.5);
console.log(Fullvalue);

let mainBottom = document.querySelector("#main-bottom");
let score = document.querySelector("#score");

Fullvalue.forEach((elem) => {
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML += `
            <div class="inner-card">
                <div class="front-face"></div>
                <div class="back-face">${elem}</div>
            </div>
    `;
    card.addEventListener("click", (e) => handleflip(card, elem));
    mainBottom.appendChild(card);
})

let Flipcard = [];
let matchCount = 0;

let handleflip =(card, value) => {
   card.classList.add("flipped");

    Flipcard.push({card, value});
    console.log(Flipcard)

    if (Flipcard.length === 2) {
       let [firstCard, secondCard] = Flipcard;
       if (firstCard.value === secondCard.value) {
        setTimeout(() => {
            firstCard.card.style.visibility = "hidden";
            secondCard.card.style.visibility = "hidden";
            Flipcard = [];
            matchCount += 2;
            score.textContent = matchCount;
            if (Fullvalue.length === matchCount) {
                alert('Game Over');
                window.location.reload();
            }
        },500)
       } else {
        setTimeout(() => {
            firstCard.card.classList.remove("flipped");
            secondCard.card.classList.remove("flipped");
            Flipcard = [];
        }, 500)
       }
    }
}