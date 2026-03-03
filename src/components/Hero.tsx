import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
      <div className="container mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--color-text-primary)] mb-6 leading-tight tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Your personal AI agent.
            <br />
            Architected for auditability.
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-[var(--color-text-secondary)] mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Container-isolated agents. 3,900 lines of code. Yours to audit in an afternoon.
          </motion.p>

          <motion.div
            className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] rounded-lg p-6 mb-10 max-w-2xl mx-auto text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="text-sm text-[var(--color-text-tertiary)] uppercase tracking-wide mb-3 font-medium">
              Technical Proof Point
            </div>
            <pre className="text-sm font-mono text-[var(--color-text-primary)] leading-relaxed m-0 p-0 bg-transparent border-0">
{`Container boundary enforced by Docker/Apple Container
Mount allowlist at ~/.config/nanoclaw/mount-allowlist.json
Per-group filesystem isolation
Unprivileged execution`}
            </pre>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a
              href="https://github.com/qwibitai/nanoclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-primary-hover)] text-[var(--color-text-inverse)] px-8 py-4 rounded-lg font-semibold text-base transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-border-focus)] focus:ring-offset-2 focus:ring-offset-[var(--color-bg-primary)]"
            >
              View on GitHub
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
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#26262620_1px,transparent_1px),linear-gradient(to_bottom,#26262620_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none opacity-20" />
    </section>
  );
}
