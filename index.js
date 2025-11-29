import {
  renderTransactions,
  renderPopup,
  closePopup,
  renderHeader,
} from "./renderTransactions.js";
import { calTotDaily } from "./calculateTransaction.js";
import { addIncome, addExpense, loadDailyTrans, dailyTrans, sortTrans } from "./data.js";

loadDailyTrans();
calTotDaily();
renderHeader();
renderTransactions();

document.querySelector(".js-xmark").addEventListener("click", () => {
  closePopup("income");
});
document.querySelector(".js-xmark2").addEventListener("click", () => {
  closePopup("expense");
});

document.querySelector(".income-btn").addEventListener("click", () => {
  renderPopup("income");
});

document.querySelector(".expense-btn").addEventListener("click", () => {
  renderPopup("expense");
});

document.querySelector(".add-income-btn").addEventListener("click", () => {
  addIncome();
  loadDailyTrans();
  renderHeader();
  renderTransactions();
  closePopup("income");
  console.log(dailyTrans);
});

document.querySelector(".add-expense-btn").addEventListener("click", () => {
  addExpense();
  loadDailyTrans();
  renderHeader();
  renderTransactions();
  closePopup("expense");
  
});
