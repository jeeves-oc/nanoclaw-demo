import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Capabilities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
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

  const capabilities = [
    {
      title: "Agent Swarms",
      description: "Spawn multiple specialized agents that collaborate on complex tasks.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      details: [
        "Researcher agent: Gathers information from web sources",
        "Analyst agent: Synthesizes findings and identifies patterns",
        "Writer agent: Produces final deliverable"
      ],
      note: "Each agent has its own context, expertise, and memory. They coordinate via message passing. All running in isolated containers with separate sandboxes."
    },
    {
      title: "Scheduled Tasks",
      description: "Recurring tasks that run automatically.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      code: `schedule_task({
  prompt: "Check for security updates",
  schedule_type: "cron",
  schedule_value: "0 9 * * 1"  // Every Monday 9am
})`,
      note: "Tasks run in isolated contexts. They cannot access other groups' data. Same container isolation as interactive agents."
    },
    {
      title: "Multi-Channel Integration",
      description: "WhatsApp groups. Telegram chats. Gmail inbox. Discord servers. Slack workspaces.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      note: "Each channel gets its own isolated agent context. Your personal WhatsApp assistant can't read your work Slack messages. Per-group sandboxing enforced at the container level."
    },
    {
      title: "Skills-Based Extensibility",
      description: "Add capabilities via modular skills rather than modifying core code.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
        </svg>
      ),
      note: "Skills are reference implementations. You review the code. You decide what to include. Only the integrations you want, not every possible feature bloating the attack surface."
    },
    {
      title: "Web Access",
      description: "Agents can search the web and fetch content. Browser automation via agent-browser tool for complex workflows.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      note: "Controlled via mount allowlist. No network access to paths you haven't explicitly allowed."
    }
  ];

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
            Lightweight doesn't mean limited.
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-[var(--color-text-secondary)] mb-12 max-w-3xl"
          >
            NanoClaw provides the core functionality people actually use from AI agent platforms. Not the enterprise features. Not the framework abstraction layers. The parts that matter for individual productivity.
          </motion.p>

          <div className="space-y-8">
            {capabilities.map((capability, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] rounded-lg p-8 hover:border-[var(--color-accent-primary)] hover:shadow-[0_0_0_1px_rgba(59,130,246,0.1)] transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-[rgba(59,130,246,0.1)] rounded-lg flex items-center justify-center flex-shrink-0 text-[var(--color-accent-primary)]">
                    {capability.icon}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-2">
                      {capability.title}
                    </h3>
                    <p className="text-lg text-[var(--color-text-secondary)]">
                      {capability.description}
                    </p>
                  </div>
                </div>

                {capability.details && (
                  <div className="ml-16 mb-4">
                    <p className="text-sm text-[var(--color-text-tertiary)] uppercase tracking-wide mb-2 font-medium">
                      Example
                    </p>
                    <ul className="space-y-2 text-[var(--color-text-secondary)]">
                      {capability.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[var(--color-accent-primary)] mt-1">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {capability.code && (
                  <div className="ml-16 mb-4">
                    <pre className="text-sm font-mono text-[var(--color-text-secondary)] bg-[var(--color-bg-primary)] border border-[var(--color-border-subtle)] rounded-lg p-4 overflow-x-auto">
                      {capability.code}
                    </pre>
                  </div>
                )}

                <div className="ml-16">
                  <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                    {capability.note}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={itemVariants}
            className="mt-12 bg-gradient-to-r from-[rgba(59,130,246,0.1)] to-[rgba(16,185,129,0.1)] border border-[var(--color-accent-primary)] rounded-xl p-8 text-center max-w-3xl mx-auto"
          >
            <p className="text-xl md:text-2xl text-[var(--color-text-primary)] font-semibold">
              Composable capabilities built on simple primitives.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
