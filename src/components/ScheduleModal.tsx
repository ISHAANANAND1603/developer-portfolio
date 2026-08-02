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
      <div className={`relative w-full max-w-lg border shadow-2xl p-6 sm:p-8 my-8 rounded-2xl ${
        darkMode ? 'bg-[#161B22] border-[#30363D] text-[#F0F6FC]' : 'bg-[#F6F8FA] border-[#D0D7DE] text-[#24292F]'
      }`}>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-6 right-6 p-2 border rounded-xl transition-colors ${
            darkMode ? 'border-[#30363D] text-[#8B949E] hover:text-[#F0F6FC] hover:border-[#58A6FF]' : 'border-[#D0D7DE] text-[#57606A] hover:text-[#24292F] hover:border-[#0969DA]'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {isBooked ? (
          <div className="py-8 text-center space-y-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-md ${
              darkMode ? 'bg-[#58A6FF] text-[#0D1117]' : 'bg-[#0969DA] text-white'
            }`}>
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className={`text-2xl font-black uppercase tracking-tight ${
              darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
            }`}>INTRO CALL CONFIRMED!</h3>
            <p className={`text-xs uppercase tracking-wider max-w-sm mx-auto ${
              darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
            }`}>
              Calendar invitation sent to <span className={darkMode ? 'text-[#58A6FF] font-bold' : 'text-[#0969DA] font-bold'}>{bookerEmail}</span> for <span className="font-bold">{selectedDate}</span> at <span className="font-bold">{selectedTime}</span>.
            </p>
            <button
              onClick={() => { setIsBooked(false); onClose(); }}
              className={`mt-4 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider shadow-sm ${
                darkMode ? 'bg-[#58A6FF] hover:bg-[#388BFD] text-[#0D1117]' : 'bg-[#0969DA] hover:bg-[#0860CA] text-white'
              }`}
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-1">
              <div className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest ${
                darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
              }`}>
                <Video className="w-4 h-4" />
                <span>15-Minute Video Alignment</span>
              </div>
              <h3 className={`text-2xl sm:text-3xl font-black uppercase tracking-tighter ${
                darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
              }`}>
                SCHEDULE <span className={darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}>CALL</span>
              </h3>
              <p className={`text-xs uppercase tracking-wider ${
                darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
              }`}>
                Select your preferred date and time slot below.
              </p>
            </div>

            <form onSubmit={handleBooking} className="space-y-4">
              
              {/* Date Selector */}
              <div className="space-y-1.5">
                <label className={`text-xs font-bold uppercase tracking-wider ${
                  darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                }`}>
                  Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className={`w-full px-4 py-3 text-xs font-medium border rounded-xl outline-none transition-colors ${
                    darkMode 
                      ? 'bg-[#0D1117] border-[#30363D] text-[#F0F6FC] focus:border-[#58A6FF]' 
                      : 'bg-white border-[#D0D7DE] text-[#24292F] focus:border-[#0969DA]'
                  }`}
                />
              </div>

              {/* Time Slots */}
              <div className="space-y-1.5">
                <label className={`text-xs font-bold uppercase tracking-wider ${
                  darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                }`}>
                  Available Time Slots
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {availableSlots.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setSelectedTime(slot)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${
                        selectedTime === slot
                          ? darkMode ? 'bg-[#58A6FF] border-[#58A6FF] text-[#0D1117] shadow-sm' : 'bg-[#0969DA] border-[#0969DA] text-white shadow-sm'
                          : darkMode ? 'bg-[#0D1117] border-[#30363D] text-[#8B949E] hover:border-[#58A6FF]' : 'bg-white border-[#D0D7DE] text-[#57606A] hover:border-[#0969DA]'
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
                  darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                }`}>
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Vance"
                  value={bookerName}
                  onChange={(e) => setBookerName(e.target.value)}
                  className={`w-full px-4 py-3 text-xs font-medium border rounded-xl outline-none transition-colors ${
                    darkMode 
                      ? 'bg-[#0D1117] border-[#30363D] text-[#F0F6FC] focus:border-[#58A6FF]' 
                      : 'bg-white border-[#D0D7DE] text-[#24292F] focus:border-[#0969DA]'
                  }`}
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className={`text-xs font-bold uppercase tracking-wider ${
                  darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                }`}>
                  Your Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={bookerEmail}
                  onChange={(e) => setBookerEmail(e.target.value)}
                  className={`w-full px-4 py-3 text-xs font-medium border rounded-xl outline-none transition-colors ${
                    darkMode 
                      ? 'bg-[#0D1117] border-[#30363D] text-[#F0F6FC] focus:border-[#58A6FF]' 
                      : 'bg-white border-[#D0D7DE] text-[#24292F] focus:border-[#0969DA]'
                  }`}
                />
              </div>

              <button
                type="submit"
                className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-sm active:scale-95 ${
                  darkMode 
                    ? 'bg-[#58A6FF] hover:bg-[#388BFD] text-[#0D1117]' 
                    : 'bg-[#0969DA] hover:bg-[#0860CA] text-white'
                }`}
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
