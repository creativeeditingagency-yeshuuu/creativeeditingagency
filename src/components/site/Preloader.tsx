import { useEffect, useState } from "react";
import { Logo } from "./Logo";

export function Preloader() {
  const [phase, setPhase] = useState<"show" | "leaving" | "done">("show");
  useEffect(() => {
    if (sessionStorage.getItem("cea-preloaded")) {
      setPhase("done");
      return;
    }
    sessionStorage.setItem("cea-preloaded", "1");
    const t1 = setTimeout(() => setPhase("leaving"), 1300);
    const t2 = setTimeout(() => setPhase("done"), 1900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (phase === "done") return null;
  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-500 ${phase === "leaving" ? "opacity-0" : "opacity-100"}`}
    >
      <Logo className="animate-logo-in w-72 rounded-3xl sm:w-[26rem]" />
    </div>
  );
}
