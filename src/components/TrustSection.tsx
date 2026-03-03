import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function TrustSection() {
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
            className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-6 max-w-4xl text-center mx-auto"
          >
            Don't trust us. Read the code.
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-[var(--color-text-secondary)] mb-16 max-w-3xl text-center mx-auto"
          >
            We're claiming NanoClaw is secure, simple, and auditable. Verify it yourself.
          </motion.p>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div
              variants={itemVariants}
              className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] rounded-lg p-8 hover:border-[var(--color-accent-primary)] hover:shadow-[0_0_0_1px_rgba(59,130,246,0.1)] transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[rgba(59,130,246,0.1)] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[var(--color-accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-3">
                The Code
              </h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                Repository: <a href="https://github.com/qwibitai/nanoclaw" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-primary)] hover:underline">github.com/qwibitai/nanoclaw</a>
              </p>
              <p className="text-[var(--color-text-secondary)] mb-4">
                Clone it. Read <code>src/orchestrator/index.js</code> to see message routing. Read <code>container/Dockerfile</code> to see isolation implementation. Read <code>src/db/schema.sql</code> to see data storage.
              </p>
              <p className="text-[var(--color-text-primary)] font-semibold">
                15 files. 3,900 lines. No obfuscation. No abstraction layers hiding complexity.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] rounded-lg p-8 hover:border-[var(--color-accent-primary)] hover:shadow-[0_0_0_1px_rgba(59,130,246,0.1)] transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[rgba(59,130,246,0.1)] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[var(--color-accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-3">
                The Security Model
              </h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                Full technical explanation: <a href="https://nanoclaw.dev/blog/nanoclaw-security-model" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-primary)] hover:underline">nanoclaw.dev/blog/nanoclaw-security-model</a>
              </p>
              <p className="text-[var(--color-text-secondary)] mb-4">
                Container isolation architecture. Mount allowlist enforcement. Per-group sandboxing. Unprivileged execution. Ephemeral containers.
              </p>
              <p className="text-[var(--color-text-primary)] font-semibold">
                Verify the claims against the implementation.
              </p>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="bg-[var(--color-bg-secondary)] border-2 border-[var(--color-accent-primary)] rounded-xl p-10 mb-16 max-w-4xl mx-auto"
          >
            <h3 className="text-3xl font-semibold text-[var(--color-text-primary)] mb-6 text-center">
              Run It Locally
            </h3>
            <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-subtle)] rounded-lg overflow-hidden mb-6">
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
{`git clone https://github.com/qwibitai/nanoclaw.git
cd nanoclaw
docker-compose up`}
                </pre>
              </div>
            </div>
            <div className="text-center space-y-2">
              <p className="text-lg text-[var(--color-text-primary)] font-semibold">
                No account creation. No API key registration. No telemetry.
              </p>
              <p className="text-lg text-[var(--color-text-secondary)]">
                Runs entirely on your machine with your LLM API credentials.
              </p>
              <p className="text-xl text-[var(--color-text-primary)] font-bold mt-4">
                Your machine. Your data. Your control.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <h3 className="text-3xl font-semibold text-[var(--color-text-primary)] mb-8">
              Audit it. Run it. Modify it.
            </h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a
                href="https://github.com/qwibitai/nanoclaw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-primary-hover)] text-[var(--color-text-inverse)] px-8 py-4 rounded-lg font-semibold text-base transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-border-focus)] focus:ring-offset-2 focus:ring-offset-[var(--color-bg-primary)]"
              >
                Clone Repository
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a
                href="https://nanoclaw.dev/blog/nanoclaw-security-model"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-transparent border border-[var(--color-border-medium)] text-[var(--color-text-primary)] px-8 py-4 rounded-lg font-semibold text-base transition-all duration-200 hover:bg-[var(--color-bg-tertiary)] hover:border-[var(--color-border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--color-border-focus)] focus:ring-offset-2 focus:ring-offset-[var(--color-bg-primary)]"
              >
                Read Security Model
              </a>
            </div>
            <div className="flex flex-wrap gap-6 justify-center text-sm">
              <a
                href="https://nanoclaw.dev/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors"
              >
                View Documentation →
              </a>
              <a
                href="https://discord.gg/nanoclaw"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors"
              >
                Join Discord →
              </a>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-16 bg-gradient-to-r from-[rgba(59,130,246,0.05)] to-[rgba(16,185,129,0.05)] border border-[var(--color-border-subtle)] rounded-xl p-8 text-center max-w-4xl mx-auto"
          >
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold text-[var(--color-accent-primary)] mb-2">8 minutes</div>
                <div className="text-sm text-[var(--color-text-secondary)]">to running</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[var(--color-accent-primary)] mb-2">3,900 lines</div>
                <div className="text-sm text-[var(--color-text-secondary)]">to understand</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[var(--color-accent-primary)] mb-2">Your machine</div>
                <div className="text-sm text-[var(--color-text-secondary)]">your control</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
