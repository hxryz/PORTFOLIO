import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Send, Check, AlertCircle, LogOut } from 'lucide-react';
import { User } from 'firebase/auth';
import { initAuth, googleSignIn, logout, isConfigPlaceholder, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { sendContactEmail } from '../lib/gmail';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  
  // Auth & Gmail-specific States
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [sendMode, setSendMode] = useState<'gmail' | 'simulation'>(
    isConfigPlaceholder ? 'simulation' : 'gmail'
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  // Initialize Auth state on modal trigger
  useEffect(() => {
    if (!isOpen) return;

    const unsubscribe = initAuth(
      (currentUser, accessToken) => {
        setUser(currentUser);
        setToken(accessToken);
        setAuthError(null);
      },
      () => {
        setUser(null);
        setToken(null);
      }
    );

    return () => {
      unsubscribe();
    };
  }, [isOpen]);

  const handleGoogleLogin = async () => {
    setIsLoggingIn(false);
    setAuthError(null);
    try {
      setIsLoggingIn(true);
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        setSendMode('gmail');
      }
    } catch (err: any) {
      console.error('Google authorization error:', err);
      if (err.code === 'auth/popup-closed-by-user' || err.message?.includes('popup-closed-by-user')) {
        setAuthError('Sign-in cancelled. The Google authentication popup was closed before completion. Please try again!');
      } else if (err.code === 'auth/cancelled-popup-request' || err.message?.includes('cancelled-popup-request')) {
        setAuthError('Another authentication attempt has been initialized. Please use the newly opened popup window.');
      } else {
        setAuthError(err.message || 'Failed log in. Check configuration setup.');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setToken(null);
      if (isConfigPlaceholder) {
        setSendMode('simulation');
      }
    } catch (err: any) {
      console.error('Logout failed:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      // Unconditionally save inquiry details to Firestore as a durable backup lead!
      const pathForWrite = 'messages';
      try {
        if (db) {
          const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
          await addDoc(collection(db, pathForWrite), {
            name: formData.name,
            email: formData.email,
            message: formData.message,
            createdAt: serverTimestamp(),
          });
          console.log('Lead backed up in Firestore db!');
        }
      } catch (dbErr) {
        // Log error and report with strict contextual structure
        console.warn('Silent backup warning: Firestore lead registration failed:', dbErr);
        handleFirestoreError(dbErr, OperationType.CREATE, pathForWrite);
      }

      if (sendMode === 'gmail') {
        const confirmed = window.confirm(
          `Confirm dispatch: Hari's portfolio will send this request on your behalf through your connected Gmail account. Proceed?`
        );
        if (!confirmed) {
          setIsSubmitting(false);
          return;
        }

        await sendContactEmail({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        });
      } else {
        // High-fidelity locally structured mock protocol for development sandbox when Firebase/OAuth is pending
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log('Simulation dispatch succeed! Recipient: zukarofficial@gmail.com', formData);
      }

      setIsSuccess(true);
      
      // Clear form and close gracefully
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ name: '', email: '', message: '' });
        onClose();
      }, 3000);

    } catch (err: any) {
      console.error('Submission failure event:', err);
      setSubmissionError(err.message || 'An unexpected dispatch error occurred. Please verify authorization parameters or select simulation fallback mode.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-zoom-out"
          />

          {/* Modal Content Drawer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-xl bg-[#0F0F0F] border border-[#D7E2EA]/20 rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 md:p-10 shadow-3xl overflow-y-auto max-h-[90vh] z-10"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/30 text-[#D7E2EA]/60 hover:text-[#D7E2EA] transition-all cursor-pointer"
              aria-label="Close Contact Dialog"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="mb-6 text-left">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-semibold mb-2 block">
                Get In Touch
              </span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#D7E2EA] tracking-tight">
                Let&apos;s build something great
              </h3>
            </div>

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                  <Check size={32} className="animate-pulse" />
                </div>
                <h4 className="text-xl font-bold uppercase text-[#D7E2EA] mb-2">Message Dispatched!</h4>
                <p className="text-[#D7E2EA]/60 font-light text-sm max-w-xs mb-1">
                  Thank you for reaching out!
                </p>
                <p className="text-[11px] text-[#D7E2EA]/40 uppercase tracking-wider font-mono">
                  Target Destination: zukarofficial@gmail.com
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Integration Protocol Switchboard */}
                <div className="p-4 rounded-2xl bg-[#161616] border border-[#D7E2EA]/10 text-left">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#D7E2EA]/40 block mb-2">
                    Dispatch Protocol
                  </span>
                  
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setSendMode('gmail')}
                      className={`text-xs uppercase tracking-wider font-bold py-2 px-3 rounded-lg border transition-all cursor-pointer ${
                        sendMode === 'gmail'
                          ? 'bg-white text-black border-white'
                          : 'bg-transparent text-[#D7E2EA]/60 border-[#D7E2EA]/10 hover:border-[#D7E2EA]/20'
                      }`}
                    >
                      Gmail API
                    </button>
                    <button
                      type="button"
                      onClick={() => setSendMode('simulation')}
                      className={`text-xs uppercase tracking-wider font-bold py-2 px-3 rounded-lg border transition-all cursor-pointer ${
                        sendMode === 'simulation'
                          ? 'bg-white text-black border-white'
                          : 'bg-transparent text-[#D7E2EA]/60 border-[#D7E2EA]/10 hover:border-[#D7E2EA]/20'
                      }`}
                    >
                      Simulation Fallback
                    </button>
                  </div>

                  {sendMode === 'gmail' ? (
                    <div className="space-y-3">
                      <p className="text-[11px] text-[#D7E2EA]/50 leading-relaxed font-sans">
                        Authorizes with your Google account and dispatches physical email notifications directly to <span className="text-[#D7E2EA] font-semibold">zukarofficial@gmail.com</span> on your behalf.
                      </p>

                      {user ? (
                        <div className="flex items-center justify-between gap-2 p-2 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                          <div className="flex items-center gap-2 overflow-hidden">
                            {user.photoURL ? (
                              <img src={user.photoURL} alt="User Avatar" className="w-6 h-6 rounded-full" referrerPolicy="no-referrer" />
                            ) : (
                              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-[10px] font-bold text-emerald-400">G</div>
                            )}
                            <div className="flex flex-col overflow-hidden text-xs">
                              <span className="text-white font-medium truncate">{user.displayName || 'Authorized User'}</span>
                              <span className="text-[#D7E2EA]/40 truncate text-[10px]">{user.email}</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={handleLogout}
                            title="Sign Out"
                            className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-all cursor-pointer"
                          >
                            <LogOut size={14} />
                          </button>
                        </div>
                      ) : (
                        <div>
                          {isConfigPlaceholder && (
                            <div className="mb-3 p-2.5 bg-amber-500/5 border border-amber-500/20 rounded-xl flex items-start gap-2 text-[10px] text-amber-300 leading-normal">
                              <AlertCircle size={14} className="shrink-0 mt-0.5" />
                              <p>
                                Cloud resource registration is pending. In order to utilize production Gmail scopes, configure target Firebase app keys inside the Cloud dashboard. You can click log in to try anyway, or switch to the Simulation channel.
                              </p>
                            </div>
                          )}

                          {authError && (
                            <div className="p-2.5 bg-rose-500/5 border border-rose-500/20 rounded-xl text-[10px] text-rose-400 leading-normal mb-3">
                              {authError}
                            </div>
                          )}

                          {/* GSI Styled Material Google Sign In Button */}
                          <button
                            type="button"
                            onClick={handleGoogleLogin}
                            disabled={isLoggingIn}
                            className="gsi-material-button w-full relative flex items-center justify-center gap-2.5 border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/30 bg-[#161616] text-[#D7E2EA] text-xs font-semibold uppercase tracking-widest py-3 rounded-xl transition-all cursor-pointer disabled:opacity-50"
                          >
                            {isLoggingIn ? (
                              <span className="w-4 h-4 border-2 border-[#D7E2EA]/30 border-t-white rounded-full animate-spin" />
                            ) : (
                              <>
                                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4 shrink-0">
                                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                                </svg>
                                <span>Sign in with Google</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-[11px] text-[#D7E2EA]/50 leading-relaxed font-sans">
                      Simulation mode is active. This dispatches structured messages directly within the developer sandbox logs, ideal for testing UI components instantly.
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/60 font-medium">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full bg-[#161616] border border-[#D7E2EA]/10 focus:border-[#D7E2EA]/40 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/20 focus:outline-none transition-all font-sans"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/60 font-medium">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full bg-[#161616] border border-[#D7E2EA]/10 focus:border-[#D7E2EA]/40 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/20 focus:outline-none transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Message Input */}
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/60 font-medium">Project Brief</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell Hari about your branding, 3D environment or motion workflow requirements..."
                    className="w-full bg-[#161616] border border-[#D7E2EA]/10 focus:border-[#D7E2EA]/40 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/20 focus:outline-none transition-all resize-none font-sans"
                  />
                </div>

                {/* Error Banner for Submission Issue */}
                {submissionError && (
                  <div className="p-3 bg-rose-500/5 border border-rose-500/20 rounded-xl text-xs text-rose-400 leading-normal flex items-start gap-2 text-left">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    <p>{submissionError}</p>
                  </div>
                )}

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting || (sendMode === 'gmail' && !user)}
                  className="w-full uppercase select-none cursor-pointer tracking-widest font-semibold text-xs py-4 text-white rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
                    outline: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={14} /> {sendMode === 'gmail' ? 'Send via Connected Gmail' : 'Send via Simulation'}
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Social Anchor Indicators */}
            <div className="mt-8 pt-6 border-t border-[#D7E2EA]/10 flex justify-center gap-6 text-[#D7E2EA]/40 text-xs">
              <span className="uppercase tracking-widest font-medium">Hari &copy; 2026</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
