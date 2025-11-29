import { renderTransactions, renderHeader } from "./renderTransactions.js";
import {
  calTotDaily,
  saveToStorage,
  loadFromStorage,
} from "./calculateTransaction.js";

export let dailyTrans = [];
loadDailyTrans();

export function loadDailyTrans() {
  dailyTrans = loadFromStorage("dailyTrans") || [
    // {
    //   date: "11 Oct",
    //   totalIn: 500,
    //   totalOut: 200,

    //   inOut: [
    //     {
    //       type: "out",
    //       amount: 50,
    //       cat: "Food",
    //       time: "10:00",
    //     },
    //     {
    //       type: "in",
    //       amount: 90,
    //       cat: "Allowence",
    //       time: "12:00",
    //     },
    //     {
    //       type: "out",
    //       amount: 40,
    //       cat: "Allowence",
    //       time: "18:00",
    //     },
    //   ],
    // },
    // {
    //   date: "12 Oct",
    //   totalIn: 500,
    //   totalOut: 200,

    //   inOut: [
    //     {
    //       type: "in",
    //       amount: 50,
    //       cat: "Allowence",
    //       time: "10:00",
    //     },
    //     {
    //       type: "in",
    //       amount: 90,
    //       cat: "Allowence",
    //       time: "12:00",
    //     },
    //   ],
    // },
  ];

  dailyTrans.forEach((day) => {
    const inOut = day.inOut;

    sortTrans(inOut);
  });
}

export function addIncome() {
  const amount = Number(document.querySelector(".income-amount").value);
  const category = document.querySelector(".income-cat").value;

  const input = document.querySelector(".income-date-time").value;
  if (!input) return null;

  const dateObj = new Date(input);

  const date = dateObj.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

  const time = dateObj.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  let found = false;

  for (let index = 0; index < dailyTrans.length; index++) {
    const day = dailyTrans[index];
    const dayDate = `${day.date}`;

    if (dayDate === date) {
      day.inOut.push({ type: "in", amount, cat: category, time });
      found = true;
      break; // ✅ stop when match found
    }
  }

  if (!found) {
    // Only runs once if no match was found
    dailyTrans.push({
      date,
      totalIn: 0,
      totalOut: 0,
      inOut: [{ type: "in", amount, cat: category, time }],
    });
  }
  saveToStorage("dailyTrans", dailyTrans);
  calTotDaily();
}

export function addExpense() {
  loadDailyTrans();
  const amount = Number(document.querySelector(".expense-amount").value);
  const category = document.querySelector(".expense-cat").value;

  const input = document.querySelector(".expense-date-time").value;
  if (!input) return null;

  const dateObj = new Date(input);

  const date = dateObj.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

  const time = dateObj.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  for (let index = 0; index < dailyTrans.length; index++) {
    const day = dailyTrans[index];
    const inOut = day.inOut;
    const dayDate = `${day.date}`;
    if (dayDate === date) {
      inOut.push({ type: "out", amount: amount, cat: category, time: time });
      break;
    } else {
      dailyTrans.push({
        date: date,
        totalIn: 0,
        totalOut: 0,
        inOut: [{ type: "out", amount: amount, cat: category, time: time }],
      });
      break;
    }
  }
  saveToStorage('dailyTrans', dailyTrans);
  calTotDaily();
}

export function sortTrans(transactions) {
  transactions.sort((a, b) => {
  const [ah, am] = a.time.split(":").map(Number);
  const [bh, bm] = b.time.split(":").map(Number);
  return (bh * 60 + bm) - (ah * 60 + am);
});
}
