import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, CheckCircle, ThumbsUp, Sparkles, Plus, X, MessageSquare } from 'lucide-react';
import { Review } from '../types';

interface ReviewsSectionProps {
  reviews: Review[];
  onAddReview: (review: Review) => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews, onAddReview }) => {
  const [selectedRatingFilter, setSelectedRatingFilter] = useState<number | 'all'>('all');
  const [helpfulCounts, setHelpfulCounts] = useState<Record<string, number>>({});
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  // New review form state
  const [newAuthor, setNewAuthor] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newTitle, setNewTitle] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newSkinType, setNewSkinType] = useState('All Skin Types');

  const filteredReviews = reviews.filter((r) => {
    if (selectedRatingFilter === 'all') return true;
    return r.rating === selectedRatingFilter;
  });

  const handleHelpful = (id: string, initialCount: number) => {
    setHelpfulCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || initialCount) + 1
    }));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newTitle || !newComment) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId: 'lumera-elixir-supreme',
      productName: 'LUMÉRA Bespoke Ritual',
      author: newAuthor,
      location: newLocation || 'Verified Connoisseur',
      rating: newRating,
      date: 'Just now',
      title: newTitle,
      comment: newComment,
      verifiedBuyer: true,
      skinType: newSkinType,
      helpfulCount: 0
    };

    onAddReview(newRev);
    setIsWriteModalOpen(false);
    // Reset
    setNewAuthor('');
    setNewLocation('');
    setNewTitle('');
    setNewComment('');
  };

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#FDFBF7] border-y border-[#EBE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Real Experiences & Transformations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2D2926]">
              Voices of LUMÉRA Connoisseurs
            </h2>
            <p className="text-sm text-[#6B6259] mt-2 max-w-xl">
              Discover how our botanical extractions have revitalized the complexions of discerning clients across Paris, London, Tokyo, and New York.
            </p>
          </div>

          {/* Rating Summary Card & Write Review Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 bg-white p-5 rounded-3xl border border-[#EBE7DF] shadow-sm">
            <div className="flex items-center gap-3 pr-4 sm:border-r border-[#EBE7DF]">
              <div className="text-center">
                <span className="font-serif text-3xl font-bold text-[#2D2926]">4.95</span>
                <div className="flex text-[#D4AF37] mt-0.5 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37]" />
                  ))}
                </div>
              </div>
              <div className="text-xs text-[#6B6259]">
                <p className="font-semibold text-[#2D2926]">1,280+ Verified</p>
                <p>Global Client Reviews</p>
              </div>
            </div>

            <button
              onClick={() => setIsWriteModalOpen(true)}
              className="px-5 py-3 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-2xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#D4AF37]" />
              <span>Share Your Experience</span>
            </button>
          </div>
        </div>

        {/* Rating Filter Tabs */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedRatingFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
              selectedRatingFilter === 'all'
                ? 'bg-[#2D2926] text-[#FDFBF7] shadow-sm'
                : 'bg-white text-[#6B6259] border border-[#EBE7DF] hover:border-[#D4AF37]'
            }`}
          >
            All Reviews ({reviews.length})
          </button>
          <button
            onClick={() => setSelectedRatingFilter(5)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1 ${
              selectedRatingFilter === 5
                ? 'bg-[#2D2926] text-[#FDFBF7] shadow-sm'
                : 'bg-white text-[#6B6259] border border-[#EBE7DF] hover:border-[#D4AF37]'
            }`}
          >
            <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
            5 Stars Only
          </button>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review) => {
            const currentHelpful = helpfulCounts[review.id] ?? review.helpfulCount;
            return (
              <div
                key={review.id}
                className="p-6 bg-white border border-[#EBE7DF] rounded-3xl flex flex-col justify-between hover:shadow-xl hover:border-[#D4AF37]/40 transition-all duration-300"
              >
                <div>
                  {/* Top rating and verified tag */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex text-[#D4AF37]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                      ))}
                    </div>
                    {review.verifiedBuyer && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#D4AF37] uppercase tracking-wider bg-[#D4AF37]/10 px-2 py-0.5 rounded-full border border-[#D4AF37]/30">
                        <CheckCircle className="w-3 h-3" />
                        Verified Connoisseur
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-base font-medium text-[#2D2926] mb-2 leading-snug">
                    "{review.title}"
                  </h3>

                  <p className="text-xs text-[#6B6259] leading-relaxed mb-4">
                    {review.comment}
                  </p>
                </div>

                {/* Footer of Review Card */}
                <div className="pt-4 border-t border-[#EBE7DF] flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold text-[#2D2926]">{review.author}</p>
                    <p className="text-[11px] text-[#8C7D70]">
                      {review.location} • {review.skinType || 'All Skin Types'}
                    </p>
                  </div>

                  <button
                    onClick={() => handleHelpful(review.id, review.helpfulCount)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FDFBF7] border border-[#EBE7DF] text-[#6B6259] hover:text-[#2D2926] hover:border-[#D4AF37] transition-all text-[11px]"
                  >
                    <ThumbsUp className="w-3 h-3 text-[#D4AF37]" />
                    <span>{currentHelpful}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Write Review Modal */}
        <AnimatePresence>
          {isWriteModalOpen && (
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-[#2D2926]/70 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#EBE7DF] overflow-hidden my-8"
              >
                <div className="p-6 border-b border-[#EBE7DF] bg-[#FDFBF7] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-[#D4AF37]" />
                    <h3 className="font-serif text-xl font-medium text-[#2D2926]">
                      Share Your Skincare Transformation
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsWriteModalOpen(false)}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6259] hover:text-[#2D2926]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmitReview} className="p-6 space-y-4">
                  {/* Rating Stars Selector */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-2">
                      Overall Botanical Satisfaction
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="p-1 text-[#D4AF37] transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= newRating ? 'fill-[#D4AF37]' : 'stroke-[#D4AF37]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Ariane Delacroix"
                        value={newAuthor}
                        onChange={(e) => setNewAuthor(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-xs text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                        City & Country
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Paris, France"
                        value={newLocation}
                        onChange={(e) => setNewLocation(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-xs text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                      Skin Profile
                    </label>
                    <select
                      value={newSkinType}
                      onChange={(e) => setNewSkinType(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-xs text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="All Skin Types">All Skin Types</option>
                      <option value="Dry & Sensitive">Dry & Sensitive</option>
                      <option value="Combination to Oily">Combination to Oily</option>
                      <option value="Mature & Loss of Firmness">Mature & Loss of Firmness</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                      Review Headline
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. The most radiant texture I have ever felt"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-xs text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                      Detailed Experience
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Describe how the texture, absorption, and radiance impacted your daily ritual..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-xs text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-[#EBE7DF]">
                    <button
                      type="button"
                      onClick={() => setIsWriteModalOpen(false)}
                      className="px-5 py-2.5 border border-[#EBE7DF] text-xs font-semibold uppercase tracking-wider text-[#6B6259] rounded-xl hover:bg-[#F2EDE4]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.2em] transition-all shadow-md"
                    >
                      Publish Review
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
