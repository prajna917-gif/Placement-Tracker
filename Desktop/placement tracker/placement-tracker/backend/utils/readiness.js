// Combines resume score + interview score into one overall readiness %.
// Weighted 50/50; if one hasn't been completed yet, the other counts fully.

async function updateReadiness(user) {
  const scores = [];
  if (user.resumeScore !== null && user.resumeScore !== undefined) scores.push(user.resumeScore);
  if (user.interviewScore !== null && user.interviewScore !== undefined) scores.push(user.interviewScore);

  if (scores.length === 0) {
    user.readiness = 0;
  } else {
    user.readiness = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  }
  await user.save();
  return user.readiness;
}

module.exports = { updateReadiness };
