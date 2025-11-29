import { dailyTrans, loadDailyTrans } from "./data.js";
import { totalExpense, totalIncome, balance } from "./calculateTransaction.js";

export function renderTransactions() {
  let tracker = 0;
  document.querySelector("ul").innerHTML = '';
  dailyTrans.forEach((day) => {
    const date = day.date;
    const totOut = day.totalOut;
    const totIn = day.totalIn;
    const inOut = day.inOut;

    document.querySelector("ul").innerHTML += `<li class="li-${tracker}">
          <div class="container-1">
            <div class="date">${date}</div>
            <div class="date">Out: $${totOut}</div>
            <div class="date">In: $${totIn}</div>
          </div>
        </li>`;

    inOut.forEach((trans) => {
      const type = trans.type;
      const amount = trans.amount;
      const time = trans.time;
      const cat = trans.cat;

      if (type === "in") {
        document.querySelector(
          `.li-${tracker}`
        ).innerHTML += `<div class="container-2">
            <div class="income">$${amount}</div>
            <div class="income">${cat}</div>
            <div class="time">${time}</div>
          </div>`;
      } else {
        document.querySelector(
          `.li-${tracker}`
        ).innerHTML += `<div class="container-2">
            <div class="expense">$${amount}</div>
            <div class="expense">${cat}</div>
            <div class="time">${time}</div>
          </div>`;
      }
    });
    tracker++;
  });
}

export function renderHeader() {
  document.querySelector(
    ".amount-container"
  ).innerHTML = `<div class="income">Income: $${totalIncome} |</div>
        <div class="expense">Expense: - $${totalExpense} |</div>
        <div class="balance">Balance: $${balance} |</div>`;
}

export function renderPopup(popup) {
  document.getElementById("overlay").style.visibility = "visible";
  document.querySelector(`.${popup}-popup`).style.visibility = "visible";
  popupOpen = true;
}

export function closePopup(popup) {
  document.getElementById("overlay").style.visibility = "hidden";
  document.querySelector(`.${popup}-popup`).style.visibility = "hidden";
  document.querySelector(`.${popup}-amount`).value = '';
  document.querySelector(`.${popup}-date-time`).value = '';
  document.querySelector(`.${popup}-cat`).value = '';
}
