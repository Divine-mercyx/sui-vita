
import React, { useState } from 'react';
import IconChevronDown from './icons/IconChevronDown';

interface FaqItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className="border-b border-slate-800 py-6">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left"
                aria-expanded={isOpen}
            >
                <span className="text-lg font-semibold text-white">{question}</span>
                <IconChevronDown
                    className={`w-6 h-6 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>
            <div
                className={`grid transition-all duration-500 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
            >
                <div className="overflow-hidden">
                    <p className="pt-4 text-slate-400">
                        {answer}
                    </p>
                </div>
            </div>
        </div>
    );
};

const faqData = [
    {
        question: "Is my professional data private?",
        answer: "Absolutely. You have full, sovereign control over your Sui Vita. It is your NFT. You decide which recruiters or companies can view your detailed profile by sharing a unique, verifiable link. Your data is never public unless you choose to make it so."
    },
    {
        question: "What kind of on-chain activities are tracked?",
        answer: "We integrate with a growing list of Sui protocols, DAOs, and platforms. This includes code contributions to open-source repositories, completed bounties, governance votes, smart contract interactions, and participation in certified skill assessments."
    },
    {
        question: "Do I have to pay to create a Sui Vita?",
        answer: "Minting your base Sui Vita profile is completely free, plus a small network gas fee on Sui. Advanced features, such as AI-powered soft skill analysis or premium visibility to recruiters, may be offered as part of a future subscription model."
    },
    {
        question: "How does the AI verification work?",
        answer: "Our proprietary AI models are trained to analyze publicly available on-chain and associated data (like GitHub commits) to identify patterns related to valuable soft skills such as communication, collaboration, and problem-solving. This provides an objective layer of verification that traditional resumes lack."
    }
];

const FaqSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 sm:py-28 bg-slate-900/70">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Frequently Asked Questions</h2>
                    <p className="mt-4 text-lg text-slate-400">
                        Have questions? We have answers. If you can't find what you're looking for, feel free to reach out.
                    </p>
                </div>
                <div className="mt-16 max-w-4xl mx-auto">
                    {faqData.map((item, index) => (
                        <FaqItem
                            key={index}
                            question={item.question}
                            answer={item.answer}
                            isOpen={openIndex === index}
                            onClick={() => handleClick(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
