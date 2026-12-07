import { useEffect, useMemo, useState } from "react";
import { INITIAL_QUESTS } from "./prop_data/quests";
import Navbar from "./features/NavBar";
// Note: Hero.jsx is not in your sources/features folder—remove this line (and <Hero /> in your JSX) if unused
import ProfileCard from "./features/ProfileCard";
import TierCards from "./features/TierCards";
import QuestBoard from "./features/QuestBoard";
import AddQuestForm from "./features/AddQuestForm";
import QuestModal from "./features/QuestModal";
import ConfirmDeleteModal from "./features/ConfirmDeleteModal";
import RestoreModal from "./features/RestoreModal";
import Footer from "./features/Footer";
import Hero from "./features/Hero";

const DEFAULT_PROFILE = { name: "Ajax", cls: "Second-year Student", avatar: "🎒" };

// Safe localStorage read (falls back if blocked or corrupted)
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  // ----- Core data -----
  const [quests, setQuests] = useState(INITIAL_QUESTS);
  const [deleted, setDeleted] = useState([]);
  const [activeQuests, setActiveQuests] = useState(2);

  // ----- Filters (lifted up so the board and filter bar share them) -----
  const [filters, setFilters] = useState({ tier: "all", location: "all", maxHours: 16 });

  // ----- UI state -----
  const [selectedQuest, setSelectedQuest] = useState(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [restoreOpen, setRestoreOpen] = useState(false);

  // ----- Persisted preferences -----
  const [theme, setTheme] = useState(() =>
    readStorage("xp-theme", window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );
  const [profile, setProfile] = useState(() => readStorage("xp-profile", DEFAULT_PROFILE));

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("xp-theme", JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("xp-profile", JSON.stringify(profile));
  }, [profile]);

  // ----- Derived values -----
  const visibleQuests = useMemo(() => {
    return quests
      .filter((q) => filters.tier === "all" || q.tier === filters.tier)
      .filter((q) => filters.location === "all" || q.location === filters.location)
      .filter((q) => filters.maxHours >= 16 || q.time_hours <= filters.maxHours)
      .sort((a, b) => b.xp - a.xp);
  }, [quests, filters]);

  const totalXp = quests.reduce((sum, q) => sum + q.xp, 0);

  // ----- Handlers -----
  const updateFilters = (patch) => setFilters((f) => ({ ...f, ...patch }));

  const addQuest = (quest) => {
    setQuests((q) => [quest, ...q]);
    document.getElementById("quests")?.scrollIntoView({ behavior: "smooth" });
  };

  const confirmDelete = () => {
    const target = quests.find((q) => q.id === pendingDeleteId);
    if (target) {
      setQuests((q) => q.filter((item) => item.id !== pendingDeleteId));
      setDeleted((d) => [...d, target]);
    }
    setPendingDeleteId(null);
  };

  const restoreQuest = (id) => {
    const target = deleted.find((q) => q.id === id);
    if (!target) return;
    setDeleted((d) => d.filter((q) => q.id !== id));
    setQuests((q) => [target, ...q]);
    if (deleted.length === 1) setRestoreOpen(false);
  };

  const acceptQuest = () => {
    setActiveQuests((n) => n + 1);
    setSelectedQuest(null);
  };

  return (
    <>
      <div className="grid-backdrop" aria-hidden="true" />

      <Navbar theme={theme} onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />

      <main>
        <Hero questCount={quests.length} totalXp={totalXp}>
          <ProfileCard profile={profile} activeQuests={activeQuests} onSave={setProfile} />
        </Hero>

        <TierCards />

        <QuestBoard
          quests={visibleQuests}
          filters={filters}
          onFilterChange={updateFilters}
          deletedCount={deleted.length}
          onOpenQuest={setSelectedQuest}
          onDeleteQuest={setPendingDeleteId}
          onOpenRestore={() => setRestoreOpen(true)}
        />

        <AddQuestForm onAdd={addQuest} />
      </main>

      <Footer />

      {selectedQuest && (
        <QuestModal quest={selectedQuest} onClose={() => setSelectedQuest(null)} onAccept={acceptQuest} />
      )}
      {pendingDeleteId && (
        <ConfirmDeleteModal onConfirm={confirmDelete} onCancel={() => setPendingDeleteId(null)} />
      )}
      {restoreOpen && (
        <RestoreModal deleted={deleted} onRestore={restoreQuest} onClose={() => setRestoreOpen(false)} />
      )}
    </>
  );
}
