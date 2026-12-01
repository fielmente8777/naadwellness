"use client";
import { useRef, useState } from "react";

const NEWSLETTER_API = "https://gian-1eve.onrender.com/newsletter/subscribe";
const REQUEST_TIMEOUT_MS = 20000;

type Status = { type: "success" | "error"; text: string } | null;

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  // Synchronous lock so a double click / Enter can't subscribe twice.
  const lockRef = useRef(false);

  const handleNewsletter = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (lockRef.current) return;

    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    lockRef.current = true;
    setIsSubmitting(true);
    setStatus(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch(NEWSLETTER_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ site: window.location.hostname, email: value }),
      });
      const body = await res.json().catch(() => null);

      if (body?.success) {
        setStatus({ type: "success", text: "Thank you for subscribing!" });
        setEmail("");
      } else {
        setStatus({
          type: "error",
          text:
            body?.error?.message || "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      console.error("Newsletter error:", error);
      setStatus({
        type: "error",
        text: "Something went wrong. Please try again.",
      });
    } finally {
      clearTimeout(timeoutId);
      lockRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleNewsletter}>
      <div className="flex border-b border-white/50">
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status) setStatus(null);
          }}
          className="w-full px-1 py-2 outline-none focus-outline-none bg-transparent placeholder:text-white/70 text-white"
          placeholder="Enter email here*"
          aria-label="Email address"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="cursor-pointer aspect-4/6 flex items-center justify-end disabled:opacity-60"
        >
          <span className="sr-only">Subscribe</span>
          {isSubmitting ? (
            <span className="block w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <RightArrow />
          )}
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={`text-sm mt-2 min-h-5 ${
          status?.type === "error" ? "text-red-200" : "text-white"
        }`}
      >
        {status?.text}
      </p>
    </form>
  );
};

export default NewsLetter;

export const RightArrow = () => {
  return (
    <svg
      width={14}
      height={13}
      viewBox="0 0 14 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.58105 0.856934L6.23145 0.206543C6.50684 -0.0688476 6.95215 -0.0688476 7.22461 0.206543L12.9199 5.89893C13.1953 6.17432 13.1953 6.61963 12.9199 6.89209L7.22461 12.5874C6.94922 12.8628 6.50391 12.8628 6.23145 12.5874L5.58105 11.937C5.30273 11.6587 5.30859 11.2046 5.59277 10.9321L9.12305 7.56885H0.703125C0.313477 7.56885 0 7.25537 0 6.86572V5.92822C0 5.53857 0.313477 5.2251 0.703125 5.2251H9.12305L5.59277 1.86182C5.30566 1.58936 5.2998 1.13525 5.58105 0.856934Z"
        fill="white"
      />
    </svg>
  );
};
