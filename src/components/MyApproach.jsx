
import { useState } from "react";
import {
  ClipboardList,
  Code2,
  RefreshCw,
  Rocket,
  ArrowLeft,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const approachSteps = [
  {
    number: "01",
    title: "Planning & Strategy",
    shortDescription: "Every project starts with a clear direction.",
    description:
      "Before writing code, I understand the project goals and create a clear development plan.",
    details: [
      "Understand project goals and requirements",
      "Identify user needs and problems",
      "Plan features and project structure",
      "Set priorities and development steps",
    ],
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Design & Development",
    shortDescription: "Turning ideas into functional experiences.",
    description:
      "I turn ideas into responsive, user-friendly interfaces using clean code and reusable components.",
    details: [
      "Create clean and intuitive interfaces",
      "Build responsive layouts",
      "Use reusable React components",
      "Focus on accessibility and performance",
    ],
    icon: Code2,
  },
  {
    number: "03",
    title: "Review & Updates",
    shortDescription: "Improving quality at every stage.",
    description:
      "I regularly test the project, fix issues, and improve the experience through feedback.",
    details: [
      "Test features and interactions",
      "Fix bugs and unexpected issues",
      "Check responsive layouts",
      "Improve the user experience",
    ],
    icon: RefreshCw,
  },
  {
    number: "04",
    title: "Launch & Delivery",
    shortDescription: "Preparing the project for the real world.",
    description:
      "I deploy the project and verify that the live website works smoothly for users.",
    details: [
      "Prepare the project for deployment",
      "Deploy to a hosting platform",
      "Verify the live website and links",
      "Deliver and continue improving",
    ],
    icon: Rocket,
  },
];

function ApproachCard({ step, index, shouldReduceMotion }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);

  const isFlipped = isHovered || isTapped;
  const Icon = step.icon;

  function handleCardClick() {
    setIsTapped((previous) => !previous);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCardClick();
    }
  }

  return (
    <motion.article
      initial={
        shouldReduceMotion ? false : { opacity: 0, y: 24 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: shouldReduceMotion ? 0 : index * 0.1,
      }}
      className="group min-w-0"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{
          rotateY: isFlipped ? 180 : 0,
        }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          transformStyle: "preserve-3d",
        }}
        onClick={handleCardClick}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`${step.title}. Click or tap to flip the card.`}
        className="relative h-92.5 cursor-pointer rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-4 sm:h-90"
      >
        {/* Front side */}
        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border p-5 transition-colors duration-300 group-hover:border-indigo-500/40 group-hover:shadow-lg group-hover:shadow-indigo-500/5 sm:p-6"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {/* Number and icon */}
          <div className="flex shrink-0 items-center justify-between">
            <span className="text-sm font-semibold tabular-nums text-indigo-500">
              {step.number}
            </span>

            <div className="flex size-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-500 transition-colors duration-300 group-hover:bg-indigo-500/15">
              <Icon size={20} strokeWidth={1.7} />
            </div>
          </div>

          {/* Centered card content */}
          <div className="flex flex-1 flex-col justify-center py-4">
            <h3 className="mb-3 text-lg font-semibold leading-snug tracking-tight">
              {step.title}
            </h3>

            <p
              className="text-sm leading-7"
              style={{ color: "var(--muted)" }}
            >
              {step.shortDescription}
            </p>
          </div>

          {/* Bottom hint */}
          <div className="flex shrink-0 items-center gap-2 pt-3 text-xs font-medium text-indigo-500">
            <span>Hover to explore</span>
            <ArrowLeft
              size={14}
              className="rotate-180 transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        </div>

        {/* Back side */}
        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border p-5 sm:p-6"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {/* Number and icon */}
          <div className="mb-4 flex shrink-0 items-center justify-between">
            <span className="text-sm font-semibold tabular-nums text-indigo-500">
              {step.number}
            </span>

            <div className="flex size-9 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-500">
              <Icon size={18} strokeWidth={1.7} />
            </div>
          </div>

          <h3 className="mb-2 shrink-0 text-lg font-semibold leading-snug tracking-tight">
            {step.title}
          </h3>

          <p
            className="mb-3 shrink-0 text-xs leading-5"
            style={{ color: "var(--muted)" }}
          >
            {step.description}
          </p>

          {/* Details stay inside the card */}
          <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
            {step.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2 text-xs leading-5"
              >
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-indigo-500" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          {/* Bottom hint */}
          <div className="mt-3 shrink-0 border-t border-(--border) pt-3 text-xs font-medium text-indigo-500">
            Click or tap to flip back
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

function MyApproach() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="approach"
      className="px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-indigo-500">
            How I Work
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            My <span className="text-indigo-500">Approach</span>
          </h2>

          <p
            className="mt-5 text-sm leading-7 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            Every successful project starts with a clear plan.
            I follow a structured process to understand the
            problem, develop thoughtful solutions, review the
            details, and deliver a reliable final product.
          </p>
        </motion.div>

        {/* Interactive flip cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {approachSteps.map((step, index) => (
            <ApproachCard
              key={step.number}
              step={step}
              index={index}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MyApproach;
