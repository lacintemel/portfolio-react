import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  formatMessage,
  getAIResponse,
  resetConversation,
} from '../utils/aiService';

export default function Assistant({ onClose }: { onClose: () => void }) {
  const { language } = useLanguage();
  const en = language === 'en';
  const panel = useRef<HTMLDialogElement>(null);
  const history = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<
    { question: string; answer: string }[]
  >([]);
  useEffect(() => {
    const dialog = panel.current;
    dialog?.showModal();
    resetConversation();
    return () => dialog?.close();
  }, []);
  useEffect(() => {
    if (history.current)
      history.current.scrollTop = history.current.scrollHeight;
  }, [messages]);
  const submit = (text: string) => {
    const question = text.trim();
    if (!question) return;
    const answer = getAIResponse(question, language).text;
    setMessages((previous) => [...previous, { question, answer }]);
    setInput('');
  };
  return (
    <dialog
      className="assistant-panel"
      ref={panel}
      aria-labelledby="assistant-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === panel.current) {
          const box = panel.current.getBoundingClientRect();
          if (
            event.clientX < box.left ||
            event.clientX > box.right ||
            event.clientY < box.top ||
            event.clientY > box.bottom
          )
            onClose();
        }
      }}
    >
      <header>
        <h2 id="assistant-title">
          {en ? 'Portfolio assistant' : 'Portfolyo asistanı'}
        </h2>
        <button
          onClick={onClose}
          aria-label={en ? 'Close assistant' : 'Asistanı kapat'}
        >
          ×
        </button>
      </header>
      <div className="conversation" ref={history}>
        <p>
          {en
            ? 'Ask me about Laçin’s projects, experience, or skills.'
            : 'Laçin’in projeleri, deneyimi veya yetenekleri hakkında soru sorabilirsiniz.'}
        </p>
        <div className="suggestions">
          {(en
            ? ['Projects', 'Experience', 'Contact']
            : ['Projeler', 'Deneyim', 'İletişim']
          ).map((s) => (
            <button key={s} onClick={() => submit(s)}>
              {s}
            </button>
          ))}
        </div>
        <div role="log" aria-label={en ? 'Conversation' : 'Sohbet'}>
          {messages.map((m, i) => (
            <div key={i}>
              <p className="question">{m.question}</p>
              <div
                className="answer"
                dangerouslySetInnerHTML={{ __html: formatMessage(m.answer) }}
              />
            </div>
          ))}
        </div>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit(input);
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label={en ? 'Your question' : 'Sorunuz'}
          placeholder={en ? 'Ask a question…' : 'Bir soru sorun…'}
        />
        <button disabled={!input.trim()}>{en ? 'Send' : 'Gönder'}</button>
      </form>
    </dialog>
  );
}
