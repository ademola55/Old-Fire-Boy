/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Vote, MessageSquare, ThumbsUp, Send, CheckCircle } from 'lucide-react';

interface MenuOption {
  id: string;
  title: string;
  description: string;
  pairing: string;
  initialVotes: number;
}

const INITIAL_OPTIONS: MenuOption[] = [
  {
    id: 'opt1',
    title: 'Stout-Fermented Sourdough Pizzas',
    description: 'Crisp sourdough crust fermented using active Lark Hill Siren Stout yeast, topped with regional mature cheese & seasonal herbs.',
    pairing: 'Siren Stout',
    initialVotes: 142
  },
  {
    id: 'opt2',
    title: 'Late-Night Lancashire Rarebits',
    description: 'Thick toasted Country Sourdough smothering a bubbly melt of local Lancashire cheddar, stout reduction & spicy mustard.',
    pairing: 'Lark Hill Bitter',
    initialVotes: 98
  },
  {
    id: 'opt3',
    title: 'Firehouse Smoke Artisan Platters',
    description: 'Curated sharing boards containing house-smoked root vegetables, locally cured ham, fresh fruit pickles & warm herb focaccia.',
    pairing: 'Firefighter Pale',
    initialVotes: 76
  },
  {
    id: 'opt4',
    title: 'Hearty Irwell Broth & Dumplings',
    description: 'Slow-simmered local vegetable broth, served in a carved sourdough bread bowl with rosemary dumplings.',
    pairing: 'Engine No. 9 IPA',
    initialVotes: 64
  }
];

interface Feedback {
  author: string;
  text: string;
  timestamp: string;
}

const INITIAL_FEEDBACK: Feedback[] = [
  { author: 'Chef Dave S.', text: 'The stout pizza crust sounds phenomenal. Natural stout carbs yield beautiful air pockets when fired!', timestamp: 'Yesterday' },
  { author: 'SalfordStudent99', text: 'Lancashire rarebit is the ultimate comfort food for late night study sessions after a cold pint.', timestamp: '3 days ago' },
  { author: 'Maya Patterson', text: 'Charcuterie boards are dog-friendly friendly too! Perfect snack while sitting in the Dog Snug with my pointer.', timestamp: '4 days ago' }
];

export function EveningPoll() {
  const [votedOptionId, setVotedOptionId] = useState<string | null>(null);
  const [options, setOptions] = useState<MenuOption[]>(INITIAL_OPTIONS);
  const [feedbackList, setFeedbackList] = useState<Feedback[]>(INITIAL_FEEDBACK);
  const [newComment, setNewComment] = useState({ author: '', text: '' });

  // Load vote state from local storage on mount
  useEffect(() => {
    const savedVote = localStorage.getItem('evening_menu_poll_vote');
    if (savedVote) {
      setVotedOptionId(savedVote);
    }
    
    const savedOptions = localStorage.getItem('evening_menu_poll_options_v2');
    if (savedOptions) {
      setOptions(JSON.parse(savedOptions));
    }

    const savedComments = localStorage.getItem('evening_menu_comments');
    if (savedComments) {
      setFeedbackList(JSON.parse(savedComments));
    }
  }, []);

  const handleVote = (id: string) => {
    if (votedOptionId) return; // Only one vote allowed per session

    const updatedOptions = options.map((opt) => {
      if (opt.id === id) {
        return { ...opt, initialVotes: opt.initialVotes + 1 };
      }
      return opt;
    });

    setOptions(updatedOptions);
    setVotedOptionId(id);
    
    localStorage.setItem('evening_menu_poll_vote', id);
    localStorage.setItem('evening_menu_poll_options_v2', JSON.stringify(updatedOptions));
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.author || !newComment.text) return;

    const added: Feedback = {
      author: newComment.author,
      text: newComment.text,
      timestamp: 'Just now'
    };

    const updatedComments = [added, ...feedbackList];
    setFeedbackList(updatedComments);
    localStorage.setItem('evening_menu_comments', JSON.stringify(updatedComments));
    setNewComment({ author: '', text: '' });
  };

  const totalVotes = options.reduce((sum, opt) => sum + opt.initialVotes, 0);

  return (
    <div id="evening-menu" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* VOTE PORTION (2/3 width) */}
      <div className="lg:col-span-2 bg-white border border-brick-200/90 rounded-2xl p-6 shadow-xs space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider bg-fire-100 text-fire-800 border border-fire-300 uppercase mb-2">
            🚧 Concept Dev: Evening Food Menu
          </span>
          <h3 className="font-serif text-3xl font-bold tracking-tight text-stone-900">Co-Design Our Supper Menu</h3>
          <p className="text-stone-600 text-xs mt-1 leading-relaxed">
            While our bakery and coffee bar operates throughout the day, we are currently testing an exclusive hot food menu for our extended Thursday (8pm close) and Friday (9pm close) taproom nights. Vote for your absolute favorite pub concept!
          </p>
        </div>

        <div className="space-y-3.5">
          {options.map((opt) => {
            const percentage = totalVotes > 0 ? (opt.initialVotes / totalVotes) * 100 : 0;
            const hasVotedThis = votedOptionId === opt.id;

            return (
              <div
                key={opt.id}
                id={`poll-opt-${opt.id}`}
                className={`border rounded-xl p-4 transition-all relative ${
                  hasVotedThis
                    ? 'border-fire-600 bg-fire-50/20'
                    : votedOptionId
                    ? 'border-brick-100 opacity-80'
                    : 'border-brick-200/80 hover:border-brick-300'
                }`}
              >
                {/* Horizontal Progress bar for visual polling results */}
                {votedOptionId && (
                  <div
                    className="absolute top-0 left-0 bottom-0 bg-brick-100/40 rounded-xl transition-all duration-1000"
                    style={{ width: `${percentage}%`, zIndex: 0 }}
                  />
                )}

                <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div className="space-y-1 max-w-lg">
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-bold text-sm text-stone-950">{opt.title}</span>
                      <span className="text-[9px] uppercase font-mono font-bold bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded">
                        Pairs with: {opt.pairing}
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-600 leading-relaxed font-sans">{opt.description}</p>
                  </div>

                  <div className="flex items-center gap-3.5 flex-shrink-0">
                    {votedOptionId ? (
                      <div className="text-right">
                        <span className="block font-mono text-xs font-bold text-stone-900">
                          {percentage.toFixed(0)}%
                        </span>
                        <span className="block text-[9px] text-stone-500 font-mono">
                          {opt.initialVotes} votes
                        </span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleVote(opt.id)}
                        id={`vote-btn-${opt.id}`}
                        className="text-xs font-extrabold text-fire-700 bg-fire-50 border border-fire-100 hover:bg-fire-100/80 hover:text-fire-800 px-3 py-2 rounded-lg transition-all flex items-center gap-1.5"
                      >
                        <Vote className="w-3.5 h-3.5" />
                        Vote
                      </button>
                    )}

                    {hasVotedThis && (
                      <span className="text-fire-600" title="Your Vote Cast">
                        <CheckCircle className="w-5 h-5" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {votedOptionId && (
          <div className="bg-fire-100/30 border border-fire-300 p-3.5 rounded-xl text-[11px] text-stone-700 leading-relaxed flex items-center gap-2.5">
            <span>🗳️</span>
            <p>
              <strong className="text-stone-900">Thank you!</strong> Your community vote has been logged into our local storage. We share aggregated votes weekly with the University of Salford Culinary & Hospitality board to craft the ultimate winter menu.
            </p>
          </div>
        )}
      </div>

      {/* COMMENT BOARD (1/3 width) */}
      <div className="space-y-6">
        <div className="bg-white border border-brick-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[440px]">
          <div>
            <div className="flex items-center gap-2 mb-4 border-b border-brick-100 pb-3">
              <MessageSquare className="w-4 h-4 text-stone-500" />
              <h3 className="font-serif font-bold text-lg text-stone-900">Salford Foodie Talk</h3>
            </div>

            {/* Custom interactive comment builder */}
            <form onSubmit={handleCommentSubmit} className="space-y-2.5 mb-5 bg-brick-50 p-3.5 border border-brick-100/60 rounded-xl">
              <span className="block text-[9px] uppercase font-mono font-bold tracking-wider text-stone-400">Share Foodie Ideas:</span>
              <div className="space-y-1.5">
                <input
                  type="text"
                  required
                  placeholder="Your Name (e.g. Pete Townshend)"
                  value={newComment.author}
                  onChange={(e) => setNewComment({ ...newComment, author: e.target.value })}
                  id="comment-author-input"
                  className="w-full text-xs bg-white border border-brick-200 rounded-md p-1.5 outline-none"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="What artisan pairings or evening items should we develop?"
                  value={newComment.text}
                  onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
                  id="comment-text-input"
                  className="w-full text-xs bg-white border border-brick-200 rounded-md p-1.5 outline-none resize-none"
                  maxLength={180}
                />
              </div>
              <button
                type="submit"
                id="comment-submit-btn"
                className="w-full text-[10px] font-bold text-white bg-brick-800 hover:bg-stone-900 transition-colors rounded py-1.5 inline-flex items-center justify-center gap-1"
              >
                <Send className="w-3 h-3" />
                Post To Firehouse Board
              </button>
            </form>

            <div className="space-y-3 max-h-[190px] overflow-y-auto pr-1">
              {feedbackList.map((feedback, idx) => (
                <div key={idx} className="bg-stone-50 border border-brick-100 p-2.5 rounded-lg space-y-1 text-xs">
                  <div className="flex justify-between items-center text-[10px] text-stone-400">
                    <span className="font-bold text-stone-700">{feedback.author}</span>
                    <span className="font-mono">{feedback.timestamp}</span>
                  </div>
                  <p className="text-stone-600 leading-relaxed text-[11px] italic font-sans">
                    "{feedback.text}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-brick-100/40 p-3 rounded-lg border border-brick-200/50 text-[10px] text-stone-500 mt-4 font-sans leading-relaxed">
            👨‍🍳 Our apprentice team evaluates this forum daily to design weekly "Baker's Specials" for test runs.
          </div>
        </div>
      </div>
    </div>
  );
}
