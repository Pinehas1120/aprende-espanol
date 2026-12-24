// Situs ini publik dan statis, jadi tidak boleh menyimpan kunci API.
// Karena itu AI dibuka di claude.ai dengan akun pengguna sendiri, lewat prompt yang sudah terisi.
const CLAUDE_NEW_CHAT_URL = "https://claude.ai/new";

export const createClaudeChatUrl = (prompt) => `${CLAUDE_NEW_CHAT_URL}?q=${encodeURIComponent(prompt)}`;
