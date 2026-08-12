import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import QRCode from 'qrcode';
import { ref, set, update, onValue, get, remove, serverTimestamp } from 'firebase/database';
import { db, isFirebaseConfigured } from './firebase.js';
import { QUIZ, heroProfiles } from './quizData.js';
import './styles.css';

const LS_KEY = 'digilex-demo-db';
const BASE = 1000;
const STREAK_BONUS = 50;

function now() { return Date.now(); }
function code() { return String(Math.floor(100000 + Math.random() * 900000)); }
function safeId() { return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2); }
function joinUrl(sessionCode) { return `${location.origin}${location.pathname}?join=${sessionCode}`; }
function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
function avg(arr) { return arr.length ? arr.reduce((a,b)=>a+b,0)/arr.length : 999999; }
function sortedArray(obj) { return Object.entries(obj || {}).map(([id, v]) => ({ id, ...v })); }

function demoDb() {
  const getAll = () => JSON.parse(localStorage.getItem(LS_KEY) || '{}');
  const setAll = (v) => { localStorage.setItem(LS_KEY, JSON.stringify(v)); window.dispatchEvent(new Event('storage')); };
  const pathGet = (root, path) => path.split('/').filter(Boolean).reduce((acc, k) => acc?.[k], root);
  const pathSet = (root, path, value) => {
    const parts = path.split('/').filter(Boolean); let cur = root;
    parts.slice(0,-1).forEach(p => cur[p] = cur[p] || {}, cur = cur[p]);
    cur[parts.at(-1)] = value; return root;
  };
  const pathUpdate = (root, path, patch) => {
    const existing = pathGet(root,path) || {}; return pathSet(root,path,{...existing,...patch});
  };
  return {
    read: async (p) => pathGet(getAll(), p),
    write: async (p, v) => setAll(pathSet(getAll(), p, v)),
    patch: async (p, v) => setAll(pathUpdate(getAll(), p, v)),
    del: async (p) => { const all = getAll(); pathSet(all, p, null); setAll(all); },
    subscribe: (p, cb) => { const f = () => cb(pathGet(getAll(), p)); f(); window.addEventListener('storage', f); return () => window.removeEventListener('storage', f); }
  };
}
const local = demoDb();

const api = isFirebaseConfigured ? {
  read: async (p) => (await get(ref(db, p))).val(),
  write: async (p,v) => set(ref(db,p), v),
  patch: async (p,v) => update(ref(db,p), v),
  del: async (p) => remove(ref(db,p)),
  subscribe: (p, cb) => onValue(ref(db,p), snap => cb(snap.val()))
} : local;

function avatarSvg(i, size=54) {
  const colors = ['#e7bc61','#61dafb','#9ad7c8','#b9a7ff','#d6d6d6','#f6c3a5'];
  const c = colors[i % colors.length];
  return <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
    <defs><linearGradient id={`g${i}`} x1="0" x2="1"><stop stopColor={c}/><stop offset="1" stopColor="#ffffff" stopOpacity=".85"/></linearGradient></defs>
    <circle cx="32" cy="30" r="27" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.3)"/>
    <path d="M20 49c2-11 22-11 24 0" fill={`url(#g${i})`} opacity=".9"/>
    <circle cx="32" cy="25" r="10" fill={`url(#g${i})`}/>
    <path d={i%3===0 ? "M22 18c6-8 14-8 20 0" : i%3===1 ? "M18 32c4-3 8-4 14-4s10 1 14 4" : "M24 16l8-7 8 7"} fill="none" stroke="#e7bc61" strokeWidth="3" strokeLinecap="round"/>
    <path d="M16 53h32" stroke="rgba(255,255,255,.45)" strokeWidth="2" strokeLinecap="round"/>
  </svg>;
}
function HeroIcon({ label }) { return <div className="card" style={{display:'flex',gap:14,alignItems:'center'}}><div className="lobby-avatar" style={{width:70,height:70}}>{avatarSvg(4,48)}</div><div><div className="badge">Icon-Flair</div><p className="small" style={{margin: '8px 0 0'}}>{label}</p></div></div>; }
function Section({ children }) { return <div className="app"><div className="hero">{children}</div></div>; }

function scoreAnswer(q, selected, elapsedMs) {
  const correctSet = new Set(q.correct);
  const selectedSet = new Set(selected);
  const hasWrong = selected.some(x => !correctSet.has(x));
  const correctSelected = selected.filter(x => correctSet.has(x)).length;
  const full = correctSelected === q.correct.length && selected.length === q.correct.length;
  let points = 0;
  if (full) {
    const ratio = clamp(elapsedMs / (q.seconds * 1000), 0, 1);
    points = Math.round(BASE * (1 - ratio * 0.45));
  } else if (q.type === 'multi' && correctSelected > 0 && !hasWrong) {
    points = Math.round((BASE / q.correct.length) * correctSelected * 0.75);
  }
  return { full, partial: !full && points > 0, points };
}

function App() {
  const params = new URLSearchParams(location.search);
  const [mode, setMode] = useState(params.get('join') ? 'join' : 'home');
  const [sessionCode, setSessionCode] = useState(params.get('join') || '');
  const [session, setSession] = useState(null);
  const [playerId, setPlayerId] = useState(localStorage.getItem('digilex-player-id') || safeId());
  useEffect(()=>localStorage.setItem('digilex-player-id', playerId),[playerId]);
  useEffect(()=>{ if(!sessionCode) return; return api.subscribe(`sessions/${sessionCode}`, setSession); },[sessionCode]);

  return <>
    {!isFirebaseConfigured && <div className="notice" style={{borderRadius:0}}>Demo-Modus aktiv: Für echtes Multiplayer-Spiel Firebase-Konfiguration in <b>src/firebase.js</b> eintragen.</div>}
    {mode === 'home' && <Home onHost={()=>setMode('host-login')} onJoin={()=>setMode('join')} />}
    {mode === 'host-login' && <HostLogin setMode={setMode} setSessionCode={setSessionCode} />}
    {mode === 'join' && <Join sessionCode={sessionCode} setSessionCode={setSessionCode} playerId={playerId} setMode={setMode} />}
    {mode === 'host' && <Host sessionCode={sessionCode} session={session} />}
    {mode === 'player' && <Player sessionCode={sessionCode} session={session} playerId={playerId} />}
  </>;
}

function Home({ onHost, onJoin }) {
  return <Section><div className="badge">Townhall-Quiz</div><h1>{QUIZ.title}</h1><p>Fachlich-neutral, mit Verwaltungsflair und dezentem Projekt-Olymp-Vibe. Bereit für 7 Fragen, bis zu 30 Teilnehmende und ein Finale mit Olymp-Aufstieg.</p><div className="grid two"><div className="card"><h3>Host starten</h3><p>Session erstellen, Lobby anzeigen, Quiz steuern und Ergebnisse exportieren.</p><button onClick={onHost}>Host-Modus öffnen</button></div><div className="card"><h3>Teilnehmen</h3><p>Mit Session-Code oder QR-Code beitreten, Namen eingeben und Avatar wählen.</p><button onClick={onJoin}>Teilnehmeransicht öffnen</button></div></div><div className="footer">Kein Sound. Keine öffentliche Rangliste ausser Top 3.</div></Section>;
}

function HostLogin({ setMode, setSessionCode }) {
  const [pw,setPw]=useState(''); const [err,setErr]=useState('');
  async function create() {
    if (pw !== QUIZ.hostPassword) return setErr('Admin-Code nicht korrekt. Standard in src/quizData.js ändern.');
    const c = code();
    await api.write(`sessions/${c}`, { code:c, status:'lobby', current:0, createdAt:now(), locked:false, timerExtra:0, startedAt:null, paused:false, players:{}, answers:{}, skipped:{}, ended:false });
    setSessionCode(c); setMode('host');
  }
  return <Section><h2>Host-Zugang</h2><p>Admin-Code eingeben. Standard: <b>olymp2027</b>. Bitte vor produktivem Einsatz ändern.</p><input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Admin-Code"/><div className="actions"><button onClick={create}>Neue Session erstellen</button></div>{err && <p style={{color:'var(--red)'}}>{err}</p>}</Section>;
}

function Join({ sessionCode, setSessionCode, playerId, setMode }) {
  const [name,setName]=useState(''); const [avatar,setAvatar]=useState(null); const [session,setSession]=useState(null); const [err,setErr]=useState('');
  useEffect(()=>{ if(!sessionCode) return; return api.subscribe(`sessions/${sessionCode}`, setSession); },[sessionCode]);
  const taken = new Set(sortedArray(session?.players).filter(p=>p.id!==playerId).map(p=>p.avatar));
  async function enter() {
    setErr('');
    if (!sessionCode) return setErr('Bitte Session-Code eingeben.');
    const s = await api.read(`sessions/${sessionCode}`);
    if (!s) return setErr('Session nicht gefunden.');
    const existing = s.players?.[playerId];
    if (s.status !== 'lobby' && !existing) return setErr('Das Quiz läuft bereits. Neuer Beitritt ist nicht mehr möglich.');
    const cleanName = name.trim();
    if (!cleanName || cleanName.length > 20) return setErr('Bitte eindeutigen Namen mit maximal 20 Zeichen eingeben.');
    if (avatar === null && !existing) return setErr('Bitte einen freien Avatar wählen.');
    const duplicate = sortedArray(s.players).some(p => p.id !== playerId && p.name.toLowerCase() === cleanName.toLowerCase());
    if (duplicate) return setErr('Dieser Name ist bereits vergeben.');
    if (avatar !== null && sortedArray(s.players).some(p => p.id !== playerId && p.avatar === avatar)) return setErr('Dieser Avatar ist bereits vergeben.');
    await api.patch(`sessions/${sessionCode}/players/${playerId}`, { name: cleanName, avatar: avatar ?? existing.avatar, ready: false, joinedAt: now(), connected: true, score: existing?.score || 0, streak: existing?.streak || 0, maxStreak: existing?.maxStreak || 0, fullCorrect: existing?.fullCorrect || 0, partialCorrect: existing?.partialCorrect || 0, wrong: existing?.wrong || 0, times: existing?.times || [] });
    setMode('player');
  }
  return <Section><h2>Teilnehmen</h2><div className="grid two"><div><label>Session-Code</label><input value={sessionCode} onChange={e=>setSessionCode(e.target.value.replace(/\D/g,'').slice(0,6))} placeholder="6-stelliger Code"/><label>Name</label><input value={name} onChange={e=>setName(e.target.value.slice(0,20))} placeholder="Ihr Name"/><div className="actions"><button onClick={enter}>Beitreten</button></div>{err && <p style={{color:'var(--red)'}}>{err}</p>}</div><div><h3>Avatar wählen</h3><div className="avatar-grid">{Array.from({length:30},(_,i)=><div key={i} className={`avatar ${avatar===i?'selected':''} ${taken.has(i)?'taken':''}`} onClick={()=>setAvatar(i)}>{avatarSvg(i)}</div>)}</div></div></div></Section>;
}

function Host({ sessionCode, session }) {
  const [qr,setQr]=useState('');
  useEffect(()=>{QRCode.toDataURL(joinUrl(sessionCode)).then(setQr)},[sessionCode]);
  const players = sortedArray(session?.players);
  const q = QUIZ.questions[session?.current || 0];
  const answers = session?.answers?.[q?.id] || {};
  const answeredCount = Object.keys(answers).length;
  const isRunning = session?.status === 'question';
  const ended = session?.status === 'ended';

  async function startQuiz() { await api.patch(`sessions/${sessionCode}`, { status:'countdown', locked:true, current:0, startedAt: now() }); setTimeout(()=>openQuestion(0), 3000); }
  async function openQuestion(index) { const nq = QUIZ.questions[index]; await api.patch(`sessions/${sessionCode}`, { status:'question', current:index, startedAt: now(), paused:false, timerExtra:0 }); await api.write(`sessions/${sessionCode}/answers/${nq.id}`, {}); }
  async function closeQuestion() { await api.patch(`sessions/${sessionCode}`, { status:'reveal', closedAt: now() }); }
  async function next() { const ni = (session.current || 0) + 1; if (ni >= QUIZ.questions.length) return finish(); await openQuestion(ni); }
  async function prev() { const pi = Math.max(0, (session.current || 0) - 1); await openQuestion(pi); }
  async function skip() { await api.patch(`sessions/${sessionCode}/skipped`, { [q.id]: true }); await next(); }
  async function finish() { await api.patch(`sessions/${sessionCode}`, { status:'ended', ended:true, endedAt: now() }); }
  async function reset() { await api.del(`sessions/${sessionCode}`); location.href = location.pathname; }
  async function extend() { await api.patch(`sessions/${sessionCode}`, { timerExtra: (session.timerExtra||0)+15 }); }
  async function pause() { await api.patch(`sessions/${sessionCode}`, { paused: !session.paused }); }

  useEffect(()=>{
    if (!isRunning || !q || session.paused) return;
    const int=setInterval(async()=>{
      const elapsed=(now()-session.startedAt)/1000;
      if (answeredCount >= players.length && players.length>0) await closeQuestion();
      else if (elapsed >= (q.seconds + (session.timerExtra||0))) await closeQuestion();
    },500);
    return()=>clearInterval(int);
  },[isRunning,q?.id,answeredCount,players.length,session?.timerExtra,session?.paused,session?.startedAt]);

  function exportCsv() {
    const rows = finalRows(session).map(r => ({ Name:r.name, Avatar:r.avatar, Punkte:r.score, VollstaendigRichtig:r.fullCorrect, TeilweiseRichtig:r.partialCorrect, Falsch:r.wrong, DurchschnittszeitSek:r.avgTime.toFixed(2), MaxSerie:r.maxStreak, Titel:r.finalTitle }));
    const csv = [Object.keys(rows[0]||{Name:'',Punkte:''}).join(';'), ...rows.map(r=>Object.values(r).map(v=>`"${String(v).replaceAll('"','""')}"`).join(';'))].join('\n');
    const blob = new Blob([csv], {type:'text/csv;charset=utf-8'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`digilex-ergebnisse-${sessionCode}.csv`; a.click();
  }

  if (!session) return <Section><p>Lade Session...</p></Section>;
  if (ended) return <FinalHost session={session} reset={reset} exportCsv={exportCsv}/>;
  return <Section><div className="badge">Host</div><h2>Session <span className="session-code">{sessionCode}</span></h2><div className="grid two"><div className="card"><h3>Beitritt</h3>{qr && <img src={qr} alt="QR-Code" width="160" height="160" style={{background:'#fff',padding:8,borderRadius:12}}/>}<p className="small">Nach Spielstart nur Wiederverbindung möglich.</p></div><div className="card"><h3>Lobby</h3><p>{players.length}/{QUIZ.maxPlayers} Teilnehmende</p><p>Bereit: {players.filter(p=>p.ready).length}/{players.length}</p>{session.status==='lobby' && <button onClick={startQuiz}>Quiz starten</button>}</div></div>{session.status==='countdown' && <div className="card"><h2>3, 2, 1</h2><p>{QUIZ.startText}</p></div>}{q && session.status!=='lobby' && <div className="card question"><HeroIcon label={q.icon}/><h2>{q.text}</h2>{q.statement && <p>{q.statement}</p>}<p>Geantwortet: {answeredCount}/{players.length}</p>{isRunning && <p>Restzeit Host: {Math.max(0, Math.ceil(q.seconds+(session.timerExtra||0)-(now()-session.startedAt)/1000))} Sekunden</p>}<div className="actions"><button className="secondary" onClick={pause}>{session.paused?'Weiter':'Pausieren'}</button><button className="secondary" onClick={extend}>+15 Sekunden</button><button className="secondary" onClick={prev}>Zurück</button><button className="secondary" onClick={skip}>Überspringen</button>{session.status==='reveal' && <button onClick={next}>Nächste Frage</button>}</div>{session.status==='reveal' && <Reveal session={session} q={q} players={players} answers={answers}/>}</div>}<div className="card"><h3>Teilnehmende</h3><table className="table"><tbody>{players.map(p=><tr key={p.id}><td>{avatarSvg(p.avatar,34)}</td><td>{p.name}</td><td>{p.ready?'Bereit':'wartet'}</td></tr>)}</tbody></table></div></Section>;
}

function Reveal({ session, q, players, answers }) {
  const correctNames = q.correct.map(i => q.options[i]).join(', ');
  const results = players.map(p => ({...p, ans: answers[p.id]})).filter(p=>p.ans?.full).sort((a,b)=>a.ans.elapsedMs-b.ans.elapsedMs).slice(0,3);
  const right = players.filter(p=>answers[p.id]?.full).length;
  const wrong = players.length - right;
  return <div className="grid two"><div className="card"><h3>Auflösung</h3><p><b>Richtig:</b> {correctNames}</p>{q.explanation && <p>{q.explanation}</p>}<p>Richtig: {right} | Falsch/teilweise/nicht geantwortet: {wrong}</p></div><div className="card"><h3>Top 3 schnellste richtige Antworten</h3>{results.length===0 ? <p>Keine vollständig richtige Antwort.</p> : results.map((p,i)=><p key={p.id}><b>{i+1}. {p.name}</b> - {(p.ans.elapsedMs/1000).toFixed(2)} Sek.</p>)}</div></div>;
}

function Player({ sessionCode, session, playerId }) {
  const player = session?.players?.[playerId];
  const q = QUIZ.questions[session?.current || 0];
  const [selected,setSelected]=useState([]); const [submitted,setSubmitted]=useState(false);
  useEffect(()=>{setSelected([]); setSubmitted(false);},[q?.id, session?.status]);
  if (!session || !player) return <Section><p>Verbindung wird hergestellt...</p></Section>;
  async function ready() { await api.patch(`sessions/${sessionCode}/players/${playerId}`, { ready: !player.ready }); }
  async function submit() {
    if (submitted || session.status !== 'question') return;
    const elapsedMs = now() - session.startedAt;
    const res = scoreAnswer(q, selected, elapsedMs);
    const newStreak = res.full ? (player.streak || 0)+1 : 0;
    const bonus = res.full && newStreak >= 2 ? STREAK_BONUS : 0;
    const patch = {
      score: (player.score || 0) + res.points + bonus,
      streak: newStreak,
      maxStreak: Math.max(player.maxStreak || 0, newStreak),
      fullCorrect: (player.fullCorrect || 0) + (res.full ? 1 : 0),
      partialCorrect: (player.partialCorrect || 0) + (res.partial ? 1 : 0),
      wrong: (player.wrong || 0) + (!res.full && !res.partial ? 1 : 0),
      times: [...(player.times || []), elapsedMs]
    };
    await api.write(`sessions/${sessionCode}/answers/${q.id}/${playerId}`, { selected, elapsedMs, ...res, bonus });
    await api.patch(`sessions/${sessionCode}/players/${playerId}`, patch);
    setSubmitted(true);
  }
  function toggle(i) { if (submitted) return; if (q.type === 'multi') setSelected(s => s.includes(i) ? s.filter(x=>x!==i) : [...s,i]); else setSelected([i]); }
  const ans = session.answers?.[q?.id]?.[playerId];
  if (session.status === 'lobby') return <Section><div className="grid two"><div><h2>Ihre digitale Odyssee beginnt gleich.</h2><p>Der Projekt-Olymp ruft. Bitte klicken Sie auf Bereit, sobald Name und Avatar passen.</p><button onClick={ready}>{player.ready ? 'Nicht mehr bereit' : 'Bereit'}</button></div><div className="lobby-avatar">{avatarSvg(player.avatar,90)}</div></div></Section>;
  if (session.status === 'countdown') return <Section><h1>3, 2, 1</h1><p>{QUIZ.startText}</p><div className="lobby-avatar">{avatarSvg(player.avatar,90)}</div></Section>;
  if (session.status === 'ended') return <FinalPlayer session={session} playerId={playerId}/>;
  return <Section><div className="badge">{q.icon}</div><h2>{q.text}</h2>{q.hint && <p className="notice">{q.hint}</p>}{q.statement && <p>{q.statement}</p>}<div className="options">{q.options.map((o,i)=><button key={i} className={`option ${selected.includes(i)?'selected':''} ${session.status==='reveal' && q.correct.includes(i)?'correct':''} ${session.status==='reveal' && ans?.selected?.includes(i) && !q.correct.includes(i)?'wrong':''}`} onClick={()=>toggle(i)} disabled={submitted || session.status!=='question'}><span>{o}</span>{selected.includes(i) && <span>✓</span>}</button>)}</div>{session.status==='question' && <button disabled={selected.length===0 || submitted} onClick={submit}>{submitted?'Antwort gesendet':'Antwort absenden'}</button>}{session.status==='reveal' && <div className="card"><h3>{ans?.full ? 'Richtig!' : ans?.partial ? 'Teilweise richtig.' : 'Nicht richtig.'}</h3><p>Punkte: {ans ? ans.points + (ans.bonus||0) : 0}</p><p>Ihre Antwortzeit: {ans ? (ans.elapsedMs/1000).toFixed(2)+' Sekunden' : 'keine Antwort'}</p><p>Punktestand: {player.score}</p><p>Richtige Serie: {player.streak || 0}</p></div>}</Section>;
}

function finalRows(session) {
  const rows = sortedArray(session.players).map(p => ({...p, avgTime: avg(p.times || []) / 1000}));
  rows.sort((a,b)=> b.score-a.score || a.avgTime-b.avgTime);
  return rows.map((r,i)=> ({...r, rank:i+1, finalTitle: i<3 ? QUIZ.podium[i].title : assignProfile(r, rows, session).title, profile: i<3 ? null : assignProfile(r, rows, session)}));
}
function assignProfile(p, rows, session) {
  const qs = QUIZ.questions;
  const fullRate = (p.fullCorrect||0) / qs.length;
  const avgMs = avg(p.times || []);
  const medAvg = avg(rows.map(r=>avg(r.times||[])).filter(Boolean));
  if (fullRate >= .7) return heroProfiles[0];
  if (avgMs < medAvg * .75 && (p.wrong||0) > 0) return heroProfiles[1];
  if (avgMs > medAvg * 1.2 && fullRate >= .5) return heroProfiles[2];
  if ((p.maxStreak||0) >= 3) return heroProfiles[4];
  if ((p.partialCorrect||0) >= 1) return heroProfiles[5];
  if ((p.fullCorrect||0) >= 2) return heroProfiles[7];
  if ((p.times||[]).length >= qs.length) return heroProfiles[11];
  if (avgMs < medAvg * .9) return heroProfiles[12];
  if (fullRate >= .55) return heroProfiles[13];
  if ((p.score||0) < 1800) return heroProfiles[14];
  return heroProfiles[9];
}
function FinalHost({ session, reset, exportCsv }) {
  const rows = finalRows(session); const top = rows.slice(0,3);
  return <Section><h1>Der Projekt-Olymp ist erreicht</h1><p>Öffentlich sichtbar sind nur die Top 3.</p><div className="grid three">{top.map((p,i)=><div key={p.id} className="card finalTop"><div className="badge">Platz {i+1}</div><h2>{QUIZ.podium[i].title}</h2><p>{QUIZ.podium[i].text}</p><p><b>{p.name}</b> - {p.score} Punkte</p></div>)}</div><div className="actions"><button onClick={exportCsv}>CSV exportieren</button><button className="danger" onClick={reset}>Session zurücksetzen</button></div></Section>;
}
function FinalPlayer({ session, playerId }) {
  const rows = finalRows(session); const me = rows.find(r=>r.id===playerId); const podium = me.rank <= 3 ? QUIZ.podium[me.rank-1] : null;
  return <Section>{podium ? <><div className="badge">Aufstieg in den Projekt-Olymp</div><h1>{podium.title}</h1><p>{podium.text}</p><p>{me.score} Punkte</p></> : <><div className="badge">Ihr Held:innenprofil</div><h1>{me.profile.title}</h1><HeroIcon label={me.profile.icon}/><p>{me.profile.text}</p><p>{me.score} Punkte</p></>}<p className="small">Die anderen Platzierungen werden nicht öffentlich angezeigt.</p></Section>;
}

createRoot(document.getElementById('root')).render(<App />);
