'use client';

/**
 * Contact form — name, email, message fields + hidden honeypot.
 * Submits to /api/contact. Shows inline validation and success state.
 */

import { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrors({});

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, _honeypot: honeypot }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus('success');
        useGameStore.getState().interactElement('signal-contact');
        setName('');
        setEmail('');
        setMessage('');
      } else if (data.errors) {
        const fieldErrors: Record<string, string> = {};
        for (const err of data.errors) {
          fieldErrors[err.field] = err.message;
        }
        setErrors(fieldErrors);
        setStatus('error');
      }
    } catch {
      setErrors({ form: 'Network error. Please try again.' });
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="text-center py-8">
        <p className="font-orbitron text-lg text-neon-cyan neon-text-cyan">SIGNAL TRANSMITTED</p>
        <p className="text-sm text-text-muted mt-2">
          Message sent successfully. I&apos;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot — hidden from real users */}
      <input
        type="text"
        name="_honeypot"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div>
        <label className="block font-mono text-[10px] text-neon-amber mb-1 tracking-wider">
          NAME
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          maxLength={100}
          className="w-full bg-surface border border-neon-cyan/20 rounded-sm px-3 py-2
                     text-sm text-text-primary placeholder:text-text-muted/50
                     focus:border-neon-cyan/50 focus:outline-none transition-colors"
          placeholder="Your name"
        />
        {errors.name && <p className="text-xs text-neon-magenta mt-1">{errors.name}</p>}
      </div>

      <div>
        <label className="block font-mono text-[10px] text-neon-amber mb-1 tracking-wider">
          EMAIL
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full bg-surface border border-neon-cyan/20 rounded-sm px-3 py-2
                     text-sm text-text-primary placeholder:text-text-muted/50
                     focus:border-neon-cyan/50 focus:outline-none transition-colors"
          placeholder="your@email.com"
        />
        {errors.email && <p className="text-xs text-neon-magenta mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="block font-mono text-[10px] text-neon-amber mb-1 tracking-wider">
          MESSAGE
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          maxLength={2000}
          rows={4}
          className="w-full bg-surface border border-neon-cyan/20 rounded-sm px-3 py-2
                     text-sm text-text-primary placeholder:text-text-muted/50
                     focus:border-neon-cyan/50 focus:outline-none transition-colors resize-none"
          placeholder="Your message..."
        />
        {errors.message && <p className="text-xs text-neon-magenta mt-1">{errors.message}</p>}
      </div>

      {errors.form && <p className="text-xs text-neon-magenta">{errors.form}</p>}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full glass-panel py-2.5 font-orbitron text-xs tracking-wider
                   text-neon-cyan border border-neon-cyan/30
                   hover:bg-neon-cyan/10 hover:border-neon-cyan/50
                   disabled:opacity-50 disabled:cursor-not-allowed
                   transition-all cursor-pointer"
      >
        {status === 'submitting' ? 'TRANSMITTING...' : 'SEND SIGNAL'}
      </button>
    </form>
  );
}
