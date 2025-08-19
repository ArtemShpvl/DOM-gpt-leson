"use strict";

/* task 1 */

const button = document.querySelector("#btn1");
button.addEventListener("click", () => {
  button.textContent = "Нажато!";
});

/* task 2 */

const text = document.querySelector("#p2");
text.addEventListener("click", () => {
  text.style.color = "red";
});

/* task 3 */

const elemList = document.getElementById("list3");
const addElem = document.querySelector("#add3");
addElem.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = `Элемент ${elemList.children.length + 1}`;
  elemList.appendChild(li);
});
const remElem = document.querySelector("#remove3");
remElem.addEventListener("click", () => {
  const last = elemList.lastElementChild;
  elemList.removeChild(last);
});

/* task 4 */

const input4 = document.querySelector("#input4");
const btn4 = document.querySelector("#btn4");
const list4 = document.querySelector("#list4");

btn4.addEventListener("click", () => {
  const text = input4.value;
  if (text.trim() === "") {
    return;
  }

  const li = document.createElement("li");
  li.textContent = text;
  list4.appendChild(li);
  input4.value = "";
});

input4.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    btn4.click();
  }
});

/* test 5  */

const img5 = document.querySelector("#img5");
img5.addEventListener("click", () => {
  if (img5.src.endsWith("/pics/test5/sonik_norm.jpg")) {
    img5.src = "/pics/test5/sonic_feet.jpg";
  } else {
    img5.src = "/pics/test5/sonik_norm.jpg";
  }
});

/* test 6  */

const text6 = document.querySelector("#text6");
const btn6 = document.querySelector("#btn6");

btn6.addEventListener("click", () => {
  if (btn6.textContent === "Скрыть текст") {
    text6.hidden = true;
    btn6.textContent = "Показать текст";
  } else {
    text6.hidden = false;
    btn6.textContent = "Скрыть текст";
  }
});

/* test 7 */
const minus7 = document.querySelector("#minus7");
const count7 = document.querySelector("#count7");
const plus7 = document.querySelector("#plus7");

plus7.addEventListener("click", () => {
  if (count7.style.color === "red") {
    count7.style.color = "";
  }
  count7.textContent++;
});
minus7.addEventListener("click", () => {
  if (count7.textContent === "0") {
    count7.style.color = "red";
    return;
  }
  count7.textContent--;
});

/* test 8 */

const hover8 = document.querySelector("#hover8");
hover8.addEventListener("mouseenter", () => {
  hover8.style.background = "blue";
});

hover8.addEventListener("mouseleave", () => {
  hover8.style.background = "lightgray linear-gradient(to bottom, #0057b7 50%, #ffd700 50%)";

  setTimeout(() => {
    hover8.style.background = "lightgray";
  }, 500);
});

/* test 9 */

const input9 = document.querySelector("#input9");
const add9 = document.querySelector("#add9");
const list9 = document.querySelector("#list9");

add9.addEventListener("click", () => {
  const text = input9.value;
  if (text.trim() === "") {
    return;
  } else {
    const li = document.createElement("li");
    li.textContent = text;
    li.addEventListener("click", () => {
      li.style.textDecoration = "line-through";
      setTimeout(() => {
        li.remove();
      }, 2000);
    });

    list9.appendChild(li);
    input9.value = "";
  }
});

input9.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    add9.click();
  }
});

/* test 10 */

const prev10 = document.querySelector("#prev10");
const next10 = document.querySelector("#next10");
const img10 = document.querySelector("#img10");
const imgGall = [
  "/pics/test10/foto.jpg",
  "/pics/test10/big_bob.png",
  "/pics/test10/dick_oguretc.jpg",
  "/pics/test10/joker.jpg",
  "/pics/test10/wtf.jpg",
  "/pics/test10/tralelo.jpg",
];
let imgGallIndex = 0;
img10.src = imgGall[imgGallIndex];

next10.addEventListener("click", () => {
  imgGallIndex++;
  if (imgGallIndex >= imgGall.length) {
    imgGallIndex = 0;
  }
  img10.src = imgGall[imgGallIndex];
});

prev10.addEventListener("click", () => {
  imgGallIndex--;
  if (imgGallIndex < 0) {
    imgGallIndex = imgGall.length - 1;
  }
  img10.src = imgGall[imgGallIndex];
});

/* test 11 */

const table11 = document.querySelector("#table11");
const addRow11 = document.querySelector("#addRow11");
let rowCoun11 = 2;

addRow11.addEventListener("click", () => {
  rowCoun11 += 2;

  const tr = document.createElement("tr");

  const td1 = document.createElement("td");
  td1.textContent = `Ячейка ${rowCoun11 - 1}`;
  tr.appendChild(td1);

  const td2 = document.createElement("td");
  td2.textContent = `Ячейка ${rowCoun11}`;
  tr.appendChild(td2);

  table11.appendChild(tr);
});

/* test 12  */

const timer12 = document.querySelector("#timer12");
const start12 = document.querySelector("#start12");
const stop12 = document.querySelector("#stop12");

let timerCount12 = 0;
let intervalId = null;

start12.addEventListener("click", () => {
  if (intervalId !== null) return;

  intervalId = setInterval(() => {
    timerCount12++;
    timer12.textContent = timerCount12;
  }, 1000); // каждую секунду +1
});

stop12.addEventListener("click", () => {
  clearInterval(intervalId); // останавливаем
  intervalId = null; // сбрасываем
});

/* test 13 */

const lights13 = document.querySelectorAll(".light");
const next13 = document.querySelector("#next13");
const colors13 = ["red", "yellow", "green"];
let countIndex13 = 0;

function updateLight13() {
  lights13.forEach((light) => {
    light.style.background = "gray";
  });
  document.querySelector(`.traffic-light #${colors13[countIndex13]}`).style.background = colors13[countIndex13];
}

next13.addEventListener("click", () => {
  countIndex13++;
  if (countIndex13 >= colors13.length) {
    countIndex13 = 0;
  }
  updateLight13();
});
updateLight13();
