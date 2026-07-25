// Text-based mock interview: a fixed question bank, plus a heuristic
// scorer for each answer (checks length, relevant keywords, filler words).
// Like the resume scorer, this runs fully offline with no external API.

const QUESTIONS = [
  {
    id: "q1",
    text: "Tell me about yourself.",
    keywords: ["experience", "skill", "project", "study", "engineer", "developer", "learn"],
  },
  {
    id: "q2",
    text: "Describe a project you're proud of and your specific role in it.",
    keywords: ["built", "developed", "team", "challenge", "result", "implemented", "role"],
  },
  {
    id: "q3",
    text: "What is your biggest strength and how does it help you at work?",
    keywords: ["strength", "help", "team", "problem", "solve", "communicat"],
  },
  {
    id: "q4",
    text: "Describe a time you faced a difficult problem and how you solved it.",
    keywords: ["problem", "solve", "solution", "challenge", "learned", "result"],
  },
  {
    id: "q5",
    text: "Why should we hire you for this role?",
    keywords: ["skill", "fit", "value", "contribute", "experience", "passion"],
  },
];

const FILLER_WORDS = ["um", "uh", "like", "actually", "basically", "you know"];

function getQuestions() {
  return QUESTIONS.map((q) => ({ id: q.id, text: q.text }));
}

function scoreAnswer(questionId, answerText) {
  const question = QUESTIONS.find((q) => q.id === questionId);
  if (!question) return { score: 0, feedback: "Unknown question." };

  const lower = answerText.toLowerCase();
  const wordCount = answerText.trim().split(/\s+/).filter(Boolean).length;
  let score = 0;
  const notes = [];

  // Length (out of 40)
  if (wordCount >= 40 && wordCount <= 200) {
    score += 40;
  } else if (wordCount < 40) {
    score += Math.round((wordCount / 40) * 40);
    notes.push("Try giving a more detailed answer.");
  } else {
    score += 25;
    notes.push("Try to be a bit more concise.");
  }

  // Keyword relevance (out of 40)
  const hits = question.keywords.filter((k) => lower.includes(k)).length;
  score += Math.min(40, hits * 10);
  if (hits === 0) {
    notes.push("Try to relate your answer more directly to the question.");
  }

  // Filler words penalty (out of 20, deduct for fillers)
  const fillerHits = FILLER_WORDS.filter((f) => lower.includes(f)).length;
  const fillerScore = Math.max(0, 20 - fillerHits * 5);
  score += fillerScore;
  if (fillerHits > 0) {
    notes.push("Reduce filler words for a more confident delivery.");
  }

  score = Math.max(0, Math.min(100, score));
  if (notes.length === 0) notes.push("Clear, relevant, and well-structured answer.");

  return { score, feedback: notes.join(" ") };
}

module.exports = { getQuestions, scoreAnswer, QUESTIONS };
