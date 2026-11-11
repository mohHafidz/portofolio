import { useMemo } from "react";
import {
    Layers,
    Smartphone,
    BarChart3,
    ExternalLink,
    Download,
    X,
    FileText
} from "lucide-react";

const RESUME_OPTIONS = [
    {
        id: "hybrid",
        defaultBadge: "Recommended • General",
        title: "Hybrid Profile — Software, Mobile & Data",
        subtitle: "Cross-functional engineering & analytics",
        description:
            "Balanced overview combining cross-platform mobile development (Flutter, Kotlin) with Data Analytics, Big Data, and ML pipelines. Ideal for general recruiters and multi-disciplinary roles.",
        tags: ["Flutter", "Kotlin", "Python", "PySpark", "Power BI", "PyTorch"],
        file: "/cv/CV_Muhammad_Hafidz_Hybrid.pdf",
        downloadName: "CV_Muhammad_Hafidz_Hybrid.pdf",
        icon: Layers,
    },
    {
        id: "mobile",
        defaultBadge: "Role-Specific",
        title: "Mobile Software Engineer",
        subtitle: "Cross-platform & native app delivery",
        description:
            "Tailored for Mobile / Android engineering roles covering Flutter, Dart, Kotlin, Clean Architecture (MVVM), offline-first Firebase, and Gemini AI integrations.",
        tags: ["Flutter & Dart", "Kotlin", "Riverpod", "MVVM", "Firebase", "Gemini AI"],
        file: "/cv/CV_Muhammad_Hafidz_Mobile_Developer.pdf",
        downloadName: "CV_Muhammad_Hafidz_Mobile_Developer.pdf",
        icon: Smartphone,
    },
    {
        id: "data",
        defaultBadge: "Role-Specific",
        title: "Data & Business Analyst / ML",
        subtitle: "Analytics, Big Data & Machine Learning",
        description:
            "Tailored for Data Analyst, Business Analyst, BI, and ML roles covering Medallion lakehouses, SQL & Power BI reporting, Neo4j graph analytics, and PyTorch.",
        tags: ["Python", "PySpark", "SQL", "Power BI", "Neo4j", "PyTorch"],
        file: "/cv/CV_Muhammad_Hafidz_Data_Analyst_ML.pdf",
        downloadName: "CV_Muhammad_Hafidz_Data_Analyst_ML.pdf",
        icon: BarChart3,
    },
];

function ResumeCard({ item, isHighlighted }) {
    const Icon = item.icon;

    return (
        <div
            className={`
                rounded-2xl p-4 border transition-colors duration-150 flex flex-col justify-between gap-3
                ${isHighlighted
                    ? "bg-white/[0.08] border-sky-400/45"
                    : "bg-white/[0.04] border-white/10 hover:border-white/25 hover:bg-white/[0.06]"
                }
            `}
        >
            <div className="space-y-2.5">
                {/* Top row: Icon + Badge (never squeezes title) */}
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <div
                            className={`
                                w-9 h-9 rounded-xl border flex items-center justify-center shrink-0
                                ${isHighlighted
                                    ? "bg-sky-400/15 border-sky-400/35 text-sky-200"
                                    : "bg-white/10 border-white/15 text-white/90"
                                }
                            `}
                        >
                            <Icon className="w-4 h-4" />
                        </div>
                        {isHighlighted && (
                            <div className="min-w-0">
                                <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-slate-300 mt-0.5">
                                    {item.subtitle}
                                </p>
                            </div>
                        )}
                    </div>

                    <span
                        className={`
                            shrink-0 text-[11px] font-medium px-2.5 py-0.5 rounded-full border
                            ${isHighlighted
                                ? "bg-sky-400/15 border-sky-400/40 text-sky-200"
                                : "bg-white/[0.06] border-white/15 text-slate-300"
                            }
                        `}
                    >
                        {item.badge}
                    </span>
                </div>

                {/* Title block for compact grid cards */}
                {!isHighlighted && (
                    <div>
                        <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                            {item.title}
                        </h3>
                        <p className="text-xs text-slate-300 mt-0.5">
                            {item.subtitle}
                        </p>
                    </div>
                )}

                {/* Description */}
                <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                    {item.description}
                </p>

                {/* Focus Tags */}
                <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-white/[0.06] border border-white/10 text-slate-200"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-2.5 border-t border-white/10">
                <a
                    href={item.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        inline-flex items-center justify-center gap-1.5
                        px-3 py-1.5 rounded-xl text-xs font-semibold
                        !bg-white !text-slate-900 hover:!bg-slate-200
                        transition-all duration-150 active:scale-[0.98]
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1219]
                    "
                >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Preview PDF
                </a>

                <a
                    href={item.file}
                    download={item.downloadName}
                    className="
                        inline-flex items-center justify-center gap-1.5
                        px-3 py-1.5 rounded-xl text-xs font-medium
                        !bg-white/10 hover:!bg-white/20 !text-white border border-white/15
                        transition-all duration-150 active:scale-[0.98]
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1219]
                    "
                >
                    <Download className="w-3.5 h-3.5" />
                    Download
                </a>

                <span className="text-[11px] text-slate-400 ml-auto hidden sm:inline-flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    1 Page · ATS
                </span>
            </div>
        </div>
    );
}

function ResumeModal({ modalRef }) {
    const orderedOptions = useMemo(() => {
        if (typeof window === "undefined") {
            return RESUME_OPTIONS.map((opt) => ({
                ...opt,
                badge: opt.defaultBadge,
                highlighted: opt.id === "hybrid",
            }));
        }

        const params = new URLSearchParams(window.location.search);
        const rawParam = (params.get("cv") || params.get("role") || "").toLowerCase();
        const activeRole = ["hybrid", "mobile", "data"].includes(rawParam)
            ? rawParam
            : "hybrid";

        const mapped = RESUME_OPTIONS.map((opt) => {
            const isActive = opt.id === activeRole;
            let badge = opt.defaultBadge;
            if (rawParam && isActive && opt.id !== "hybrid") {
                badge = "Highlighted for Role";
            }
            return {
                ...opt,
                badge,
                highlighted: isActive,
            };
        });

        // Place highlighted option at the top for immediate visibility
        return [
            ...mapped.filter((o) => o.highlighted),
            ...mapped.filter((o) => !o.highlighted),
        ];
    }, []);

    const [featuredOption, ...secondaryOptions] = orderedOptions;

    return (
        <dialog
            ref={modalRef}
            id="resume_selector_modal"
            aria-labelledby="resume-modal-title"
            className="modal bg-black/65 backdrop-blur-sm"
        >
            <div className="modal-box bg-[#0b151e]/95 backdrop-blur-xl border border-white/15 max-w-4xl w-[92vw] sm:w-full p-5 sm:p-6 rounded-2xl text-left text-slate-100 shadow-2xl max-h-[90dvh] overflow-y-auto scrollbar-hide">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 pb-3.5 border-b border-white/10">
                    <div>
                        <span className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
                            Muhammad Hafidz · Curriculum Vitae
                        </span>
                        <h2
                            id="resume-modal-title"
                            className="text-lg sm:text-xl font-bold text-white mt-0.5"
                        >
                            Select Resume Version
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                            Choose the CV tailored to the position or team you are hiring for.
                        </p>
                    </div>

                    <form method="dialog">
                        <button
                            type="submit"
                            aria-label="Close resume selector"
                            className="
                                w-9 h-9 rounded-xl !bg-white/10 hover:!bg-white/20
                                border border-white/15 flex items-center justify-center
                                !text-slate-200 hover:!text-white
                                transition-all duration-150 active:scale-[0.98]
                                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400
                                cursor-pointer
                            "
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </form>
                </div>

                {/* Cards Layout: 1 Highlighted + 2 Specific */}
                <div className="mt-4 space-y-3.5">
                    <ResumeCard item={featuredOption} isHighlighted={true} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {secondaryOptions.map((item) => (
                            <ResumeCard key={item.id} item={item} isHighlighted={false} />
                        ))}
                    </div>
                </div>
            </div>

            <form method="dialog" className="modal-backdrop">
                <button type="submit" className="!bg-transparent">
                    close
                </button>
            </form>
        </dialog>
    );
}

export default ResumeModal;
