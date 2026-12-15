/* SPOKO — klientská vrstva Supabase.
 * Vyžaduje supabase-js načtený před tímto souborem.
 * Veškerá oprávnění a validace musí zůstat v RLS / databázových funkcích.
 */
(function () {
  const config = window.SPOKO_SUPABASE_CONFIG;
  if (!config || !window.supabase?.createClient) {
    console.error("SPOKO: Supabase konfigurace nebo knihovna není dostupná.");
    return;
  }

  const client = window.supabase.createClient(config.url, config.publishableKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });

  async function requireSession() {
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    return data.session;
  }

  async function startGuestSession(captchaToken) {
    const session = await requireSession();
    if (session) {
      const { data, error } = await client.auth.getUser();
      if (error) throw error;
      if (data.user && data.user.is_anonymous) return data;
      throw new Error("V prohlížeči už je přihlášený registrovaný účet. Nejprve se odhlas.");
    }

    if (!captchaToken) throw new Error("Nejdřív dokonči bezpečnostní ověření CAPTCHA.");
    const { data, error } = await client.auth.signInAnonymously({ options: { captchaToken } });
    if (error) throw error;
    return data;
  }

  async function signIn(email, password) {
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    const { error } = await client.auth.signOut();
    if (error) throw error;
  }

  async function createRoom(gameSlug, displayName, options = {}) {
    const { data, error } = await client.rpc("create_game_room", {
      p_game_slug: gameSlug,
      p_display_name: displayName || null,
      p_max_players: options.maxPlayers || 6,
      p_ttl_minutes: options.ttlMinutes || 120
    });
    if (error) throw error;
    return data?.[0] || null;
  }

  async function joinRoom(joinCode, displayName) {
    const { data, error } = await client.rpc("join_game_room", {
      p_join_code: joinCode,
      p_display_name: displayName || null
    });
    if (error) throw error;
    return data?.[0] || null;
  }

  async function leaveRoom(roomId) {
    const { error } = await client.rpc("leave_game_room", {
      p_room_id: roomId,
      p_guest_token: null
    });
    if (error) throw error;
  }

  function roomChannel(roomId) {
    return client.channel("room:" + roomId, {
      config: { private: true, broadcast: { self: true }, presence: { key: "player" } }
    });
  }

  window.SPOKO = Object.assign(window.SPOKO || {}, {
    supabase: client,
    auth: { requireSession, startGuestSession, signIn, signOut },
    rooms: { create: createRoom, join: joinRoom, leave: leaveRoom, channel: roomChannel }
  });
})();
