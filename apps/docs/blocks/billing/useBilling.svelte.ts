import { onMount } from "svelte";
import { invoiceTotals } from "blessing-ui";
import type { BillingApi } from "./api";
import { moveProblem, type Account, type Bill } from "./domain";

/** the account, its plan and invoices, and the actions on them */
export function useBilling(api: BillingApi) {
  let account = $state<Account>();
  onMount(async () => (account = await api.load()));

  const plan = $derived(account?.plans.find((p) => p.id === account!.plan));
  const total = (b: Bill) => invoiceTotals(b.lines).total;
  const overdue = $derived(account?.bills.filter((b) => b.status === "overdue") ?? []);
  const owed = $derived(overdue.reduce((n, b) => n + total(b), 0));

  /** resolves to the reason when the plan cannot hold the account, else "" */
  async function changePlan(id: string) {
    const a = account!;
    const problem = moveProblem(
      a.plans.find((p) => p.id === id)!,
      a.usage,
    );
    if (problem) return problem;
    await api.changePlan(id);
    a.plan = id;
    return "";
  }
  async function cancel() {
    account!.ends = await api.cancel();
  }
  async function resume() {
    await api.resume();
    account!.ends = undefined;
  }
  async function pay(b: Bill) {
    await api.pay(b.number);
    b.status = "paid";
  }

  return {
    get account() {
      return account;
    },
    set account(v) {
      account = v;
    },
    get plan() {
      return plan;
    },
    total,
    get overdue() {
      return overdue;
    },
    get owed() {
      return owed;
    },
    changePlan,
    cancel,
    resume,
    pay,
  };
}
