import { AppShell } from "./components/AppShell.jsx";
import { getProgress } from "./features/progress/index.js";
import { CARDS } from "./features/vocabulary/index.js";
import { useLearningSession } from "./hooks/useLearningSession.js";
import { ConversationPage } from "./pages/ConversationPage.jsx";
import { DashboardPage } from "./pages/DashboardPage.jsx";
import { FlashcardsPage } from "./pages/FlashcardsPage.jsx";
import { LessonsPage } from "./pages/LessonsPage.jsx";
import { ProgressPage } from "./pages/ProgressPage.jsx";
import { QuizPage } from "./pages/QuizPage.jsx";

const PAGES = {
  beranda: DashboardPage,
  materi: LessonsPage,
  flashcard: FlashcardsPage,
  kuis: QuizPage,
  conversacion: ConversationPage,
  progres: ProgressPage,
};
const VIEW_IDS = Object.keys(PAGES);

const NAV_GROUPS = [
  {
    label: "Belajar",
    items: [
      { id: "beranda", label: "Beranda", icon: "home" },
      { id: "materi", label: "Materi", icon: "book" },
    ],
  },
  {
    label: "Latihan",
    items: [
      { id: "flashcard", label: "Flashcard", icon: "cards" },
      { id: "kuis", label: "Kuis", icon: "quiz" },
      { id: "conversacion", label: "Conversación", icon: "chat" },
    ],
  },
  {
    label: "Perkembangan",
    // Di ponsel, Progres dibuka lewat penghitung di bilah atas
    items: [{ id: "progres", label: "Progres", icon: "chart", isSecondary: true }],
  },
];

export function App() {
  const session = useLearningSession(VIEW_IDS);
  const Page = PAGES[session.viewId];

  return (
    <AppShell
      groups={NAV_GROUPS}
      currentId={session.viewId}
      visit={session.visit}
      progress={getProgress(CARDS, session.isKnown)}
      onNavigate={session.openView}
    >
      <Page session={session} />
    </AppShell>
  );
}
