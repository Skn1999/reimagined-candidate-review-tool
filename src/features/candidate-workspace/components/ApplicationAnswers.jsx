import PropTypes from "prop-types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { DEFAULT_QUESTIONS } from "../candidateUtils";
import { HelpCircle, MessageSquare } from "lucide-react";
import { cn } from "@/utils/cn";

export function ApplicationAnswers({
  formAnswers = [],
  questions = DEFAULT_QUESTIONS,
  isHighlightGoal = false,
}) {
  return (
    <Card
      className={cn(
        "border bg-card transition-all",
        isHighlightGoal
          ? "border-primary/40 bg-card ring-1 ring-primary/30 shadow-xs"
          : "border-border"
      )}
    >
      <CardHeader className="pb-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare
              className={cn("w-4 h-4", isHighlightGoal ? "text-primary" : "text-muted-foreground")}
              aria-hidden="true"
            />
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Application Answers
            </CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {isHighlightGoal && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-primary/10 text-primary border border-primary/20">
                <MessageSquare className="w-3 h-3" aria-hidden="true" />
                Interview Focus Area
              </span>
            )}
            <span className="text-[11px] text-muted-foreground">
              {questions.length} questions
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {questions.map((q, idx) => {
          const answerObj = formAnswers.find(
            (a) => (a.questionId || a.question_id) === q.id
          );
          const answerText = answerObj?.answer;
          const hasAnswer = Boolean(answerText && answerText.trim() !== "");

          return (
            <div
              key={q.id}
              className={cn(
                "p-3.5 rounded-lg border space-y-2 text-xs transition-colors",
                isHighlightGoal && hasAnswer
                  ? "bg-primary/5 border-primary/20"
                  : "bg-muted/30 border-border/50"
              )}
            >
              <div className="flex items-start gap-2">
                <span
                  className={cn(
                    "w-5 h-5 rounded flex items-center justify-center font-bold text-[11px] shrink-0",
                    isHighlightGoal && hasAnswer
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {idx + 1}
                </span>
                <h4 className="font-semibold text-foreground leading-snug">
                  {q.label}
                </h4>
              </div>

              <div className="pl-7">
                {hasAnswer ? (
                  <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                    {answerText}
                  </p>
                ) : (
                  <p className="italic text-muted-foreground/70 flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>No answer provided by candidate</span>
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

ApplicationAnswers.propTypes = {
  formAnswers: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      questionId: PropTypes.string,
      question_id: PropTypes.string,
      answer: PropTypes.string,
    })
  ),
  questions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
  isHighlightGoal: PropTypes.bool,
};

export default ApplicationAnswers;
