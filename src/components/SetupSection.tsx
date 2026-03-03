import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function SetupSection() {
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
            <code className="text-4xl md:text-5xl">git clone. cd nanoclaw. claude. /setup. Done.</code>
          </motion.h2>

          <motion.div variants={itemVariants} className="max-w-3xl mb-12">
            <p className="text-lg md:text-xl text-[var(--color-text-secondary)] mb-4">
              NanoClaw is set up via Claude Code, not installation wizards or configuration files.
            </p>
            <p className="text-lg md:text-xl text-[var(--color-text-secondary)] mb-4">
              You clone the repository. You run Claude Code. You execute the <code>/setup</code> skill. Claude guides you through WhatsApp/Telegram integration, container configuration, and credential setup.
            </p>
            <p className="text-lg md:text-xl text-[var(--color-text-primary)] font-semibold">
              8 minutes from clone to running agent.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-[var(--color-bg-primary)] border border-[var(--color-border-subtle)] rounded-lg overflow-hidden mb-12 max-w-4xl mx-auto"
          >
            <div className="bg-[var(--color-bg-tertiary)] border-b border-[var(--color-border-subtle)] px-6 py-3 flex items-center gap-3">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[var(--color-accent-danger)]" />
                <div className="w-3 h-3 rounded-full bg-[var(--color-accent-warning)]" />
                <div className="w-3 h-3 rounded-full bg-[var(--color-accent-security)]" />
              </div>
              <div className="text-sm text-[var(--color-text-tertiary)] font-mono">Terminal</div>
            </div>
            <div className="p-6">
              <pre className="text-sm font-mono text-[var(--color-text-secondary)] leading-relaxed m-0 p-0 bg-transparent">
{`$ git clone https://github.com/qwibitai/nanoclaw.git
$ cd nanoclaw
$ claude

Claude Code started...

> /setup`}
              </pre>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-12">
            <h3 className="text-3xl font-semibold text-[var(--color-text-primary)] mb-6 text-center">
              The Philosophy
            </h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-subtle)] rounded-lg p-6 opacity-60">
                <div className="text-sm text-[var(--color-text-tertiary)] uppercase tracking-wide mb-4 font-medium">
                  Traditional Approach
                </div>
                <ul className="space-y-3 text-[var(--color-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-warning)] mt-1">1.</span>
                    <span>Read documentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-warning)] mt-1">2.</span>
                    <span>Create config files</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-warning)] mt-1">3.</span>
                    <span>Set environment variables</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-warning)] mt-1">4.</span>
                    <span>Debug when it doesn't work</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-warning)] mt-1">⏱</span>
                    <span className="font-semibold">1-2 week learning curve</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[var(--color-bg-primary)] border-2 border-[var(--color-accent-primary)] rounded-lg p-6">
                <div className="text-sm text-[var(--color-accent-primary)] uppercase tracking-wide mb-4 font-medium">
                  AI-Native Approach
                </div>
                <ul className="space-y-3 text-[var(--color-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">1.</span>
                    <span>Clone repository</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">2.</span>
                    <span>Invoke Claude Code skill</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">3.</span>
                    <span>Answer clarifying questions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">4.</span>
                    <span>Claude makes the code changes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">⏱</span>
                    <span className="font-semibold text-[var(--color-accent-security)]">Running in 8 minutes</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="max-w-3xl mb-12">
            <h3 className="text-3xl font-semibold text-[var(--color-text-primary)] mb-4">
              Why This Works
            </h3>
            <p className="text-lg text-[var(--color-text-secondary)] mb-4">
              The codebase is small enough for Claude to understand completely. The setup skill has access to the code. It modifies the actual source files to match your environment.
            </p>
            <p className="text-lg text-[var(--color-text-primary)] font-semibold">
              No generic configuration layer. No templating system. Direct code modification with AI assistance.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-[var(--color-bg-primary)] border border-[var(--color-border-subtle)] rounded-lg p-8 max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-6">
              Actual Setup Flow
            </h3>

            <div className="space-y-6">
              <div>
                <div className="text-sm text-[var(--color-text-tertiary)] uppercase tracking-wide mb-3 font-medium">
                  Claude asks:
                </div>
                <ul className="space-y-2 text-[var(--color-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-primary)] mt-1">•</span>
                    <span>Which messaging platform? (WhatsApp/Telegram/both)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-primary)] mt-1">•</span>
                    <span>Container runtime? (Docker/Apple Container)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-primary)] mt-1">•</span>
                    <span>Which directories to allow?</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="text-sm text-[var(--color-text-tertiary)] uppercase tracking-wide mb-3 font-medium">
                  Claude modifies:
                </div>
                <ul className="space-y-2 text-[var(--color-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">✓</span>
                    <span>Channel initialization code</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">✓</span>
                    <span>Container configuration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--color-accent-security)] mt-1">✓</span>
                    <span>Mount allowlist</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-[var(--color-border-subtle)]">
                <p className="text-lg text-[var(--color-text-primary)] font-semibold">
                  You review the changes. You approve. You're running.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12 bg-gradient-to-r from-[rgba(59,130,246,0.1)] to-[rgba(16,185,129,0.1)] border border-[var(--color-accent-primary)] rounded-xl p-8 text-center max-w-3xl mx-auto"
          >
            <div className="text-6xl font-bold text-[var(--color-accent-primary)] mb-4">8 minutes</div>
            <p className="text-xl md:text-2xl text-[var(--color-text-primary)] font-semibold">
              From clone to running agent
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
