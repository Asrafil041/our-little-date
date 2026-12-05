import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarDays, Check, CheckCircle2, Clock3, Copy, Heart, MessageCircle, RotateCcw, Sparkles, WandSparkles } from 'lucide-react';
import LetterIntro from './components/LetterIntro';
import { activityOptions, dressCodeOptions, invitationConfig } from './config/invitation';
import { emptyDatePlan } from './types';
import type { DatePlan, Screen } from './types';
import { buildMessage, getTodayLocal, normalizeWhatsAppNumber, prettyDate, prettyTime } from './utils/invitation';

const stepScreens: Screen[] = ['schedule', 'activities', 'dresscode', 'message', 'summary'];
const screenLabels = ['Date & time', 'Activities', 'Dress code', 'Little note', 'Your invite'];

function getSavedPlan(): DatePlan {
  try {
    const stored = window.sessionStorage.getItem('our-little-date-plan');
    if (!stored) return emptyDatePlan;
    const value: unknown = JSON.parse(stored);
    if (!value || typeof value !== 'object') return emptyDatePlan;
    const parsed = value as Partial<DatePlan>;
    return {
      date: typeof parsed.date === 'string' ? parsed.date : '',
      time: typeof parsed.time === 'string' ? parsed.time : '',
      activities: Array.isArray(parsed.activities) ? parsed.activities.filter((item): item is string => typeof item === 'string') : [],
      customActivity: typeof parsed.customActivity === 'string' ? parsed.customActivity : '',
      dressCode: typeof parsed.dressCode === 'string' ? parsed.dressCode : '',
      customDressCode: typeof parsed.customDressCode === 'string' ? parsed.customDressCode : '',
      note: typeof parsed.note === 'string' ? parsed.note : '',
    };
  } catch {
    return emptyDatePlan;
  }
}

function App() {
  const [introDone, setIntroDone] = useState(false);
  const [screen, setScreen] = useState<Screen>('welcome');
  const [plan, setPlan] = useState<DatePlan>(getSavedPlan);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [maybePosition, setMaybePosition] = useState({ x: 0, y: 0 });
  const maybeAreaRef = useRef<HTMLDivElement>(null);
  const maybeButtonRef = useRef<HTMLButtonElement>(null);

  const moveMaybeButton = () => {
    const area = maybeAreaRef.current;
    const button = maybeButtonRef.current;
    if (!area || !button) return;

    const maxX = Math.max(0, (area.clientWidth - button.offsetWidth) / 2 - 8);
    const maxY = Math.max(0, (area.clientHeight - button.offsetHeight) / 2 - 4);
    setMaybePosition({
      x: (Math.random() * 2 - 1) * maxX,
      y: (Math.random() * 2 - 1) * maxY,
    });
  };

  useEffect(() => {
    try {
      window.sessionStorage.setItem('our-little-date-plan', JSON.stringify(plan));
    } catch {
      // Session storage is optional; the form still works without it.
    }
  }, [plan]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const activeStep = stepScreens.indexOf(screen);
  const updatePlan = useCallback(<K extends keyof DatePlan>(key: K, value: DatePlan[K]) => {
    setPlan((current) => ({ ...current, [key]: value }));
    setError('');
  }, []);

  const toggleActivity = (id: string) => {
    setPlan((current) => ({
      ...current,
      activities: current.activities.includes(id)
        ? current.activities.filter((item) => item !== id)
        : [...current.activities, id],
    }));
    setError('');
  };

  const goBack = () => {
    setError('');
    if (screen === 'schedule') setScreen('welcome');
    else {
      const index = stepScreens.indexOf(screen);
      if (index > 0) setScreen(stepScreens[index - 1]);
    }
  };

  const goNext = () => {
    setError('');
    if (screen === 'schedule') {
      if (!plan.date || !plan.time) return setError('Pilih tanggal dan waktu dulu, ya ♡');
      if (plan.date < getTodayLocal()) return setError('Tanggalnya sudah lewat. Pilih hari ini atau hari setelahnya, ya.');
      setScreen('activities');
      return;
    }
    if (screen === 'activities') {
      if (plan.activities.length === 0 && !plan.customActivity.trim()) return setError('Pilih setidaknya satu aktivitas favoritmu.');
      setScreen('dresscode');
      return;
    }
    if (screen === 'dresscode') {
      if (!plan.dressCode) return setError('Pilih dress code untuk date kita, ya.');
      if (plan.dressCode === 'custom' && !plan.customDressCode.trim()) return setError('Tuliskan dress code yang kamu inginkan.');
      setScreen('message');
      return;
    }
    if (screen === 'message') setScreen('summary');
  };

  const invitationMessage = useMemo(() => buildMessage(plan), [plan]);

  const shareWhatsApp = () => {
    const number = normalizeWhatsAppNumber(invitationConfig.whatsappNumber);
    const url = `https://wa.me/${number}?text=${encodeURIComponent(invitationMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const copyInvitation = async () => {
    try {
      await navigator.clipboard.writeText(invitationMessage);
      setToast('Undangannya berhasil disalin ♡');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = invitationMessage;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      textarea.remove();
      setToast(copied ? 'Undangannya berhasil disalin ♡' : 'Gagal menyalin. Coba pilih dan salin teksnya secara manual.');
    }
  };

  const resetAll = () => {
    const confirmed = window.confirm('Mulai ulang dan hapus semua pilihan date?');
    if (!confirmed) return;
    setPlan(emptyDatePlan);
    setScreen('welcome');
    setError('');
    try { window.sessionStorage.removeItem('our-little-date-plan'); } catch { /* no-op */ }
  };

  if (!introDone) {
    return <LetterIntro onComplete={() => setIntroDone(true)} recipientName={invitationConfig.recipientName} />;
  }

  return (
    <main className="app-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />
      <div className="app-petals" aria-hidden="true"><span>✿</span><span>♡</span><span>✧</span><span>❀</span></div>

      <header className="site-header">
        <div className="brand-mark"><span className="brand-icon"><Heart size={15} fill="currentColor" /></span><span>our little date</span></div>
        <div className="header-note">a tiny plan for us <span>♡</span></div>
      </header>

      <div className="main-content">
        {screen === 'summary' && (
          <div className="summary-petals" aria-hidden="true">
            {Array.from({ length: 16 }, (_, index) => (
              <span className="summary-petal" key={index}>
                {index % 4 === 0 ? '✿' : index % 4 === 1 ? '♡' : index % 4 === 2 ? '❀' : '✧'}
              </span>
            ))}
          </div>
        )}
        {screen === 'welcome' && (
          <section className="welcome-card fade-in">
            <div className="welcome-flower flower-a">✿</div>
            <div className="welcome-flower flower-b">❀</div>
            <div className="welcome-flower flower-c">✧</div>
            <div className="welcome-illustration">
              <div className="illustration-halo" />
              <img className="welcome-photo" src="/bouquet.jpg" alt="Buket bunga untuk undangan spesial" />
              <span className="illustration-sparkle sparkle-a">✦</span>
              <span className="illustration-sparkle sparkle-b">✧</span>
              <span className="illustration-sparkle sparkle-c">✿</span>
            </div>
            <span className="eyebrow"><span /> A SPECIAL INVITATION <span /></span>
            <h1>Would you like to<br /><em>go on a date</em> with me?</h1>
            <p className="welcome-copy">{invitationConfig.openingMessage}<br />Let’s make a little memory together.</p>
            <button className="button-primary welcome-button" onClick={() => setScreen('schedule')}>
              Yes, let’s go! <Heart size={17} fill="currentColor" />
            </button>
            <div className="maybe-button-area" ref={maybeAreaRef}>
              <button
                ref={maybeButtonRef}
                className="button-maybe"
                type="button"
                aria-disabled="true"
                onPointerEnter={moveMaybeButton}
                onFocus={moveMaybeButton}
                onClick={(event) => {
                  event.preventDefault();
                  moveMaybeButton();
                }}
                style={{ transform: `translate(calc(-50% + ${maybePosition.x}px), calc(-50% + ${maybePosition.y}px))` }}
              >
                Let me think
              </button>
            </div>
            <p className="tiny-note">no pressure, just lots of love ♡</p>
          </section>
        )}

        {screen !== 'welcome' && (
          <section className={`form-card fade-in ${screen === 'summary' ? 'summary-card' : ''}`}>
            <div className="form-topline">
              <button className="back-button" type="button" onClick={goBack} aria-label="Kembali"><ArrowLeft size={18} /></button>
              <span className="eyebrow">LET’S PLAN SOMETHING SWEET</span>
              <span className="step-count">{activeStep + 1}/5</span>
            </div>
            <div className="progress-track" aria-label={`Langkah ${activeStep + 1} dari 5`}>
              {screenLabels.map((label, index) => <span key={label} className={index <= activeStep ? 'progress-segment active' : 'progress-segment'} />)}
            </div>

            {screen === 'schedule' && (
              <div className="step-content">
                <div className="step-icon"><CalendarDays size={23} /></div>
                <h2>When are you <em>free?</em></h2>
                <p className="step-description">Pick a day and time that feels perfect for you.</p>
                <div className="input-group">
                  <label htmlFor="date">OUR DATE</label>
                  <div className="input-wrap"><CalendarDays size={18} /><input id="date" type="date" min={getTodayLocal()} value={plan.date} onChange={(event) => updatePlan('date', event.target.value)} /></div>
                </div>
                <div className="input-group">
                  <label htmlFor="time">WHAT TIME?</label>
                  <div className="input-wrap"><Clock3 size={18} /><input id="time" type="time" value={plan.time} onChange={(event) => updatePlan('time', event.target.value)} /></div>
                </div>
                {plan.date && <div className="selected-date"><span>♡</span> {prettyDate(plan.date)}</div>}
                <StepFooter error={error} onNext={goNext} nextLabel="Choose our activities" />
              </div>
            )}

            {screen === 'activities' && (
              <div className="step-content">
                <div className="step-icon"><Sparkles size={23} /></div>
                <h2>What should we <em>do?</em></h2>
                <p className="step-description">Choose as many as you like. It’s our little day!</p>
                <div className="choice-grid">
                  {activityOptions.map((option) => {
                    const selected = plan.activities.includes(option.id);
                    return (
                      <button type="button" key={option.id} className={`choice-card ${selected ? 'selected' : ''}`} onClick={() => toggleActivity(option.id)} aria-pressed={selected}>
                        <span className="choice-emoji">{option.emoji}</span>
                        <span className="choice-title">{option.title}</span>
                        <span className="choice-detail">{option.detail}</span>
                        <span className="choice-check">{selected && <Check size={12} />}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="input-group custom-input-group">
                  <label htmlFor="custom-activity">SOMETHING ELSE? <span>(optional)</span></label>
                  <input id="custom-activity" className="plain-input" type="text" maxLength={80} placeholder="Tell me what you have in mind..." value={plan.customActivity} onChange={(event) => updatePlan('customActivity', event.target.value)} />
                </div>
                <StepFooter error={error} onNext={goNext} nextLabel="Pick our outfits" />
              </div>
            )}

            {screen === 'dresscode' && (
              <div className="step-content">
                <div className="step-icon"><WandSparkles size={23} /></div>
                <h2>What should we <em>wear?</em></h2>
                <p className="step-description">A little outfit planning makes it more fun.</p>
                <div className="dress-grid">
                  {dressCodeOptions.map((option) => (
                    <button type="button" key={option.id} className={`dress-card ${plan.dressCode === option.id ? 'selected' : ''}`} onClick={() => { updatePlan('dressCode', option.id); updatePlan('customDressCode', ''); }} aria-pressed={plan.dressCode === option.id}>
                      <span className="dress-emoji">{option.emoji}</span>
                      <span className="dress-copy"><strong>{option.title}</strong><small>{option.detail}</small></span>
                      <span className="radio-dot">{plan.dressCode === option.id && <span />}</span>
                    </button>
                  ))}
                  <button type="button" className={`dress-card ${plan.dressCode === 'custom' ? 'selected' : ''}`} onClick={() => updatePlan('dressCode', 'custom')} aria-pressed={plan.dressCode === 'custom'}>
                    <span className="dress-emoji">🪡</span><span className="dress-copy"><strong>Something else</strong><small>I have an idea!</small></span><span className="radio-dot">{plan.dressCode === 'custom' && <span />}</span>
                  </button>
                </div>
                {plan.dressCode === 'custom' && <div className="input-group custom-input-group"><label htmlFor="custom-dress">YOUR DRESS CODE</label><input id="custom-dress" className="plain-input" type="text" maxLength={80} placeholder="Describe the outfit..." value={plan.customDressCode} onChange={(event) => updatePlan('customDressCode', event.target.value)} /></div>}
                <StepFooter error={error} onNext={goNext} nextLabel="Write a little note" />
              </div>
            )}

            {screen === 'message' && (
              <div className="step-content">
                <div className="step-icon"><Heart size={23} /></div>
                <h2>A little note <em>for us.</em></h2>
                <p className="step-description">Anything else you want me to know? This part is optional.</p>
                <div className="note-paper">
                  <div className="note-paper-top"><span>♡</span><span>JUST BETWEEN US</span><span>♡</span></div>
                  <textarea maxLength={280} value={plan.note} onChange={(event) => updatePlan('note', event.target.value)} placeholder="I’m really looking forward to..." rows={5} />
                  <div className="note-paper-bottom"><span>with love, always</span><span>{plan.note.length}/280</span></div>
                </div>
                <StepFooter error={error} onNext={goNext} nextLabel="Review our date" />
              </div>
            )}

            {screen === 'summary' && (
              <div className="step-content summary-content">
                <div className="summary-confetti">✦　♡　✿　♡　✦</div>
                <span className="eyebrow">IT’S A PLAN!</span>
                <h2>Yay, it’s a <em>date!</em></h2>
                <p className="step-description">Here’s our little plan. I can’t wait!</p>
                <div className="invitation-ticket">
                  <div className="ticket-top"><span>♡ OUR LITTLE DATE ♡</span><div className="ticket-stamp">✿</div></div>
                  <div className="ticket-names">{invitationConfig.senderName}<span>&</span>{invitationConfig.recipientName}</div>
                  <div className="ticket-divider"><span>✧</span></div>
                  <div className="ticket-detail-row"><span><CalendarDays size={15} /> DATE</span><strong>{prettyDate(plan.date)}</strong></div>
                  <div className="ticket-detail-row"><span><Clock3 size={15} /> TIME</span><strong>{prettyTime(plan.time)}</strong></div>
                  <div className="ticket-detail-block"><span>✿ ACTIVITIES</span><div className="ticket-tags">{plan.activities.map((id) => activityOptions.find((item) => item.id === id)?.title).filter(Boolean).map((name) => <span key={name}>{name}</span>)}{plan.customActivity.trim() && <span>{plan.customActivity.trim()}</span>}</div></div>
                  <div className="ticket-detail-row"><span>♡ DRESS CODE</span><strong>{plan.dressCode === 'custom' ? plan.customDressCode : dressCodeOptions.find((item) => item.id === plan.dressCode)?.title}</strong></div>
                  {plan.note.trim() && <div className="ticket-note"><span>A LITTLE NOTE</span><p>“{plan.note.trim()}”</p></div>}
                  <div className="ticket-bottom">{invitationConfig.closingMessage}</div>
                </div>
                <button className="button-primary full-button" onClick={shareWhatsApp}><MessageCircle size={18} /> Share via WhatsApp</button>
                <button className="button-secondary full-button" onClick={copyInvitation}><Copy size={16} /> Copy invitation</button>
                <div className="summary-bottom-actions"><button type="button" onClick={() => setScreen('schedule')}><ArrowLeft size={14} /> Edit my choices</button><button type="button" onClick={resetAll}><RotateCcw size={14} /> Start over</button></div>
                <p className="whatsapp-hint">WhatsApp will open with your message ready. Just press send ♡</p>
              </div>
            )}
          </section>
        )}
      </div>

      <footer className="site-footer">MADE WITH A LITTLE MAGIC</footer>
      {toast && <div className="toast-message" role="status"><CheckCircle2 size={17} /> {toast}</div>}
    </main>
  );
}

interface StepFooterProps { error: string; onNext: () => void; nextLabel: string }
function StepFooter({ error, onNext, nextLabel }: StepFooterProps) {
  return (
    <div className="step-footer">
      {error && <p className="validation-message" role="alert">{error}</p>}
      <button type="button" className="button-primary full-button" onClick={onNext}>{nextLabel} <ArrowRight size={17} /></button>
      <p className="footer-whisper">one little step closer to our date ♡</p>
    </div>
  );
}

export default App;
