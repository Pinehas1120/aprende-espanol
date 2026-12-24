import { ExternalLink } from "../../components/ExternalLink.jsx";
import { createClaudeChatUrl } from "../../services/claude.js";

/** Tombol penjelasan AI. `requests`: [{ label, prompt }] dari tutorRequests.js */
export function AiActions({ requests }) {
  return (
    <div className="ai-actions">
      <div className="button-row">
        {requests.map(({ label, prompt }) => (
          <ExternalLink key={label} className="ai-link" href={createClaudeChatUrl(prompt)}>
            ✨ {label} ↗
          </ExternalLink>
        ))}
        <span className="ai-hint">Membuka Claude di tab baru. Tekan kirim di sana.</span>
      </div>
    </div>
  );
}
