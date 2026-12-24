import { useState } from "react";
import { ExternalLink } from "../../components/ExternalLink.jsx";
import { Icon } from "../../components/Icon.jsx";
import { createClaudeChatUrl } from "../../services/claude.js";
import { createConversationPrompt, createTopicScenario } from "./conversationPrompt.js";
import { SCENARIOS } from "./scenarios.js";

export function Conversation({ topicId }) {
  // Kosakatanya diacak sekali saja per kunjungan, bukan setiap render
  const [scenarios] = useState(() => [createTopicScenario(topicId), ...SCENARIOS]);

  return (
    <section className="conversation">
      <h2>Pilih situasi percakapan</h2>
      <div className="scenario-grid">
        {scenarios.map(({ title, description, role }) => (
          <ExternalLink key={title} className="scenario" href={createClaudeChatUrl(createConversationPrompt(role))}>
            <span className="scenario-title">
              {title} <Icon name="external" />
            </span>
            <small>{description}</small>
          </ExternalLink>
        ))}
      </div>
      <p className="hint">Percakapan dibuka di Claude, di tab baru. Tekan kirim di sana.</p>
    </section>
  );
}
