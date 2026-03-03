import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function SimplicitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section ref={ref} className="section bg-[var(--color-bg-secondary)] relative overflow-hidden">
      <div className="container">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-6 max-w-4xl"
          >
            3,900 lines. Audit it in an afternoon.
          </motion.h2>

          <motion.div variants={itemVariants} className="max-w-3xl mb-12">
            <p className="text-lg md:text-xl text-[var(--color-text-secondary)] mb-4">
              NanoClaw is approximately 3,900 lines of code across 15 files.
            </p>
            <p className="text-lg md:text-xl text-[var(--color-text-secondary)] mb-4">
              OpenClaw is 434,000 lines across hundreds of files with 53+ configuration points.
            </p>
            <p className="text-lg md:text-xl text-[var(--color-text-primary)] font-semibold">
              This is not a performance optimization. This is a security decision.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-[var(--color-bg-primary)] border-2 border-[var(--color-accent-primary)] rounded-xl p-10 mb-12 max-w-4xl mx-auto"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center mb-8">
              <div className="text-center">
                <div className="text-6xl md:text-7xl font-bold text-[var(--color-accent-primary)] mb-2">
                  3,900
                </div>
                <div className="text-xl text-[var(--color-text-secondary)]">lines of code</div>
                <div className="text-sm text-[var(--color-text-tertiary)] mt-2">NanoClaw</div>
              </div>
              <div className="text-center opacity-40">
                <div className="text-6xl md:text-7xl font-bold text-[var(--color-text-tertiary)] mb-2">
                  434,000
                </div>
                <div className="text-xl text-[var(--color-text-secondary)]">lines of code</div>
                <div className="text-sm text-[var(--color-text-tertiary)] mt-2">OpenClaw</div>
              </div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-[rgba(59,130,246,0.1)] border border-[var(--color-accent-primary)] rounded-lg px-6 py-3">
                <svg className="w-5 h-5 text-[var(--color-accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <span className="text-2xl font-bold text-[var(--color-accent-primary)]">99% reduction</span>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="max-w-3xl mb-12">
            <h3 className="text-3xl font-semibold text-[var(--color-text-primary)] mb-4">
              The Auditability Argument
            </h3>
            <p className="text-lg text-[var(--color-text-secondary)] mb-4">
              You cannot audit 434,000 lines of code. You cannot meaningfully review dependencies you don't understand. You cannot safely modify a framework with 53 configuration files and 70+ package dependencies.
            </p>
            <p className="text-lg text-[var(--color-text-primary)] font-semibold mb-4">
              You can audit 3,900 lines.
            </p>
            <p className="text-lg text-[var(--color-text-secondary)]">
              A competent developer can review the entire NanoClaw codebase in an afternoon. You can trace message flow from channel input to agent invocation to response output. You can verify the container isolation implementation. You can examine the mount allowlist enforcement.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-[var(--color-bg-primary)] border border-[var(--color-border-subtle)] rounded-lg p-8 mb-12 max-w-2xl mx-auto"
          >
            <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-6">
              File Structure
            </h3>
            <pre className="text-sm font-mono text-[var(--color-text-secondary)] leading-relaxed m-0 p-0 bg-transparent border-0">
{`src/
  channels/       # WhatsApp, Telegram, Gmail integrations
  orchestrator/   # Message routing and agent lifecycle
  ipc/            # Container communication
  db/             # SQLite interface
container/        # Agent runtime environment
groups/           # Per-group isolated contexts
.claude/skills/   # Extensibility via modular skills`}
            </pre>
            <div className="mt-6 pt-6 border-t border-[var(--color-border-subtle)]">
              <p className="text-[var(--color-text-primary)] font-semibold">
                15 files. One Node.js process. SQLite database. Container runtime.
              </p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="max-w-3xl mb-12">
            <h3 className="text-3xl font-semibold text-[var(--color-text-primary)] mb-4">
              Simplicity Enables Modification
            </h3>
            <p className="text-lg text-[var(--color-text-secondary)] mb-4">
              The NanoClaw philosophy: <strong className="text-[var(--color-text-primary)]">customization = code changes, not configuration files.</strong>
            </p>
            <p className="text-lg text-[var(--color-text-secondary)] mb-4">
              You want different behavior? You modify the code. Claude Code helps you make the change safely because the codebase is small enough to understand.
            </p>
            <p className="text-lg text-[var(--color-text-secondary)]">
              This is the opposite of enterprise frameworks where customization means navigating plugin systems and configuration hierarchies.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-[rgba(59,130,246,0.1)] to-[rgba(16,185,129,0.1)] border border-[var(--color-accent-primary)] rounded-xl p-8 max-w-4xl mx-auto text-center"
          >
            <p className="text-xl md:text-2xl text-[var(--color-text-primary)] font-semibold mb-4">
              Small enough to audit. Simple enough to modify safely.
            </p>
            <p className="text-lg text-[var(--color-text-secondary)]">
              When you understand it, you can safely modify it.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
