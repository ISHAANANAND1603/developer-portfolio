import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { X, Calendar, Clock, CheckCircle2, User, Mail, Video } from 'lucide-react';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  profileEmail: string;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  profileEmail
}) => {
  if (!isOpen) return null;

  const [selectedDate, setSelectedDate] = useState('2026-08-04');
  const [selectedTime, setSelectedTime] = useState('10:00 AM PST');
  const [bookerName, setBookerName] = useState('');
  const [bookerEmail, setBookerEmail] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  const availableSlots = [
    '09:30 AM PST',
    '10:00 AM PST',
    '11:30 AM PST',
    '02:00 PM PST',
    '03:30 PM PST',
    '04:30 PM PST'
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookerName || !bookerEmail) return;

    setIsBooked(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className={`relative w-full max-w-lg border shadow-2xl p-6 sm:p-8 my-8 ${
        darkMode ? 'bg-[#0A0A0A] border-white/10 text-white' : 'bg-white border-black/10 text-black'
      }`}>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 border border-white/10 hover:border-[#FF3E00] text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isBooked ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 border border-white/10 bg-[#FF3E00] text-white flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight">INTRO CALL CONFIRMED!</h3>
            <p className="text-xs uppercase tracking-wider text-white/60 max-w-sm mx-auto">
              Calendar invitation sent to <span className="text-[#FF3E00] font-bold">{bookerEmail}</span> for <span className="text-white font-bold">{selectedDate}</span> at <span className="text-white font-bold">{selectedTime}</span>.
            </p>
            <button
              onClick={() => { setIsBooked(false); onClose(); }}
              className="mt-4 px-6 py-3 bg-[#FF3E00] text-white font-black text-xs uppercase tracking-wider"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF3E00]">
                <Video className="w-4 h-4" />
                <span>15-Minute Video Alignment</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter">
                SCHEDULE CALL
              </h3>
              <p className={`text-xs uppercase tracking-wider ${
                darkMode ? 'text-white/50' : 'text-neutral-600'
              }`}>
                Select your preferred date and time slot below.
              </p>
            </div>

            <form onSubmit={handleBooking} className="space-y-4">
              
              {/* Date Selector */}
              <div className="space-y-1.5">
                <label className={`text-xs font-bold uppercase tracking-wider ${
                  darkMode ? 'text-white/70' : 'text-neutral-700'
                }`}>
                  Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className={`w-full px-4 py-3 text-xs font-medium border outline-none ${
                    darkMode ? 'bg-black/40 border-white/10 text-white focus:border-[#FF3E00]' : 'bg-neutral-50 border-black/10 text-black focus:border-[#FF3E00]'
                  }`}
                />
              </div>

              {/* Time Slots */}
              <div className="space-y-1.5">
                <label className={`text-xs font-bold uppercase tracking-wider ${
                  darkMode ? 'text-white/70' : 'text-neutral-700'
                }`}>
                  Available Time Slots
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {availableSlots.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setSelectedTime(slot)}
                      className={`py-2.5 px-3 text-xs font-black uppercase tracking-wider border transition-all ${
                        selectedTime === slot
                          ? 'bg-[#FF3E00] border-[#FF3E00] text-white'
                          : darkMode ? 'bg-black/40 border-white/10 text-white/70 hover:border-white/30' : 'bg-neutral-50 border-black/10 text-black/70 hover:border-black/30'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div className="space-y-1.5">
                <label className={`text-xs font-bold uppercase tracking-wider ${
                  darkMode ? 'text-white/70' : 'text-neutral-700'
                }`}>
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Vance"
                  value={bookerName}
                  onChange={(e) => setBookerName(e.target.value)}
                  className={`w-full px-4 py-3 text-xs font-medium border outline-none ${
                    darkMode ? 'bg-black/40 border-white/10 text-white focus:border-[#FF3E00]' : 'bg-neutral-50 border-black/10 text-black focus:border-[#FF3E00]'
                  }`}
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className={`text-xs font-bold uppercase tracking-wider ${
                  darkMode ? 'text-white/70' : 'text-neutral-700'
                }`}>
                  Your Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={bookerEmail}
                  onChange={(e) => setBookerEmail(e.target.value)}
                  className={`w-full px-4 py-3 text-xs font-medium border outline-none ${
                    darkMode ? 'bg-black/40 border-white/10 text-white focus:border-[#FF3E00]' : 'bg-neutral-50 border-black/10 text-black focus:border-[#FF3E00]'
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#FF3E00] hover:bg-[#FF3E00]/90 text-white font-black text-xs uppercase tracking-widest transition-all"
              >
                Confirm Booking
              </button>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
