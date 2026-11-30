import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  ExternalLink,
  Globe,
  Layers,
  Lock,
  Monitor,
  RefreshCw,
  Smartphone,
  WifiOff,
} from 'lucide-react';
import { ProjectPreviewSpec } from '../types';
import { STUDIO_EASE } from './ui/DesignPrimitives';

export type PreviewViewMode = 'showcase' | 'mobile' | 'live';
type LiveViewportSize = 'desktop' | 'mobile';
type EmbedStatus = 'idle' | 'loading' | 'ready' | 'blocked';

const MODE_ORDER: Record<PreviewViewMode, number> = {
  showcase: 0,
  mobile: 1,
  live: 2,
};

interface ProjectPreviewProps {
  title: string;
  subtitle: string;
  index: string;
  liveUrl?: string;
  preview: ProjectPreviewSpec;
  onInspect?: () => void;
  interactiveHover?: boolean;
  compact?: boolean;
}

interface ResponsiveCaptureProps {
  webpSrc: string;
  fallbackSrc: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  objectPositionClass?: string;
  fallbackLabel: string;
}

const ResponsiveCapture: React.FC<ResponsiveCaptureProps> = ({
  webpSrc,
  fallbackSrc,
  alt,
  width,
  height,
  sizes,
  objectPositionClass = 'object-top',
  fallbackLabel,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-[#0E110F] studio-grid-lines flex flex-col items-center justify-center p-4 text-center">
        <span className="font-mono text-[11px] text-[var(--accent-lime)] mb-1">
          Capture Unavailable
        </span>
        <span className="text-xs text-[var(--ink-muted)] max-w-[26ch]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#090B0A] overflow-hidden">
      {/* Architectural Obsidian Curtain Shutter Reveal */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-10 bg-[#0C0F0D] pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          loaded ? 'translate-y-full' : 'translate-y-0'
        }`}
      />
      <picture className="block w-full h-full">
        <source srcSet={webpSrc} type="image/webp" />
        <img
          ref={(el) => {
            if (el?.complete && el.naturalWidth > 0 && !loaded) {
              setLoaded(true);
            }
          }}
          src={fallbackSrc}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${objectPositionClass} transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
          }`}
        />
      </picture>
    </div>
  );
};

interface BrowserChromeBarProps {
  urlLabel: string;
  accentHex: string;
  compact?: boolean;
}

const BrowserChromeBar: React.FC<BrowserChromeBarProps> = ({
  urlLabel,
  accentHex,
  compact = false,
}) => (
  <div
    className={`flex items-center justify-between gap-2 border-b border-white/10 bg-[#0D100E] ${
      compact ? 'px-2.5 py-1.5' : 'px-3 py-2'
    }`}
  >
    <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
      <span className="w-2 h-2 rounded-full bg-white/15" />
      <span className="w-2 h-2 rounded-full bg-white/15" />
      <span className="w-2 h-2 rounded-full bg-white/15" />
    </div>

    <div className="flex-1 max-w-[240px] mx-auto flex items-center justify-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-[#070808] border border-white/8 min-w-0">
      <Lock className="w-2.5 h-2.5 shrink-0" style={{ color: accentHex }} aria-hidden="true" />
      <span className="font-mono text-[10px] text-[var(--ink-secondary)] truncate">
        https://{urlLabel}
      </span>
    </div>

    <div className="w-8 shrink-0" aria-hidden="true" />
  </div>
);

interface PhoneDeviceFrameProps {
  webpSrc: string;
  fallbackSrc: string;
  alt: string;
  title: string;
  className?: string;
}

const PhoneDeviceFrame: React.FC<PhoneDeviceFrameProps> = ({
  webpSrc,
  fallbackSrc,
  alt,
  title,
  className = '',
}) => (
  <div
    className={`relative rounded-[18px] sm:rounded-[22px] border-[3px] sm:border-[4px] border-[#262A27] bg-[#070808] p-1 shadow-[0_22px_50px_rgba(0,0,0,0.88)] overflow-hidden ${className}`}
  >
    {/* Subtle Speaker Notch */}
    <div
      aria-hidden="true"
      className="mx-auto mb-1 w-10 h-1 rounded-full bg-white/15"
    />
    <div className="aspect-[1/2] w-full rounded-[12px] sm:rounded-[14px] overflow-hidden bg-[#050606] border border-white/10">
      <ResponsiveCapture
        webpSrc={webpSrc}
        fallbackSrc={fallbackSrc}
        alt={alt}
        width={390}
        height={780}
        sizes="(max-width: 640px) 180px, 240px"
        objectPositionClass="object-top"
        fallbackLabel={`${title} mobile view`}
      />
    </div>
    {/* Bottom Home Gesture Bar */}
    <div
      aria-hidden="true"
      className="mx-auto mt-1 w-10 h-0.5 rounded-full bg-white/25"
    />
  </div>
);

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({
  title,
  subtitle,
  index,
  liveUrl,
  preview,
  onInspect,
  interactiveHover = true,
  compact = false,
}) => {
  const [viewMode, setViewMode] = useState<PreviewViewMode>('showcase');
  const [modeDirection, setModeDirection] = useState<number>(1);
  const [liveViewport, setLiveViewport] = useState<LiveViewportSize>('desktop');
  const [embedStatus, setEmbedStatus] = useState<EmbedStatus>('idle');
  const [embedNonce, setEmbedNonce] = useState(0);
  const prefersReduced = useReducedMotion();

  const safeLiveUrl =
    liveUrl && liveUrl.startsWith('https://') ? liveUrl : undefined;
  const canTryLive = Boolean(safeLiveUrl && preview.supportsLiveEmbed);

  useEffect(() => {
    if (viewMode !== 'live') {
      setEmbedStatus('idle');
      return;
    }

    if (!canTryLive || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
      setEmbedStatus('blocked');
      return;
    }

    setEmbedStatus('loading');
    const timeoutId = window.setTimeout(() => {
      setEmbedStatus((prev) => (prev === 'loading' ? 'blocked' : prev));
    }, 9000);

    const handleOffline = () => setEmbedStatus('blocked');
    window.addEventListener('offline', handleOffline);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener('offline', handleOffline);
    };
  }, [viewMode, canTryLive, embedNonce]);

  const handleModeSwitch = (nextMode: PreviewViewMode) => {
    if (nextMode === viewMode) return;
    setModeDirection(MODE_ORDER[nextMode] >= MODE_ORDER[viewMode] ? 1 : -1);
    setViewMode(nextMode);
    if (nextMode === 'live') {
      setEmbedNonce((n) => n + 1);
    }
  };

  const renderShowcaseComposition = () => {
    switch (preview.layout) {
      case 'monitor-stand':
        return (
          <div className="relative w-full h-full studio-grid-lines bg-[#080A09] p-3.5 sm:p-6 flex flex-col items-center justify-center">
            {/* Architectural Monitor Display */}
            <div
              className={`w-full max-w-[94%] flex flex-col items-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                interactiveHover && !prefersReduced
                  ? 'md:group-hover/stage:-translate-y-1'
                  : ''
              }`}
            >
              <div className="w-full rounded-t-md border-[5px] sm:border-[7px] border-[#1A1D1B] bg-[#0B0D0C] shadow-[0_24px_60px_rgba(0,0,0,0.88)] overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ResponsiveCapture
                    webpSrc={preview.imageWebp}
                    fallbackSrc={preview.imageSrc}
                    alt={preview.imageAlt}
                    width={preview.imageWidth}
                    height={preview.imageHeight}
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    fallbackLabel={title}
                  />
                </div>
                {/* Display Chin Bar */}
                <div className="h-3.5 sm:h-4 bg-[#141715] border-t border-white/8 flex items-center justify-center">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: preview.accentHex }}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Monitor Stand Neck & Plinth */}
              <div
                aria-hidden="true"
                className="w-10 sm:w-12 h-3 sm:h-4 bg-gradient-to-b from-[#1E221F] to-[#121513] border-x border-white/10"
              />
              <div
                aria-hidden="true"
                className="w-28 sm:w-36 h-1.5 sm:h-2 rounded-t-sm bg-[#222623] border-t border-white/15 shadow-lg"
              />
            </div>
          </div>
        );

      case 'editorial-spread':
        return (
          <div className="relative w-full h-full bg-[#0C0D0C] p-3.5 sm:p-6 flex items-center justify-start overflow-hidden">
            {/* Soft Top Accent Hairline */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px opacity-50"
              style={{
                background: `linear-gradient(90deg, transparent, ${preview.accentHex}, transparent)`,
              }}
            />

            {/* Primary Editorial Browser Window */}
            <div
              className={`w-full sm:w-[84%] rounded-md border border-white/12 bg-[#0A0B0A] shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                interactiveHover && !prefersReduced
                  ? 'md:group-hover/stage:scale-[1.015]'
                  : ''
              }`}
            >
              <BrowserChromeBar urlLabel={preview.urlLabel} accentHex={preview.accentHex} compact />
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ResponsiveCapture
                  webpSrc={preview.imageWebp}
                  fallbackSrc={preview.imageSrc}
                  alt={preview.imageAlt}
                  width={preview.imageWidth}
                  height={preview.imageHeight}
                  sizes="(max-width: 1023px) 100vw, 52vw"
                  fallbackLabel={title}
                />
              </div>
            </div>

            {/* Asymmetrical Offset Mobile Lookbook Frame (sm+) */}
            <div
              className={`hidden sm:block absolute right-4 md:right-5 bottom-3 w-[25%] max-w-[140px] -rotate-1 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                interactiveHover && !prefersReduced
                  ? 'md:group-hover/stage:rotate-0 md:group-hover/stage:-translate-y-1.5'
                  : ''
              }`}
            >
              <PhoneDeviceFrame
                webpSrc={preview.mobileImageWebp}
                fallbackSrc={preview.mobileImageSrc}
                alt={preview.mobileImageAlt}
                title={title}
              />
            </div>
          </div>
        );

      case 'mobile-showcase':
        return (
          <div className="relative w-full h-full studio-grid-lines bg-[#090A09] p-3.5 sm:p-6 flex items-center justify-center overflow-hidden">
            {/* Recessed Desktop Envelope Backdrop */}
            <div
              className={`w-[92%] sm:w-[82%] sm:-translate-x-8 rounded-md border border-white/10 bg-[#0A0B0A] overflow-hidden opacity-60 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                interactiveHover && !prefersReduced
                  ? 'md:group-hover/stage:opacity-80 md:group-hover/stage:scale-[0.98]'
                  : ''
              }`}
            >
              <BrowserChromeBar urlLabel={preview.urlLabel} accentHex={preview.accentHex} compact />
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ResponsiveCapture
                  webpSrc={preview.imageWebp}
                  fallbackSrc={preview.imageSrc}
                  alt={preview.imageAlt}
                  width={preview.imageWidth}
                  height={preview.imageHeight}
                  sizes="(max-width: 1023px) 90vw, 48vw"
                  fallbackLabel={title}
                />
              </div>
            </div>

            {/* Front-and-Center Mobile-First Invitation Frame */}
            <div
              className={`absolute right-4 sm:right-8 bottom-2 sm:bottom-3 w-[34%] sm:w-[27%] max-w-[152px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                interactiveHover && !prefersReduced
                  ? 'md:group-hover/stage:-translate-y-2 md:group-hover/stage:scale-[1.03]'
                  : ''
              }`}
            >
              <PhoneDeviceFrame
                webpSrc={preview.mobileImageWebp}
                fallbackSrc={preview.mobileImageSrc}
                alt={preview.mobileImageAlt}
                title={title}
              />
            </div>
          </div>
        );

      case 'browser-layered':
        return (
          <div className="relative w-full h-full bg-[#070908] p-3.5 sm:p-5 flex items-center justify-center [perspective:1200px]">
            <div
              className={`w-full rounded-md border border-white/15 bg-[#090B0A] shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                interactiveHover && !prefersReduced
                  ? 'md:group-hover/stage:[transform:rotateX(1deg)_rotateY(-1deg)_scale(1.01)]'
                  : ''
              }`}
            >
              <BrowserChromeBar urlLabel={preview.urlLabel} accentHex={preview.accentHex} />
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ResponsiveCapture
                  webpSrc={preview.imageWebp}
                  fallbackSrc={preview.imageSrc}
                  alt={preview.imageAlt}
                  width={preview.imageWidth}
                  height={preview.imageHeight}
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  fallbackLabel={title}
                />
              </div>
            </div>

            {/* Subtle Companion Phone Corner Preview */}
            <div
              className={`hidden md:block absolute right-6 bottom-3 w-[21%] max-w-[122px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                interactiveHover && !prefersReduced
                  ? 'group-hover/stage:-translate-y-1.5'
                  : ''
              }`}
            >
              <PhoneDeviceFrame
                webpSrc={preview.mobileImageWebp}
                fallbackSrc={preview.mobileImageSrc}
                alt={preview.mobileImageAlt}
                title={title}
              />
            </div>
          </div>
        );

      case 'browser-companion':
      default:
        return (
          <div className="relative w-full h-full studio-grid-lines bg-[#080A09] p-3.5 sm:p-5 flex items-center justify-center">
            <div
              className={`w-full sm:w-[92%] sm:-translate-x-3 rounded-md border border-white/15 bg-[#0A0C0B] shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                interactiveHover && !prefersReduced
                  ? 'md:group-hover/stage:scale-[1.01]'
                  : ''
              }`}
            >
              <BrowserChromeBar urlLabel={preview.urlLabel} accentHex={preview.accentHex} />
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ResponsiveCapture
                  webpSrc={preview.imageWebp}
                  fallbackSrc={preview.imageSrc}
                  alt={preview.imageAlt}
                  width={preview.imageWidth}
                  height={preview.imageHeight}
                  sizes="(max-width: 1023px) 100vw, 56vw"
                  fallbackLabel={title}
                />
              </div>
            </div>

            {/* Overlapping Mobile Companion Mockup (sm+) */}
            <div
              className={`hidden sm:block absolute right-4 bottom-2.5 w-[24%] max-w-[136px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                interactiveHover && !prefersReduced
                  ? 'md:group-hover/stage:-translate-y-1.5 md:group-hover/stage:translate-x-0.5'
                  : ''
              }`}
            >
              <PhoneDeviceFrame
                webpSrc={preview.mobileImageWebp}
                fallbackSrc={preview.mobileImageSrc}
                alt={preview.mobileImageAlt}
                title={title}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <figure
      aria-label={`${title} project preview`}
      className="group/stage relative w-full studio-surface overflow-hidden transition-colors duration-200 hover:border-[var(--border-strong)]"
    >
      {/* Interactive Stage Chrome & Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: preview.accentHex }}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] text-[var(--accent-lime)] tabular-nums shrink-0">
            {index}
          </span>
          <span aria-hidden="true" className="text-[var(--border-strong)]">
            /
          </span>
          <span className="font-mono text-[11px] text-[var(--ink-secondary)] truncate">
            {preview.urlLabel}
          </span>
        </div>

        {/* Mode Switcher: Device Composition | Mobile Mockup | Live Interactive */}
        <div
          role="tablist"
          aria-label={`${title} preview mode`}
          className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex items-center gap-1 bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-0.5 rounded-sm shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'showcase'}
            onClick={() => handleModeSwitch('showcase')}
            className={`inline-flex items-center justify-center gap-1 px-2 sm:px-2.5 py-1 min-h-[44px] sm:min-h-[30px] rounded-sm font-mono text-[11px] transition-colors cursor-pointer ${
              viewMode === 'showcase'
                ? 'bg-[var(--bg-elevated)] text-[var(--accent-lime)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Layers className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>Showcase</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'mobile'}
            onClick={() => handleModeSwitch('mobile')}
            className={`inline-flex items-center justify-center gap-1 px-2 sm:px-2.5 py-1 min-h-[44px] sm:min-h-[30px] rounded-sm font-mono text-[11px] transition-colors cursor-pointer ${
              viewMode === 'mobile'
                ? 'bg-[var(--bg-elevated)] text-[var(--accent-lime)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Smartphone className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>Mobile</span>
          </button>

          {safeLiveUrl && (
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'live'}
              onClick={() => handleModeSwitch('live')}
              className={`inline-flex items-center justify-center gap-1 px-2 sm:px-2.5 py-1 min-h-[44px] sm:min-h-[30px] rounded-sm font-mono text-[11px] transition-colors cursor-pointer ${
                viewMode === 'live'
                  ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--accent-lime)]'
              }`}
            >
              <Globe className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Live</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Preview Stage */}
      <div
        className={`relative w-full overflow-hidden bg-[#060807] ${
          compact ? 'aspect-[16/10]' : 'aspect-[4/3] sm:aspect-[16/10]'
        }`}
      >
        {viewMode === 'showcase' ? (
          <motion.div
            key="showcase"
            initial={
              prefersReduced
                ? false
                : { opacity: 0, x: modeDirection * 14, scale: 0.99 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            className="w-full h-full"
          >
            {onInspect ? (
              <button
                type="button"
                onClick={onInspect}
                data-cursor="preview"
                aria-label={`Inspect ${title} case study`}
                className="relative block w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-lime)]"
              >
                {renderShowcaseComposition()}
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#070808]/90 border border-[var(--border-strong)] font-mono text-[11px] text-[var(--accent-lime)] absolute left-4 bottom-4 opacity-0 translate-y-1 group-hover/stage:opacity-100 group-hover/stage:translate-y-0 transition-all duration-200 pointer-events-none">
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ) : (
              renderShowcaseComposition()
            )}
          </motion.div>
        ) : viewMode === 'mobile' ? (
          <motion.div
            key="mobile"
            initial={
              prefersReduced
                ? false
                : { opacity: 0, x: modeDirection * 14, scale: 0.99 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            className="w-full h-full studio-grid-lines bg-[#080A09] flex items-center justify-center p-4 sm:p-6"
          >
            {onInspect ? (
              <button
                type="button"
                onClick={onInspect}
                data-cursor="preview"
                aria-label={`Inspect ${title} mobile experience and case study`}
                className="flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-lime)]"
              >
                <PhoneDeviceFrame
                  webpSrc={preview.mobileImageWebp}
                  fallbackSrc={preview.mobileImageSrc}
                  alt={preview.mobileImageAlt}
                  title={title}
                  className="w-[104px] sm:w-[166px]"
                />
              </button>
            ) : (
              <PhoneDeviceFrame
                webpSrc={preview.mobileImageWebp}
                fallbackSrc={preview.mobileImageSrc}
                alt={preview.mobileImageAlt}
                title={title}
                className="w-[104px] sm:w-[166px]"
              />
            )}
          </motion.div>
        ) : (
          <motion.div
            key="live"
            initial={
              prefersReduced
                ? false
                : { opacity: 0, x: modeDirection * 14, scale: 0.99 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            className="w-full h-full flex flex-col bg-[#070908]"
          >
              {/* Live Frame Sub-Toolbar */}
              <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-[var(--border-hairline)] bg-[#0D100E] shrink-0">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLiveViewport('desktop')}
                    aria-pressed={liveViewport === 'desktop'}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-sm font-mono text-[10px] transition-colors cursor-pointer ${
                      liveViewport === 'desktop'
                        ? 'bg-[var(--bg-elevated)] text-[var(--accent-lime)] border border-[var(--border-strong)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <Monitor className="w-3 h-3" aria-hidden="true" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLiveViewport('mobile')}
                    aria-pressed={liveViewport === 'mobile'}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-sm font-mono text-[10px] transition-colors cursor-pointer ${
                      liveViewport === 'mobile'
                        ? 'bg-[var(--bg-elevated)] text-[var(--accent-lime)] border border-[var(--border-strong)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <Smartphone className="w-3 h-3" aria-hidden="true" />
                    <span>Mobile</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEmbedNonce((n) => n + 1)}
                    aria-label="Reload live preview"
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-sm font-mono text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" aria-hidden="true" />
                    <span className="hidden sm:inline">Reload</span>
                  </button>

                  {safeLiveUrl && (
                    <a
                      href={safeLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-sm font-mono text-[10px] text-[var(--accent-lime)] hover:underline"
                    >
                      <span>Open Tab</span>
                      <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Embedded Viewport or Verified Fallback */}
              <div className="relative flex-1 w-full bg-[#090B0A] flex items-center justify-center overflow-hidden">
                {embedStatus === 'blocked' || !safeLiveUrl ? (
                  <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-6">
                    {/* Genuine capture backdrop */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-20 blur-[1px] pointer-events-none"
                    >
                      <ResponsiveCapture
                        webpSrc={preview.imageWebp}
                        fallbackSrc={preview.imageSrc}
                        alt=""
                        width={preview.imageWidth}
                        height={preview.imageHeight}
                        sizes="100vw"
                        fallbackLabel={title}
                      />
                    </div>

                    <div className="relative z-10 max-w-sm w-full studio-surface-elevated p-4 sm:p-5 space-y-3 text-center shadow-2xl">
                      <div className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--accent-lime)] mx-auto">
                        <WifiOff className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <div className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                          Interactive embed blocked or offline
                        </div>
                        <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                          This browser, network state, or host policy prevented embedded rendering. Open the live deployment directly or return to the captured screenshots.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                        {safeLiveUrl && (
                          <a
                            href={safeLiveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-sm bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] text-xs font-semibold hover:bg-[var(--accent-lime-hover)] transition-colors"
                          >
                            <span>Open Live Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => handleModeSwitch('showcase')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-sm border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-mono text-[var(--ink-primary)] hover:border-[var(--accent-lime)] cursor-pointer"
                        >
                          <span>View Captures</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    {embedStatus === 'loading' && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#070908]/92 p-4 text-center space-y-2.5">
                        <div className="w-28 h-0.5 bg-white/10 overflow-hidden">
                          <div className="w-1/2 h-full bg-[var(--accent-lime)] animate-pulse" />
                        </div>
                        <span className="font-mono text-[11px] text-[var(--ink-secondary)]">
                          Loading live preview from {preview.urlLabel}...
                        </span>
                      </div>
                    )}

                    <div
                      className={`h-full transition-all duration-300 ${
                        liveViewport === 'mobile'
                          ? 'w-[280px] sm:w-[320px] my-2 border-x-[4px] border-[#262A27] rounded-md overflow-hidden shadow-2xl'
                          : 'w-full'
                      }`}
                    >
                      <iframe
                        key={`${safeLiveUrl}-${embedNonce}`}
                        src={safeLiveUrl}
                        title={`${title} live interactive preview`}
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onLoad={() => setEmbedStatus('ready')}
                        onError={() => setEmbedStatus('blocked')}
                        className="w-full h-full border-0 bg-white"
                      />
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
      </div>

      {/* Editorial Figcaption Strip */}
      <figcaption className="px-3.5 sm:px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-[var(--ink-muted)] truncate">
          {preview.caption}
        </span>

        {viewMode === 'live' ? (
          <button
            type="button"
            onClick={() => handleModeSwitch('showcase')}
            className="font-mono text-[11px] text-[var(--accent-lime)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Back to Captures
          </button>
        ) : onInspect ? (
          <button
            type="button"
            onClick={onInspect}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--ink-secondary)] hover:text-[var(--accent-lime)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Inspect</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </button>
        ) : (
          <span className="font-mono text-[10px] text-[var(--ink-muted)] shrink-0">
            {subtitle}
          </span>
        )}
      </figcaption>
    </figure>
  );
};
