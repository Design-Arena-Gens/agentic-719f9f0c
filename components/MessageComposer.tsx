"use client";

import { useMemo, useState } from "react";
import { leads } from "@/data/leads";
import { craftMessage, mapChannelLabel, TonePreset } from "@/lib/strategies";
import styles from "./MessageComposer.module.css";

const tones: TonePreset[] = ["consultative", "friendly", "aggressive"];

export function MessageComposer() {
  const [leadId, setLeadId] = useState(leads[0]?.id ?? "");
  const [tone, setTone] = useState<TonePreset>("consultative");

  const lead = useMemo(() => leads.find((item) => item.id === leadId) ?? leads[0], [leadId]);

  const recommendation = useMemo(() => {
    if (!lead) return null;
    return craftMessage(lead, lead.channel, tone);
  }, [lead, tone]);

  if (!lead || !recommendation) {
    return null;
  }

  return (
    <section className="card">
      <div className="section-title">
        <div>
          <div className="badge">AI Copy Studio</div>
          <h3>Conversation blueprint</h3>
        </div>
        <small>Personalized scripts auto-tuned per buyer, channel & tone.</small>
      </div>

      <div className={styles.controlRow}>
        <label className={styles.field}>
          <span>Lead</span>
          <select value={leadId} onChange={(event) => setLeadId(event.target.value)}>
            {leads.map((item) => (
              <option key={item.id} value={item.id}>
                {item.contactName} · {item.company}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.field}>
          <span>Channel</span>
          <input value={mapChannelLabel(lead.channel)} readOnly />
        </label>
        <div className={styles.tones}>
          {tones.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTone(item)}
              data-active={tone === item}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.messageCard}>
        <header>
          <span>Subject / Hook</span>
          <strong>{recommendation.subject}</strong>
        </header>
        <div className={styles.messageBody}>
          <p>{recommendation.opener}</p>
          {recommendation.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <p>{recommendation.closing}</p>
          <p className={styles.cta}>{recommendation.cta}</p>
        </div>
        <footer>
          <span>{recommendation.followUp}</span>
        </footer>
      </div>

      <aside className={styles.sidePanel}>
        <h4>Channel Tips</h4>
        <ul>
          {recommendation.channelTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
        <div className={styles.toneBadge}>Tone: {recommendation.tone}</div>
      </aside>
    </section>
  );
}
