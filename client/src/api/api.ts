const SERVER = "http://localhost:4000";

export async function login(username) {
  const res = await fetch(`${SERVER}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username })
  });
  return res.json();
}

export async function fetchGames() {
  const res = await fetch(`${SERVER}/games`);
  return res.json();
}
