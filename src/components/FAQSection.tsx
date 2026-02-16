import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        question: 'How does the AI plan generation work?',
        answer:
            'Tell Alavatu your goal and deadline — "Run a marathon in 5 weeks" or "Finish Python course by March." Our AI analyzes the scope, breaks it into daily/weekly milestones, schedules time blocks around your existing routine, and adapts if you fall behind.',
    },
    {
        question: 'Can I customize my schedule?',
        answer:
            'Absolutely. Drag-drop time blocks, set preferred hours, mark rest days, and add quick routines with one tap. The AI suggests a schedule, but you have full control to tweak everything to fit your life.',
    },
    {
        question: 'What does Focus Mode actually do?',
        answer:
            'When a scheduled block starts, Focus Mode activates automatically. It locks your screen to the task, blocks distracting apps and websites, and runs a countdown timer. You can only exit by marking the task done (or using an emergency override).',
    },
    {
        question: 'Does it work for fitness AND study goals?',
        answer:
            'Yes — Alavatu handles any goal that can be broken into daily actions. Marathon training, online courses, side projects, meditation habits, language learning — if it has a deadline, we can plan it.',
    },
    {
        question: 'Will my data be private?',
        answer:
            'Your goals and schedules are deeply personal. Your data is encrypted end-to-end, never sold, and never used for ads. You can export or delete everything at any time.',
    },
    {
        question: 'Is Alavatu free?',
        answer:
            'The free plan includes 2 active goals, daily scheduling, and basic focus mode. Pro unlocks unlimited goals, AI nudges, advanced analytics, voice input, and priority support.',
    },
];

function FAQItem({
    question,
    answer,
    isOpen,
    onToggle,
}: {
    question: string;
    answer: string;
    isOpen: boolean;
    onToggle: () => void;
}) {
    return (
        <div className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
            <button
                className="faq-question"
                onClick={onToggle}
                aria-expanded={isOpen}
            >
                <span>{question}</span>
                <ChevronDown
                    size={18}
                    className={`faq-chevron ${isOpen ? 'faq-chevron--open' : ''}`}
                />
            </button>
            <div className={`faq-answer-wrapper ${isOpen ? 'faq-answer-wrapper--open' : ''}`}>
                <p className="faq-answer">{answer}</p>
            </div>
        </div>
    );
}

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="faq section">
            <div className="container container-narrow">
                <h2 className="section-heading faq-heading">
                    Questions?
                    <br />
                    We've got answers.
                </h2>
                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === index}
                            onToggle={() =>
                                setOpenIndex(openIndex === index ? null : index)
                            }
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
