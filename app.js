const tracks = [
  { id: 1, title: "Warm Evening", artist: "Lina Sol", genre: "Indie Folk", price: 1.49 },
  { id: 2, title: "Golden Light", artist: "Mira Vale", genre: "Acoustic", price: 1.49 },
  { id: 3, title: "Soft Horizon", artist: "Eli North", genre: "Ambient", price: 1.49 },
  { id: 4, title: "Homeward", artist: "Sera Quinn", genre: "Singer-Songwriter", price: 1.49 }
];

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
}

// Render tracks
function renderTracks(list = tracks) {
  const catalog = $("#catalog");
  catalog.innerHTML = list.map(t => `
    <article class="track" data-search="${t.title} ${t.artist} ${t.genre}">
      <div class="cover">${t.title}</div>
      <div class="track-info">
        <h3>${t.title}</h3>
        <span>${t.artist} · ${t.genre}</span>
      </div>
      <div class="actions">
        <button class="preview" data-id="${t.id}">▶ 10s Preview</button>
        <button class="buy" data-id="${t.id}" data-price="${t.price}">Buy $${t.price}</button>
      </div>
      <small style="color:#7a6f60;font-size:12px">Licensed for personal download</small>
    </article>
  `).join("");
}

renderTracks();

// Preview (placeholder – 10 second simulation)
document.addEventListener("click", e => {
  if (e.target.classList.contains("preview")) {
    const id = e.target.dataset.id;
    toast("Playing 10-second preview… (connect real audio later)");
  }
  if (e.target.classList.contains("buy")) {
    toast("Purchase flow will open after login and payment are connected.");
  }
});

// Search
$("#search").addEventListener("input", e => {
  const q = e.target.value.toLowerCase();
  const filtered = tracks.filter(t => 
    `${t.title} ${t.artist} ${t.genre}`.toLowerCase().includes(q)
  );
  renderTracks(filtered);
});

// Auth (Supabase ready)
const SUPABASE_URL = "YOUR_SUPABASE_URL";
const SUPABASE_KEY = "YOUR_SUPABASE_ANON_KEY";

let supabase = null;
let isSignUp = false;

function initAuth() {
  if (!window.supabase) return;
  supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  supabase.auth.getSession().then(({ data }) => {
    updateAuthUI(data.session?.user);
  });

  supabase.auth.onAuthStateChange((_, session) => {
    updateAuthUI(session?.user);
  });
}

function updateAuthUI(user) {
  const btn = $("#auth-open");
  btn.textContent = user ? "Sign out" : "Sign in";
  btn.onclick = user ? signOut : openAuth;
}

function openAuth() {
  $("#auth-modal").classList.remove("hidden");
}
function closeAuth() {
  $("#auth-modal").classList.add("hidden");
}

$("#auth-open").addEventListener("click", openAuth);
$("#auth-close").addEventListener("click", closeAuth);
$("#auth-modal").addEventListener("click", e => {
  if (e.target.id === "auth-modal") closeAuth();
});

$("#toggle-mode").addEventListener("click", () => {
  isSignUp = !isSignUp;
  $("#auth-title").textContent = isSignUp ? "Create account" : "Welcome to Audora";
  $("#auth-sub").textContent = isSignUp ? "Join to buy and download tracks." : "Sign in to buy and download tracks.";
  $("#auth-submit").textContent = isSignUp ? "Create account" : "Sign in";
  $(".switch").innerHTML = isSignUp 
    ? 'Already have an account? <button type="button" id="toggle-mode">Sign in</button>'
    : 'Don\'t have an account? <button type="button" id="toggle-mode">Create account</button>';
});

$("#auth-form").addEventListener("submit", async e => {
  e.preventDefault();
  if (!supabase) {
    toast("Connect your Supabase URL and key in app.js first.");
    return;
  }
  const email = $("#email").value;
  const password = $("#password").value;
  const btn = $("#auth-submit");
  btn.disabled = true;

  try {
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
      $("#auth-msg").textContent = "Check your email to confirm your account.";
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      closeAuth();
      toast("Signed in successfully");
    }
  } catch (err) {
    $("#auth-msg").textContent = err.message;
  } finally {
    btn.disabled = false;
  }
});

async function signOut() {
  await supabase.auth.signOut();
  toast("Signed out");
}

$("#subscribe").addEventListener("click", () => {
  toast("Membership checkout will be connected after payments are set up.");
});

initAuth();
