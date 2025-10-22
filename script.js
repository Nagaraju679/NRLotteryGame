const pickNumberBtn = document.getElementById("pickNumberBtn");
const resultBtn = document.getElementById("result");

let lotterySheetContainer = document.getElementById("lotterysheetcontainer");

const tick = new Audio("tick.wav");
const win = new Audio("win.wav");

const gifts = [
  "₹100 Cash",
  "Toy Car",
  "Chacolate Box",
  "₹500 Cash",
  "Smartphone",
  "Book",
  "Headphones",
  "₹150 Cash",
  "Gift Vochuer",
  "Teddy Bear",
  "Laptop",
  "TV",
  "Movie Ticket",
  "Flight Ticket",
  "Perfume",
  "Carrom Board",
  "T-Shirt",
  "Bike",
  "Refridgerator",
  "Washing Machine"
];

function showFlowers() {
  const flowersContainer = document.querySelector('.flowers');
  for (let i = 0; i < 20; i++) { // number of flowers
    const flower = document.createElement('div');
    flower.classList.add('flower');
    flower.textContent = '🌸'; // you can change to 🌼 🌹 🌻
    flower.style.left = Math.random() * 100 + 'vw';
    flower.style.animationDuration = 3 + Math.random() * 2 + 's';
    flower.style.fontSize = 20 + Math.random() * 20 + 'px';
    flowersContainer.appendChild(flower);

    setTimeout(() => {
      flower.remove();
    }, 5000);
  }
}


pickNumberBtn.addEventListener("click", function () {
    for(let i = 1;i<= 20;i++) {
        document.getElementById(i).classList.remove("winningbox");
    }
    resultBtn.textContent = "Please Wait Buddy.............";
    
    
let secondsCount = 0;
    const interval = setInterval(() => {
        tick.play();
        const randomBox = Math.floor(Math.random() * 20) + 1;
        for(let i = 1;i<=20;i++) {
            if(i===randomBox) {
                document.getElementById(i).classList.add("highlightbox");
            } else {
                document.getElementById(i).classList.remove("highlightbox");
            }
        }
        secondsCount = secondsCount + 1;
        
        console.log(randomBox);
        
        
        if(secondsCount === 5) {
            let randomNum = Math.random() * 20;
            let drawnNum = Math.floor(randomNum+1); 
            const gift = gifts[drawnNum-1];
            resultBtn.textContent = `Congratulations You Got ${drawnNum}, You Win "${gift}"`;
            document.getElementById(randomBox).classList.remove("highlightbox") 
            document.getElementById(drawnNum).classList.add("winningbox");
            win.play();
            
            clearInterval(interval);
            showFlowers();
        }
    }, 1000);
});

pickNumberBtn.addEventListener("click", function() {
    pickNumberBtn.disabled = true;
    setTimeout(() => {
    pickNumberBtn.disabled = false;
    playBtn.style.opacity = "1"; // restore look
  }, 5000);
})

gifts.forEach(function (value,i) {
    
    let boxElement = `<div class="box" id="${i+1}">${i+1}. ${value}</div>`;
    lotterySheetContainer.insertAdjacentHTML("beforeend",boxElement);

})
