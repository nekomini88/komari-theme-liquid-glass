import { useContext, useEffect } from "react";
import { usePublicInfo } from "@/contexts/PublicInfoContext";
import { ThemeContext, allowedAppearances, type Appearance } from "@/contexts/ThemeContext";

/**
 * Wires managed Liquid Glass settings to CSS variables and adds the
 * cursor-following radial highlight used by glass cards (recipe layer 2).
 */
export default function GlassThemeBridge() {
  const { publicInfo } = usePublicInfo();
  const { setAppearance } = useContext(ThemeContext);

  useEffect(() => {
    if (!publicInfo) return;
    const settings = publicInfo.theme_settings ?? {};
    const rawBlur = Number(settings.glassBlur ?? 28);
    const blur = Number.isFinite(rawBlur) ? Math.max(0, Math.min(40, rawBlur)) : 28;
    document.documentElement.style.setProperty("--lg-blur", `${blur}px`);
    if (!localStorage.getItem("appearance") && allowedAppearances.includes(settings.appearanceDefault)) {
      setAppearance(settings.appearanceDefault as Appearance);
    }
  }, [publicInfo, setAppearance]);

  useEffect(() => {
    const selector = [
      ".km-summary-card",
      ".km-node-card",
      ".km-top-card",
      ".km-node-table",
      ".km-instance-header",
      ".km-instance-server-list-card",
      ".km-load-chart-canvas .rt-Card",
    ].join(",");
    let frame = 0;
    let pending: { el: HTMLElement; x: number; y: number } | null = null;
    let active: HTMLElement | null = null;

    const apply = () => {
      frame = 0;
      if (!pending) return;
      const { el, x, y } = pending;
      pending = null;
      if (active && active !== el) {
        active.style.removeProperty("--lg-mx");
        active.style.removeProperty("--lg-my");
      }
      active = el;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--lg-mx", `${Math.round(x - rect.left)}px`);
      el.style.setProperty("--lg-my", `${Math.round(y - rect.top)}px`);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const el = target.closest(selector);
      if (!(el instanceof HTMLElement)) {
        if (active) {
          active.style.removeProperty("--lg-mx");
          active.style.removeProperty("--lg-my");
          active = null;
        }
        return;
      }
      pending = { el, x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      if (active) {
        active.style.removeProperty("--lg-mx");
        active.style.removeProperty("--lg-my");
        active = null;
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
