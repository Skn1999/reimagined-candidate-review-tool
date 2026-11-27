/**
 * Question metadata lookup helper
 */
export const DEFAULT_QUESTIONS = [
  { id: "q_motivation", label: "Why are you interested in this role?" },
  { id: "q_project", label: "Tell us about a project you are proud of." },
  { id: "q_salary", label: "What are your salary expectations?" },
];

/**
 * Format ISO application date into clean human text
 */
export function formatApplicationDate(dateStr) {
  if (!dateStr) return "Date unavailable";
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return dateStr;
  }
}

/**
 * Analyzes candidate profile and form answers for missing information
 * Purely neutral and operational — never used as a negative score.
 */
export function extractMissingInformation(candidate, questions = DEFAULT_QUESTIONS) {
  if (!candidate) return [];

  const missing = [];

  if (!candidate.email || candidate.email.trim() === "") {
    missing.push({
      type: "contact",
      label: "Email address",
      description: "No email address was provided with this application.",
    });
  }

  if (!candidate.phone || candidate.phone.trim() === "") {
    missing.push({
      type: "contact",
      label: "Phone number",
      description: "No phone number was provided with this application.",
    });
  }

  const answers = candidate.form_answers || [];
  questions.forEach((q) => {
    const answerObj = answers.find(
      (a) => (a.questionId || a.question_id) === q.id
    );
    const text = answerObj?.answer;
    if (!text || text.trim() === "") {
      missing.push({
        type: "answer",
        label: `Unanswered: "${q.label}"`,
        description: "This question was left blank in the application form.",
      });
    }
  });

  return missing;
}
