import React, { useState } from 'react';

const HeroSection: React.FC = () => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Message sent:', message);
    setMessage('');
  };

  return (
    <section className="mt-15 flex flex-col items-center justify-center min-h-[70vh] px-8 py-8 text-center bg-[#17151E]">
      <div className="mb-8">
        <img
          src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=332"
          alt="Product Hunt"
          className="h-[54px] rounded-lg"
        />
      </div>

      <h1 className="text-5xl font-bold text-white mb-4 leading-tight flex items-center justify-center gap-3">
        AI Agents in minutes <img src="/src/assets/fire-logo.png" alt="Fire" className="w-14 h-16 inline-block animate-pulse" />
      </h1>

      <p className="text-lg text-[#b5bac1] mb-12 max-w-[600px]">
        Okibi is your natural language platform for creating powerful AI agents.
      </p>

      <form className="w-full max-w-[760px] mx-auto" onSubmit={handleSubmit}>
        <div className="relative bg-[#2B2935] rounded-[20px] border-2 border-[#3a3845] p-6 focus-within:border-[#4F46E5] transition-colors min-h-[140px]">
          <textarea
            className="w-full bg-transparent border-none outline-none text-[#A5A3AD] text-base resize-none font-inherit leading-relaxed placeholder:text-[#6B6874] pr-16"
            placeholder="Ask Okibi to create a LinkedIn lead g"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
          />
          <div className="absolute bottom-5 left-6 right-6 flex justify-between items-end">
            <div className="flex gap-2 items-center">
              <button
                type="button"
                className="flex items-center justify-center w-8 h-8 bg-transparent border-none text-[#8b8995] cursor-pointer rounded-md hover:bg-[#3a3845] hover:text-[#d1d0d5] transition-all"
                aria-label="Attach file"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
                </svg>
              </button>
              <button
                type="button"
                className="flex items-center justify-center w-8 h-8 bg-transparent border-none text-[#8b8995] cursor-pointer rounded-md hover:bg-[#3a3845] hover:text-[#d1d0d5] transition-all"
                aria-label="Voice input"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  <line x1="12" y1="19" x2="12" y2="23"/>
                  <line x1="8" y1="23" x2="16" y2="23"/>
                </svg>
              </button>
            </div>
            <button
              type="submit"
              className="flex items-center justify-center w-11 h-11 bg-[#6B6874] text-white rounded-full border-none cursor-pointer hover:bg-[#7d7a87] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Send message"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5M5 12l7-7 7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};

export default HeroSection;
