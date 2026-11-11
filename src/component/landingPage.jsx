import { useRef } from 'react';
import {
    Dot,
    Github,
    Linkedin,
    Mail,
    ChevronDown,
    Smartphone,
    BarChart3,
    PenTool,
    MapPin,
    FileText
} from 'lucide-react';

import profileImage from '../assets/profile.jpeg';
import ResumeModal from './ResumeModal.jsx';

function LandingPage() {
    const resumeModalRef = useRef(null);

    const openResumeModal = () => {
        resumeModalRef.current?.showModal();
    };

    return (
        <div className="min-h-screen w-full flex flex-col justify-center items-center text-white px-4 gap-10">

            {/* TITLE */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold flex flex-row items-end gap-1 leading-none">

                <span>FITS</span>

                {/* SVG Gradient */}
                <svg width="0" height="0">
                    <defs>
                        <linearGradient id="dotGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#9BA8AB" />
                            <stop offset="100%" stopColor="#4A5C6A" />
                        </linearGradient>
                    </defs>
                </svg>

                <Dot
                    className="w-8 h-8 md:w-10 md:h-10"
                    stroke="url(#dotGradient)"
                    strokeWidth={2.5}
                />

                <span className="bg-gradient-to-b from-ketiga to-kelima bg-clip-text text-transparent">
                    DEV
                </span>
            </h1>

            {/* MAIN CARD */}
            <div
                className="
                    glass
                    liquid-highlight
                    flex flex-col md:flex-row
                    items-center md:place-items-center
                    gap-6 md:gap-8
                    p-6 md:p-8
                    border border-white/20
                    rounded-4xl
                    max-w-3xl
                    w-full
                "
            >

                {/* SOCIAL MEDIA & CV */}
                <div className="flex flex-row md:flex-col items-center justify-center flex-wrap gap-4">
                    <SocialButton href="https://github.com/username" ariaLabel="GitHub Profile" title="GitHub">
                        <Github className="w-5 h-5" color='white' />
                    </SocialButton>

                    <SocialButton href="https://www.linkedin.com/in/hafidz22" ariaLabel="LinkedIn Profile" title="LinkedIn">
                        <Linkedin className="w-5 h-5" color='white' />
                    </SocialButton>

                    <SocialButton href="mailto:muhammad22.hafidz22@gmail.com" ariaLabel="Send Email" title="Email">
                        <Mail className="w-5 h-5" color='white' />
                    </SocialButton>

                    {/* CV BUTTON */}
                    <SocialButton
                        onClick={openResumeModal}
                        ariaLabel="Select Resume or CV version"
                        title="Resume / CV (3 versions)"
                    >
                        <FileText className="w-5 h-5" color='white' />
                    </SocialButton>
                </div>

                {/* PROFILE IMAGE */}
                <img
                    src={profileImage}
                    alt="Profile"
                    className="
                        w-28 h-28
                        sm:w-32 sm:h-32
                        md:w-46 md:h-46
                        object-cover
                        mask mask-squircle
                        shadow-xl
                        bg-kedua
                    "
                />

                {/* DESCRIPTION */}
                <div className="flex flex-col gap-3 text-center md:text-left">

                    <h2 className="text-xl md:text-2xl font-bold">
                        Muhammad Hafidz
                    </h2>

                    <p className="text-sm font-light leading-relaxed max-w-md">
                        Software & Mobile Engineer and Master of Computer Science (MTI) candidate at BINUS University. Experienced in building cross-platform mobile apps (Flutter, Kotlin) alongside Data Analytics, Big Data, and Machine Learning pipelines aligned with business needs.
                    </p>

                    {/* EXPERTISE & LOCATION */}
                    <div
                        className="
                            flex flex-wrap
                            items-center
                            gap-2
                            justify-center md:justify-start
                        "
                    >
                        <div className="glass flex items-center gap-2 px-3 py-2 rounded-xl border border-white/20 w-fit">
                            <Smartphone className="w-4 h-4 text-keenam" />
                            <span className="text-xs font-medium">
                                Mobile Dev (Flutter, Kotlin)
                            </span>
                        </div>

                        <div className="glass flex items-center gap-2 px-3 py-2 rounded-xl border border-white/20 w-fit">
                            <BarChart3 className="w-4 h-4 text-keenam" />
                            <span className="text-xs font-medium">
                                Data & ML (Python, PySpark, BI)
                            </span>
                        </div>

                        <div className="glass flex items-center gap-2 px-3 py-2 rounded-xl border border-white/20 w-fit">
                            <PenTool className="w-4 h-4 text-keenam" />
                            <span className="text-xs font-medium">
                                UI / UX Design (Figma)
                            </span>
                        </div>

                        <div className="glass flex items-center gap-2 px-3 py-2 rounded-xl border border-white/20 w-fit">
                            <MapPin className="w-4 h-4 text-keenam" />
                            <span className="text-xs font-medium">
                                Jakarta, Indonesia
                            </span>
                        </div>
                    </div>

                </div>
            </div>

            {/* SCROLL INDICATOR */}
            <div className="flex flex-col items-center gap-2 mt-4">
                <span className="text-sm tracking-widest opacity-80">
                    Scroll
                </span>
                <ChevronDown className="w-6 h-6 opacity-70 animate-bounce" />
            </div>

            {/* CV SELECTOR MODAL */}
            <ResumeModal modalRef={resumeModalRef} />

        </div>
    );
}

const SocialButton = ({ href, onClick, ariaLabel, title, children }) => {
    const sharedClassName = `
        btn btn-circle btn-outline
        rounded-full
        !bg-transparent
        hover:!bg-transparent
        focus:!bg-transparent
        active:!bg-transparent

        border-white/40
        hover:border-white/60
        
        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-white/50

        relative overflow-hidden
        isolation-isolate
        transition-all duration-300
        hover:scale-110
        cursor-pointer

        before:absolute
        before:inset-0
        before:rounded-full
        before:bg-white/10
        before:backdrop-blur-sm
        before:scale-0
        before:transition-transform
        before:duration-500
        hover:before:scale-100
    `;

    if (onClick) {
        return (
            <button
                type="button"
                onClick={onClick}
                aria-label={ariaLabel}
                title={title}
                className={sharedClassName}
            >
                {children}
            </button>
        );
    }

    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={ariaLabel}
            title={title}
            className={sharedClassName}
        >
            {children}
        </a>
    );
};

export default LandingPage;
