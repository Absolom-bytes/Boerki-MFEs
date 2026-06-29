/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * BOERki & EverySpark Master Deployment Orchestrator & Multi-Layered MFE Platform
 * Unified Adaptive Accent CI & Real-Time Design Customizer
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  Globe, 
  Shield, 
  Users, 
  Cpu, 
  Zap, 
  Map as MapIcon, 
  MessageSquare, 
  Mail, 
  Phone,
  Droplets,
  Tractor,
  Server,
  Network,
  Activity,
  CheckCircle,
  AlertTriangle,
  Play,
  Menu,
  X,
  ChevronRight,
  Download,
  Trash2,
  Settings,
  Palette,
  Copy,
  Plus,
  Send,
  RefreshCw,
  FileSpreadsheet,
  Code,
  Key,
  Database,
  Sliders,
  Sun,
  Moon,
  Info,
  BookOpen,
  GraduationCap,
  User,
  FileText,
  ChevronDown
} from "lucide-react";
import type { ReactNode } from "react";

// --- Types & Interfaces ---

type ViewMode = "public" | "orchestrator";
type SkinState = "boerki" | "everyspark";
type ThemeState = "dark" | "light";

type MfeSubdomain = 
  | "apex" 
  | "leer" 
  | "klas" 
  | "admin" 
  | "api" 
  | "witpapiere";

interface CustomCISettings {
  accentColor: string;
  accentHover: string;
  bgBase: string;
  bgPanel: string;
  textMain: string;
  textMuted: string;
  borderMain: string;
  radiusFactor: number;
}

interface SpreadsheetRow {
  id: number;
  sourceUid: string;
  targetMfe: string;
  capsMetric: string;
  status: "unreconciled" | "matched" | "error";
  reconciledValue: string;
}

interface LogEvent {
  id: string;
  timestamp: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
}

interface TranslationMatrix {
  title: string;
  subtitle: string;
  badge: string;
  tagline: string;
  desc: string;
  ctaPrimary: string;
  ctaSecondary: string;
  featuresTitle: string;
  featuresSub: string;
}

const TRANSLATIONS: Record<SkinState, TranslationMatrix> = {
  boerki: {
    title: "Geïntegreerde",
    subtitle: "Landbou Opleiding.",
    badge: "Three Stream Model",
    tagline: "VRYSTAAT, SUID-AFRIKA",
    desc: "Pionierswerk vir die implementering van die Departement van Basiese Onderwys se 'Three Stream Model'. BOERki bied 'n hiper-gelokaliseerde, aflyn-eerste leerhub om die gaping tussen 21ste-eeuse tegnologie en Suid-Afrikaanse plattelandse onderwys te oorbrug.",
    ctaPrimary: "Verken die Argitektuur",
    ctaSecondary: "Raak Betrokke",
    featuresTitle: "Innoverende Leer-Argitektuur",
    featuresSub: "Stategiese Posisionering"
  },
  everyspark: {
    title: "Systemic Digital",
    subtitle: "Learning Catalyst.",
    badge: "Curriculum Integration",
    tagline: "MODERN INNOVATION FRAMEWORK",
    desc: "Igniting digital transformation across regional schools and enterprises. EverySpark provides resilient, offline-first educational frameworks tailored to bridge technical skill gaps in emerging communities.",
    ctaPrimary: "Explore Architecture",
    ctaSecondary: "Get Involved",
    featuresTitle: "Innovative Tech Architecture",
    featuresSub: "Strategic Positioning"
  }
};

interface SubdomainDetail {
  id: MfeSubdomain;
  label: string;
  boerkiHost: string;
  sparkHost: string;
  role: string;
  status: "online" | "latency" | "offline";
  latency: string;
}

const TOPOLOGY: SubdomainDetail[] = [
  { id: "apex", label: "Apex Landing MFE", boerkiHost: "boerki.co.za", sparkHost: "everyspark.cc", role: "Public Portal & Gateway", status: "online", latency: "14ms" },
  { id: "leer", label: "Student Learning MFE", boerkiHost: "leer.boerki.co.za", sparkHost: "spark.everyspark.cc", role: "UDL Playlist Interface", status: "online", latency: "35ms" },
  { id: "klas", label: "Instructor MFE", boerkiHost: "klas.boerki.co.za", sparkHost: "portal.everyspark.cc", role: "Grades & Report Generator", status: "online", latency: "42ms" },
  { id: "admin", label: "Sovereign Command MFE", boerkiHost: "admin.boerki.co.za", sparkHost: "admin.everyspark.cc", role: "SSO Broker & Ingestion", status: "online", latency: "110ms" },
  { id: "api", label: "Telemetry API Server", boerkiHost: "api.boerki.co.za", sparkHost: "api.everyspark.cc", role: "Telemetry & Edge Logger", status: "online", latency: "9ms" },
];

// --- SVG Logo Components ---

function BoerkiLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={`${className} text-accent transition-all duration-300 transform hover:scale-105`} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer tech border shield */}
      <path d="M50 8L88 28V72L50 92L12 72V28L50 8Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" className="opacity-40" />
      <path d="M50 14L82 31V69L50 86L18 69V31L50 14Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className="opacity-20" />
      
      {/* Soil / Tractor ridges at the bottom */}
      <path d="M28 64C38 68 45 68 50 64C55 60 62 60 72 64" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="opacity-70" />
      <path d="M24 70C34 74 43 74 50 70C57 66 66 66 76 70" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-50" />
      
      {/* Sprout / Crop growing from soil */}
      <path d="M50 64V32" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      
      {/* Right Leaf with digital tech vein */}
      <path d="M50 44C58 44 68 38 68 26C68 18 60 18 50 32" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      {/* Left Leaf with digital tech vein */}
      <path d="M50 52C42 52 32 46 32 34C32 26 40 26 50 40" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      
      {/* Digital tech nodes */}
      <circle cx="68" cy="26" r="3.5" fill="currentColor" />
      <circle cx="32" cy="34" r="3.5" fill="currentColor" />
      <circle cx="50" cy="32" r="4" fill="currentColor" />
      
      {/* Inner glowing center */}
      <circle cx="50" cy="48" r="1.5" fill="currentColor" />
    </svg>
  );
}

function EverySparkLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={`${className} text-accent transition-all duration-300 transform hover:scale-105`} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Tech Hexagon shell */}
      <path d="M50 8L88 28V72L50 92L12 72V28L50 8Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" className="opacity-40" />
      
      {/* The Electric Spark / Lighting Bolt with tech nodes */}
      <path d="M52 20L32 50H50L48 80L68 50H50L52 20Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Network Nodes overlay */}
      <line x1="52" y1="20" x2="72" y2="28" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" className="opacity-50" />
      <line x1="32" y1="50" x2="18" y2="45" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" className="opacity-50" />
      <line x1="48" y1="80" x2="50" y2="92" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" className="opacity-50" />
      
      <circle cx="52" cy="20" r="4.5" fill="currentColor" />
      <circle cx="32" cy="50" r="3.5" fill="currentColor" />
      <circle cx="68" cy="50" r="3.5" fill="currentColor" />
      <circle cx="48" cy="80" r="4.5" fill="currentColor" />
    </svg>
  );
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>("public");
  const [skin, setSkin] = useState<SkinState>(() => {
    try {
      const saved = window.localStorage.getItem("boerki-skin");
      return (saved as SkinState) || "boerki";
    } catch {
      return "boerki";
    }
  });
  const [theme, setTheme] = useState<ThemeState>(() => {
    try {
      const saved = window.localStorage.getItem("boerki-theme");
      return (saved as ThemeState) || "dark";
    } catch {
      return "dark";
    }
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeUseCase, setActiveUseCase] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [boodskappeOpen, setBoodskappeOpen] = useState(false);
  const [trainingOpen, setTrainingOpen] = useState(false);
  const [forumOpen, setForumOpen] = useState(false);

  // MFE Orchestration states
  const [activeMfe, setActiveMfe] = useState<MfeSubdomain>("apex");
  const [ssoSynced, setSsoSynced] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  // Live design customizable state
  const [customCI, setCustomCI] = useState<CustomCISettings | null>(() => {
    try {
      const saved = window.localStorage.getItem("boerki-unified-ci");
      if (saved) {
        const parsed = JSON.parse(saved);
        // Clean up/migrate stale/incorrect old blue/grey colors
        const oldDefaults = ["#3b82f6", "#1d4ed8", "#0874fd", "#0874fdde", "#0874fdff", "#0874fd50", "#0874fdcc", "#0d213f"];
        if (parsed && parsed.accentColor && oldDefaults.includes(parsed.accentColor.toLowerCase().trim())) {
          const currentSkinSaved = window.localStorage.getItem("boerki-skin") || "boerki";
          if (currentSkinSaved === "boerki") {
            parsed.accentColor = "#38bdf8";
            parsed.accentHover = "#0284c7";
          } else {
            parsed.accentColor = "#14b8a6";
            parsed.accentHover = "#0d9488";
          }
          window.localStorage.setItem("boerki-unified-ci", JSON.stringify(parsed));
        }
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  });

  // Built-in Brand Shell Palette Configurations (High contrast, no orange traces)
  const defaultColors = {
    boerki: {
      accentColor: "#38bdf8", // Vibrant Sky Blue / Teal-ish Blue from Screenshot
      accentHover: "#0284c7"
    },
    everyspark: {
      accentColor: "#14b8a6", // Vibrant Teal
      accentHover: "#0d9488"
    }
  };

  const activeAccent = customCI?.accentColor || defaultColors[skin].accentColor;
  const activeAccentHover = customCI?.accentHover || defaultColors[skin].accentHover;

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    if (customCI) {
      setCustomCI(prev => {
        if (!prev) return null;
        return {
          ...prev,
          bgBase: newTheme === "dark" ? "#030712" : "#f1f5f9",
          bgPanel: newTheme === "dark" ? "#0f172a" : "#ffffff",
          textMain: newTheme === "dark" ? "#f8fafc" : "#0f172a",
          textMuted: newTheme === "dark" ? "#94a3b8" : "#475569",
          borderMain: newTheme === "dark" ? "#1e293b" : "#cbd5e1",
        };
      });
    }
    addLog(`Theme mode toggled to ${newTheme.toUpperCase()}`, "info");
  };

  // Synchronization logs
  const [logs, setLogs] = useState<LogEvent[]>([
    { id: "log-1", timestamp: "15:01:05", message: "MFE core shell initialized successfully.", type: "success" },
    { id: "log-2", timestamp: "15:01:06", message: "Mapping subdomains for apex gateways: boerki.co.za and everyspark.cc", type: "info" },
    { id: "log-3", timestamp: "15:01:08", message: "Sovereign SSO session synchronized with secure RSA-2048 key.", type: "success" }
  ]);

  const addLog = (message: string, type: LogEvent["type"] = "info") => {
    const newLog: LogEvent = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      message,
      type
    };
    setLogs(prev => [newLog, ...prev.slice(0, 15)]);
  };

  // Student portal simulated state
  const [studentPlaylists, setStudentPlaylists] = useState([
    { id: "play-1", title: "Graad 10: Inleiding tot Grondkunde", modules: 4, progress: 75, completed: false },
    { id: "play-2", title: "Graad 11: Volhoubare Besproeiing", modules: 6, progress: 33, completed: false },
    { id: "play-3", title: "Graad 12: Dieregesondheid & Inentings", modules: 5, progress: 100, completed: true }
  ]);

  const [tasks, setTasks] = useState([
    { id: "task-1", title: "Grondmonster pH-toets (Praktiese Taak)", status: "pending", dueDate: "Vandag" },
    { id: "task-2", title: "Drip-besproeiing pypuitleg skets", status: "completed", dueDate: "Môre" },
    { id: "task-3", title: "Skryf van 'n Kuddebestuursplan", status: "pending", dueDate: "3 Julie" }
  ]);

  // Report Card Generator simulated state
  const [studentNameInput, setStudentNameInput] = useState("Gustav Gropp");
  const [studentGradeInput, setStudentGradeInput] = useState("Graad 10");
  const [assessmentScore, setAssessmentScore] = useState("84%");
  const [selectedTopic, setSelectedTopic] = useState("Grondkunde");
  const [generatedReport, setGeneratedReport] = useState<string | null>(null);
  const [generatingReport, setGeneratingReport] = useState(false);

  // Custom Rubric Builder state
  const [rubricCriteria, setRubricCriteria] = useState([
    { id: "crit-1", metric: "Tegniese Uitvoering", maxPoints: 10, weight: "40%" },
    { id: "crit-2", metric: "Analitiese Waarneming", maxPoints: 10, weight: "30%" },
    { id: "crit-3", metric: "Veiligheid & KMI Protokol", maxPoints: 5, weight: "30%" }
  ]);
  const [newCriteriaMetric, setNewCriteriaMetric] = useState("");
  const [newCriteriaWeight, setNewCriteriaWeight] = useState("20%");

  // Spreadsheet Reconciliation State
  const [spreadsheets, setSpreadsheets] = useState<SpreadsheetRow[]>([
    { id: 1, sourceUid: "CLEVER_KZN_019", targetMfe: "leer.boerki.co.za", capsMetric: "MAT_ALGEBRA_G10", status: "unreconciled", reconciledValue: "R 24,000" },
    { id: 2, sourceUid: "MATIFIC_KZN_044", targetMfe: "leer.boerki.co.za", capsMetric: "SCI_SOIL_PH_G11", status: "unreconciled", reconciledValue: "R 18,500" },
    { id: 3, sourceUid: "CLEVER_VRY_002", targetMfe: "admin.boerki.co.za", capsMetric: "AGRI_ANIMAL_G12", status: "unreconciled", reconciledValue: "R 42,000" },
    { id: 4, sourceUid: "SYSTEM_ERR_091", targetMfe: "invalid_subdomain", capsMetric: "NULL_VOID", status: "error", reconciledValue: "R 0" }
  ]);
  const [reconciliationRunning, setReconciliationRunning] = useState(false);
  const [spreadsheetFileMapped, setSpreadsheetFileMapped] = useState(true);

  // API Console State
  const [selectedEndpoint, setSelectedEndpoint] = useState("GET /api/v1/telemetry");
  const [apiConsoleResponse, setApiConsoleResponse] = useState<string>(
    JSON.stringify({ status: "ready", system: "MFE Orchestrator Core" }, null, 2)
  );
  const [executingApi, setExecutingApi] = useState(false);

  // Forms state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSuccess, setContactSuccess] = useState(false);

  // Sync theme changes with documentElement and state
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("theme-dark", "theme-light");
    root.classList.add(`theme-${theme}`);
    try {
      window.localStorage.setItem("boerki-theme", theme);
    } catch {}
  }, [theme]);

  // Sync skin changes with local storage and documentElement class list
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("skin-boerki", "skin-everyspark");
    root.classList.add(`skin-${skin}`);
    try {
      window.localStorage.setItem("boerki-skin", skin);
    } catch {}
  }, [skin]);

  // Sync custom CI parameters with root style variables
  useEffect(() => {
    const root = document.documentElement;
    if (customCI) {
      root.style.setProperty("--accent-color", customCI.accentColor);
      root.style.setProperty("--accent-hover", customCI.accentHover);
      root.style.setProperty("--border-accent", `${customCI.accentColor}50`);
      root.style.setProperty("--bg-base", customCI.bgBase);
      root.style.setProperty("--bg-panel", customCI.bgPanel);
      root.style.setProperty("--text-main", customCI.textMain);
      root.style.setProperty("--text-muted", customCI.textMuted);
      root.style.setProperty("--border-main", customCI.borderMain);
      root.style.setProperty("--border-radius-factor", customCI.radiusFactor.toString());
      try {
        window.localStorage.setItem("boerki-unified-ci", JSON.stringify(customCI));
      } catch {}
    } else {
      root.style.removeProperty("--accent-color");
      root.style.removeProperty("--accent-hover");
      root.style.removeProperty("--border-accent");
      root.style.removeProperty("--bg-base");
      root.style.removeProperty("--bg-panel");
      root.style.removeProperty("--text-main");
      root.style.removeProperty("--text-muted");
      root.style.removeProperty("--border-main");
      root.style.removeProperty("--border-radius-factor");
      try {
        window.localStorage.removeItem("boerki-unified-ci");
      } catch {}
    }
  }, [customCI, skin]);

  const handleResetDesign = () => {
    setCustomCI(null);
    addLog("Design system parameters restored to default brand shell parameters.", "info");
  };

  const handleUpdateDesign = (updated: Partial<CustomCISettings>) => {
    setCustomCI(prev => {
      const current = prev || {
        accentColor: defaultColors[skin].accentColor,
        accentHover: defaultColors[skin].accentHover,
        bgBase: theme === "dark" ? "#0b1727" : "#f1f5f9",
        bgPanel: theme === "dark" ? "#0f172a" : "#ffffff",
        textMain: theme === "dark" ? "#ffffff" : "#0b1727",
        textMuted: theme === "dark" ? "#94a3b8" : "#475569",
        borderMain: theme === "dark" ? "rgba(59, 130, 246, 0.3)" : "#cbd5e1",
        radiusFactor: 1
      };
      return { ...current, ...updated };
    });
  };

  const triggerSSOSync = () => {
    setIsSyncing(true);
    addLog("Re-authenticating multi-layered SSO keys across MFE subdomains...", "warning");
    setTimeout(() => {
      setSsoSynced(true);
      setIsSyncing(false);
      addLog("SSO keys broadcast complete. Signature: HS256-JWT-v4.0.1", "success");
    }, 1200);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail) return;
    setContactSuccess(true);
    addLog(`Navraag ingedien vanaf ${contactName} (${contactEmail})`, "success");
    setTimeout(() => {
      setContactSuccess(false);
      setContactName("");
      setContactEmail("");
      setContactMsg("");
    }, 4000);
  };

  const handleReconcileSpreadsheet = () => {
    setReconciliationRunning(true);
    addLog("Analyzing Clever & Matific spreadsheet pipelines...", "info");
    setTimeout(() => {
      setSpreadsheets(prev => prev.map(row => {
        if (row.targetMfe.includes("boerki.co.za") || row.targetMfe.includes("everyspark.cc") || row.targetMfe.includes("leer.")) {
          return { ...row, status: "matched" };
        }
        return { ...row, status: "error" };
      }));
      setReconciliationRunning(false);
      addLog("Spreadsheet pipelines processed: 3 matched, 1 flagged with domain routing error.", "success");
    }, 1800);
  };

  const handleAddCriteria = () => {
    if (!newCriteriaMetric) return;
    const newCrit = {
      id: `crit-${Date.now()}`,
      metric: newCriteriaMetric,
      maxPoints: 10,
      weight: newCriteriaWeight
    };
    setRubricCriteria(prev => [...prev, newCrit]);
    setNewCriteriaMetric("");
    addLog(`Rubriek kriteria bygevoeg: ${newCriteriaMetric}`, "info");
  };

  const handleDeleteCriteria = (id: string) => {
    setRubricCriteria(prev => prev.filter(c => c.id !== id));
    addLog("Rubriek kriteria verwyder.", "info");
  };

  const handleGenerateReport = () => {
    if (!studentNameInput) return;
    setGeneratingReport(true);
    addLog(`Generering van CAPS vorderingsverslag vir ${studentNameInput}...`, "info");
    setTimeout(() => {
      const feedback = skin === "boerki" 
        ? `${studentNameInput} het uitstekende vordering getoon in die onderwerp van ${selectedTopic}. Die assessering van ${assessmentScore} dui op 'n deeglike begrip van tegniese landbou-praktyke en goeie nakoming van CAPS-standaarde.`
        : `${studentNameInput} has shown excellent progress in the field of ${selectedTopic}. The diagnostic score of ${assessmentScore} reflects a comprehensive mastery of standard agricultural methodologies and alignment with core syllabus matrices.`;
      setGeneratedReport(feedback);
      setGeneratingReport(false);
      addLog(`Rapport suksesvol geformuleer vir ${studentNameInput}.`, "success");
    }, 1500);
  };

  const handleRunApiEndpoint = () => {
    setExecutingApi(true);
    setTimeout(() => {
      let res = {};
      if (selectedEndpoint.includes("telemetry")) {
        res = {
          status: "active",
          activeShell: skin.toUpperCase(),
          activeTheme: theme.toUpperCase(),
          ssoSecure: ssoSynced,
          networkTopology: "South Africa Edge Router Zone v1.5",
          latencies: TOPOLOGY.map(t => ({ domain: skin === "boerki" ? t.boerkiHost : t.sparkHost, ping: t.latency })),
          reconciledRecords: spreadsheets.filter(s => s.status === "matched").length
        };
      } else if (selectedEndpoint.includes("sso")) {
        res = {
          ssoSynced,
          timestamp: new Date().toISOString(),
          cryptographicSignature: "RS256.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6Ikd1c3RhdiI...[TRUNCATED]"
        };
      } else {
        res = {
          playlistsCount: studentPlaylists.length,
          adaptiveNodes: studentPlaylists.map(p => ({ label: p.title, status: p.completed ? "verified" : "active" }))
        };
      }
      setApiConsoleResponse(JSON.stringify(res, null, 2));
      setExecutingApi(false);
      addLog(`API endpoint uitgevoer: ${selectedEndpoint}`, "success");
    }, 800);
  };

  const downloadWhitepaper = (title: string) => {
    addLog(`Simuleer aflaai van: ${title}`, "info");
    alert(`Sukses: ${title} is gesimuleer vir aflaai.`);
  };

  const activeHost = skin === "boerki" 
    ? TOPOLOGY.find(t => t.id === activeMfe)?.boerkiHost 
    : TOPOLOGY.find(t => t.id === activeMfe)?.sparkHost;

  return (
    <div 
      className={`min-h-screen bg-bg text-ink font-sans transition-colors duration-300 theme-${theme} skin-${skin}`} 
      id="app-root"
      style={{
        "--accent-color": activeAccent,
        "--accent-hover": activeAccentHover,
        "--border-accent": `${activeAccent}50`
      } as React.CSSProperties}
    >
      
      {/* HEADER BAR (With Orchestration Modes Switcher) */}
      <header className="sticky top-0 bg-bg/95 backdrop-blur-md border-b border-border-accent z-50 py-2 transition-all duration-300">
        <div className="container max-w-6xl mx-auto px-8 flex justify-between items-center w-full gap-4">
          <div className="flex items-center gap-4">
            <div className="font-sans text-lg font-bold tracking-tight text-accent flex items-center gap-2 select-none">
              {skin === "boerki" ? (
                <span className="flex items-center gap-1.5">
                  <BoerkiLogo className="w-6 h-6" />
                  <span className="font-sans text-sm md:text-base font-bold tracking-tight text-ink">
                    BOER<span className="text-accent font-extrabold">ki</span>
                  </span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <EverySparkLogo className="w-6 h-6" />
                  <span className="font-sans text-sm md:text-base font-bold tracking-tight text-ink">
                    Every<span className="text-accent font-extrabold">Spark</span>
                  </span>
                </span>
              )}
            </div>
            
            {/* View Mode Switching Slider */}
            <div className="hidden lg:flex items-center bg-glass border border-border-accent/40 rounded-full p-0.5 shadow-inner gap-0.5 ml-1">
              <button 
                onClick={() => {
                  setViewMode("public");
                  addLog("Switched viewport to Pure Public Landing Page Mode", "info");
                }}
                className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${viewMode === "public" ? "bg-accent text-bg shadow-sm" : "opacity-60 text-ink hover:opacity-100"}`}
              >
                HOME
              </button>
              <button 
                onClick={() => {
                  setViewMode("orchestrator");
                  addLog("Switched viewport to MFE Dev Orchestrator Mode", "warning");
                }}
                className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${viewMode === "orchestrator" ? "bg-accent text-bg shadow-sm" : "opacity-60 text-ink hover:opacity-100"}`}
              >
                Dev Reference
              </button>
            </div>
          </div>

          {/* Middle part: Navigation Links (mimics boerki.co.za header when in public view) */}
          {viewMode === "public" && (
            <div id="nav-links" className="hidden md:flex gap-6 items-center text-[10px] uppercase tracking-[0.2em] font-medium relative">
              <a href="#hero" className="hover:text-accent transition-colors">
                TUIS
              </a>
              
              <div 
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="hover:text-accent transition-colors flex items-center gap-1 uppercase tracking-[0.2em] font-medium text-[10px] cursor-pointer"
                >
                  GEBRUIKSGEVALLE <ChevronDown size={10} className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
                </button>
                
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-bg border border-border-accent rounded-xl p-4 shadow-2xl z-50 flex flex-col text-left font-sans normal-case tracking-normal"
                    >
                      <div className="flex flex-col gap-1">
                        {[
                          "Tuisskool Ouer Oplossing",
                          "Skole Integrasie",
                          "Korporatiewe KMI",
                          "Ed-tegnologie"
                        ].map((uc) => (
                          <button
                            key={uc}
                            onClick={() => {
                              setActiveUseCase(uc);
                              setDropdownOpen(false);
                              addLog(`Opened use case details: ${uc}`, "info");
                            }}
                            className="w-full text-left px-3 py-2.5 rounded-lg text-[13px] font-semibold text-ink hover:text-accent hover:bg-accent/10 transition-colors cursor-pointer"
                          >
                            {uc}
                          </button>
                        ))}
                      </div>
                      
                      {/* Badge Divider & Badge from screenshot */}
                      <div className="mt-3 pt-3 border-t border-border-accent/20 flex justify-center">
                        <div className="inline-flex items-center gap-2 border border-accent/40 bg-accent/5 px-3 py-1.5 rounded-full text-[9px] uppercase font-bold tracking-[0.15em] text-accent select-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                          KWEETIGE INTELLIGENSIE
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button 
                onClick={() => {
                  setProfileOpen(true);
                  addLog("Opened user profile interface", "info");
                }}
                className="hover:text-accent transition-colors uppercase tracking-[0.2em] font-medium text-[10px] cursor-pointer"
              >
                PROFIEL
              </button>

              <a href="#kontak" className="hover:text-accent transition-colors">
                CONTACT
              </a>
            </div>
          )}

          {/* Global Controls */}
          <div className="flex items-center gap-4">
            {/* Shell Selector */}
            <div className="flex items-center gap-2 bg-glass/60 border border-border-accent/30 rounded-lg px-3 py-1.5">
              <Globe size={13} className="text-accent" />
              <select
                value={skin}
                onChange={(e) => {
                  const nextSkin = e.target.value as SkinState;
                  setSkin(nextSkin);
                  if (customCI) {
                    setCustomCI(prev => {
                      if (!prev) return null;
                      return {
                        ...prev,
                        accentColor: defaultColors[nextSkin].accentColor,
                        accentHover: defaultColors[nextSkin].accentHover,
                      };
                    });
                  }
                  addLog(`Brand skin changed to ${nextSkin.toUpperCase()}`, "warning");
                }}
                className="bg-transparent text-[11px] font-bold uppercase tracking-wider text-ink border-none focus:outline-none cursor-pointer"
              >
                <option value="boerki" className="bg-bg text-ink">BOERki (Blue)</option>
                <option value="everyspark" className="bg-bg text-ink">EverySpark (Teal)</option>
              </select>
            </div>

            {/* Theme Toggler */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full bg-glass hover:bg-accent/10 border border-border-accent/20 text-accent transition-all cursor-pointer"
              title="Toggle theme mode"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* CI Palette Drawer Toggler */}
            <button 
              onClick={() => setCustomizerOpen(true)}
              className="p-2 rounded-full bg-glass hover:bg-accent/10 border border-border-accent/20 text-accent transition-all cursor-pointer"
              title="CI Style Strap-on Editor"
            >
              <Palette size={16} />
            </button>

            {/* Burger Menu Toggle */}
            <button 
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-full bg-glass hover:bg-accent/10 border border-border-accent/20 text-accent cursor-pointer"
              title="Open Navigation Menu"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* COLLAPSIBLE KIESLYS SIDEBAR NAV */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-80 md:w-96 bg-bg border-l border-border-accent/30 h-full p-6 flex flex-col z-10 overflow-y-auto"
            >
              {/* Sidebar Header */}
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-border-accent/10">
                <span className="font-sans text-xl font-bold text-ink flex items-center gap-2 select-none">
                  Kieslys
                </span>
                <button 
                  onClick={() => setSidebarOpen(false)} 
                  className="p-1.5 rounded-full hover:bg-accent/10 text-ink hover:text-accent transition-colors cursor-pointer"
                  title="Sluit Kieslys"
                >
                  <X size={20} />
                </button>
              </div>

              {/* View Mode Quick Swapper */}
              <div className="bg-glass/40 border border-border-accent/20 rounded-xl p-1 flex gap-1 mb-6">
                <button 
                  onClick={() => { setViewMode("public"); setSidebarOpen(false); addLog("Switched to Public View via Kieslys", "info"); }}
                  className={`flex-1 py-1.5 text-center text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${viewMode === "public" ? "bg-accent text-bg shadow" : "text-ink opacity-60 hover:opacity-100"}`}
                >
                  Public Mode
                </button>
                <button 
                  onClick={() => { setViewMode("orchestrator"); setSidebarOpen(false); addLog("Switched to Orchestrator View via Kieslys", "warning"); }}
                  className={`flex-1 py-1.5 text-center text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${viewMode === "orchestrator" ? "bg-accent text-bg shadow" : "text-ink opacity-60 hover:opacity-100"}`}
                >
                  Orchestrator
                </button>
              </div>

              {/* Scrollable Navigation Sections */}
              <div className="flex-1 space-y-6 pb-8">
                {/* General Nav */}
                <div className="space-y-1">
                  <button 
                    onClick={() => {
                      setSidebarOpen(false);
                      const el = document.getElementById("hero");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                      addLog("Navigated to Home section", "info");
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-ink hover:text-accent hover:bg-accent/10 transition-all text-left cursor-pointer"
                  >
                    <Info size={16} className="text-accent" />
                    <span>Oor Ons</span>
                  </button>
                  <button 
                    onClick={() => {
                      setSidebarOpen(false);
                      const el = document.getElementById("kontak");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                      addLog("Navigated to Contact section", "info");
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-ink hover:text-accent hover:bg-accent/10 transition-all text-left cursor-pointer"
                  >
                    <Mail size={16} className="text-accent" />
                    <span>Kontak</span>
                  </button>
                </div>

                {/* GEBRUIKSGEVALLE SECTION */}
                <div>
                  <h4 className="px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-accent/80 mb-2 select-none">
                    GEBRUIKSGEVALLE
                  </h4>
                  <div className="space-y-1">
                    {[
                      { name: "Tuisskool Ouer Oplossing", icon: BookOpen },
                      { name: "Skole Integrasie", icon: Globe },
                      { name: "Korporatiewe KMI", icon: Cpu },
                      { name: "Ed-tegnologie", icon: Zap }
                    ].map((item) => (
                      <button
                        key={item.name}
                        onClick={() => {
                          setActiveUseCase(item.name);
                          setSidebarOpen(false);
                          addLog(`Selected Use Case: ${item.name}`, "info");
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-ink hover:text-accent hover:bg-accent/10 transition-all text-left cursor-pointer"
                      >
                        <item.icon size={16} className="opacity-75 text-accent" />
                        <span>{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* HULPBRONNE & GROEI SECTION */}
                <div>
                  <h4 className="px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-accent/80 mb-2 select-none">
                    HULPBRONNE & GROEI
                  </h4>
                  <div className="space-y-1">
                    {[
                      { name: "Opleiding en Ontwikkeling", icon: GraduationCap, action: () => setTrainingOpen(true) },
                      { name: "Navorsing", icon: FileText, action: () => {
                        const el = document.getElementById("academic-insights");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                        addLog("Scrolled to Academic Research section", "info");
                      }},
                      { name: "Gemeenskap", icon: Users, action: () => setForumOpen(true) },
                      { name: "My Profiel", icon: User, action: () => setProfileOpen(true) },
                      { name: "Boodskappe", icon: MessageSquare, action: () => setBoodskappeOpen(true) },
                      { name: "Admin Dashboard", icon: Settings, action: () => setViewMode("orchestrator") }
                    ].map((item) => (
                      <button
                        key={item.name}
                        onClick={() => {
                          setSidebarOpen(false);
                          item.action();
                          addLog(`Opened ${item.name} from Kieslys`, "info");
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-ink hover:text-accent hover:bg-accent/10 transition-all text-left cursor-pointer"
                      >
                        <item.icon size={16} className="opacity-75 text-accent" />
                        <span>{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Whitepapers Download Button */}
              <div className="pt-4 border-t border-border-accent/10 mt-auto">
                <button 
                  onClick={() => {
                    addLog("Initiating Whitepaper bundle download (PDF package)", "success");
                    alert("Witpapier Pakket word nou afgelaai (Downloaded 4 Academic Whitepapers)...");
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-accent hover:text-bg transition-all shadow-md cursor-pointer"
                >
                  <Download size={14} />
                  <span>DIE 4 WITPAPIERE</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* STYLE OVERRIDE DECORATOR DRAP PANEL */}
      <AnimatePresence>
        {customizerOpen && (
          <div className="fixed inset-0 z-50 flex justify-start">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCustomizerOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.aside 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              className="relative w-80 md:w-96 bg-bg-panel border-r border-border-main p-8 h-full flex flex-col z-10 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-border-main">
                <span className="font-serif text-xl font-bold flex items-center gap-2">
                  <Palette className="text-accent" /> CI customizer Panel
                </span>
                <button onClick={() => setCustomizerOpen(false)} className="text-text-muted hover:text-text-main">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 flex-1 text-xs">
                <p className="opacity-60 leading-relaxed font-mono">
                  Modify dynamic CSS parameters on the fly. Real-time rendering guarantees compliance across all modular multi-layered MFE routes.
                </p>

                {/* Accent Color picker */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted">Primary Accent Accent</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="color" 
                      value={activeAccent}
                      onChange={(e) => handleUpdateDesign({ accentColor: e.target.value, accentHover: `${e.target.value}dd` })}
                      className="w-10 h-10 rounded border border-border-main cursor-pointer bg-transparent"
                    />
                    <input 
                      type="text" 
                      value={activeAccent.toUpperCase()}
                      onChange={(e) => handleUpdateDesign({ accentColor: e.target.value, accentHover: `${e.target.value}dd` })}
                      className="flex-1 bg-glass border border-border-main rounded px-3 py-2 font-mono text-center text-text-main"
                    />
                  </div>
                </div>

                {/* Base BG picker */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted">Base Background</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="color" 
                      value={customCI?.bgBase || (theme === "dark" ? "#0b1727" : "#f1f5f9")}
                      onChange={(e) => handleUpdateDesign({ bgBase: e.target.value })}
                      className="w-10 h-10 rounded border border-border-main cursor-pointer bg-transparent"
                    />
                    <span className="font-mono text-text-muted">Background Slate Tone</span>
                  </div>
                </div>

                {/* Panel BG picker */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted">Panel Background</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="color" 
                      value={customCI?.bgPanel || (theme === "dark" ? "#0f172a" : "#ffffff")}
                      onChange={(e) => handleUpdateDesign({ bgPanel: e.target.value })}
                      className="w-10 h-10 rounded border border-border-main cursor-pointer bg-transparent"
                    />
                    <span className="font-mono text-text-muted">Card and Container Tone</span>
                  </div>
                </div>

                {/* Border curves slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-text-muted">
                    <span>Border Curve factor</span>
                    <span className="text-accent font-mono">{customCI?.radiusFactor !== undefined ? customCI.radiusFactor : 1}x</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="2" 
                    step="0.25"
                    value={customCI?.radiusFactor !== undefined ? customCI.radiusFactor : 1}
                    onChange={(e) => handleUpdateDesign({ radiusFactor: parseFloat(e.target.value) })}
                    className="w-full accent-accent cursor-pointer"
                  />
                </div>

                {/* Custom Token Block */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted">Generated CSS Tokens</label>
                  <pre className="bg-black text-slate-300 p-4 rounded text-[10px] font-mono overflow-x-auto border border-border-main">
{`:root {
  --accent-color: ${activeAccent};
  --bg-base: ${customCI?.bgBase || (theme === "dark" ? "#0b1727" : "#f1f5f9")};
  --bg-panel: ${customCI?.bgPanel || (theme === "dark" ? "#0f172a" : "#ffffff")};
  --radius-factor: ${customCI?.radiusFactor !== undefined ? customCI.radiusFactor : 1};
}`}
                  </pre>
                  <button 
                    onClick={() => {
                      const css = `:root {
  --accent-color: ${activeAccent};
  --bg-base: ${customCI?.bgBase || (theme === "dark" ? "#0b1727" : "#f1f5f9")};
  --bg-panel: ${customCI?.bgPanel || (theme === "dark" ? "#0f172a" : "#ffffff")};
  --radius-factor: ${customCI?.radiusFactor !== undefined ? customCI.radiusFactor : 1};
}`;
                      navigator.clipboard.writeText(css);
                      addLog("CI design stylesheet token copied to clipboard.", "success");
                    }}
                    className="w-full py-2.5 bg-accent hover:bg-accent-hover text-bg rounded text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md"
                  >
                    <Copy size={14} /> Copy Design Tokens
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-border-main flex gap-2">
                <button 
                  onClick={handleResetDesign}
                  className="flex-1 py-3 bg-glass border border-border-main hover:bg-glass/80 text-[10px] font-bold uppercase tracking-wider text-text-main cursor-pointer"
                >
                  Reset Default
                </button>
                <button 
                  onClick={() => {
                    try {
                      window.localStorage.setItem("boerki-skin", skin);
                      window.localStorage.setItem("boerki-theme", theme);
                      if (customCI) {
                        window.localStorage.setItem("boerki-unified-ci", JSON.stringify(customCI));
                      } else {
                        window.localStorage.removeItem("boerki-unified-ci");
                      }
                      addLog("Sukses: Alle korporatiewe identiteit en pasgemaakte belynings is suksesvol gestoor.", "success");
                    } catch (err) {
                      addLog("Kon nie pasgemaakte instellings stoor nie.", "error");
                    }
                    setCustomizerOpen(false);
                  }}
                  className="flex-1 py-3 bg-accent hover:bg-accent-hover text-bg text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Settings
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* VIEWPORT LAYOUT 1: PURE LANDING PAGE VIEW (The /boerki-main representation) */}
      {viewMode === "public" && (
        <div className="animate-fadeIn">
          {/* Main Hero */}
          <section id="hero" className="container max-w-6xl mx-auto px-8 pt-24 pb-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Hero Text */}
              <motion.div 
                id="hero-content"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="inline-block border border-accent/30 bg-accent/10 text-accent px-3 py-1 text-[10px] uppercase font-bold tracking-[0.2em] mb-6 rounded-sm">
                  {TRANSLATIONS[skin].badge}
                </div>
                <h1 id="hero-title" className="font-sans text-2xl md:text-3.5xl lg:text-4xl font-bold tracking-tight leading-tight mb-8 flex flex-wrap items-center gap-3">
                  {skin === "boerki" ? (
                    <>
                      <BoerkiLogo />
                      <span>BOER<span className="text-accent font-extrabold">ki</span>, kunsmatige Inteligensie</span>
                    </>
                  ) : (
                    <>
                      <EverySparkLogo />
                      <span>Every<span className="text-accent font-extrabold">Spark</span>, Artificial Intelligence</span>
                    </>
                  )}
                </h1>
                <p id="hero-description" className="text-base lg:text-lg opacity-70 leading-relaxed max-w-lg mb-10 font-light">
                  {TRANSLATIONS[skin].desc}
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => {
                      setViewMode("orchestrator");
                      setActiveMfe("leer");
                      addLog("Mounted Student learning MFE via CTA link", "info");
                    }}
                    id="cta-button-primary"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-bg text-[11px] font-bold uppercase tracking-widest rounded-sm hover:bg-white hover:text-bg transition-all transform hover:-translate-y-1 active:translate-y-0 cursor-pointer"
                  >
                    {TRANSLATIONS[skin].ctaPrimary}
                    <ArrowRight size={14} />
                  </button>
                  <a 
                    id="cta-button-secondary"
                    href="#kontak" 
                    className="inline-flex items-center gap-3 px-8 py-4 border border-border-accent text-accent text-[11px] font-bold uppercase tracking-widest rounded-sm hover:bg-accent hover:text-bg transition-all transform hover:-translate-y-1 active:translate-y-0"
                  >
                    {TRANSLATIONS[skin].ctaSecondary}
                  </a>
                </div>
              </motion.div>

              {/* Visual Plate (Stunning animated circles and neon accents) */}
              <motion.div 
                id="hero-visual"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                className="relative aspect-[4/3] lg:h-[500px] bg-gradient-to-br from-[#0b1727] to-[#040914] border border-border-accent rounded-sm overflow-hidden shadow-2xl"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15)_0%,transparent_70%)]" />
                
                <div id="visual-overlay" className="absolute bottom-8 left-8 text-[10px] uppercase tracking-[0.3em] opacity-40">
                  EST. 2026 &copy; BOERKI &amp; EVERYSPARK
                </div>

                {/* Abstract Decorative Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 border border-accent/20 rounded-full animate-[spin_35s_linear_infinite]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/5 h-3/5 border border-accent/10 rounded-full animate-[spin_25s_linear_infinite_reverse]" />
                
                {/* Embedded Topology lines mimicking MFE routers */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/5 h-2/5 border border-dashed border-accent/15 rounded-full" />

                {/* Pulsing data nodes */}
                <div className="absolute top-1/4 right-1/4 w-3.5 h-3.5 bg-accent rounded-full blur-xs animate-pulse" />
                <div className="absolute bottom-1/3 left-1/4 w-2.5 h-2.5 bg-accent/60 rounded-full blur-xs animate-pulse delay-500" />
                <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-accent/40 rounded-full blur-xs animate-pulse delay-1000" />
              </motion.div>
            </div>
          </section>

          {/* Strategic Features Grid */}
          <section id="features" className="bg-glass/30 border-y border-border-accent py-24">
            <div className="container max-w-6xl mx-auto px-8">
              <div className="mb-20 text-center">
                <span className="text-accent uppercase tracking-[0.3em] text-[10px] mb-4 block font-medium">
                  {TRANSLATIONS[skin].featuresSub}
                </span>
                <h2 className="font-serif text-3xl mb-4">
                  {TRANSLATIONS[skin].featuresTitle}
                </h2>
                <div className="w-16 h-px bg-accent mx-auto opacity-50" />
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <FeatureCard 
                  id="feature-1"
                  number="01" 
                  title={skin === "boerki" ? "Vanlyn-Eerste PWA" : "Offline-First Framework"} 
                  description={skin === "boerki" 
                    ? "Gestruktureer om te funksioneer in KZN en Vrystaat se landelike kwintiel 1-3 skole met beperkte konnektiwiteit."
                    : "Specifically engineered to function perfectly across rural schools with limited bandwidth or electricity."}
                  icon={<Shield className="text-accent/60" size={20} />}
                />
                <FeatureCard 
                  id="feature-2"
                  number="02" 
                  title={skin === "boerki" ? "Sistemiese Belyning" : "Syllabus Alignment"} 
                  description={skin === "boerki" 
                    ? "Volledig nakomend aan die DBO se Nasionale Protokol vir Assessering met outomatiese verslaggenerering."
                    : "Compliant with national assessment protocols, delivering instant grading, metric analysis, and reports."}
                  icon={<Users className="text-accent/60" size={20} />}
                />
                <FeatureCard 
                  id="feature-3"
                  number="03" 
                  title={skin === "boerki" ? "Drie-Stroom Model" : "Three Stream Engine"} 
                  description={skin === "boerki" 
                    ? "Akkommodeer akademiese asook Tegnies-Beroeps en Tegnies-Okkuperende vakke tegelykertyd."
                    : "Accommodates both academic and technical vocational routes with hyper-customized logical progress paths."}
                  icon={<Zap className="text-accent/60" size={20} />}
                />
              </div>
            </div>
          </section>

          {/* Argitektuur Section */}
          <section id="argitektuur" className="py-24 overflow-hidden">
            <div className="container max-w-6xl mx-auto px-8">
              <div className="flex flex-col lg:flex-row gap-16 items-center">
                <motion.div 
                  className="lg:w-1/2 order-2 lg:order-1"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="relative p-10 border border-border-accent bg-glass/20 rounded-sm">
                    <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Cpu className="text-accent mb-2" size={24} />
                        <h4 className="font-serif text-lg">{skin === "boerki" ? "Granulêre Meting" : "Granular Analytics"}</h4>
                        <p className="text-xs opacity-60 font-light leading-relaxed">
                          {skin === "boerki" 
                            ? "Data modelle wat beide CAPS bevoegdhede asook sagte 21ste-eeuse vaardighede weerspieël."
                            : "Advanced mathematical structures tracking technical competencies as well as soft communication traits."}
                        </p>
                      </div>
                      <div className="space-y-3">
                        <Droplets className="text-accent mb-2" size={24} />
                        <h4 className="font-serif text-lg">{skin === "boerki" ? "Playlist Enjin" : "Playlist Engine"}</h4>
                        <p className="text-xs opacity-60 font-light leading-relaxed">
                          {skin === "boerki" 
                            ? "Universal Design for Learning (UDL) gebaseerde hiërargiese logikabome vir gepersonaliseerde take."
                            : "Hierarchical learning tree playlists driven by Universal Design for Learning parameters."}
                        </p>
                      </div>
                      <div className="space-y-3">
                        <MapIcon className="text-accent mb-2" size={24} />
                        <h4 className="font-serif text-lg">{skin === "boerki" ? "Slim Sinkronisasie" : "Resilient Sync"}</h4>
                        <p className="text-xs opacity-60 font-light leading-relaxed">
                          {skin === "boerki" 
                            ? "Datakluise met agtergrond-queueing vir wanneer lae-bandwydte konnektiwiteit wel bespeur word."
                            : "Internal data safes with non-blocking background queue synchronization to protect user records."}
                        </p>
                      </div>
                      <div className="space-y-3">
                        <Tractor className="text-accent mb-2" size={24} />
                        <h4 className="font-serif text-lg">{skin === "boerki" ? "Handel-Gesentreerd" : "Vocational Ready"}</h4>
                        <p className="text-xs opacity-60 font-light leading-relaxed">
                          {skin === "boerki" 
                            ? "Ondersteun portefeulje ontwikkeling (PATs) en assesserings vir beroepsgereedheid."
                            : "Directly assists Practical Assessment Tasks (PATs) and portfolio collection for quick trade readiness."}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  className="lg:w-1/2 order-1 lg:order-2"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <span className="text-accent uppercase tracking-[0.4em] text-[10px] mb-6 block">
                    {skin === "boerki" ? "Akademiese Onderbou" : "Academic Integrity"}
                  </span>
                  <h2 className="font-serif text-4xl lg:text-5xl mb-6 leading-tight">
                    {skin === "boerki" ? (
                      <>Meer as 'n platform. <br/><span className="italic opacity-80">'n Analitiese ekosisteem.</span></>
                    ) : (
                      <>More than an LMS. <br/><span className="italic opacity-80">A sovereign workspace.</span></>
                    )}
                  </h2>
                  <p className="text-sm lg:text-base opacity-70 font-light leading-relaxed mb-8">
                    {skin === "boerki" 
                      ? "Die implementering van opvoedkundige tegnologie verby hoë-profiel stedelike skole vereis fundamentele ingenieursverskuiwings. Gewone wolkgebaseerde stelsels faal in die Suid-Afrikaanse platteland as gevolg van load shedding en ongelyke toegang. BOERki fokus op skaalbaarheid plaaslik."
                      : "Sustaining state educational technology outside hyper-connected urban schools requires a fundamental rethink. Standard SaaS software breaks during load-shedding and high-cost mobile data periods. We focus on resilient offline architecture first."}
                  </p>
                  <ul className="space-y-4">
                    {[
                      skin === "boerki" ? "Zero-rated dataverkeer op gewilde mobiele netwerke." : "Zero-rated data partnerships with regional operators.",
                      skin === "boerki" ? "Onderwyser paneelborde vir vinnige data interpretasie." : "Instructor dashboards with diagnostic analytics capabilities.",
                      skin === "boerki" ? "Integrasie met oop-bron platforms (Siyavula ens.)." : "Open-source content integrations (such as Siyavula).",
                      skin === "boerki" ? "Aksiegerigte intydse waarskuwingstelsels vir VOO leerders." : "Predictive alert system indicating drop-out risks in FET phases."
                    ].map((item, i) => (
                      <motion.li 
                        key={i} 
                        className="flex items-center gap-4 text-sm opacity-80"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Partnerships & Contact Form */}
          <section id="vennote" className="py-24 bg-glass/10 border-t border-border-accent/40">
            <div className="container max-w-6xl mx-auto px-8">
              <div className="grid lg:grid-cols-2 gap-16">
                
                {/* Community info */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="bg-accent p-12 rounded-sm text-bg flex flex-col justify-between"
                  style={{ color: "var(--bg-base)" }}
                >
                  <div>
                    <h2 className="font-serif text-4xl lg:text-5xl mb-6 leading-tight">
                      {skin === "boerki" ? "Implementerings-vennote gesoek." : "Seeking Regional Pilot Partners."}
                    </h2>
                    <p className="text-sm lg:text-base mb-10 opacity-90 leading-relaxed font-medium">
                      {skin === "boerki" 
                        ? "Ons soek aktief skole binne die landbousektor en tegnologievennote in siviele ingenieurswese om ons stelsel te loods en skaal volgens Suid-Afrikaanse behoeftes."
                        : "We are actively partnering with agricultural schools, district offices, and technical developers to scale this offline framework across diverse communities."}
                    </p>
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-bg-base/20 flex items-center justify-center shrink-0">
                          <MessageSquare size={18} />
                        </div>
                        <div>
                          <h5 className="font-bold uppercase tracking-wider text-[10px]">
                            {skin === "boerki" ? "Deel in die ekosisteem" : "Share the Ecosystem"}
                          </h5>
                          <p className="text-xs opacity-80 mt-1">
                            {skin === "boerki" ? "Beta verenigbaarheidtoetse vir landbouskole." : "Active trial environments for registered institutes."}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-bg-base/20 flex items-center justify-center shrink-0">
                          <Globe size={18} />
                        </div>
                        <div>
                          <h5 className="font-bold uppercase tracking-wider text-[10px]">
                            {skin === "boerki" ? "Streeks Ontwikkeling" : "Sovereign Framework"}
                          </h5>
                          <p className="text-xs opacity-80 mt-1">
                            {skin === "boerki" ? "Tegnologiese vennootskappe met provinsiale onderwys." : "Deploy locally under district-guided governance."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      setViewMode("orchestrator");
                      setActiveMfe("admin");
                      addLog("Redirected to admin MFE via regional register CTA", "info");
                    }}
                    className="mt-10 px-8 py-4 bg-bg text-accent text-[11px] font-bold uppercase tracking-widest rounded-sm hover:bg-white hover:text-bg transition-all w-fit cursor-pointer shadow-lg"
                    style={{ backgroundColor: "var(--bg-base)", color: "var(--accent-color)" }}
                  >
                    {skin === "boerki" ? "Verken die MFE Admin Paneel" : "Verify Admin MFE Node"}
                  </button>
                </motion.div>

                {/* Contact Form */}
                <motion.div 
                  id="kontak"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="space-y-10"
                >
                  <div>
                    <h2 className="font-serif text-3xl lg:text-4xl mb-4">
                      {skin === "boerki" ? "Strukturele Navrae" : "Structural Inquiries"}
                    </h2>
                    <p className="opacity-60 text-sm font-light">
                      {skin === "boerki" 
                        ? "Dien 'n aansoek in vir stelseldemonstrasies by jou distrikskantoor of onafhanklike netwerk."
                        : "Submit a request to schedule edge architecture demonstrations for your cluster or independent group."}
                    </p>
                  </div>

                  {contactSuccess ? (
                    <div className="p-8 border border-accent bg-accent/10 rounded-sm text-center animate-pulse">
                      <CheckCircle className="mx-auto text-accent mb-4" size={32} />
                      <h4 className="font-serif text-xl mb-2">Suksesvol Ontvang!</h4>
                      <p className="text-xs opacity-80">Ons sal binnekort met u skool of distrikskantoor in verbinding tree.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <input 
                          type="text" 
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder={skin === "boerki" ? "NAAM EN VAN" : "FULL NAME"} 
                          className="w-full bg-glass border border-border-accent/40 p-4 text-[10px] tracking-widest uppercase focus:border-accent outline-none transition-colors" 
                        />
                        <input 
                          type="email" 
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder={skin === "boerki" ? "EPOS BESONDERHEDE" : "EMAIL ADDRESS"} 
                          className="w-full bg-glass border border-border-accent/40 p-4 text-[10px] tracking-widest uppercase focus:border-accent outline-none transition-colors" 
                        />
                      </div>
                      <textarea 
                        rows={4} 
                        value={contactMsg}
                        onChange={(e) => setContactMsg(e.target.value)}
                        placeholder={skin === "boerki" ? "SKOOL BESONDERHEDE / DOELWITTE" : "FACILITY DETAILS / OBJECTIVES"} 
                        className="w-full bg-glass border border-border-accent/40 p-4 text-[10px] tracking-widest uppercase focus:border-accent outline-none transition-colors resize-none"
                      ></textarea>
                      <button className="w-full py-4 bg-accent text-bg text-[11px] font-bold uppercase tracking-widest rounded-sm hover:bg-white hover:text-bg transition-all cursor-pointer shadow-md">
                        {skin === "boerki" ? "Versoek Konsultasie" : "Submit Consultation Request"}
                      </button>
                    </form>
                  )}

                  <div className="flex flex-wrap gap-8 pt-4">
                    <div className="flex items-center gap-3">
                      <Phone className="text-accent" size={14} />
                      <span className="text-[11px] tracking-[0.1em] opacity-60">+27 (0) 51 000 1234</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="text-accent" size={14} />
                      <span className="text-[11px] tracking-[0.1em] opacity-60">konsultasie@boerki.co.za</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* VIEWPORT LAYOUT 2: MULTI-LAYERED MFE ORCHESTRATOR SHELL */}
      {viewMode === "orchestrator" && (
        <div className="container max-w-7xl mx-auto px-4 md:px-8 py-8 animate-fadeIn flex flex-col lg:flex-row gap-8 flex-1">
          
          {/* MFE Router Control Sidebar */}
          <div className="w-full lg:w-72 shrink-0 space-y-6">
            
            {/* Status overview card */}
            <div className="bg-bg-panel border border-border-accent/30 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Orchestrator Host</span>
                <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                  ONLINE
                </span>
              </div>
              
              <div className="space-y-1">
                <div className="text-xs text-text-muted font-mono">Active Ecosystem Context:</div>
                <div className="text-sm font-bold text-accent font-mono truncate">
                  {skin === "boerki" ? "boerki.co.za APEX" : "everyspark.cc CATALYST"}
                </div>
              </div>

              {/* SSO state toggle */}
              <div className="pt-3 border-t border-border-main flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase text-text-muted tracking-wider">SSO Status</span>
                <button 
                  onClick={triggerSSOSync}
                  disabled={isSyncing}
                  className={`px-3 py-1 rounded text-[9px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all ${ssoSynced ? "bg-accent/10 text-accent hover:bg-accent/20 cursor-pointer" : "bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 cursor-pointer"}`}
                >
                  {isSyncing ? (
                    <RefreshCw size={9} className="animate-spin" />
                  ) : ssoSynced ? (
                    <CheckCircle size={9} />
                  ) : (
                    <AlertTriangle size={9} />
                  )}
                  {isSyncing ? "Syncing" : ssoSynced ? "Keys Linked" : "Unlinked"}
                </button>
              </div>
            </div>

            {/* MFE Mounting Navigation Rail */}
            <div className="bg-bg-panel border border-border-main rounded-xl p-4 shadow-sm">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 mb-3">Mounted Subdomains</h4>
              <nav className="space-y-1.5">
                {TOPOLOGY.map((mfe) => {
                  const mfeHost = skin === "boerki" ? mfe.boerkiHost : mfe.sparkHost;
                  const isMounted = activeMfe === mfe.id;
                  return (
                    <button
                      key={mfe.id}
                      onClick={() => {
                        setActiveMfe(mfe.id);
                        addLog(`Mounted subdomain: ${mfeHost}`, "info");
                      }}
                      className={`w-full text-left px-3.5 py-3 rounded-lg flex flex-col gap-1 transition-all group cursor-pointer ${isMounted ? "bg-accent text-bg shadow-md" : "hover:bg-glass text-text-main"}`}
                    >
                      <div className="flex justify-between items-center w-full">
                        <span className="text-xs font-bold font-serif">{mfe.label}</span>
                        <span className={`text-[8px] font-mono font-bold uppercase px-1.5 rounded ${isMounted ? "bg-bg text-accent" : "bg-glass border border-border-main text-text-muted"}`}>
                          {mfe.latency}
                        </span>
                      </div>
                      <span className={`text-[10px] font-mono truncate ${isMounted ? "opacity-90" : "opacity-40"}`}>
                        {mfeHost}
                      </span>
                    </button>
                  );
                })}
                
                {/* 4 Whitepapers link */}
                <button
                  onClick={() => {
                    setActiveMfe("witpapiere");
                    addLog("Mounted modular whitepapers library", "info");
                  }}
                  className={`w-full text-left px-3.5 py-3 rounded-lg flex flex-col gap-1 transition-all group cursor-pointer ${activeMfe === "witpapiere" ? "bg-accent text-bg shadow-md" : "hover:bg-glass text-text-main"}`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-xs font-bold font-serif">Academic Research</span>
                    <span className="text-[8px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 rounded">
                      4 Docs
                    </span>
                  </div>
                  <span className={`text-[10px] font-mono truncate ${activeMfe === "witpapiere" ? "opacity-90" : "opacity-40"}`}>
                    documents.library.net
                  </span>
                </button>
              </nav>
            </div>

            {/* Embedded Live Logger Terminal */}
            <div className="bg-black/80 border border-border-main rounded-xl p-4 shadow-sm">
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-white/10">
                <span className="text-[9px] font-mono font-bold text-accent uppercase tracking-widest flex items-center gap-1.5">
                  <Code size={10} /> Live Telemetry Log
                </span>
                <span className="text-[8px] font-mono text-emerald-400 animate-pulse">● FEEDING</span>
              </div>
              <div className="h-44 overflow-y-auto font-mono text-[9px] text-white/70 space-y-2 custom-scrollbar">
                {logs.map((log) => (
                  <div key={log.id} className="leading-tight">
                    <span className="text-white/40 font-light mr-1.5">[{log.timestamp}]</span>
                    <span className={`font-bold mr-1 ${log.type === "success" ? "text-emerald-400" : log.type === "warning" ? "text-amber-400" : log.type === "error" ? "text-rose-400" : "text-sky-400"}`}>
                      {log.type.toUpperCase()}:
                    </span>
                    <span>{log.message}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Interactive MFE Iframe Viewport Container */}
          <div className="flex-1 flex flex-col min-w-0">
            
            {/* Simulated Address Bar */}
            <div className="bg-bg-panel border border-border-main rounded-t-xl px-4 py-2.5 flex items-center justify-between gap-4 select-none">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
              </div>
              <div className="flex-1 max-w-2xl bg-black/30 border border-border-main/50 rounded-lg px-4 py-1.5 flex items-center gap-2.5 font-mono text-xs text-text-muted">
                <Key size={11} className={ssoSynced ? "text-emerald-400" : "text-rose-400"} />
                <span className="text-emerald-400/80 font-bold">https://</span>
                <span className="text-text-main font-bold truncate">{activeHost || "documents.library.net"}</span>
                <span className="ml-auto text-[8px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">SSL SECURE</span>
              </div>
              <button 
                onClick={() => {
                  addLog(`Hard refresh triggered on MFE frame: ${activeHost || "library"}`, "warning");
                }}
                className="p-1.5 rounded hover:bg-glass text-text-muted hover:text-text-main transition-colors cursor-pointer"
                title="Refresh Frame"
              >
                <RefreshCw size={13} />
              </button>
            </div>

            {/* Simulated Viewport Body */}
            <div className="bg-bg-panel border-x border-b border-border-main rounded-b-xl p-6 md:p-8 flex-1 min-h-[600px] flex flex-col relative overflow-hidden shadow-lg transition-all duration-300">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMfe}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col flex-1"
                >
                  
                  {/* SUBDOMAINS MFE 1: APEX GATEWAY */}
                  {activeMfe === "apex" && (
                    <div className="space-y-6 flex-1 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <span className="p-2 rounded-lg bg-accent/10 border border-border-accent/40 text-accent"><Globe size={18} /></span>
                          <h3 className="font-serif text-2xl font-bold">Apex Portal Shell</h3>
                        </div>
                        <p className="text-sm opacity-70 leading-relaxed font-light">
                          This is the core routing entry point (Apex). It resolves regional client requests and serves public brand components, handling CORS policies, telemetry configurations, and active SSO cookies.
                        </p>
                        
                        <div className="grid md:grid-cols-2 gap-6 pt-4">
                          <div className="border border-border-main bg-glass p-5 rounded-lg space-y-3">
                            <span className="text-[10px] font-bold font-mono text-accent uppercase tracking-widest block">Primary Domain Header</span>
                            <pre className="bg-black/60 text-slate-300 p-4 rounded font-mono text-[10px] overflow-x-auto leading-relaxed">
{`HTTP/1.1 200 OK
Content-Type: text/html
Access-Control-Allow-Origin: *
X-Frame-Options: SAMEORIGIN
Sovereign-SSO-Secure: ${ssoSynced ? "Active" : "Unresolved"}`}
                            </pre>
                          </div>
                          
                          <div className="border border-border-main bg-glass p-5 rounded-lg space-y-3">
                            <span className="text-[10px] font-bold font-mono text-accent uppercase tracking-widest block">Active Global Config</span>
                            <pre className="bg-black/60 text-slate-300 p-4 rounded font-mono text-[10px] overflow-x-auto leading-relaxed">
{`{
  "activeSkin": "${skin.toUpperCase()}",
  "colorAccent": "${activeAccent}",
  "themeMode": "${theme.toUpperCase()}",
  "edgeNode": "Vryheid-Vrystaat-Alpha"
}`}
                            </pre>
                          </div>
                        </div>
                      </div>

                      {/* Embed Preview Frame */}
                      <div className="mt-8 pt-6 border-t border-border-main flex items-center justify-between">
                        <div className="text-xs text-text-muted">
                          You are previewing the apex micro-frontend routing map.
                        </div>
                        <button 
                          onClick={() => {
                            setViewMode("public");
                            addLog("Redirected to public viewport preview", "info");
                          }}
                          className="px-5 py-2.5 bg-accent text-bg text-[11px] font-bold uppercase tracking-widest rounded transition-all cursor-pointer shadow-md"
                        >
                          View Standalone Portal
                        </button>
                      </div>
                    </div>
                  )}

                  {/* SUBDOMAINS MFE 2: STUDENT PORTAL (Afrikaans) */}
                  {activeMfe === "leer" && (
                    <div className="space-y-6 flex-1 flex flex-col justify-between">
                      <div className="space-y-6">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="p-1.5 rounded bg-accent/10 border border-border-accent/30 text-accent"><Users size={16} /></span>
                              <h3 className="font-serif text-xl font-bold">{skin === "boerki" ? "Leerdersportaal" : "Student Portal"}</h3>
                            </div>
                            <p className="text-xs opacity-60 font-light">{skin === "boerki" ? "Hiper-gelokaliseerde leer en aanpasbare logikabome." : "Universal design playlists and module tracking."}</p>
                          </div>
                          <span className="px-2.5 py-1 rounded text-[9px] font-mono font-bold bg-accent/10 border border-accent text-accent uppercase tracking-wider">
                            UDL active
                          </span>
                        </div>

                        {/* Interactive lists of adaptive playlists */}
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Aanpasbare Leer-Speellyste (UDL)</h4>
                          <div className="grid md:grid-cols-3 gap-4">
                            {studentPlaylists.map((play) => (
                              <div key={play.id} className="border border-border-main bg-glass p-4 rounded-lg space-y-3 flex flex-col justify-between relative group">
                                <div className="space-y-1.5">
                                  <h5 className="font-bold text-xs leading-snug">{play.title}</h5>
                                  <div className="text-[10px] opacity-50 font-mono">{play.modules} Modules • {play.progress}% Voltooi</div>
                                </div>
                                <div className="space-y-2">
                                  <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden border border-white/5">
                                    <div className="bg-accent h-full transition-all duration-500" style={{ width: `${play.progress}%` }} />
                                  </div>
                                  <button 
                                    onClick={() => {
                                      setStudentPlaylists(prev => prev.map(p => {
                                        if (p.id === play.id) {
                                          const nextProg = p.progress >= 100 ? 0 : p.progress + 25;
                                          return { ...p, progress: nextProg, completed: nextProg === 100 };
                                        }
                                        return p;
                                      }));
                                      addLog(`Vordering op speellys verander: ${play.title}`, "info");
                                    }}
                                    className="text-[9px] font-bold text-accent uppercase tracking-wider hover:underline block cursor-pointer"
                                  >
                                    Vorder Taak +25%
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Practical Task Checklists */}
                        <div className="space-y-3 pt-2">
                          <h4 className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Aktiewe Assesserings (PAT Portefeulje)</h4>
                          <div className="space-y-2">
                            {tasks.map((task) => (
                              <div key={task.id} className="border border-border-main bg-glass/60 hover:bg-glass p-3.5 rounded-lg flex items-center justify-between gap-4 transition-all">
                                <div className="flex items-center gap-3">
                                  <button 
                                    onClick={() => {
                                      setTasks(prev => prev.map(t => {
                                        if (t.id === task.id) {
                                          const nextStat = t.status === "completed" ? "pending" : "completed";
                                          addLog(`PAT taak status verander na ${nextStat.toUpperCase()}: ${task.title}`, "success");
                                          return { ...t, status: nextStat };
                                        }
                                        return t;
                                      }));
                                    }}
                                    className={`w-4 h-4 rounded border flex items-center justify-center transition-all cursor-pointer ${task.status === "completed" ? "bg-accent border-accent text-bg" : "border-border-main bg-black/20 text-transparent hover:border-accent"}`}
                                  >
                                    <CheckCircle size={10} />
                                  </button>
                                  <span className={`text-xs ${task.status === "completed" ? "line-through opacity-40 font-light" : "font-semibold"}`}>{task.title}</span>
                                </div>
                                <span className="text-[9px] font-mono font-bold bg-glass border border-border-main px-2.5 py-1 text-text-muted rounded">
                                  Spertyd: {task.dueDate}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Interactive Submission Form */}
                      <div className="pt-6 border-t border-border-main flex justify-between items-center bg-black/15 p-4 rounded-lg">
                        <div className="space-y-0.5">
                          <div className="text-xs font-bold">{skin === "boerki" ? "Dien PAT Portefeulje in" : "Submit PAT Portfolio"}</div>
                          <div className="text-[10px] opacity-50">{skin === "boerki" ? "Stuur data na die Sovereign datakluis" : "Trigger synchronization to main register"}</div>
                        </div>
                        <button 
                          onClick={() => {
                            addLog("Cryptographic PAT package signed with student key. Enqueueing transmission...", "warning");
                            setTimeout(() => {
                              addLog("PAT portfolio payload ingested successfully on sovereign ledger.", "success");
                              alert(skin === "boerki" ? "Sukses: Jou PAT portefeulje is korrek gesinkroniseer na die provinsiale stelsel." : "Success: Your PAT files have been encrypted and submitted to the district node.");
                            }, 1000);
                          }}
                          className="px-4 py-2 bg-accent hover:bg-accent-hover text-bg text-[10px] font-bold uppercase tracking-widest rounded transition-all cursor-pointer"
                        >
                          Submit Now
                        </button>
                      </div>
                    </div>
                  )}

                  {/* SUBDOMAINS MFE 3: INSTRUCTOR MODULE */}
                  {activeMfe === "klas" && (
                    <div className="space-y-6 flex-1 flex flex-col justify-between">
                      <div className="space-y-6">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="p-1.5 rounded bg-accent/10 border border-border-accent/30 text-accent"><Tractor size={16} /></span>
                              <h3 className="font-serif text-xl font-bold">{skin === "boerki" ? "Onderwyser Paneelbord" : "Instructor Workspace"}</h3>
                            </div>
                            <p className="text-xs opacity-60 font-light">{skin === "boerki" ? "Rapporteer, pas assessering-rubrieke aan, en beheer CAPS belyning." : "Custom rubrics, report formulation, and grading metrics."}</p>
                          </div>
                        </div>

                        {/* Automated Report Card & Feedback Generator (Simulating Gemini pattern) */}
                        <div className="border border-border-main bg-glass p-5 rounded-lg space-y-4">
                          <div className="flex items-center gap-2 text-accent pb-2 border-b border-border-main/50">
                            <Zap size={14} className="animate-pulse" />
                            <h4 className="text-[10px] font-bold uppercase tracking-wider">{skin === "boerki" ? "Onderwys-Intelligensie (Rapport & Terugvoer)" : "Academic Report Generator"}</h4>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="space-y-1">
                                <label className="block text-[9px] font-bold uppercase tracking-wider text-text-muted">Student Name</label>
                                <input 
                                  type="text"
                                  value={studentNameInput}
                                  onChange={(e) => setStudentNameInput(e.target.value)}
                                  className="w-full bg-black/30 border border-border-main p-2.5 text-xs focus:border-accent outline-none text-text-main"
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div className="space-y-1">
                                  <label className="block text-[9px] font-bold uppercase tracking-wider text-text-muted">Grade</label>
                                  <input 
                                    type="text"
                                    value={studentGradeInput}
                                    onChange={(e) => setStudentGradeInput(e.target.value)}
                                    className="w-full bg-black/30 border border-border-main p-2.5 text-xs focus:border-accent outline-none text-text-main"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="block text-[9px] font-bold uppercase tracking-wider text-text-muted">Assessment Score</label>
                                  <input 
                                    type="text"
                                    value={assessmentScore}
                                    onChange={(e) => setAssessmentScore(e.target.value)}
                                    className="w-full bg-black/30 border border-border-main p-2.5 text-xs focus:border-accent outline-none text-text-main"
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <label className="block text-[9px] font-bold uppercase tracking-wider text-text-muted">CAPS Topic</label>
                                <select 
                                  value={selectedTopic}
                                  onChange={(e) => setSelectedTopic(e.target.value)}
                                  className="w-full bg-black/30 border border-border-main p-2.5 text-xs focus:border-accent outline-none text-text-main"
                                >
                                  <option value="Grondkunde">Grondkunde (Soil Science)</option>
                                  <option value="Volhoubare Besproeiing">Volhoubare Besproeiing (Irrigation)</option>
                                  <option value="Dieregesondheid">Dieregesondheid (Animal Husbandry)</option>
                                  <option value="Plaasbestuursplan">Plaasbestuursplan (Farm Management)</option>
                                </select>
                              </div>
                              <button 
                                onClick={handleGenerateReport}
                                disabled={generatingReport}
                                className="w-full py-2.5 bg-accent hover:bg-accent-hover text-bg text-[10px] font-bold uppercase tracking-widest rounded transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
                              >
                                {generatingReport ? (
                                  <>
                                    <RefreshCw size={12} className="animate-spin" />
                                    Formuler Rapport...
                                  </>
                                ) : (
                                  <>
                                    <Cpu size={12} />
                                    {skin === "boerki" ? "Genereer Evaluasie Rapport" : "Generate Evaluation Report"}
                                  </>
                                )}
                              </button>
                            </div>

                            {/* Report output area */}
                            <div className="bg-black/40 border border-border-main/50 p-4 rounded flex flex-col justify-between h-[215px]">
                              <span className="text-[8px] font-mono font-bold text-text-muted tracking-widest block uppercase">Formulated Output</span>
                              <div className="overflow-y-auto text-xs font-light leading-relaxed my-2 flex-1 italic opacity-90 custom-scrollbar pr-1">
                                {generatedReport ? generatedReport : (
                                  <span className="opacity-40">{skin === "boerki" ? "Rapport-data sal hier gelaai word na formulering." : "Report details will render here once computed."}</span>
                                )}
                              </div>
                              {generatedReport && (
                                <button 
                                  onClick={() => {
                                    navigator.clipboard.writeText(generatedReport);
                                    addLog("Report copied to clipboard.", "success");
                                  }}
                                  className="text-[9px] font-bold text-accent uppercase tracking-wider hover:underline cursor-pointer flex items-center gap-1 w-fit"
                                >
                                  <Copy size={10} /> Kopieer Rapport
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Custom Rubrics Builder */}
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Interaktiewe Rubriek Bouer (PAT Assesserings)</h4>
                          <div className="border border-border-main rounded-lg overflow-hidden">
                            <table className="w-full text-left border-collapse text-xs">
                              <thead>
                                <tr className="bg-glass border-b border-border-main text-[10px] font-bold uppercase tracking-wider text-text-muted">
                                  <th className="p-3">Kriteria / Maatstaf</th>
                                  <th className="p-3 text-center">Punte Maks</th>
                                  <th className="p-3 text-center">Gewig</th>
                                  <th className="p-3 text-right">Aksie</th>
                                </tr>
                              </thead>
                              <tbody>
                                {rubricCriteria.map((c) => (
                                  <tr key={c.id} className="border-b border-border-main/50 hover:bg-glass/30 transition-colors">
                                    <td className="p-3 font-semibold text-text-main">{c.metric}</td>
                                    <td className="p-3 text-center font-mono">{c.maxPoints}</td>
                                    <td className="p-3 text-center font-mono text-accent font-bold">{c.weight}</td>
                                    <td className="p-3 text-right">
                                      <button 
                                        onClick={() => handleDeleteCriteria(c.id)}
                                        className="text-text-muted hover:text-rose-400 p-1 rounded hover:bg-rose-500/10 cursor-pointer"
                                      >
                                        <Trash2 size={13} />
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="flex gap-2">
                            <input 
                              type="text"
                              value={newCriteriaMetric}
                              onChange={(e) => setNewCriteriaMetric(e.target.value)}
                              placeholder="Nuwe Maatstaf Bv. Plaasbeplanning"
                              className="flex-1 bg-black/30 border border-border-main p-2.5 text-xs focus:border-accent outline-none text-text-main"
                            />
                            <select 
                              value={newCriteriaWeight}
                              onChange={(e) => setNewCriteriaWeight(e.target.value)}
                              className="bg-black/30 border border-border-main p-2.5 text-xs focus:border-accent text-text-main"
                            >
                              <option value="10%">10%</option>
                              <option value="20%">20%</option>
                              <option value="30%">30%</option>
                              <option value="40%">40%</option>
                            </select>
                            <button 
                              onClick={handleAddCriteria}
                              className="px-4 py-2 bg-accent hover:bg-accent-hover text-bg rounded font-bold text-xs uppercase tracking-wider flex items-center justify-center cursor-pointer"
                            >
                              <Plus size={14} /> Add
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Embed status indicators */}
                      <div className="pt-6 border-t border-border-main flex justify-between items-center text-[10px] text-text-muted font-mono">
                        <span>CAPS Validation: Passed</span>
                        <span>Reports Transmitted: 32</span>
                      </div>
                    </div>
                  )}

                  {/* SUBDOMAINS MFE 4: SOVEREIGN ADMIN COMMAND (Afrikaans/English) */}
                  {activeMfe === "admin" && (
                    <div className="space-y-6 flex-1 flex flex-col justify-between">
                      <div className="space-y-6">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="p-1.5 rounded bg-accent/10 border border-border-accent/30 text-accent"><Shield size={16} /></span>
                              <h3 className="font-serif text-xl font-bold">{skin === "boerki" ? "Sowereine Bestuursentrum" : "Sovereign Command Console"}</h3>
                            </div>
                            <p className="text-xs opacity-60 font-light">{skin === "boerki" ? "Bestuur verenigbaarheid, datakluise en vereniging van eksterne databronne." : "Manage edge routing, database integration pipelines, and regional tokens."}</p>
                          </div>
                          <span className="px-2.5 py-1 rounded text-[9px] font-mono font-bold bg-amber-500/10 border border-amber-500 text-amber-400 uppercase tracking-wider">
                            Admin root
                          </span>
                        </div>

                        {/* Interactive Ingestion Pipeline (Clever/Matific Spreadsheet mapping) */}
                        <div className="border border-border-main bg-glass p-5 rounded-lg space-y-4">
                          <div className="flex justify-between items-center pb-2 border-b border-border-main/50">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-accent flex items-center gap-1.5">
                              <FileSpreadsheet size={13} /> clever / matific ingestion &amp; reconciliation
                            </span>
                            <span className="text-[8px] font-mono text-text-muted">MAPPING FILE MAPPED</span>
                          </div>

                          <div className="space-y-3">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-black/30 p-4 rounded-lg">
                              <div className="space-y-1">
                                <div className="text-xs font-bold">{skin === "boerki" ? "Aktiewe Kolom-Kartering" : "Active Column Mapping Schema"}</div>
                                <div className="text-[10px] opacity-50 font-mono">SOURCE_UID ➔ TARGET_SUBDOMAIN | CAPS_METRIC ➔ RECONCILED_VALUE</div>
                              </div>
                              <button 
                                onClick={() => {
                                  setSpreadsheetFileMapped(!spreadsheetFileMapped);
                                  addLog(`Spreadsheet mapping schema toggled: ${!spreadsheetFileMapped ? "UNMAPPED" : "VERIFIED_MAPPED"}`, "warning");
                                }}
                                className={`px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${spreadsheetFileMapped ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400" : "bg-rose-500/15 border-rose-500/30 text-rose-400"}`}
                              >
                                {spreadsheetFileMapped ? "Verified Mapped" : "Unmapped (Click to Map)"}
                              </button>
                            </div>

                            {/* Spreadsheet Table Grid */}
                            <div className="border border-border-main rounded-lg overflow-hidden">
                              <table className="w-full text-left border-collapse text-[11px] font-mono">
                                <thead className="bg-black/40 border-b border-border-main">
                                  <tr>
                                    <th className="p-2.5">Source UID</th>
                                    <th className="p-2.5">Target MFE Path</th>
                                    <th className="p-2.5">CAPS Code</th>
                                    <th className="p-2.5 text-center">Status</th>
                                    <th className="p-2.5 text-right">Value Mapping</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {spreadsheets.map((row) => (
                                    <tr key={row.id} className="border-b border-border-main/40 hover:bg-glass/10">
                                      <td className="p-2.5">{row.sourceUid}</td>
                                      <td className="p-2.5 text-text-muted text-[10px]">{row.targetMfe}</td>
                                      <td className="p-2.5 font-bold text-accent">{row.capsMetric}</td>
                                      <td className="p-2.5 text-center">
                                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${row.status === "matched" ? "bg-emerald-500/15 text-emerald-400" : row.status === "error" ? "bg-rose-500/15 text-rose-400" : "bg-amber-500/15 text-amber-400"}`}>
                                          {row.status}
                                        </span>
                                      </td>
                                      <td className="p-2.5 text-right font-bold text-text-main">{row.reconciledValue}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                              <button 
                                onClick={() => {
                                  setSpreadsheets(prev => prev.map(r => ({ ...r, status: "unreconciled" })));
                                  addLog("Spreadsheet statuses reset to unreconciled.", "info");
                                }}
                                className="px-4 py-2 bg-glass border border-border-main text-text-muted hover:text-text-main text-[10px] font-bold uppercase tracking-wider rounded cursor-pointer"
                              >
                                Reset Pipeline
                              </button>
                              <button 
                                onClick={handleReconcileSpreadsheet}
                                disabled={reconciliationRunning || !spreadsheetFileMapped}
                                className="px-5 py-2 bg-accent hover:bg-accent-hover text-bg text-[10px] font-bold uppercase tracking-wider rounded transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
                              >
                                {reconciliationRunning ? (
                                  <>
                                    <RefreshCw size={11} className="animate-spin" />
                                    Matching...
                                  </>
                                ) : (
                                  <>
                                    <RefreshCw size={11} />
                                    Run Reconciliation
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Interactive SVG Network Topology map */}
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Edge Network Topology Mapping (Vrystaat Province)</h4>
                          <div className="border border-border-main bg-black/30 p-5 rounded-lg flex flex-col md:flex-row items-center gap-8 shadow-inner">
                            <div className="w-full md:w-56 h-40 relative flex items-center justify-center shrink-0 bg-bg/80 border border-border-main/50 rounded-lg">
                              <svg className="w-44 h-32 text-accent" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                                {/* Lines */}
                                <line x1="50" y1="15" x2="20" y2="60" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" className="animate-pulse" />
                                <line x1="50" y1="15" x2="50" y2="60" stroke="currentColor" strokeWidth="1" />
                                <line x1="50" y1="15" x2="80" y2="60" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                                <line x1="20" y1="60" x2="80" y2="60" stroke="currentColor" strokeWidth="0.5" />
                                
                                {/* Apex */}
                                <circle cx="50" cy="15" r="5" fill="currentColor" />
                                <circle cx="50" cy="15" r="9" stroke="currentColor" strokeWidth="0.5" className="animate-pulse" />
                                
                                {/* Nodes */}
                                <circle cx="20" cy="60" r="4" fill="currentColor" />
                                <circle cx="50" cy="60" r="4" fill="currentColor" />
                                <circle cx="80" cy="60" r="4" fill="currentColor" />
                              </svg>
                              <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[8px] font-mono text-accent">KORTE APEX</div>
                              <div className="absolute bottom-2 left-4 text-[8px] font-mono text-text-muted">BETHLEHEM</div>
                              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[8px] font-mono text-text-muted">VRYHEID</div>
                              <div className="absolute bottom-2 right-4 text-[8px] font-mono text-text-muted">KROONSTAD</div>
                            </div>

                            <div className="space-y-2">
                              <div className="text-xs font-bold">Edge Synchronization Nodes</div>
                              <p className="text-[11px] opacity-65 leading-relaxed font-light">
                                To ensure compliance with South Africa's regional structures, local edge servers serve cached learning playlist databases locally. These sync asynchronously via secure message queues.
                              </p>
                              <div className="flex gap-4 pt-2">
                                <div className="text-center font-mono">
                                  <div className="text-xs font-bold text-accent">3 Active</div>
                                  <div className="text-[8px] uppercase tracking-wider opacity-55">Nodes</div>
                                </div>
                                <div className="text-center font-mono">
                                  <div className="text-xs font-bold text-accent">99.8%</div>
                                  <div className="text-[8px] uppercase tracking-wider opacity-55">Sync Rate</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Command actions */}
                      <div className="pt-6 border-t border-border-main flex justify-between items-center bg-black/10 p-4 rounded-lg">
                        <span className="text-[10px] font-mono text-text-muted">System Logged In: sovereign-root</span>
                        <button 
                          onClick={() => {
                            addLog("Re-broadcasting system CORS access rules across everyspark.cc / boerki.co.za", "warning");
                            alert("CORS Policies Rebuilt Successfully.");
                          }}
                          className="px-4 py-2 border border-border-accent text-accent text-[10px] font-bold uppercase tracking-wider rounded cursor-pointer hover:bg-accent hover:text-bg transition-all"
                        >
                          Rebuild CORS Rules
                        </button>
                      </div>
                    </div>
                  )}

                  {/* SUBDOMAINS MFE 5: API TELEMETRY SERVER (English) */}
                  {activeMfe === "api" && (
                    <div className="space-y-6 flex-1 flex flex-col justify-between">
                      <div className="space-y-6">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="p-1.5 rounded bg-accent/10 border border-border-accent/30 text-accent"><Code size={16} /></span>
                              <h3 className="font-serif text-xl font-bold">REST Telemetry Playground</h3>
                            </div>
                            <p className="text-xs opacity-60 font-light">Explore real-time REST API interfaces, endpoints, and JSON metrics generated across sub-MFE routes.</p>
                          </div>
                          <span className="px-2.5 py-1 rounded text-[9px] font-mono font-bold bg-emerald-500/10 border border-emerald-500 text-emerald-400 uppercase tracking-wider">
                            API ready
                          </span>
                        </div>

                        {/* Interactive playground panel */}
                        <div className="grid md:grid-cols-5 gap-6">
                          
                          {/* Left selector */}
                          <div className="md:col-span-2 space-y-4">
                            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-text-muted block">Endpoint Directory</span>
                            <div className="space-y-1.5">
                              {[
                                "GET /api/v1/telemetry",
                                "POST /api/v1/auth/sso",
                                "GET /api/v1/playlis-tree"
                              ].map((endpoint) => (
                                <button
                                  key={endpoint}
                                  onClick={() => setSelectedEndpoint(endpoint)}
                                  className={`w-full text-left px-3.5 py-2.5 rounded font-mono text-xs transition-all flex items-center justify-between border cursor-pointer ${selectedEndpoint === endpoint ? "bg-accent/10 border-accent text-accent" : "bg-black/20 border-border-main text-text-muted hover:text-text-main"}`}
                                >
                                  <span>{endpoint}</span>
                                  <ArrowRight size={10} />
                                </button>
                              ))}
                            </div>

                            <button
                              onClick={handleRunApiEndpoint}
                              disabled={executingApi}
                              className="w-full py-3 bg-accent hover:bg-accent-hover text-bg text-xs font-bold uppercase tracking-widest rounded transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md"
                            >
                              {executingApi ? (
                                <>
                                  <RefreshCw size={12} className="animate-spin" />
                                  Executing...
                                </>
                              ) : (
                                <>
                                  <Play size={12} />
                                  Execute Request
                                </>
                              )}
                            </button>
                          </div>

                          {/* Right response monitor */}
                          <div className="md:col-span-3 space-y-2 flex flex-col justify-between">
                            <div className="flex justify-between items-center">
                              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-text-muted block">Response Inspector</span>
                              <span className="text-[9px] font-mono text-emerald-400">STATUS: 200 OK</span>
                            </div>
                            <pre className="bg-black/80 text-emerald-400 p-5 rounded-lg font-mono text-xs overflow-x-auto min-h-[220px] max-h-[300px] border border-border-main custom-scrollbar">
{apiConsoleResponse}
                            </pre>
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText(apiConsoleResponse);
                                addLog("Copied API payload to clipboard.", "success");
                              }}
                              className="text-[10px] font-bold text-accent uppercase tracking-wider hover:underline flex items-center gap-1.5 w-fit cursor-pointer"
                            >
                              <Copy size={12} /> Copy JSON Response
                            </button>
                          </div>

                        </div>
                      </div>

                      {/* REST documentation outline */}
                      <div className="pt-6 border-t border-border-main text-[10px] font-mono text-text-muted leading-relaxed">
                        To access endpoints externally, configure headers with a valid <code>Authorization: Bearer [SSO_JWT]</code> token. Response packets strictly conform to RFC-7807 problem details specifications.
                      </div>
                    </div>
                  )}

                  {/* SUBDOMAINS MFE 6: WHITEPAPERS DOWNLOAD CENTER */}
                  {activeMfe === "witpapiere" && (
                    <div className="space-y-6 flex-1 flex flex-col justify-between">
                      <div className="space-y-6">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="p-1.5 rounded bg-accent/10 border border-border-accent/30 text-accent"><FileSpreadsheet size={16} /></span>
                              <h3 className="font-serif text-xl font-bold">{skin === "boerki" ? "Navorsing & Akademiese Witpapiere" : "Academic Whitepapers Library"}</h3>
                            </div>
                            <p className="text-xs opacity-60 font-light">{skin === "boerki" ? "Kreatiewe en wetenskaplike strukture vir die Three Stream Model." : "Pedagogical and technical matrices outlining rural ed-tech bridging."}</p>
                          </div>
                        </div>

                        {/* Whitepaper catalog list */}
                        <div className="grid md:grid-cols-2 gap-6">
                          {[
                            { id: "W1", title: "Core-and-Shell MFE Architecture", desc: "Outlining the multi-tenant micro-frontend model allowing simultaneous serving of boerki.co.za and everyspark.cc with reactive customizer injections." },
                            { id: "W2", title: "Decentralized Offline-First Sync", desc: "Technical details on local PWA caches, sqlite safe background queuing, and smart synchronization during periods of low latency bandwidth detection." },
                            { id: "W3", title: "CAPS & UDL Adaptive Playlists", desc: "Bridging state educational protocol requirements with Universal Design for Learning adaptive logikabome and granular competency measurement." },
                            { id: "W4", title: "Rural Agricultural Ed-Tech Bridging", desc: "A sociopolitical overview on bridging the 21st-century technology gap across rural South African school kwintiels 1-3 with zero-rated mobile operations." }
                          ].map((paper) => (
                            <div key={paper.id} className="border border-border-main bg-glass p-5 rounded-lg space-y-4 flex flex-col justify-between relative group hover:border-accent/30 transition-all">
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-[10px] font-bold font-mono text-accent uppercase tracking-widest">{paper.id} ABSTRACT SUMMARY</span>
                                  <span className="text-[8px] font-mono text-text-muted uppercase">PDF • 1.4 MB</span>
                                </div>
                                <h4 className="font-serif text-base font-bold text-text-main group-hover:text-accent transition-colors">{paper.title}</h4>
                                <p className="text-[11px] opacity-65 leading-relaxed font-light">{paper.desc}</p>
                              </div>
                              <button 
                                onClick={() => downloadWhitepaper(paper.title)}
                                className="w-full py-2.5 bg-glass hover:bg-accent hover:text-bg border border-border-main/50 text-[10px] font-bold uppercase tracking-wider rounded transition-all cursor-pointer flex items-center justify-center gap-1.5"
                              >
                                <Download size={12} /> {skin === "boerki" ? "Laai Volledige PDF Af" : "Download Full Document"}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Document Library disclaimer */}
                      <div className="pt-6 border-t border-border-main text-[10px] text-text-muted font-mono">
                        Published by the Department of Basic Education Research Consortium in collaboration with BOERki Academic Tech.
                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>

            </div>
          </div>

        </div>
      )}

      {/* FOOTER */}
      <footer id="main-footer" className="container max-w-6xl mx-auto px-8 py-16 border-t border-border-accent/20">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="font-sans text-xl font-bold tracking-tight text-ink mb-6 flex items-center gap-2 select-none">
              {skin === "boerki" ? (
                <>
                  <BoerkiLogo />
                  <span>BOER<span className="text-accent font-extrabold">ki</span> VOO</span>
                </>
              ) : (
                <>
                  <EverySparkLogo />
                  <span>Every<span className="text-accent font-extrabold">Spark</span> Digital</span>
                </>
              )}
            </div>
            <p className="opacity-50 text-xs font-light leading-relaxed max-w-md">
              {skin === "boerki" 
                ? "Die toekoms van Suid-Afrikaanse leer begin hier. Ons oorbrug die digitale gaping met vanlyn-eerste en CAPS-belynde argitektuur ter voorbereiding vir die Fourth Industrial Revolution."
                : "The future of regional education and digital enablement. Bridging technical skill gaps with resilient, zero-rated micro-frontend architectures and customized pathways."}
            </p>
          </div>
          <div>
            <h5 className="text-[9px] font-bold uppercase tracking-[0.2em] mb-6 opacity-60">Platformnavorsing</h5>
            <ul className="space-y-3 text-[11px] opacity-50 font-light">
              <li><a href="#" className="hover:text-accent transition-colors">Onderwyser Dashboards</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Edge-Computing Enjin</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">CBE Metodologie</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Sekuriteitsprotokol</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[9px] font-bold uppercase tracking-[0.2em] mb-6 opacity-60">Skakels</h5>
            <ul className="space-y-3 text-[11px] opacity-50 font-light">
              <li><a href="#" className="hover:text-accent transition-colors">Verslae</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Ontwikkelaars</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Werksgeleenthede</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center text-[10px] uppercase tracking-[0.1em] opacity-30 pt-8 border-t border-border-accent/10">
          &copy; {new Date().getFullYear()} {skin === "boerki" ? "BOERki Landbou Onderwys-Tegnologie" : "EverySpark Digital Learning Systems"}.
        </div>
      </footer>

      {/* --- INTERACTIVE MODAL OVERLAYS (The missing custom components) --- */}
      <AnimatePresence>
        {/* 1. USE CASE DETAILS MODAL */}
        {activeUseCase && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveUseCase(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-bg border border-border-accent rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[85vh]"
            >
              <div className="p-6 border-b border-border-accent/20 flex justify-between items-center bg-accent/5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-accent/10 rounded-xl text-accent">
                    {activeUseCase.includes("Tuisskool") ? <BookOpen size={20} /> :
                     activeUseCase.includes("Skole") ? <Globe size={20} /> :
                     activeUseCase.includes("KMI") ? <Cpu size={20} /> : <Zap size={20} />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{activeUseCase}</h3>
                    <p className="text-[10px] uppercase tracking-wider text-accent font-semibold">Aktiewe Gebruiksgeval-Simulasie</p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveUseCase(null)}
                  className="p-1.5 rounded-full hover:bg-accent/10 text-ink/70 hover:text-accent transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-6 font-sans text-sm leading-relaxed text-ink/80">
                {activeUseCase.includes("Tuisskool") && (
                  <div className="space-y-4">
                    <p>
                      Ons <strong>Tuisskool Ouer Oplossing</strong> is ontwerp om ouers in staat te stel om hoëgehalte, tegnologie-gedrewe landbou-opleiding tuis aan te bied. Dit integreer direk met die Nasionale Kurrikulum (KABV / CAPS) se Three Stream Model.
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="p-4 rounded-xl bg-glass/40 border border-border-accent/10">
                        <span className="text-[10px] text-accent font-bold uppercase tracking-wider block mb-1">Kurrikulum</span>
                        <p className="text-xs text-ink/70">Volledig vertaalde Afrikaanse modules oor agronomie, veeteelt en moderne boerderybestuur.</p>
                      </div>
                      <div className="p-4 rounded-xl bg-glass/40 border border-border-accent/10">
                        <span className="text-[10px] text-accent font-bold uppercase tracking-wider block mb-1">Afgelaaide Status</span>
                        <p className="text-xs text-ink/70">100% Vanlyn-gereed. Sinkroniseer vinnig wanneer internet beskikbaar is.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeUseCase.includes("Skole") && (
                  <div className="space-y-4">
                    <p>
                      Die <strong>Skole Integrasie</strong> stelsel verbind plaaslike plattelandse skole met 'n sentrale onderwys-enjin. Onderwysers kry toegang tot dinamiese lesse, outomatiese nasienrubrieke, en studenteresultate, selfs sonder konstante netwerkdekking.
                    </p>
                    <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 flex items-start gap-3">
                      <Server size={18} className="text-accent mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold text-ink mb-1">Skool-Mikro-Server</h4>
                        <p className="text-xs text-ink/70">Elke skool kry 'n lokale Edge Node wat lesse uitsaai via plaaslike Wi-Fi sonder om data te verbruik.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeUseCase.includes("KMI") && (
                  <div className="space-y-4">
                    <p>
                      <strong>Korporatiewe KMI</strong> (Kunsmatige Intelligensie vir Korporatiewe Maatskaplike Investering) oorbrug die gaping tussen privaatsektor-finansiering en onderwysbehoeftes op die grond.
                    </p>
                    <div className="grid grid-cols-3 gap-3 pt-2">
                      <div className="p-3 rounded-lg bg-glass/40 border border-border-accent/10 text-center">
                        <span className="text-xl font-bold text-accent block">R2.4M</span>
                        <span className="text-[9px] text-ink/50 uppercase font-semibold">Investering</span>
                      </div>
                      <div className="p-3 rounded-lg bg-glass/40 border border-border-accent/10 text-center">
                        <span className="text-xl font-bold text-accent block">42</span>
                        <span className="text-[9px] text-ink/50 uppercase font-semibold">Skole Toegerus</span>
                      </div>
                      <div className="p-3 rounded-lg bg-glass/40 border border-border-accent/10 text-center">
                        <span className="text-xl font-bold text-accent block">12k+</span>
                        <span className="text-[9px] text-ink/50 uppercase font-semibold">Lerders Bereik</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeUseCase.includes("Ed-tegnologie") && (
                  <div className="space-y-4">
                    <p>
                      Ons nuutste <strong>Ed-tegnologie</strong> platform maak gebruik van mikrodienste-argitektuur (MFE) om hoogs reaktiewe en skaalbare modules aan te bied wat op selfone, tablette of rekenaars hardloop.
                    </p>
                    <ul className="space-y-2 text-xs">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                        <span>Sleutel-en-vrylaat SSO sekuriteit vir alle leerders</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                        <span>Reële-tyd telemetrie vir kurrikulumvordering</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                        <span>Dinamiese onderwysbates gashere op Edge-netwerke</span>
                      </li>
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t border-border-accent/10 flex justify-end gap-3">
                  <button 
                    onClick={() => {
                      setActiveUseCase(null);
                      setViewMode("orchestrator");
                      addLog(`Jumped to Developer Shell for: ${activeUseCase}`, "warning");
                    }}
                    className="px-4 py-2 border border-border-accent text-accent text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-accent/10 transition-colors cursor-pointer"
                  >
                    Bekyk Tegniese Skil
                  </button>
                  <button 
                    onClick={() => {
                      setActiveUseCase(null);
                      addLog(`User committed integration action for: ${activeUseCase}`, "success");
                    }}
                    className="px-4 py-2 bg-accent text-bg text-xs font-bold uppercase tracking-wider rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Sluit Aan / Integreer
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* 2. PROFILE (PROFIEL) MODAL */}
        {profileOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProfileOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-bg border border-border-accent rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col"
            >
              <div className="p-6 border-b border-border-accent/20 flex justify-between items-center bg-accent/5">
                <div className="flex items-center gap-3">
                  <User className="text-accent" size={20} />
                  <h3 className="text-base font-bold text-ink">My Profiel</h3>
                </div>
                <button 
                  onClick={() => setProfileOpen(false)}
                  className="p-1.5 rounded-full hover:bg-accent/10 text-ink/70 hover:text-accent transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-6 text-sm">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-accent to-accent/40 flex items-center justify-center font-sans text-xl font-bold text-bg select-none">
                    GG
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-ink">Gustav Gropp</h4>
                    <p className="text-xs text-accent font-semibold">Hoof-Argitek / Principal Architect</p>
                    <p className="text-[10px] text-ink/40">gustav.gropp@gmail.com</p>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-border-accent/15">
                  <div className="flex justify-between items-center text-xs">
                    <span className="opacity-60">Status:</span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 font-bold uppercase text-[9px]">
                      <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
                      Aanlyn
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="opacity-60">Primêre Organisasie:</span>
                    <span className="font-semibold text-ink/80">BOERki Onderwys Netwerk</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="opacity-60">Gemagtigde Rol:</span>
                    <span className="font-semibold text-accent uppercase tracking-wider text-[10px]">Super Admin</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-glass/40 border border-border-accent/10 text-xs">
                  <span className="font-bold text-accent block mb-1">MFE Dev Sertifikasie</span>
                  <p className="opacity-70 leading-relaxed">Gesertifiseer om multi-layered mikro-frontends op die EverySpark netwerk te implementeer en bestuur.</p>
                </div>

                <div className="pt-2 flex justify-end">
                  <button 
                    onClick={() => {
                      setProfileOpen(false);
                      addLog("Profile settings updated locally", "success");
                    }}
                    className="px-4 py-2 bg-accent text-bg text-xs font-bold uppercase tracking-wider rounded-lg hover:opacity-95 transition-all cursor-pointer"
                  >
                    Stoor Veranderinge
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* 3. MESSAGES (BOODSKAPPE) MODAL */}
        {boodskappeOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBoodskappeOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-bg border border-border-accent rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col"
            >
              <div className="p-6 border-b border-border-accent/20 flex justify-between items-center bg-accent/5">
                <div className="flex items-center gap-3">
                  <MessageSquare className="text-accent" size={20} />
                  <h3 className="text-base font-bold text-ink">Boodskappe &amp; Kennisgewings</h3>
                </div>
                <button 
                  onClick={() => setBoodskappeOpen(false)}
                  className="p-1.5 rounded-full hover:bg-accent/10 text-ink/70 hover:text-accent transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                {[
                  { sender: "Dirk van der Merwe (Plattelandse Koördineerder)", time: "Vandag, 14:32", text: "Die mikro-servers in Bethlehem laerskool hardloop tans 100% stabiel vanlyn. Dankie vir die nuwe drywer opdaterings!", type: "info" },
                  { sender: "Inligtingstelsels (Stelsel Outomatisasie)", time: "Gister, 09:15", text: "SSO Koppelvlakke suksesvol hersinkroniseer op alle leerder-terminale.", type: "success" },
                  { sender: "Sarieta Du Toit (Kurrikulumontwikkeling)", time: "2 dae gelede", text: "Sertifikaat-oplaai vir onderwysers wat die Landbou-ontwikkelingkursus voltooi het, is nou beskikbaar.", type: "info" }
                ].map((msg, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-glass border border-border-accent/10 flex flex-col gap-1 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-accent">{msg.sender}</span>
                      <span className="opacity-40 text-[9px]">{msg.time}</span>
                    </div>
                    <p className="opacity-80 leading-relaxed">{msg.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {/* 4. TRAINING & DEVELOPMENT (OPLEIDING & ONTWIKKELING) MODAL */}
        {trainingOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTrainingOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-bg border border-border-accent rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col"
            >
              <div className="p-6 border-b border-border-accent/20 flex justify-between items-center bg-accent/5">
                <div className="flex items-center gap-3">
                  <GraduationCap className="text-accent" size={20} />
                  <h3 className="text-base font-bold text-ink">Opleiding &amp; Ontwikkeling</h3>
                </div>
                <button 
                  onClick={() => setTrainingOpen(false)}
                  className="p-1.5 rounded-full hover:bg-accent/10 text-ink/70 hover:text-accent transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-6 text-sm">
                <p className="opacity-80 leading-relaxed">
                  Welkom by die BOERki digitale leer-akademie. Voltooi hierdie kort sertifiseringsmodules om jou vaardighede op te skerp vir die Three Stream Model kurrikulumimplementering.
                </p>

                <div className="space-y-3">
                  {[
                    { title: "Module 1: Inleiding tot die Three Stream Model", progress: "100%", status: "Voltooi" },
                    { title: "Module 2: Basiese Agronomie & Grondkunde", progress: "45%", status: "Besig" },
                    { title: "Module 3: Bestuur van Edge mikro-servers", progress: "0%", status: "Nog nie begin" }
                  ].map((mod, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-glass/40 border border-border-accent/10 flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-ink/90 text-xs">{mod.title}</span>
                        <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full ${mod.status === "Voltooi" ? "bg-green-500/10 text-green-400" : mod.status === "Besig" ? "bg-accent/10 text-accent" : "bg-ink/5 text-ink/40"}`}>
                          {mod.status}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-ink/10 rounded-full overflow-hidden">
                        <div className="h-full bg-accent transition-all duration-500" style={{ width: mod.progress }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex justify-end">
                  <button 
                    onClick={() => {
                      setTrainingOpen(false);
                      addLog("Started next training module session", "info");
                    }}
                    className="px-4 py-2 bg-accent text-bg text-xs font-bold uppercase tracking-wider rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Gaan Voort Met Leer
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* 5. GEMEENSKAP (COMMUNITY) FORUM MODAL */}
        {forumOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setForumOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-bg border border-border-accent rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col"
            >
              <div className="p-6 border-b border-border-accent/20 flex justify-between items-center bg-accent/5">
                <div className="flex items-center gap-3">
                  <Users className="text-accent" size={20} />
                  <h3 className="text-base font-bold text-ink">Gemeenskap &amp; Besprekings</h3>
                </div>
                <button 
                  onClick={() => setForumOpen(false)}
                  className="p-1.5 rounded-full hover:bg-accent/10 text-ink/70 hover:text-accent transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                {[
                  { author: "Hannes Coetzee", role: "Skoolhoof", topic: "Beste maniere om plaaslike boere te betrek by skoolprojekte", replies: "12 antwoorde" },
                  { author: "Eunice Molefe", role: "Skooldokter", topic: "Integrasie van voedingstuine met kurrikulumaktiwiteite", replies: "8 antwoorde" },
                  { author: "Gerrit Badenhorst", role: "Landbou Tegnikus", topic: "Kalibrering van IoT grondvog sensors", replies: "4 antwoorde" }
                ].map((post, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-glass border border-border-accent/10 flex flex-col gap-2 hover:border-accent/30 transition-colors">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-xs font-bold text-accent">{post.author}</span>
                        <span className="text-[9px] opacity-50 px-1.5 py-0.2 bg-ink/5 rounded-full">{post.role}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-ink leading-snug">{post.topic}</h4>
                    </div>
                    <div className="flex justify-between items-center text-[10px] opacity-45 pt-1">
                      <span>Vandag gepos</span>
                      <span className="font-semibold">{post.replies}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FeatureCardProps {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
}

function FeatureCard({ id, number, title, description, icon }: FeatureCardProps) {
  return (
    <motion.div 
      id={id}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.5 }}
      className="bg-glass border border-border-accent/40 p-8 rounded-sm group hover:border-accent/30 transition-all cursor-pointer"
    >
      <div className="flex justify-between items-start mb-6">
        <div id={`${id}-number`} className="font-serif text-2xl text-accent group-hover:scale-110 transition-transform">
          {number}
        </div>
        <div id={`${id}-icon`}>
          {icon}
        </div>
      </div>
      <h3 id={`${id}-title`} className="text-lg font-semibold mb-3 tracking-tight">{title}</h3>
      <p id={`${id}-description`} className="text-[13px] opacity-60 leading-relaxed font-light">
        {description}
      </p>
    </motion.div>
  );
}
