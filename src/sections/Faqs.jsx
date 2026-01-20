import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQSection = () => {
  const [activeId, setActiveId] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "How does the product work?",
      answer: "Bruno acts as a local-first API client. Unlike other tools that force you into their cloud, Bruno saves your collections directly in your filesystem. This allows you to use Git for version control and collaborate with your team naturally.",
    },
    {
      id: 2,
      question: "What are the features?",
      answer: "Key features include a fast and lightweight UI, support for REST and GraphQL, scripting capabilities via JavaScript, environment variables, and a unique 'Bru' markup language that makes collections human-readable.",
    },
    {
      id: 3,
      question: "What about integrations?",
      answer: "Bruno is designed to be extensible. It works seamlessly with your existing developer stack—leveraging Git for collaboration, NPM for extending functionality, and CI/CD pipelines for automated testing.",
    },
    {
      id: 4,
      question: "Is support available?",
      answer: "Yes! As an open-source project, we have a thriving community on GitHub and Discord. For enterprise teams, we offer dedicated support channels and priority feature development to ensure your workflow remains uninterrupted.",
    }
  ];

  const toggleFAQ = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Frequently asked questions
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-500">
            Everything you need to know about the local-first API revolution.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                activeId === faq.id 
                ? 'border-amber-200 bg-amber-50/30 shadow-sm' 
                : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors sm:p-6"
              >
                <span className={`text-base font-semibold transition-colors sm:text-lg ${
                  activeId === faq.id ? 'text-amber-600' : 'text-gray-900'
                }`}>
                  {faq.question}
                </span>
                
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                  activeId === faq.id ? 'bg-amber-500 text-white rotate-180' : 'bg-gray-50 text-gray-400'
                }`}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>

              <AnimatePresence>
                {activeId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-5 pb-6 text-base leading-relaxed text-gray-600 sm:px-6 sm:pb-8">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;