import { onMount } from "svelte";
import type { BlessFlashcard } from "blessing-ui";
import type { StudyApi } from "./api";
import { dueCards, nextDue, perBox, review, type Card } from "./domain";

/** a deck, the cards that are due today, and the answers that move them between boxes */
export function useStudy(api: StudyApi, today: string) {
  let cards = $state<Card[]>([]);
  let deck = $state("words");
  // the round is fixed when it starts: a card that moves up must not leave the deck on screen
  let round = $state<Card[]>([]);
  const start = () => (round = dueCards(cards, deck, today));
  onMount(async () => {
    cards = await api.cards();
    start();
  });
  function pick(d: string) {
    deck = d;
    start();
  }

  const due = $derived(dueCards(cards, deck, today).length);
  const next = $derived(nextDue(cards, deck, today));
  const boxes = $derived(perBox(cards, deck));

  async function answer(shown: BlessFlashcard, know: boolean, first: boolean) {
    const i = cards.findIndex((c) => c.id === (shown as Card).id);
    const after = review(cards[i], know, first, today);
    if (after === cards[i]) return;
    cards[i] = after;
    await api.save(after);
  }

  async function add(front: string, back: string) {
    if (!front.trim() || !back.trim()) return "Write both sides of the card.";
    const c = await api.add({
      deck: deck,
      front: front.trim(),
      back: back.trim(),
      box: 1,
      due: today,
    });
    cards.push(c);
    return "";
  }

  return {
    get cards() {
      return cards;
    },
    set cards(v) {
      cards = v;
    },
    get deck() {
      return deck;
    },
    set deck(v) {
      deck = v;
    },
    get round() {
      return round;
    },
    set round(v) {
      round = v;
    },
    start,
    pick,
    get due() {
      return due;
    },
    get next() {
      return next;
    },
    get boxes() {
      return boxes;
    },
    answer,
    add,
  };
}
