// Rule-based resume scoring engine.
// This is NOT a call to an external AI/LLM service (no API key needed,
// works fully offline) — it's a heuristic scorer that checks for the
// same signals recruiters and ATS systems look for. If you later want
// true LLM-based scoring, this function is the only place you'd need
// to change (swap the logic for an API call to an LLM of your choice).

const ACTION_VERBS = [
  "led", "built", "developed", "designed", "created", "implemented",
  "managed", "improved", "increased", "reduced", "optimized", "launched",
  "achieved", "delivered", "coordinated", "analyzed", "automated",
  "engineered", "architected", "streamlined", "spearheaded", "mentored",
];

const SECTION_KEYWORDS = {
  contact: ["email", "phone", "linkedin", "@"],
  education: ["education", "b.tech", "bachelor", "university", "college", "cgpa", "gpa"],
  experience: ["experience", "internship", "intern", "worked", "employed"],
  projects: ["project", "projects"],
  skills: ["skills", "technologies", "tools", "languages", "framework"],
  achievements: ["award", "achievement", "certification", "certified", "hackathon", "won"],
};

function scoreResume(text) {
  const lower = text.toLowerCase();
  const wordCount = text.trim().split(/\s+/).length;
  let score = 0;
  const feedback = [];

  // 1. Length check (out of 15)
  if (wordCount >= 250 && wordCount <= 900) {
    score += 15;
  } else if (wordCount < 250) {
    score += 5;
    feedback.push("Resume looks too short — add more detail on projects and experience.");
  } else {
    score += 8;
    feedback.push("Resume looks long — try to keep it concise (ideally 1 page for freshers).");
  }

  // 2. Section coverage (out of 40, ~6.6 each)
  let sectionsFound = 0;
  Object.entries(SECTION_KEYWORDS).forEach(([section, keywords]) => {
    const found = keywords.some((k) => lower.includes(k));
    if (found) {
      sectionsFound++;
    } else {
      feedback.push(`Missing or unclear "${section}" section.`);
    }
  });
  score += Math.round((sectionsFound / Object.keys(SECTION_KEYWORDS).length) * 40);

  // 3. Action verbs (out of 25)
  const verbHits = ACTION_VERBS.filter((v) => lower.includes(v)).length;
  const verbScore = Math.min(25, verbHits * 3);
  score += verbScore;
  if (verbHits < 4) {
    feedback.push('Use more strong action verbs (e.g. "built", "led", "optimized") to describe your work.');
  }

  // 4. Quantifiable results — numbers/% near achievement words (out of 20)
  const numberMatches = text.match(/\d+%|\d+\s?(users|students|projects|hours|days|points|marks|rank)/gi);
  if (numberMatches && numberMatches.length >= 2) {
    score += 20;
  } else if (numberMatches && numberMatches.length === 1) {
    score += 10;
    feedback.push("Add more measurable results (numbers, %, scale) to strengthen your impact.");
  } else {
    feedback.push("Add measurable achievements — e.g. \"improved accuracy by 15%\" instead of just describing tasks.");
  }

  score = Math.max(0, Math.min(100, score));

  if (feedback.length === 0) {
    feedback.push("Strong resume — well-structured, action-oriented, and includes measurable results.");
  }

  return {
    score,
    feedback: feedback.join(" "),
  };
}

module.exports = { scoreResume };
