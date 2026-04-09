# Minimales Next.js Test-Frontend

Ein simples Frontend mit Next.js (App Router) + TypeScript.

## Setup

1. Dependencies installieren:

```bash
npm install
```

2. Environment anlegen:

```bash
cp .env.example .env.local
```

3. Entwicklung starten:

```bash
npm run dev
```

Die App läuft auf [http://localhost:3000](http://localhost:3000).

## Backend-Anbindung

Die Backend-URL wird über folgende Variable gesteuert:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Beim Klick auf **Senden** wird ein `POST` Request an `${NEXT_PUBLIC_API_URL}/api/test` geschickt mit folgendem Body:

```json
{ "message": "<eingabe>" }
```

Die UI zeigt anschließend `response.reply` an.
