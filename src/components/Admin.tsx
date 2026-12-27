import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Copy, Check, ExternalLink, Sparkles, User, Calendar, Link as LinkIcon, Trash2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { buildInviteQuery } from '../utils/inviteLink';

export const Admin: React.FC = () => {
  const [guestPrefix, setGuestPrefix] = useState('');
  const [guestTitle, setGuestTitle] = useState('ඔබට');
  const [guestName, setGuestName] = useState('');

  const [generatedUrl, setGeneratedUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      toast.error('Please enter a guest name');
      return;
    }

    // Build URL with params
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}/?${buildInviteQuery(guestName, guestPrefix, guestTitle)}`;
    setGeneratedUrl(fullUrl);
    setCopied(false);
    toast.success('Invitation link generated successfully!');
  };

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      toast.success('Link copied to clipboard!');
      setTimeout(() => setCopied(false), 3000);
    }).catch(() => {
      toast.error('Failed to copy link. Please select and copy manually.');
    });
  };

  const generateFullMessage = (url: string, prefix: string, title: string, name: string) => {
    const fullName = `${prefix ? prefix + ' ' : ''}${name}`;
    const suffix = title || 'ඔබට';
    
    return `${fullName} ❤️

අපගේ ජීවිතයේ අතිශය විශේෂ දිනයක් වන අපගේ විවාහ මංගල්‍යයට ${suffix} ආදරයෙන් ආරාධනා කර සිටින්නෙමු.

කරුණාකර පහත සබැඳිය හරහා අපගේ මංගල ආරාධනා පත්‍රය සහ උත්සවයේ සියලු විස්තර බලන්න 🌐:

${url}

මෙම සුන්දර දිනය අප සමඟ සැමරීමට ඔබගේ පැමිණීම අපට මහත් ආශිර්වාදයක් වනු ඇත.

ආදරයෙන්,
❤️ චාමිකා සහ පසිඳු`;
  };

  const handleCopyMessageActive = () => {
    const msg = generateFullMessage(generatedUrl, guestPrefix, guestTitle, guestName);
    navigator.clipboard.writeText(msg).then(() => {
      toast.success('Full message copied to clipboard!');
    }).catch(() => {
      toast.error('Failed to copy message.');
    });
  };

  return (
    <div className="min-h-screen bg-brand-blush py-12 px-4 sm:px-6 lg:px-8 font-sans text-stone-800 relative overflow-hidden selection:bg-brand-plum/20">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-radial from-brand-lavender/20 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto">
        {/* Back to main website button */}
        <div className="mb-8 flex justify-between items-center">
          <a 
            href="/" 
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 border border-brand-lavender/40 text-stone-600 hover:text-brand-plum hover:bg-white transition-all shadow-sm font-medium text-sm group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Invitation
          </a>
          <span className="px-4 py-1.5 rounded-full bg-brand-rose border border-brand-lavender/30 text-brand-plum text-base font-bold uppercase tracking-widest shadow-sm">
            Admin Dashboard
          </span>
        </div>

        {/* Main Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <Sparkles className="w-5 h-5 text-brand-plum animate-pulse" />
            <span className="text-brand-plum uppercase tracking-[0.5em] text-base font-bold drop-shadow-sm">Invitation Generator</span>
            <Sparkles className="w-5 h-5 text-brand-plum animate-pulse" />
          </div>
          <h1 className="text-5xl sm:text-6xl font-display text-stone-800 tracking-tight mb-4 drop-shadow-sm font-sans">
            Wedding <span className="italic font-light text-brand-plum">Dashboard</span>
          </h1>
          <p className="text-stone-500 font-sans text-lg max-w-xl mx-auto">
            Generate personalized invitation links for your guests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Generator Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white/80 backdrop-blur-2xl p-8 sm:p-10 rounded-[2.5rem] border border-white shadow-[0_20px_50px_rgba(176,137,104,0.15)] relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-rose via-brand-plum to-brand-rose" />

            <form onSubmit={handleGenerate} className="space-y-8">
              {/* Guest Title & Name */}
              <div className="space-y-6">
                <div>
                  <label className="block text-base uppercase tracking-[0.2em] font-bold text-stone-500 mb-3 flex items-center gap-2 ml-1">
                    <User className="w-4 h-4 text-brand-plum" />
                    English Prefix (Optional)
                  </label>
                  <select
                    value={guestPrefix}
                    onChange={(e) => setGuestPrefix(e.target.value)}
                    className="w-full bg-white px-6 py-4 rounded-full border border-stone-200/80 focus:ring-2 focus:ring-brand-lavender/30 focus:border-brand-plum/40 outline-none transition-all font-serif text-lg shadow-inner text-stone-800 cursor-pointer mb-6"
                  >
                    <option value="">No Prefix</option>
                    <option value="Mr.">Mr.</option>
                    <option value="Mrs.">Mrs.</option>
                    <option value="Miss.">Miss.</option>
                    <option value="Mr. & Mrs.">Mr. & Mrs.</option>
                    <option value="Family">Family</option>
                    <option value="Dear">Dear</option>
                  </select>

                  <label className="block text-base uppercase tracking-[0.2em] font-bold text-stone-500 mb-3 flex items-center gap-2 ml-1">
                    <User className="w-4 h-4 text-brand-plum" />
                    Sinhala Suffix
                  </label>
                  <select
                    value={guestTitle}
                    onChange={(e) => setGuestTitle(e.target.value)}
                    className="w-full bg-white px-6 py-4 rounded-full border border-stone-200/80 focus:ring-2 focus:ring-brand-lavender/30 focus:border-brand-plum/40 outline-none transition-all font-serif text-lg shadow-inner text-stone-800 cursor-pointer"
                  >
                    <option value="">No Suffix</option>
                    <option value="ඔබට">ඔබට</option>
                    <option value="ඔබ සැමට">ඔබ සැමට</option>
                    <option value="ඔබ දෙපළට">ඔබ දෙපළට</option>
                  </select>
                </div>



                <div>
                  <label className="block text-base uppercase tracking-[0.2em] font-bold text-stone-500 mb-3 flex items-center gap-2 ml-1">
                    <User className="w-4 h-4 text-brand-plum" />
                    Guest Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sanjaya"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-white px-6 py-4 rounded-full border border-stone-200/80 focus:ring-2 focus:ring-brand-lavender/30 focus:border-brand-plum/40 outline-none transition-all font-serif italic text-lg shadow-inner text-stone-800 placeholder:text-stone-400"
                  />
                </div>
              </div>


              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-stone-800 text-brand-rose py-5 rounded-full font-sans tracking-[0.3em] font-bold text-base uppercase hover:bg-stone-900 transition-all shadow-[0_10px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.25)] active:scale-[0.98] flex items-center justify-center gap-3"
              >
                <LinkIcon className="w-4 h-4 text-brand-plum" />
                Generate Link
              </button>
            </form>
          </motion.div>

          {/* Generated Link & History */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Active Generated Link Box */}
            <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white shadow-[0_20px_50px_rgba(176,137,104,0.15)] relative overflow-hidden">
              <h3 className="font-serif text-2xl text-stone-800 mb-4 flex items-center gap-2">
                <LinkIcon className="w-5 h-5 text-brand-plum" />
                Generated Link
              </h3>
              
              {generatedUrl ? (
                <div className="space-y-6 animate-fadeIn">
                  <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200/80 shadow-inner">
                    <p className="text-sm font-bold uppercase tracking-widest text-brand-plum mb-3 flex items-center gap-2">
                      <Sparkles className="w-3 h-3" /> WhatsApp Message Preview
                    </p>
                    <div className="text-sm text-stone-700 font-serif whitespace-pre-wrap leading-relaxed bg-white/60 p-4 rounded-xl border border-stone-100">
                      {generateFullMessage(generatedUrl, guestPrefix, guestTitle, guestName)}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => handleCopy(generatedUrl)}
                      className="flex-1 bg-brand-plum text-white py-3.5 px-6 rounded-full font-sans tracking-[0.2em] font-bold text-sm uppercase hover:bg-brand-plum/90 transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied!' : 'Copy Link Only'}
                    </button>
                    <button
                      onClick={handleCopyMessageActive}
                      className="flex-1 bg-brand-rose text-brand-plum py-3.5 px-6 rounded-full font-sans tracking-[0.2em] font-bold text-sm uppercase hover:bg-brand-rose/90 transition-all shadow-sm border border-brand-lavender/30 flex items-center justify-center gap-2 active:scale-95"
                    >
                      <Copy className="w-4 h-4" />
                      Copy Full Message
                    </button>
                  </div>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(generateFullMessage(generatedUrl, guestPrefix, guestTitle, guestName))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#128C7E] text-white py-3.5 px-6 rounded-full font-sans tracking-[0.2em] font-bold text-sm uppercase hover:bg-[#0f766b] transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Share on WhatsApp
                  </a>
                </div>
              ) : (
                <div className="text-center py-12 border-2 border-dashed border-stone-200 rounded-2xl">
                  <p className="text-stone-400 font-serif italic text-base">
                    Fill the form and click generate to create a link.
                  </p>
                </div>
              )}
            </div>


          </motion.div>
        </div>
      </div>
    </div>
  );
};
