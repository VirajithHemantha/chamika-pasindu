import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Loader2, Heart, Minus, Plus, Send } from 'lucide-react';
import { toast } from 'sonner';

const MAX_GUESTS = 5;

const labelClass = 'block text-lg font-semibold text-stone-600 mb-3 font-sinhala';
const fieldClass =
  'w-full bg-white px-5 py-4 rounded-2xl border border-brand-lavender/60 focus:ring-2 focus:ring-brand-lavender/30 focus:border-brand-plum outline-none transition-all duration-300 font-sinhala text-lg text-stone-700 placeholder:text-stone-400';
const stepperClass =
  'w-14 h-14 rounded-full border border-brand-lavender bg-brand-rose/50 text-brand-plum flex items-center justify-center transition-all duration-300 active:scale-95 disabled:opacity-40';

interface RSVPFormProps {
  inviteeName?: string;
  eventName?: string;
  eventParam?: string;
}

export const RSVPForm: React.FC<RSVPFormProps> = ({ inviteeName = '', eventName = 'the celebration', eventParam = 'both' }) => {
  const [formData, setFormData] = useState({
    fullName: inviteeName,
    attending: true,
    guests: 1,
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const scriptUrl = "https://script.google.com/macros/s/AKfycbyRZuhwuXm85feviA51U5gxOvaomouPDJk66RHI4SgtucBmf-UMRu-zBKI3mE9VpmQ1LA/exec";

  useEffect(() => {
    if (inviteeName) {
      setFormData(prev => ({ ...prev, fullName: inviteeName }));
    }
  }, [inviteeName]);

  const postToSheet = (fields: Record<string, string>) => {
    const payload = new FormData();
    Object.entries(fields).forEach(([key, value]) => payload.append(key, value));
    return fetch(scriptUrl, { method: 'POST', mode: 'no-cors', body: payload });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const fullName = formData.fullName.trim();

    try {
      // The RSVP tab has no attendance column, so a decline is recorded under Guests.
      await postToSheet({
        sheet: 'RSVP',
        fullName,
        guests: formData.attending ? String(formData.guests) : 'Not attending',
      });
    } catch (error) {
      console.error('Error sending RSVP: ', error);
      setStatus('error');
      toast.error('පණිවිඩය යැවීමට නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න.');
      return;
    }

    setStatus('success');
    toast.success('ඔබගේ පිළිතුර අපට ලැබුණි!');
  };

  const attendanceOptions = [
    { value: true, label: 'සතුටින් සහභාගි වෙමි' },
    { value: false, label: 'සහභාගි විය නොහැක' },
  ];

  return (
    <div className="max-w-xl mx-auto px-5 relative py-10">
      <div className="text-center mb-20">
        <span className="block text-brand-plum text-base font-bold mb-4 font-sinhala">
          කරුණාකර දැනුම් දෙන්න
        </span>
        <h2 className="text-4xl sm:text-5xl font-display text-stone-800 leading-tight mb-5">
          පැමිණීම <span className="text-brand-plum">තහවුරු</span> කරන්න
        </h2>
        <p className="text-stone-500 font-sinhala text-lg leading-relaxed">
          {inviteeName ? `${inviteeName}, ` : ''}ඔබගේ පැමිණීම අපට මහත් සතුටකි. කරුණාකර ඔබගේ පැමිණීම පහතින් තහවුරු කරන්න.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative rounded-t-[10rem] rounded-b-[2rem] border-2 border-brand-lavender bg-gradient-to-b from-white to-brand-blush shadow-[0_25px_50px_rgba(176,137,104,0.12)] px-7 sm:px-12 pt-28 pb-12"
      >
        {/* Inner arch line */}
        <div className="absolute inset-2.5 rounded-t-[9.4rem] rounded-b-[1.5rem] border border-brand-rose pointer-events-none" />

        {/* Heart badge */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border-[5px] border-white bg-gradient-to-br from-brand-rose to-brand-lavender shadow-lg flex items-center justify-center">
          <Heart className="w-8 h-8 text-brand-plum fill-brand-plum" />
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-8"
              >
                <CheckCircle className="w-16 h-16 text-brand-plum mx-auto mb-6" />
                <h3 className="text-4xl font-display text-brand-plum mb-4">ස්තූතියි</h3>
                <p className="text-stone-600 leading-relaxed text-lg mb-8 font-sinhala">
                  {formData.attending
                    ? 'ඔබගේ පිළිතුර අපට ලැබුණි. ඔබත් සමඟ මෙම දිනය සැමරීමට අපි මඟ බලා සිටිමු!'
                    : 'ඔබගේ පිළිතුර අපට ලැබුණි. දැනුම් දීම ගැන ස්තූතියි.'}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="px-6 py-3 rounded-full border border-brand-lavender text-brand-plum font-sinhala text-base hover:bg-brand-rose/50 transition-all duration-300"
                >
                  පිළිතුර යාවත්කාලීන කරන්න
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                <div>
                  <label htmlFor="rsvp-name" className={labelClass}>සම්පූර්ණ නම</label>
                  <input
                    id="rsvp-name"
                    required
                    type="text"
                    placeholder="ඔබගේ නම"
                    className={fieldClass}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>

                <div role="group" aria-labelledby="rsvp-attending">
                  <span id="rsvp-attending" className={labelClass}>සහභාගි වෙනවාද?</span>
                  <div className="grid grid-cols-2 gap-3">
                    {attendanceOptions.map(({ value, label }) => (
                      <button
                        key={label}
                        type="button"
                        aria-pressed={formData.attending === value}
                        onClick={() => setFormData({ ...formData, attending: value })}
                        className={`px-3 py-4 rounded-2xl border font-sinhala text-lg leading-relaxed transition-all duration-300 ${
                          formData.attending === value
                            ? 'bg-stone-800 border-stone-800 text-brand-rose shadow-lg'
                            : 'bg-white border-brand-lavender/60 text-stone-600'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {formData.attending && (
                  <div role="group" aria-labelledby="rsvp-guests">
                    <span id="rsvp-guests" className={labelClass}>පැමිණෙන ගණන</span>
                    <div className="flex items-center justify-center gap-10">
                      <button
                        type="button"
                        aria-label="අඩු කරන්න"
                        disabled={formData.guests <= 1}
                        onClick={() => setFormData(prev => ({ ...prev, guests: Math.max(1, prev.guests - 1) }))}
                        className={stepperClass}
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span aria-live="polite" className="w-10 text-center text-5xl font-bold text-brand-plum font-display">
                        {formData.guests}
                      </span>
                      <button
                        type="button"
                        aria-label="වැඩි කරන්න"
                        disabled={formData.guests >= MAX_GUESTS}
                        onClick={() => setFormData(prev => ({ ...prev, guests: Math.min(MAX_GUESTS, prev.guests + 1) }))}
                        className={stepperClass}
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )}

                <button
                  disabled={status === 'loading'}
                  type="submit"
                  className="w-full bg-stone-800 hover:bg-stone-900 text-brand-rose py-5 rounded-full font-sinhala font-semibold text-lg shadow-[0_12px_25px_rgba(0,0,0,0.15)] transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70"
                >
                  {status === 'loading' ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      පිළිතුර යවන්න
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <div className="mt-10 text-center font-sinhala text-lg text-stone-600">
        <p className="mb-3">පැමිණීමට නොහැකි නම් පමණක් කරුණාකර අමතන්න:</p>
        <p>චමිකා: <a href="tel:+94761687220" className="text-brand-plum font-bold whitespace-nowrap">076 168 7220</a></p>
        <p>පසිඳු: <a href="tel:+94772551400" className="text-brand-plum font-bold whitespace-nowrap">077 255 1400</a></p>
      </div>
    </div>
  );
};
