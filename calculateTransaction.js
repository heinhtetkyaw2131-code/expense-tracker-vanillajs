import { dailyTrans } from "./data.js";

export let totalIncome = 0;
export let totalExpense = 0;
export let balance = 0;

export function calTotDaily() {
  let out = 0;
  let income = 0;
  dailyTrans.forEach((day) => {
    const inOut = day.inOut;

    inOut.forEach((trans) => {
      if (trans.type === "in") {
        income += trans.amount;
      } else if (trans.type === "out") {
        out += trans.amount;
      }
    });

    day.totalIn = income;
    day.totalOut = out;
    income = 0;
    out = 0;
  });
  calTot();
}

export function calTot() {
  totalIncome = 0;
  totalExpense = 0;
  balance = 0;

  dailyTrans.forEach((day) => {
    const dailyIn = day.totalIn;
    const dailyOut = day.totalOut;

    totalIncome += dailyIn;
    totalExpense += dailyOut;
  });
  balance = totalIncome - totalExpense;
}

export function saveToStorage(key, object) {
  localStorage.setItem(key, JSON.stringify(object));
};

export function loadFromStorage(key) {
  const value = JSON.parse(localStorage.getItem(key));
  return value;
}