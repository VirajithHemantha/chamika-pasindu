import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

interface WishesSectionProps {
  eventParam?: string;
  inviteeName?: string;
}

export const WishesSection: React.FC<WishesSectionProps> = ({ eventParam = 'both', inviteeName = '' }) => {
  const [formData, setFormData] = useState({ name: inviteeName, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  React.useEffect(() => {
    if (inviteeName) {
      setFormData(prev => ({ ...prev, name: inviteeName }));
    }
  }, [inviteeName]);
  const scriptUrl = "https://script.google.com/macros/s/AKfycbyRZuhwuXm85feviA51U5gxOvaomouPDJk66RHI4SgtucBmf-UMRu-zBKI3mE9VpmQ1LA/exec";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append('sheet', 'WISH');
      payload.append('name', formData.name);
      payload.append('message', formData.message);

      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: payload,
      });

      setFormData({ name: inviteeName, message: '' });
      toast.success('Your beautiful blessing has been shared!');
    } catch (error) {
      console.error('Error submitting wish: ', error);
      toast.error('Could not send your wishes. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 relative py-12">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-1/4 w-3/4 h-3/4 bg-brand-lavender/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="text-center mb-16 relative">
        <Sparkles className="absolute -top-8 left-1/2 -translate-x-1/2 w-8 h-8 text-brand-lavender/40 animate-pulse" />
        <span className="text-brand-plum uppercase tracking-[0.5em] text-sm font-bold mb-4 block drop-shadow-sm font-sans">
          සුබ පැතුම්
        </span>
        <h2 className="text-5xl sm:text-7xl font-sinhala text-stone-800 tracking-tight drop-shadow-sm">
          ආශිර්වාද සහ <span className="italic font-light text-brand-plum">සුබ පැතුම්</span>
        </h2>
        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-brand-lavender/60 to-transparent mx-auto mt-8" />
      </div>

      <div className="flex flex-col items-center">
        
        {/* Beautiful Centered Form Box */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="w-full glass p-8 sm:p-14 rounded-[3rem] border border-white/60 shadow-[0_30px_60px_rgba(176,137,104,0.1)] relative overflow-hidden bg-white/70 backdrop-blur-3xl"
        >
          {/* Subtle top reflection line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-lavender to-transparent opacity-50" />

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="text-center mb-10">
              <p className="text-stone-500 font-sinhala text-lg leading-relaxed max-w-lg mx-auto">
                අපගේ අනාගත ගමනට ඔබගේ ආශිර්වාද සහ සුබ පැතුම් මෙහි එක් කරන්න.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm uppercase tracking-[0.2em] font-bold text-stone-500 mb-3 ml-2 text-left font-sans">ඔබගේ නම</label>
                <input
                  required
                  type="text"
                  placeholder="උදා: නිමල් මාමා"
                  className="w-full bg-white/80 px-6 py-4 rounded-full border border-stone-200/60 focus:ring-2 focus:ring-brand-lavender/30 focus:border-brand-plum/40 outline-none transition-all duration-300 font-serif italic text-lg shadow-inner placeholder:text-stone-300 text-stone-700"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm uppercase tracking-[0.2em] font-bold text-stone-500 mb-3 ml-2 text-left font-sans">ඔබගේ පණිවිඩය</label>
                <textarea
                  required
                  placeholder="ඔබට සුබ අනාගතයක් ප්‍රාර්ථනා කරමි..."
                  className="w-full bg-white/80 px-6 py-5 rounded-[2rem] border border-stone-200/60 focus:ring-2 focus:ring-brand-lavender/30 focus:border-brand-plum/40 outline-none transition-all duration-300 h-36 resize-none font-serif italic text-lg shadow-inner placeholder:text-stone-300 text-stone-700"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
            </div>

            <div className="pt-4 max-w-sm mx-auto">
              <button
                disabled={isSubmitting}
                type="submit"
                className="w-full bg-stone-800 text-brand-rose py-5 rounded-full font-sans tracking-[0.3em] font-bold text-sm uppercase hover:bg-stone-900 transition-all duration-300 shadow-[0_10px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.25)] active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4 text-brand-plum" />
                    සුබ පැතුම යවන්න
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
