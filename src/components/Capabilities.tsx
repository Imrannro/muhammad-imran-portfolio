import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { m, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { capabilitiesData } from '../data/portfolioData';
import { CapabilityGroup, CapabilityTechNode } from '../types';
import { SectionIntro, ScrollReveal } from './ui/DesignPrimitives';
import { scrollToSection } from '../hooks/useActiveSection';

type DomainFilter = 'all' | CapabilityGroup['id'];

interface ConnectorLine {
  id: string;
  d: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export const Capabilities: React.FC = () => {
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [selectedId, setSelectedId] = useState<string>('react');
  const [connectors, setConnectors] = useState<ConnectorLine[]>([]);
  const prefersReduced = useReducedMotion();

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Flat ordered lookup of all 26 nodes + parent group
  const allNodes = useMemo(() => {
    const list: { node: CapabilityTechNode; group: CapabilityGroup }[] = [];
    for (const group of capabilitiesData) {
      for (const node of group.items) {
        list.push({ node, group });
      }
    }
    return list;
  }, []);

  const nodeMap = useMemo(() => {
    const map = new Map<string, { node: CapabilityTechNode; group: CapabilityGroup }>();
    for (const entry of allNodes) {
      map.set(entry.node.id, entry);
    }
    return map;
  }, [allNodes]);

  const activeEntry = nodeMap.get(selectedId) ?? allNodes[0];
  const activeNode = activeEntry.node;
  const activeGroup = activeEntry.group;

  // Bidirectional relationships: if A connects to B OR B connects to A, show connection
  const connectedIds = useMemo(() => {
    const set = new Set<string>(activeNode.connectsTo);
    for (const { node } of allNodes) {
      if (node.connectsTo.includes(activeNode.id)) {
        set.add(node.id);
      }
    }
    set.delete(activeNode.id);
    return set;
  }, [activeNode, allNodes]);

  const handleFilterSelect = (nextFilter: DomainFilter) => {
    setDomainFilter(nextFilter);
    if (nextFilter !== 'all') {
      const targetGroup = capabilitiesData.find((g) => g.id === nextFilter);
      if (targetGroup && !targetGroup.items.some((i) => i.id === selectedId)) {
        setSelectedId(targetGroup.items[0].id);
      }
    }
  };

  const stepNode = (delta: number) => {
    const pool =
      domainFilter === 'all'
        ? allNodes
        : allNodes.filter((entry) => entry.group.id === domainFilter);
    if (pool.length === 0) return;
    const currentIdx = pool.findIndex((entry) => entry.node.id === activeNode.id);
    const nextIdx = (Math.max(0, currentIdx) + delta + pool.length) % pool.length;
    setSelectedId(pool[nextIdx].node.id);
  };

  const computeConnectors = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setConnectors([]);
      return;
    }
    const container = mapContainerRef.current;
    const sourceEl = nodeRefs.current[activeNode.id];
    if (!container || !sourceEl) {
      setConnectors([]);
      return;
    }

    const cRect = container.getBoundingClientRect();
    const sRect = sourceEl.getBoundingClientRect();
    const x1 = sRect.left - cRect.left + sRect.width / 2;
    const y1 = sRect.top - cRect.top + sRect.height / 2;

    const nextLines: ConnectorLine[] = [];
    connectedIds.forEach((targetId) => {
      const targetEl = nodeRefs.current[targetId];
      if (!targetEl) return;
      const tRect = targetEl.getBoundingClientRect();
      const x2 = tRect.left - cRect.left + tRect.width / 2;
      const y2 = tRect.top - cRect.top + tRect.height / 2;

      const dx = x2 - x1;
      const dy = y2 - y1;
      const cx1 = x1 + dx * 0.18;
      const cy1 = y1 + dy * 0.55;
      const cx2 = x2 - dx * 0.18;
      const cy2 = y2 - dy * 0.55;

      nextLines.push({
        id: `${activeNode.id}-${targetId}`,
        d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(
          1
        )}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        x1,
        y1,
        x2,
        y2,
      });
    });

    setConnectors(nextLines);
  };

  useLayoutEffect(() => {
    computeConnectors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeNode.id, domainFilter]);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const mq = window.matchMedia('(min-width: 768px)');
    let observer: ResizeObserver | null = null;

    const syncObserver = () => {
      observer?.disconnect();
      observer = null;
      window.removeEventListener('resize', computeConnectors);

      if (mq.matches) {
        computeConnectors();
        observer = new ResizeObserver(() => computeConnectors());
        observer.observe(container);
        window.addEventListener('resize', computeConnectors, { passive: true });
      } else {
        setConnectors([]);
      }
    };

    syncObserver();
    mq.addEventListener('change', syncObserver);

    return () => {
      mq.removeEventListener('change', syncObserver);
      observer?.disconnect();
      window.removeEventListener('resize', computeConnectors);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeNode.id, domainFilter]);

  return (
    <section
      id="capabilities"
      className="py-14 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto border-t border-[var(--border-hairline)]"
    >
      <SectionIntro
        index="02"
        label="Technical Stack"
        title="How my frontend, backend, business, and DevOps tools fit together"
        description="Select any technology to see how I use it in real applications and how it connects to the rest of the stack."
      />

      <ScrollReveal>
        {/* Domain Filter & Ecosystem Controls */}
        <div className="mb-6 sm:mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-5 border-b border-[var(--border-hairline)]">
          <div
            role="tablist"
            aria-label="Filter technical ecosystem by domain"
            className="flex items-center overflow-x-auto no-scrollbar sm:inline-flex sm:flex-wrap border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 rounded-sm max-w-full self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={domainFilter === 'all'}
              onClick={() => handleFilterSelect('all')}
              className={`px-3 py-2 min-h-[44px] sm:min-h-[40px] rounded-sm text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                domainFilter === 'all'
                  ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              All Layers
            </button>
            {capabilitiesData.map((group) => {
              const active = domainFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterSelect(group.id)}
                  className={`px-3 py-2 min-h-[44px] sm:min-h-[40px] rounded-sm text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] font-semibold'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {group.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
            {allNodes.length} technologies · {connectedIds.size} active links for{' '}
            <span className="text-[var(--accent-lime)]">{activeNode.name}</span>
          </div>
        </div>

        {/* Main Ecosystem Split: Inspector FIRST on mobile (visible immediately when stepping/tapping), Left-Map + Right-Inspector on lg+ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-start">
          {/* Interactive Layered Architecture Map (Order 2 on mobile, Order 1 / Left 7 cols on desktop) */}
          <div
            ref={mapContainerRef}
            className="order-2 lg:order-1 lg:col-span-7 relative studio-surface p-3.5 sm:p-6 space-y-4 sm:space-y-5 overflow-hidden"
          >
            {/* Subtle Coordinate Backdrop */}
            <div
              className="hidden sm:block absolute inset-0 studio-grid-lines opacity-35 pointer-events-none"
              aria-hidden="true"
            />

            {/* Dynamic SVG Relationship Splines (renders behind opaque node cells) */}
            <svg
              aria-hidden="true"
              className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0"
            >
              {connectors.map((line) => (
                <g key={line.id}>
                  <m.path
                    d={line.d}
                    fill="none"
                    stroke="rgba(185, 249, 40, 0.42)"
                    strokeWidth="1.35"
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: prefersReduced ? 0 : 0.15 }}
                  />
                  <circle cx={line.x2} cy={line.y2} r="2.75" fill="#B9F928" />
                </g>
              ))}
            </svg>

            {/* Five Architectural Tiers */}
            <div className="relative z-10 space-y-3 sm:space-y-4">
              {capabilitiesData.map((group) => {
                const isGroupDimmed =
                  domainFilter !== 'all' && domainFilter !== group.id;

                return (
                  <div
                    key={group.id}
                    className={`border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 p-3.5 sm:p-4 transition-opacity duration-200 ${
                      isGroupDimmed ? 'opacity-35' : 'opacity-100'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5 sm:mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-[var(--accent-lime)] tabular-nums">
                          {group.step}
                        </span>
                        <h3 className="font-display text-sm sm:text-base font-bold tracking-tight text-[var(--ink-primary)]">
                          {group.title}
                        </h3>
                      </div>
                      <span className="hidden sm:inline text-[11px] text-[var(--ink-muted)]">
                        {group.summary}
                      </span>
                    </div>

                    <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-0.5 sm:pb-0">
                      {group.items.map((node) => {
                        const isSelected = node.id === activeNode.id;
                        const isConnected = connectedIds.has(node.id);
                        const isRelatedToActive = isSelected || isConnected;

                        return (
                          <button
                            key={node.id}
                            ref={(el) => {
                              nodeRefs.current[node.id] = el;
                            }}
                            data-node-id={node.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSelectedId(node.id)}
                            className={`relative px-3.5 py-2 min-h-[44px] sm:min-h-[40px] rounded-sm border text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-lime)] ${
                              isSelected
                                ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] border-[var(--accent-lime)] font-semibold'
                                : isConnected
                                  ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] border-[var(--accent-lime)]/65 hover:border-[var(--accent-lime)]'
                                  : isRelatedToActive
                                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-strong)]'
                                    : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            {node.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky Live Technology Inspector (Order 1 on mobile, Order 2 / Right 5 cols on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-24">
            <div
              className="studio-surface-elevated p-5 sm:p-8 space-y-5 sm:space-y-6"
              role="region"
              aria-live="polite"
              aria-label="Selected technology details"
            >
              {/* Inspector Header & Step Controls */}
              <div className="flex items-center justify-between gap-3 pb-3.5 sm:pb-4 border-b border-[var(--border-hairline)]">
                <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums truncate">
                  <span className="text-[var(--accent-lime)]">{activeGroup.step}</span>
                  <span className="mx-2" aria-hidden="true">
                    /
                  </span>
                  <span>{activeGroup.title}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepNode(-1)}
                    aria-label="Previous technology"
                    className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepNode(1)}
                    aria-label="Next technology"
                    className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <m.div
                  key={activeNode.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: prefersReduced ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4 sm:space-y-6"
                >
                  <div className="space-y-1.5 sm:space-y-2">
                    <h3 className="font-display text-xl sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)]">
                      {activeNode.name}
                    </h3>
                    <p className="font-mono text-xs text-[var(--ink-muted)] leading-relaxed">
                      {activeNode.detail}
                    </p>
                  </div>

                  {/* Plain-English Role for Recruiters & Non-Technical Visitors */}
                  <div className="space-y-1.5 pt-3.5 sm:pt-4 border-t border-[var(--border-hairline)]">
                    <div className="font-mono text-[11px] text-[var(--accent-lime)]">
                      Role in the Stack
                    </div>
                    <p className="text-sm text-[var(--ink-secondary)] leading-[1.65]">
                      {activeNode.plainSummary}
                    </p>
                  </div>

                  {/* Real Implementation Context */}
                  <div className="space-y-1.5 pt-3.5 sm:pt-4 border-t border-[var(--border-hairline)]">
                    <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                      How I Apply It
                    </div>
                    <p className="text-sm text-[var(--ink-secondary)] leading-[1.65]">
                      {activeNode.howApplied}
                    </p>
                  </div>

                  {/* Interactive Connected Nodes */}
                  <div className="space-y-2.5 pt-3.5 sm:pt-4 border-t border-[var(--border-hairline)]">
                    <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                      Connected Technologies ({connectedIds.size})
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {Array.from(connectedIds).map((connId) => {
                        const conn = nodeMap.get(connId);
                        if (!conn) return null;
                        return (
                          <button
                            key={connId}
                            type="button"
                            onClick={() => setSelectedId(connId)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] sm:min-h-[36px] rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono text-xs text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer"
                          >
                            <span>{conn.node.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Verified Portfolio Applications (only rendered when directly verified) */}
                  {activeNode.usedIn && activeNode.usedIn.length > 0 && (
                    <div className="space-y-2.5 pt-3.5 sm:pt-4 border-t border-[var(--border-hairline)]">
                      <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                        Applied In Portfolio Work
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {activeNode.usedIn.map((proj) => (
                          <button
                            key={`${activeNode.id}-${proj.label}`}
                            type="button"
                            onClick={() => scrollToSection(proj.targetId)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] sm:min-h-[36px] rounded-sm border border-[var(--border-strong)] bg-transparent text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer"
                          >
                            <span>{proj.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
