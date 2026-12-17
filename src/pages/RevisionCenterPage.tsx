import { useMemo, useState, type FormEvent } from "react";
import { Plus, Repeat, RotateCw } from "lucide-react";
import { useStudentStore } from "../hooks/useStudentStore";
import { getDueFlashcards, scheduleNextFlashcardReview, type ReviewRating } from "../lib/engines/spacedRepetition";
import { RichText } from "../components/ui/RichText";

const STARTER_DECK = [
  { lessonId: "m02-l01", topic: "HTML5 Standards Mode", front: "Why does `<!doctype html>` prevent layout bugs?", back: "Triggers Standards Mode rather than legacy Quirks Mode box calculations." },
  { lessonId: "m09-l02", topic: "CSS Box Model", front: "How does `box-sizing: border-box` compute element width?", back: "Declared width includes content + padding + border (margin remains outside)." },
  { lessonId: "m18-l02", topic: "JS Event Loop", front: "Which runs first after synchronous code: Promise.then or setTimeout?", back: "Promise.then microtasks drain completely before the next macrotask timer runs." },
  { lessonId: "m24-l02", topic: "DOM XSS Defense", front: "Why prefer `el.textContent` over `el.innerHTML` for user strings?", back: "`textContent` skips HTML parsing so `<img onerror>` never executes." },
];

export function RevisionCenterPage() {
  const { flashcards, upsertFlashcard, logStudyMinutes } = useStudentStore();
  const [revealed, setRevealed] = useState(false);
  const [topic, setTopic] = useState("");
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");

  const dueCards = useMemo(() => getDueFlashcards(flashcards), [flashcards]);
  const activeCard = dueCards[0] ?? null;

  const seedDeck = async () => {
    const now = Date.now();
    for (let i = 0; i < STARTER_DECK.length; i++) {
      const s = STARTER_DECK[i];
      await upsertFlashcard({
        cardId: `fc-seed-${i + 1}`,
        lessonId: s.lessonId,
        topic: s.topic,
        front: s.front,
        back: s.back,
        intervalDays: 1,
        easeFactor: 2.5,
        repetitions: 0,
        nextReviewAt: now,
      });
    }
  };

  const rateCard = async (rating: ReviewRating) => {
    if (!activeCard) return;
    const updated = scheduleNextFlashcardReview(activeCard, rating);
    await upsertFlashcard(updated);
    await logStudyMinutes(1, 1, 0);
    setRevealed(false);
  };

  const addCustomCard = async (e: FormEvent) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) return;
    await upsertFlashcard({
      cardId: `fc-custom-${Date.now()}`,
      lessonId: "custom",
      topic: topic.trim() || "Revision",
      front: front.trim(),
      back: back.trim(),
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewAt: Date.now(),
    });
    setTopic("");
    setFront("");
    setBack("");
  };

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-xl)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Repeat size={20} style={{ color: "var(--accent-primary)" }} /> Spaced-Repetition Flashcards (1 / 3 / 7 / 14 / 30d)
          </h1>
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
            Due now: <strong>{dueCards.length}</strong> &bull; Total cards in deck: <strong>{flashcards.length}</strong>
          </p>
        </div>
        {flashcards.length === 0 && (
          <button type="button" className="wc-btn wc-btn--primary" onClick={() => void seedDeck()}>
            Load Core Exam Starter Deck (4 Cards)
          </button>
        )}
      </div>

      {activeCard ? (
        <div className="wc-card" style={{ display: "grid", gap: "1rem", borderColor: "var(--accent-primary)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
            <span className="wc-badge wc-badge--accent">{activeCard.topic}</span>
            <span>Interval: {activeCard.intervalDays}d &bull; Reps: {activeCard.repetitions}</span>
          </div>
          <h2 style={{ fontSize: "var(--text-lg)" }}><RichText text={activeCard.front} /></h2>

          {!revealed ? (
            <button type="button" className="wc-btn wc-btn--primary" style={{ width: "fit-content" }} onClick={() => setRevealed(true)}>
              <RotateCw size={15} /> Reveal Answer
            </button>
          ) : (
            <div style={{ display: "grid", gap: "0.85rem" }}>
              <div className="wc-callout"><RichText text={activeCard.back} /></div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                <button type="button" className="wc-btn wc-btn--danger wc-btn--sm" onClick={() => void rateCard("again")}>Again (1d)</button>
                <button type="button" className="wc-btn wc-btn--sm" onClick={() => void rateCard("hard")}>Hard</button>
                <button type="button" className="wc-btn wc-btn--sm wc-btn--primary" onClick={() => void rateCard("good")}>Good</button>
                <button type="button" className="wc-btn wc-btn--sm" onClick={() => void rateCard("easy")}>Easy</button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="wc-card">
          <strong>All caught up!</strong>
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", marginTop: "0.3rem" }}>
            {flashcards.length === 0 ? "Load the Core Exam Starter Deck or add cards from the form below / Practice Arena." : "No cards due right now — check back when next review interval arrives or create more cards."}
          </p>
        </div>
      )}

      <form className="wc-card" onSubmit={(e) => void addCustomCard(e)} style={{ display: "grid", gap: "0.75rem" }}>
        <h2 style={{ fontSize: "var(--text-md)" }}>Add Custom Recall Flashcard</h2>
        <input className="wc-input" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topic (e.g. Flexbox, CORS, Specificity)" />
        <input className="wc-input" value={front} onChange={(e) => setFront(e.target.value)} placeholder="Question / Prompt" required />
        <textarea className="wc-textarea" rows={2} value={back} onChange={(e) => setBack(e.target.value)} placeholder="Concise Answer / Example" required />
        <button type="submit" className="wc-btn wc-btn--primary" style={{ width: "fit-content" }}>
          <Plus size={15} /> Create Card
        </button>
      </form>
    </div>
  );
}
