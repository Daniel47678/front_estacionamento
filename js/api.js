const API = 'http://localhost:3000';

async function apiGet(rota) {
  const res = await fetch(API + rota);
  return res.json();
}

async function apiPost(rota, corpo) {
  const res = await fetch(API + rota, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(corpo)
  });
  return { ok: res.ok, data: await res.json() };
}