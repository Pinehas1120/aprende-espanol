import { ExternalLink } from "../../components/ExternalLink.jsx";
import { Icon } from "../../components/Icon.jsx";
import { createClaudeChatUrl } from "../../services/claude.js";

/** Tombol penjelasan AI. `requests`: [{ label, prompt }] dari tutorRequests.js */
export function AiActions({ requests }) {
  return (
    <div className="ai-actions">
      {requests.map(({ label, prompt }) => (
        <ExternalLink key={label} className="ai-link" href={createClaudeChatUrl(prompt)}>
          <Icon name="sparkle" />
          <span>{label}</span>
          <Icon name="external" />
        </ExternalLink>
      ))}
      <p className="hint">Membuka Claude di tab baru. Tekan kirim di sana.</p>
    </div>
  );
}
