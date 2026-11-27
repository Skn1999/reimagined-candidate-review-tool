import { useState } from "react";
import { createBrowserRouter, Outlet } from "react-router-dom";
import { AppShell, PageContainer } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { AttentionMap } from "@/features/attention-map";
import { GoalSelection, useGoals, getGoalById } from "@/features/goals";
import { CandidateQueue, useQueue } from "@/features/queue";
import { ReviewSession, useReviewSession } from "@/features/review-session";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { fadeInUp, reducedMotion } from "@/utils/motionVariants";

function RootLayout() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}

function MainWorkflowView() {
  const shouldReduceMotion = useReducedMotion();
  const motionProps = shouldReduceMotion ? reducedMotion : fadeInUp;

  // Main view modes: "attention" | "goals" | "queue" | "session"
  const [activeTab, setActiveTab] = useState("attention");

  const { selectGoal, clearGoal, setFilterStage, selectedGoal } = useGoals();
  const { generateQueue, selectCandidate, candidates, goal: activeGoal, resetQueue } = useQueue();
  const { startSession } = useReviewSession();

  // From Attention Map action -> Show queue preparation in GoalSelection
  const handleAttentionMapSelectGoal = (goalId, stageId) => {
    if (stageId) {
      setFilterStage(stageId);
    }
    const goal = getGoalById(goalId);
    if (goal) {
      selectGoal(goal);
      generateQueue(goal);
      setActiveTab("goals");
    } else {
      setActiveTab("goals");
    }
  };

  // From Goal Selection / Queue Preparation -> Open Queue & Review Session
  const handleProceedToQueue = (goal) => {
    selectGoal(goal);
    if (candidates && candidates.length > 0) {
      startSession(goal, candidates, candidates[0]?.id);
    }
    setActiveTab("session");
  };

  // From Candidate Queue -> Start Review Session with chosen candidate
  const handleSelectCandidateInQueue = (candId) => {
    selectCandidate(candId);
    const targetGoal = activeGoal || selectedGoal;
    if (targetGoal) {
      startSession(targetGoal, candidates, candId);
      setActiveTab("session");
    }
  };

  // Navigate to goal selection grid, clearing any prior selection so
  // GoalSelection renders the grid instead of the preparation card.
  const navigateToGoalGrid = () => {
    clearGoal();
    resetQueue();
    setActiveTab("goals");
  };

  // Construct contextual breadcrumb items based only on permanent recruiter-controlled destinations
  const getBreadcrumbItems = () => {
    const items = [
      {
        id: "attention",
        label: "Attention Map",
        onClick: activeTab !== "attention" ? () => setActiveTab("attention") : undefined,
      },
    ];

    const currentGoal = activeGoal || selectedGoal;

    if (activeTab === "goals") {
      items.push({
        id: "goals",
        label: currentGoal ? currentGoal.title : "Select Review Goal",
      });
    } else if (activeTab === "queue" || activeTab === "session") {
      items.push({
        id: "goals",
        label: "Select Review Goal",
        onClick: navigateToGoalGrid,
      });
      items.push({
        id: "review",
        label: "Candidate Review",
      });
    }

    return items;
  };

  return (
    <div className="w-full flex flex-col h-full overflow-hidden">
      {/* Contextual Breadcrumb Header */}
      <Breadcrumbs items={getBreadcrumbItems()} />

      {/* Main View Area - No double scrolling */}
      <div className="flex-1 min-h-0 h-full overflow-hidden" role="tabpanel" aria-live="polite">
        <AnimatePresence mode="wait">
          {activeTab === "attention" && (
            <motion.div key="attention" className="h-full overflow-y-auto" {...motionProps}>
              <PageContainer size="xl" className="py-6">
                <AttentionMap onSelectGoal={handleAttentionMapSelectGoal} />
              </PageContainer>
            </motion.div>
          )}

          {activeTab === "goals" && (
            <motion.div key="goals" className="h-full overflow-y-auto" {...motionProps}>
              <PageContainer size="xl" className="py-6">
                <GoalSelection
                  onProceedToQueue={handleProceedToQueue}
                  onBackToAttentionMap={() => setActiveTab("attention")}
                />
              </PageContainer>
            </motion.div>
          )}

          {activeTab === "queue" && (
            <motion.div key="queue" className="h-full overflow-y-auto" {...motionProps}>
              <PageContainer size="xl" className="py-6">
                <CandidateQueue
                  onSelectCandidate={handleSelectCandidateInQueue}
                  onChangeGoal={() => setActiveTab("goals")}
                />
              </PageContainer>
            </motion.div>
          )}

          {activeTab === "session" && (
            <motion.div key="session" className="h-full overflow-hidden" {...motionProps}>
              <ReviewSession
                onExitSession={() => setActiveTab("queue")}
                onChooseNewGoal={() => setActiveTab("goals")}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <MainWorkflowView />,
      },
      {
        path: "*",
        element: <MainWorkflowView />,
      },
    ],
  },
]);

export default router;
