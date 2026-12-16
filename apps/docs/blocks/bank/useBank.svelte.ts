import { onMount } from "svelte";
import type { BlessTransaction } from "blessing-ui";
import { check, toTransaction, type Budget, type Transfer } from "./domain";
import type { BankApi } from "./api";

/** the account and the two steps of a transfer: the form, then the PIN */
export function useBank(api: BankApi, today: string) {
  let balance = $state(0);
  let transactions = $state<BlessTransaction[]>([]);
  let budgets = $state<Budget[]>([]);
  onMount(async () => {
    [balance, transactions, budgets] = await Promise.all([
      api.balance(),
      api.transactions(),
      api.budgets(),
    ]);
  });
  const change = $derived(transactions.reduce((n, t) => n + t.amount, 0));

  let open = $state(false);
  let step = $state<"form" | "pin">("form");
  let transfer = $state<Transfer>({ to: "", amount: 0 });
  let error = $state("");
  let pin = $state("");
  let wrongPin = $state(false);
  function start() {
    transfer = { to: "", amount: 0 };
    step = "form";
    error = "";
    pin = "";
    open = true;
  }
  function next() {
    error = check(transfer, balance);
    if (!error) step = "pin";
  }
  /** resolves true when the money moved */
  async function confirm(code: string) {
    if (!(await api.send(transfer, code))) {
      wrongPin = true;
      setTimeout(() => (pin = ""), 600);
      return false;
    }
    wrongPin = false;
    balance -= transfer.amount;
    transactions.unshift(toTransaction(transfer, `n${Date.now()}`, today));
    open = false;
    return true;
  }
  return {
    get balance() {
      return balance;
    },
    set balance(v) {
      balance = v;
    },
    get transactions() {
      return transactions;
    },
    set transactions(v) {
      transactions = v;
    },
    get budgets() {
      return budgets;
    },
    set budgets(v) {
      budgets = v;
    },
    get change() {
      return change;
    },
    get open() {
      return open;
    },
    set open(v) {
      open = v;
    },
    get step() {
      return step;
    },
    set step(v) {
      step = v;
    },
    get transfer() {
      return transfer;
    },
    set transfer(v) {
      transfer = v;
    },
    get error() {
      return error;
    },
    set error(v) {
      error = v;
    },
    get pin() {
      return pin;
    },
    set pin(v) {
      pin = v;
    },
    get wrongPin() {
      return wrongPin;
    },
    set wrongPin(v) {
      wrongPin = v;
    },
    start,
    next,
    confirm,
  };
}
