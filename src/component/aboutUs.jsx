import { useRef, useLayoutEffect, useState, useEffect, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  GraduationCap,
  Briefcase,
  Users,
  Smartphone,
  Rocket,
  ShieldCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const items = [
  {
    year: "2022–2025",
    title: "B.Sc. Mobile App & Technology",
    desc: "BINUS University (Aug 2022 – Oct 2025) · GPA 3.67/4.00 · Hypernet Merit Scholar & Capstone Lead",
    icon: GraduationCap,
  },
  {
    year: "2023–2024",
    title: "IT Staff & Startup Member",
    desc: "BINUS English Club (500+ members) & B-Preneur Incubator · Sep 2023 – May 2024",
    icon: Users,
  },
  {
    year: "2025",
    title: "Mobile Developer Intern",
    desc: "PT Charoen Pokphand Indonesia (Feb – Aug 2025) · MyHatchery Flutter & Firestore",
    icon: Briefcase,
  },
  {
    year: "2025–2026",
    title: "Technical Project Lead",
    desc: "PoeLife Cross-University (Sep 2025 – Feb 2026) · 4-dev team, Flutter, Express.js & Gemini AI",
    icon: Rocket,
  },
  {
    year: "2026",
    title: "Apple Foundation Bootcamp",
    desc: "Apple & Dicoding (2026) · Built Apple ecosystem app & Acne Prediction ML model (PyTorch)",
    icon: Smartphone,
  },
  {
    year: "Nov 2025–Present",
    title: "M.Sc. Computer Science (MTI)",
    desc: "BINUS University (Nov 2025 – Jan 2027 Exp.) · GPA 3.83/4.00 · Big Data, ML & BI Analytics",
    icon: GraduationCap,
  },
  {
    year: "Dec 2026–Present",
    title: "IT Risk Intern",
    desc: "PT Bank Syariah Indonesia Tbk (BSI) · Kantor Pusat · IT Risk Assessment, Monitoring & Reporting",
    icon: ShieldCheck,
  },
];

function AboutUs() {
  const sectionRef = useRef(null);
  const mainLineRef = useRef(null);
  const scrollWrapperRef = useRef(null);
  const trackRef = useRef(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 });
  const revealedSetRef = useRef(new Set());
  const isSlidingRef = useRef(false);
  const slideTlRef = useRef(null);
  const initTlRef = useRef(null);
  const sectionEnteredRef = useRef(false);

  const [showScrollHint, setShowScrollHint] = useState(true);
  const [canSlide, setCanSlide] = useState({ left: false, right: false });

  const getItemMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return [];
    const itemsEl = Array.from(track.querySelectorAll(".timeline-item"));
    const trackRect = track.getBoundingClientRect();

    return itemsEl.map((item, idx) => {
      const dot = item.querySelector(".timeline-dot");
      const connector = item.querySelector(".timeline-connector");
      const box = item.querySelector(".timeline-box");
      const itemRect = item.getBoundingClientRect();
      const boxWidth = box ? box.offsetWidth : 224;
      const centerX = itemRect.left - trackRect.left + item.offsetWidth / 2;

      return {
        idx,
        item,
        dot,
        connector,
        box,
        centerX,
        cardLeft: centerX - boxWidth / 2,
        cardRight: centerX + boxWidth / 2,
      };
    });
  }, []);

  const addItemRevealToTimeline = useCallback((tl, metric, startTime, isDesktop) => {
    const { idx, dot, connector, box } = metric;
    const isEven = idx % 2 === 0;

    if (dot) {
      tl.to(
        dot,
        {
          scale: 1,
          opacity: 1,
          duration: 0.22,
          ease: "back.out(1.7)",
        },
        startTime
      );
    }

    if (isDesktop && connector) {
      tl.fromTo(
        connector,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.2,
          transformOrigin: isEven ? "bottom center" : "top center",
        },
        startTime + 0.08
      );
    }

    if (box) {
      tl.to(
        box,
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
        },
        startTime + 0.16
      );
    }
  }, []);

  const revealMissingInViewport = useCallback(() => {
    const el = scrollWrapperRef.current;
    const track = trackRef.current;
    if (!el || !track || window.innerWidth < 768 || !sectionEnteredRef.current) return;

    const metrics = getItemMetrics();
    const viewRight = el.scrollLeft + el.clientWidth;
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 16;
    const missing = metrics.filter(
      (m) =>
        !revealedSetRef.current.has(m.idx) &&
        (atEnd || m.cardRight <= viewRight + 10)
    );

    if (missing.length === 0) return;

    const tl = gsap.timeline();
    const lastIdx = missing[missing.length - 1].idx;
    const targetLineWidth =
      lastIdx >= items.length - 1 || atEnd ? "100%" : `${metrics[lastIdx].centerX}px`;

    tl.to(mainLineRef.current, {
      width: targetLineWidth,
      duration: 0.35,
      ease: "power1.out",
    });

    missing.forEach((m, k) => {
      revealedSetRef.current.add(m.idx);
      addItemRevealToTimeline(tl, m, k * 0.16, true);
    });
  }, [addItemRevealToTimeline, getItemMetrics]);

  const updateScrollIndicators = useCallback(() => {
    const el = scrollWrapperRef.current;
    if (!el) return;
    const { scrollTop, scrollLeft, scrollWidth, clientWidth } = el;

    setShowScrollHint(scrollTop <= 20);
    setCanSlide({
      left: scrollLeft > 8,
      right: scrollLeft + clientWidth < scrollWidth - 8,
    });

    if (!isSlidingRef.current) {
      revealMissingInViewport();
    }
  }, [revealMissingInViewport]);

  useEffect(() => {
    const el = scrollWrapperRef.current;
    if (!el) return;

    const handleResize = () => {
      updateScrollIndicators();
      // If viewport grew wide enough to show everything, reveal any remaining items
      if (window.innerWidth >= 768 && el.scrollWidth <= el.clientWidth + 4) {
        revealMissingInViewport();
      }
    };

    const rafId = requestAnimationFrame(handleResize);
    const ro = new ResizeObserver(handleResize);
    ro.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [revealMissingInViewport, updateScrollIndicators]);

  const handleSlide = (direction) => {
    const el = scrollWrapperRef.current;
    const track = trackRef.current;
    if (!el || !track || window.innerWidth < 768) return;

    const metrics = getItemMetrics();
    if (metrics.length === 0) return;

    const currentLeft = el.scrollLeft;
    const viewW = el.clientWidth;
    const maxScroll = Math.max(0, el.scrollWidth - viewW);
    if (maxScroll <= 0) return;

    slideTlRef.current?.kill();
    if (initTlRef.current && initTlRef.current.isActive()) {
      initTlRef.current.progress(1);
    }

    let targetLeft = currentLeft;
    let incomingItems = [];
    let outgoingItems = [];
    let targetLineWidth = null;

    if (direction === "right") {
      // Find the rightmost fully visible card currently on screen
      const visibleNow = metrics.filter(
        (m) => m.cardRight <= currentLeft + viewW + 12 && m.cardLeft >= currentLeft - 16
      );
      const fallbackVisible = metrics.filter((m) => m.centerX <= currentLeft + viewW);
      const anchorMetric =
        visibleNow[visibleNow.length - 1] ||
        fallbackVisible[fallbackVisible.length - 1] ||
        metrics[0];

      // Shift so that the last visible card moves cleanly to the left edge
      const desiredLeft = Math.max(0, anchorMetric.cardLeft - 24);
      const lastCardRight = metrics[metrics.length - 1].cardRight;

      // If remaining items from anchor (within small tolerance) fit on screen, align neatly to end
      if (lastCardRight - desiredLeft <= viewW + 40) {
        targetLeft = maxScroll;
      } else {
        targetLeft = Math.min(maxScroll, Math.max(desiredLeft, currentLeft + 180));
      }

      const targetVisible = metrics.filter((m) =>
        targetLeft >= maxScroll - 4
          ? m.cardRight >= targetLeft + 40
          : m.cardRight <= targetLeft + viewW + 12 && m.cardLeft >= targetLeft - 16
      );

      // Animate all cards newly entering from the right (after previous anchor)
      incomingItems = targetVisible.filter((m) => m.idx > anchorMetric.idx);
      if (incomingItems.length === 0) {
        incomingItems = metrics.filter(
          (m) => m.idx > anchorMetric.idx && m.centerX <= targetLeft + viewW + 20
        );
      }

      const rightmostTargetIdx =
        targetVisible[targetVisible.length - 1]?.idx ?? metrics.length - 1;
      targetLineWidth =
        rightmostTargetIdx >= items.length - 1 || targetLeft >= maxScroll - 4
          ? "100%"
          : `${metrics[rightmostTargetIdx].centerX}px`;
    } else {
      // Slide left: anchor the leftmost visible card toward the right edge
      const firstVisible =
        metrics.find((m) => m.cardLeft >= currentLeft - 16) || metrics[metrics.length - 1];
      const desiredLeft = firstVisible.cardRight - viewW + 24;

      if (desiredLeft <= 80 || firstVisible.idx <= 2) {
        targetLeft = 0;
      } else {
        targetLeft = Math.max(0, Math.min(desiredLeft, currentLeft - 180));
      }

      const targetVisible = metrics.filter(
        (m) => m.cardRight <= targetLeft + viewW + 12 && m.cardLeft >= targetLeft - 16
      );

      incomingItems = targetVisible.filter((m) => m.idx < firstVisible.idx);
      outgoingItems = metrics.filter((m) => m.cardRight > targetLeft + viewW + 12);
      outgoingItems.forEach((m) => revealedSetRef.current.delete(m.idx));

      const rightmostTargetIdx = targetVisible[targetVisible.length - 1]?.idx ?? 0;
      targetLineWidth = `${metrics[rightmostTargetIdx].centerX}px`;
    }

    // Prepare incoming cards for the signature timeline reveal
    incomingItems.forEach((m) => {
      const isEven = m.idx % 2 === 0;
      revealedSetRef.current.add(m.idx);
      if (m.dot) gsap.set(m.dot, { scale: 0, opacity: 0 });
      if (m.connector) gsap.set(m.connector, { scaleY: 0 });
      if (m.box) gsap.set(m.box, { opacity: 0, y: isEven ? 24 : -24 });
    });

    isSlidingRef.current = true;
    const slideTl = gsap.timeline({
      onComplete: () => {
        isSlidingRef.current = false;
        updateScrollIndicators();
      },
    });
    slideTlRef.current = slideTl;

    // 0. Hide cards that move out past the right edge when sliding back left
    outgoingItems.forEach((m) => {
      if (m.box) slideTl.to(m.box, { opacity: 0, duration: 0.2, ease: "power1.out" }, 0);
      if (m.connector) slideTl.to(m.connector, { scaleY: 0, duration: 0.15 }, 0);
      if (m.dot) slideTl.to(m.dot, { scale: 0, opacity: 0, duration: 0.2 }, 0);
    });

    // 1. Slide container smoothly so last visible card shifts left
    slideTl.to(
      el,
      {
        scrollLeft: targetLeft,
        duration: 0.7,
        ease: "power2.inOut",
        onUpdate: updateScrollIndicators,
      },
      0
    );

    // 2. Extend or retract glowing main timeline bar simultaneously
    if (targetLineWidth) {
      slideTl.to(
        mainLineRef.current,
        {
          width: targetLineWidth,
          duration: 0.65,
          ease: "power1.inOut",
        },
        0.08
      );
    }

    // 3. Staggered dot pop -> connector grow -> card slide-in for newly visible items
    incomingItems.forEach((m, k) => {
      addItemRevealToTimeline(slideTl, m, 0.28 + k * 0.22, true);
    });
  };

  const handleMouseDown = (e) => {
    if (window.innerWidth < 768) return;
    const el = scrollWrapperRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
  };

  const handleMouseMove = (e) => {
    if (!dragState.current.isDown) return;
    const el = scrollWrapperRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.25;
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    dragState.current.isDown = false;
  };

  useLayoutEffect(() => {
    const scroller = document.querySelector("#scroll-root");
    if (!sectionRef.current || !mainLineRef.current || !scroller) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { isDesktop } = context.conditions;
        const metrics = getItemMetrics();
        const el = scrollWrapperRef.current;

        revealedSetRef.current = new Set();
        sectionEnteredRef.current = false;

        // Reset all items cleanly
        metrics.forEach((m) => {
          const isEven = m.idx % 2 === 0;
          if (m.dot) gsap.set(m.dot, { scale: 0, opacity: 0 });
          if (m.connector && isDesktop) gsap.set(m.connector, { scaleY: 0 });
          if (m.box) {
            gsap.set(m.box, {
              opacity: 0,
              x: isDesktop ? 0 : 16,
              y: isDesktop ? (isEven ? 24 : -24) : 0,
            });
          }
        });

        const hasOverflow = isDesktop && el && el.scrollWidth > el.clientWidth + 4;
        const initialMetrics = hasOverflow
          ? metrics.filter((m) => m.cardRight <= el.clientWidth + 6)
          : metrics;
        const targetMetrics = initialMetrics.length > 0 ? initialMetrics : [metrics[0]];
        const lastInit = targetMetrics[targetMetrics.length - 1];

        const tl = gsap.timeline({
          onStart: () => {
            sectionEnteredRef.current = true;
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            scroller,
            start: "top 75%",
            end: "bottom 25%",
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
            onEnter: () => {
              sectionEnteredRef.current = true;
            },
          },
        });
        initTlRef.current = tl;

        // Animasi Garis Utama: Sejauh item awal di Desktop sempit, penuh jika muat / Mobile
        tl.to(mainLineRef.current, {
          width: isDesktop
            ? hasOverflow && lastInit
              ? `${lastInit.centerX}px`
              : "100%"
            : "2px",
          height: isDesktop ? "2px" : "100%",
          duration: targetMetrics.length * 0.4,
          ease: "none",
        });

        targetMetrics.forEach((m, k) => {
          revealedSetRef.current.add(m.idx);
          addItemRevealToTimeline(tl, m, k * 0.4, isDesktop);
        });
      }
    );

    return () => {
      slideTlRef.current?.kill();
      mm.revert();
    };
  }, [addItemRevealToTimeline, getItemMetrics]);

  return (
    <section
      ref={sectionRef}
      className="w-full flex flex-col items-center py-14 md:py-16 overflow-hidden snap-start snap-none relative mb-24"
    >
      <div className="max-w-2xl text-center mb-10 md:mb-14 px-4 text-white">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">Professional Journey</h2>
        <p className="text-sm md:text-base opacity-80">
          A structured journey combining academic foundations, industry experience, and continuous professional growth.
        </p>
      </div>

      <div className="w-full flex flex-col items-center px-4 sm:px-6 md:pl-12 md:pr-20 lg:pl-16 lg:pr-24 relative">
        <div className="relative w-full max-w-[90rem]">
          {/* Tombol Slide Kiri (Desktop, muncul setelah digeser ke kanan) */}
          {canSlide.left && (
            <button
              type="button"
              onClick={() => handleSlide("left")}
              aria-label="Slide timeline left"
              title="Previous milestones"
              className="
                hidden md:flex items-center justify-center
                absolute -left-5 top-1/2 -translate-y-1/2 z-40
                w-11 h-11 rounded-full
                border border-white/25 !bg-[#0d1c28]/95 hover:!bg-[#162d40] !text-white
                shadow-xl backdrop-blur-md
                transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
              "
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Tombol Slide Kanan di sebelah kanan timeline (Desktop, muncul jika masih ada timeline di kanan) */}
          {canSlide.right && (
            <button
              type="button"
              onClick={() => handleSlide("right")}
              aria-label="Slide timeline right"
              title="Next milestones"
              className="
                hidden md:flex items-center justify-center
                absolute -right-5 top-1/2 -translate-y-1/2 z-40
                w-11 h-11 rounded-full
                border border-blue-400/50 hover:border-blue-300 !bg-[#0d1c28]/95 hover:!bg-[#162d40] !text-white
                shadow-xl backdrop-blur-md
                transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
              "
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Scroll Wrapper: Vertikal Scroll di Mobile, Horizontal Slide di Desktop jika layar sempit */}
          <div
            ref={scrollWrapperRef}
            onScroll={updateScrollIndicators}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            className={`w-full h-[75vh] md:h-auto overflow-y-auto md:overflow-y-hidden overflow-x-hidden md:overflow-x-auto pb-12 pt-8 md:py-2 px-6 md:px-0 scrollbar-hide ${
              canSlide.left || canSlide.right
                ? "md:cursor-grab md:active:cursor-grabbing md:select-none"
                : ""
            }`}
          >
            {/* Container Timeline: Vertikal di Mobile, Horizontal di Desktop */}
            <div
              ref={trackRef}
              className="relative w-full md:min-w-[1610px] mx-auto md:h-[450px] md:px-8 flex flex-col md:flex-row items-start md:items-center"
            >
              {/* Garis Dasar (Background) */}
              <div className="absolute left-4 md:left-0 md:top-1/2 w-[2px] md:w-full h-full md:h-[2px] bg-white/10 md:-translate-y-1/2" />

              {/* Garis Animasi GSAP */}
              <div
                ref={mainLineRef}
                className="absolute left-4 md:left-0 md:top-1/2 w-[2px] md:w-0 h-0 md:h-[2px] bg-gradient-to-b md:bg-gradient-to-r from-blue-400 to-purple-500 shadow-[0_0_15px_rgba(96,165,250,0.7)] md:-translate-y-1/2 z-10"
              />

              <ul className="w-full flex flex-col md:grid md:grid-cols-7 h-full relative z-20 gap-12 md:gap-0">
                {items.map((item, index) => {
                  const isEven = index % 2 === 0;

                  return (
                    <li
                      key={index}
                      className="timeline-item relative flex flex-row md:flex-col items-center md:justify-center pl-10 md:pl-0"
                    >
                      {/* DOT - Kiri di mobile, tengah di desktop */}
                      <div className="absolute left-[-2px] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-20">
                        <div className="timeline-dot flex items-center justify-center w-10 h-10 rounded-full bg-blue-900 border-2 border-blue-400 opacity-0 scale-0 shadow-[0_0_15px_rgba(59,130,246,0.6)]">
                          <item.icon className="w-5 h-5 text-blue-200" />
                        </div>
                      </div>

                      {/* CONNECTOR LINE (Desktop only) */}
                      <div
                        className={`
                          hidden md:block timeline-connector absolute w-[2px] bg-blue-400/70
                          ${isEven ? "bottom-1/2 h-10 -translate-y-2" : "top-1/2 h-10 translate-y-2"}
                        `}
                      />

                      {/* BOX */}
                      <div
                        className={`
                          timeline-box flex flex-col text-left md:text-center 
                          bg-white/10 backdrop-blur-lg border border-white/20 text-white opacity-0
                          w-full md:w-56 p-4 rounded-xl shadow-xl transition-all
                          md:absolute
                          ${isEven
                            ? "md:bottom-[58%] md:translate-y-6"
                            : "md:top-[58%] md:-translate-y-6"
                          }
                          translate-x-4 md:translate-x-0
                        `}
                      >
                        <span className="inline-block w-fit md:mx-auto text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-400/15 border border-blue-400/30 text-blue-300 mb-2">
                          {item.year}
                        </span>
                        <h3 className="font-bold text-sm md:text-base mb-1.5 leading-snug text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs md:text-[13px] text-white/75 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Scroll Indicator Hint dengan Gradient Mask (Hanya muncul di Mobile & belum di-scroll) */}
          <div
            className={`md:hidden absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0a1219] via-[#0a1219]/80 to-transparent z-30 pointer-events-none flex flex-col items-center justify-end pb-4 transition-opacity duration-500 ${showScrollHint ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="flex flex-col items-center animate-bounce">
              <span className="text-[10px] font-bold tracking-widest text-blue-400 mb-1 drop-shadow-md">SCROLL MORE</span>
              <ChevronDown className="w-5 h-5 text-blue-400 drop-shadow-md" />
            </div>
          </div>
        </div>

        {(canSlide.left || canSlide.right) && (
          <p className="hidden md:block text-xs text-white/60 mt-2 select-none">
            Click the arrow or drag to explore the full timeline
          </p>
        )}
      </div>
    </section>
  );
}

export default AboutUs;
