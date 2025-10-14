<?xml version="1.0" encoding="utf-8"?>
<!-- Wireflow för projekt: React (JSX) frontend + Python Flask backend + Flask-SocketIO + SQLite + autentisering + modell-routing -->
<wireflow project="ModelRouterApp" version="1.0" language="sv">
  <overview>
    <summary>En småskalig webapp där användare kan skriva prompts, välja modell manuellt eller låta en agent routa automatiskt. Respons kan streamas via WebSocket (Flask-SocketIO). REST används för auth, historik och metadata.</summary>
    <users>
      <user type="admin">Full admin-åtkomst (du + kompis)</user>
      <user type="normal">Regelbunden användare (vanlig åtkomst)</user>
    </users>
    <concurrency>2 (initialt)</concurrency>
    <third_party>OpenAI (primärt, kan utökas senare)</third_party>
    <deployment>På sikt: Docker + valfri PaaS (Railway, Render, Heroku)</deployment>
  </overview>

  <stages>
    <stage id="01" name="Miljösetup" order="1">
      <step>Installera Python 3.11+ och Node.js (rekommenderat: Node 18+)</step>
      <step>Skapa repo och monorepo-mappstruktur (frontend/ backend/)</step>
      <step>Initiera virtualenv i backend: <command>python -m venv .venv &amp;&amp; source .venv/bin/activate</command></step>
      <step>Initiera React app med Vite: <command>npm create vite@latest frontend --template react</command></step>
    </stage>

    <stage id="02" name="Mappstruktur" order="2">
      <step>Föreslagen mappstruktur (root):
        <code><![CDATA[
project-root/
├─ frontend/            # React + Vite (JSX)
│  ├─ src/
│  │  ├─ components/
│  │  ├─ pages/
│  │  ├─ services/      # websocket & api-klient
│  │  └─ App.jsx
│  └─ package.json
├─ backend/             # Flask + Flask-SocketIO
│  ├─ app/
│  │  ├─ api/           # REST endpoints (auth, history, models)
│  │  ├─ sockets/       # socket handlers
│  │  ├─ agents/        # routing logic / agent
│  │  ├─ models/        # wrapper mot externa modeller (OpenAI)
│  │  ├─ auth.py
│  │  ├─ db.py
│  │  └─ main.py
│  └─ requirements.txt
└─ README.md
        ]]></code>
      </step>
    </stage>

    <stage id="03" name="Backend - Grundsetup Flask + SocketIO" order="3">
      <step>Skapa requirements.txt: <items>flask, flask-socketio, eventlet, flask-cors, flask_sqlalchemy, passlib, pyjwt, python-dotenv, requests</items></step>
      <step>Exempel: backend/app/main.py
        <code><![CDATA[
from flask import Flask
from flask_socketio import SocketIO
from app.api import register_api

app = Flask(__name__)
app.config.from_pyfile('config.py')
socketio = SocketIO(app, cors_allowed_origins='*', async_mode='eventlet')

register_api(app)

if __name__ == '__main__':
    socketio.run(app, host='0.0.0.0', port=5000)
]]></code>
      </step>
      <step>Socket-hantering i backend/app/sockets/handlers.py (registrera event för connect, disconnect, prompt_stream)</step>
    </stage>

    <stage id="04" name="Auth & DB" order="4">
      <step>Använd SQLite för start: flask_sqlalchemy + enkel User-modell (id, username, hashed_password, role)</step>
      <step>JWT-baserad auth för REST. Socket-auth: skicka token vid anslutning och verifiera i connect-event.</step>
      <step>Skapa initiala användare (admin) via ett script eller migration.</step>
    </stage>

    <stage id="05" name="Agent & modell-routing" order="5">
      <step>Implementera agents/agent.py som tar prompt &amp; metadata och returnerar vilken modell/tool som ska användas.</step>
      <step>Två lägen: manual (användaren väljer i UI) och auto (agent bedömer). Agenten testar enkla heuristiker, fallback till text-model.</step>
      <step>Skapa adapter/wrappers för externa tjänster i models/ (ex: openai_wrapper.py) som hanterar API-nyckel, ostörd retry &amp; streaming.</step>
    </stage>

    <stage id="06" name="Kommunikationsflöde (REST + WebSocket)" order="6">
      <step>REST-endpoints:
        <items>
          <item>POST /api/auth/login - returnerar JWT</item>
          <item>GET /api/history - returnerar prompt-historik (auth)</item>
          <item>POST /api/prompt - valfritt: skicka prompt, backend returnerar task-id och startar stream via socket</item>
        </items>
      </step>
      <step>WebSocket-events:
        <items>
          <item>connect - verifiera token</item>
          <item>start_prompt_stream - payload: {prompt, model_preference (optional), task_id}</item>
          <item>stream_chunk - server skickar chunk (token/partial output)</item>
          <item>stream_end - markerar slutfört resultat</item>
          <item>error - felmeddelande</item>
        </items>
      </step>
    </stage>

    <stage id="07" name="Frontend - React (JSX)" order="7">
      <step>Installera klientpaket: axios, socket.io-client, react-router-dom, tailwind (valfritt)</step>
      <step>Komponenter:
        <items>
          <item>LoginPage - hanterar autentisering</item>
          <item>PromptInput - textfält + dropdown/meny för modelval (manual) + switch för "auto"</item>
          <item>ResultStream - visar inkommande chunks i realtid</item>
          <item>HistoryPage - visar tidigare prompts/outputs</item>
        </items>
      </step>
      <step>Service: services/socket.js - anslut Socket.IO och exponera startPrompt(prompt, modelChoice) &amp; events.</step>
      <step>UI: gör komponenterna responsiva; mobilt-first design.</step>
    </stage>

    <stage id="08" name="Säkerhet & Roller" order="8">
      <step>Roller: admin vs user. Admin kan se all historik, hantera användare och API-nycklar.</step>
      <step>Se till att REST-endpoints kräver JWT och att sockets verifierar token i connect.</step>
      <step>Lagra endast hashed passwords (bcrypt/passlib) och säkerställ `.env` för känsliga nycklar.</step>
    </stage>

    <stage id="09" name="Test & CI" order="9">
      <step>Enhetstester för agent-logik och modell-adapters (pytest).</step>
      <step>Enkel integrationstest: starta backend + frontend i dev och kör ett end-to-end-flöde (login → prompt → stream).</step>
      <step>CI: skapa GitHub Actions som kör linter + tests.</step>
    </stage>

    <stage id="10" name="Deployment (från start till Docker)" order="10">
      <step>Local dev: frontend på port 3000, backend port 5000 (proxy i Vite till backend)</step>
      <step>Skapa Dockerfiles för backend och frontend (valfritt i första iterationen) och docker-compose för lokal körning.</step>
      <step>Deploy: testa med Render eller Railway; senare migrera till produktionssetup med env-hantering och secrets.</step>
    </stage>

    <stage id="11" name="Funktionell wireflow - användarflöden" order="11">
      <flow id="A" name="Prompt - Auto routing">
        <step>1. Användare loggar in (REST)</step>
        <step>2. Användare skriver prompt + sätter mode: AUTO</step>
        <step>3. Client skickar start_prompt_stream via WebSocket (inkl. JWT)</step>
        <step>4. Backend agent analyserar prompt → väljer modell</step>
        <step>5. Modell-adapter startar streaming (token-chunks) tillbaka via socket</step>
        <step>6. Resultatet sparas i historik (DB) och klient visar stream i realtid</step>
      </flow>

      <flow id="B" name="Prompt - Manual selection">
        <step>1. Användare väljer modell i dropdown</step>
        <step>2. Client skickar start_prompt_stream med modelPreference</step>
        <step>3. Backend validerar permission &amp; anropar vald modell adapter</step>
        <step>4. Streaming &amp; sparande som i AUTO</step>
      </flow>
    </stage>

    <stage id="12" name="Exempel på enkel agent-logik" order="12">
      <step>Heuristisk agent i agents/agent.py
        <code><![CDATA[
def choose_model(prompt, explicit_choice=None):
    if explicit_choice:
        return explicit_choice
    p = prompt.lower()
    if any(k in p for k in ['video', 'clip', 'render']):
        return 'video_model'
    if any(k in p for k in ['song', 'music', 'melody']):
        return 'music_model'
    if any(k in p for k in ['code', 'function', 'implement']):
        return 'code_model'
    return 'text_model'
]]></code>
      </step>
    </stage>

    <stage id="13" name="Checklist - första sprint (MVP)" order="13">
      <item>Initiera repo + mappstruktur</item>
      <item>Basic Flask-app med SocketIO och health endpoint</item>
      <item>Basic React-app med login + prompt-input</item>
      <item>Agent heuristik + OpenAI adapter (mock eller riktig nyckel)</item>
      <item>Stream-token demo: visa token-by-token i frontend</item>
      <item>En admin-användare skapad</item>
      <item>SQLite integration och enkel save/load history</item>
    </stage>

    <stage id="14" name="Övriga rekommendationer & tips" order="14">
      <item>Loggning: Sätt upp struktur för logs (python logging + client-side logs)</item>
      <item>Rate limiting: skydda mot massanrop (enklare limiter i backend)</item>
      <item>Kostnadskontroll: använd mock-läge för tidig utveckling för att undvika API-kostnader</item>
      <item>Dokumentation: Auto-generate README från wireflow och inkludera startkommandon</item>
    </stage>

  </stages>

  <notes>
    <note>Jag har använt era val: React (JSX), Flask + Flask-SocketIO, SQLite (initialt), OpenAI som första extern tjänst, Docker planeras till framtiden, responsiv UI och JWT-auth med admin/user roller.</note>
    <note>Vill ni att jag genererar separata kodfiler (ex. fullständig backend/main.py, socket handler, React-komponenter) som ni kan klistra in? Säg till så skapar jag dem.</note>
  </notes>
</wireflow>

