import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function SecurityArchitecture() {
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
    <section ref={ref} className="section bg-[var(--color-bg-primary)] relative overflow-hidden">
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
            Security through isolation, not wishful thinking.
          </motion.h2>

          <motion.div variants={itemVariants} className="max-w-3xl mb-12">
            <p className="text-lg md:text-xl text-[var(--color-text-secondary)] mb-4">
              Most AI frameworks implement security at the application layer. They check permissions in code. They trust the agent to respect boundaries.
            </p>
            <p className="text-lg md:text-xl text-[var(--color-text-primary)] font-semibold">
              NanoClaw doesn't.
            </p>
            <p className="text-lg md:text-xl text-[var(--color-text-secondary)] mt-4">
              Each agent runs in its own ephemeral container with OS-level isolation. The container boundary is the hard security layer. The agent can't escape it regardless of what the LLM outputs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              variants={itemVariants}
              className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] rounded-lg p-8 hover:border-[var(--color-accent-primary)] hover:shadow-[0_0_0_1px_rgba(59,130,246,0.1)] transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[rgba(59,130,246,0.1)] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[var(--color-accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-3">
                Container Isolation
              </h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                Every agent invocation spawns a fresh container. Unprivileged user. Isolated filesystem. Explicit mount points only. Destroyed when done.
              </p>
              <p className="text-[var(--color-text-secondary)]">
                Your personal assistant can't see your work agent's data because they run in completely separate sandboxes.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] rounded-lg p-8 hover:border-[var(--color-accent-primary)] hover:shadow-[0_0_0_1px_rgba(59,130,246,0.1)] transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[rgba(59,130,246,0.1)] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[var(--color-accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-3">
                Mount Allowlist System
              </h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                Configuration lives at <code className="text-sm">~/.config/nanoclaw/mount-allowlist.json</code> - outside the project directory where agents can't modify it.
              </p>
              <p className="text-[var(--color-text-secondary)] mb-3">Default blocks:</p>
              <ul className="text-[var(--color-text-secondary)] space-y-1">
                <li className="flex items-center gap-2">
                  <span className="text-[var(--color-accent-danger)]">×</span>
                  <code className="text-sm">.ssh</code> directories
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[var(--color-accent-danger)]">×</span>
                  <code className="text-sm">.gnupg</code> directories
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[var(--color-accent-danger)]">×</span>
                  <code className="text-sm">.aws</code> credentials
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[var(--color-accent-danger)]">×</span>
                  <code className="text-sm">.env</code> files
                </li>
              </ul>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] rounded-lg p-8 hover:border-[var(--color-accent-primary)] hover:shadow-[0_0_0_1px_rgba(59,130,246,0.1)] transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[rgba(59,130,246,0.1)] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[var(--color-accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-3">
                Per-Group Sandboxing
              </h3>
              <p className="text-[var(--color-text-secondary)]">
                Each WhatsApp group, Telegram chat, or context gets its own isolated filesystem and IPC namespace. Cross-group messaging disabled by default. Scheduled tasks can't escape their group context.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] rounded-lg p-8 hover:border-[var(--color-accent-primary)] hover:shadow-[0_0_0_1px_rgba(59,130,246,0.1)] transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[rgba(59,130,246,0.1)] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[var(--color-accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-3">
                Read-Only Application Code
              </h3>
              <p className="text-[var(--color-text-secondary)]">
                Your application code mounts read-only. The agent can read it. The agent cannot modify it without your explicit approval.
              </p>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] rounded-lg p-8 max-w-5xl mx-auto"
          >
            <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-6">
              Comparison: Application-Level vs OS-Level
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="text-sm text-[var(--color-text-tertiary)] uppercase tracking-wide mb-3 font-medium">
                  Application-Level (OpenClaw model)
                </div>
                <ul className="space-y-2 text-[var(--color-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-warning)] mt-1">△</span>
                    <span>Framework checks permissions in JavaScript</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-warning)] mt-1">△</span>
                    <span>Agent must respect configured boundaries</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-warning)] mt-1">△</span>
                    <span>Single process, shared filesystem</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-warning)] mt-1">△</span>
                    <span>Trust the application code</span>
                  </li>
                </ul>
              </div>
              <div>
                <div className="text-sm text-[var(--color-text-tertiary)] uppercase tracking-wide mb-3 font-medium">
                  OS-Level (NanoClaw model)
                </div>
                <ul className="space-y-2 text-[var(--color-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">✓</span>
                    <span>Kernel enforces container boundaries</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">✓</span>
                    <span>Agent physically cannot access unmounted paths</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">✓</span>
                    <span>Separate containers, isolated filesystems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">✓</span>
                    <span>Trust the operating system</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
