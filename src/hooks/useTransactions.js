import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

export const useTransactions = () => {
  const { transactions, budget } = useContext(FinanceContext);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const balance = totalIncome - totalExpenses;
  const budgetStatus = ((totalExpenses / budget) * 100).toFixed(1);

  return {
    transactions,
    totalIncome,
    totalExpenses,
    balance,
    budget,
    budgetStatus,
  };
};
