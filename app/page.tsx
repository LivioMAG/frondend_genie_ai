"use client";

import { FormEvent, useMemo, useState } from "react";

type BackendResponse = {
  reply?: string;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export default function HomePage() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const endpoint = useMemo(() => `${API_BASE_URL}/api/test`, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsLoading(true);
    setError("");
    setReply("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error(`Backend Fehler: ${response.status}`);
      }

      const data = (await response.json()) as BackendResponse;
      setReply(data.reply ?? "Keine Antwort im Feld \"reply\" erhalten.");
    } catch {
      setError("Backend nicht erreichbar oder Antwort ungültig.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="container">
      <section className="card">
        <h1>Backend Test-Flow</h1>
        <form onSubmit={handleSubmit} className="form">
          <label htmlFor="message">Nachricht</label>
          <input
            id="message"
            type="text"
            placeholder="Text eingeben..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
            disabled={isLoading}
          />
          <button type="submit" disabled={isLoading || message.trim().length === 0}>
            {isLoading ? "Senden..." : "Senden"}
          </button>
        </form>

        <div className="result">
          <h2>Backend-Antwort</h2>
          {isLoading && <p>Lädt...</p>}
          {!isLoading && error && <p className="error">{error}</p>}
          {!isLoading && !error && reply && <p>{reply}</p>}
          {!isLoading && !error && !reply && <p>Noch keine Antwort.</p>}
        </div>
      </section>
    </main>
  );
}
