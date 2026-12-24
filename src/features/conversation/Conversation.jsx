import { useState } from "react";
import { ExternalLink } from "../../components/ExternalLink.jsx";
import { createClaudeChatUrl } from "../../services/claude.js";
import { createConversationPrompt, createTopicScenario } from "./conversationPrompt.js";
import { SCENARIOS } from "./scenarios.js";

export function Conversation({ topicId }) {
  // Kosakatanya diacak sekali saja per kunjungan, bukan setiap render
  const [scenarios] = useState(() => [createTopicScenario(topicId), ...SCENARIOS]);

  return (
    <section className="conversation">
      <h2>Pilih situasi percakapan</h2>
      {scenarios.map(({ title, description, role }) => (
        <ExternalLink key={title} className="option" href={createClaudeChatUrl(createConversationPrompt(role))}>
          {title} ↗<small>{description}</small>
        </ExternalLink>
      ))}
      <div className="footnote">Percakapan dibuka di Claude, di tab baru. Tekan kirim di sana.</div>
    </section>
  );
}
