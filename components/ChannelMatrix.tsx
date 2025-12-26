import { mapChannelLabel } from "@/lib/strategies";
import styles from "./ChannelMatrix.module.css";

interface ChannelStat {
  channel: "linkedin" | "whatsapp" | "gmail";
  openRate: number;
  winRate: number;
  pipelineUsd: number;
  activeSequences: number;
}

const stats: ChannelStat[] = [
  {
    channel: "linkedin",
    openRate: 62,
    winRate: 28,
    pipelineUsd: 124000,
    activeSequences: 14
  },
  {
    channel: "whatsapp",
    openRate: 78,
    winRate: 35,
    pipelineUsd: 96000,
    activeSequences: 9
  },
  {
    channel: "gmail",
    openRate: 54,
    winRate: 22,
    pipelineUsd: 148000,
    activeSequences: 18
  }
];

export function ChannelMatrix() {
  return (
    <section className="card" id="playbooks">
      <div className="section-title">
        <div>
          <div className="badge">Omni-channel intelligence</div>
          <h3>Channel scorecard & playbooks</h3>
        </div>
        <small>Benchmarks auto-refresh daily from your CRM or spreadsheets.</small>
      </div>

      <div className={styles.matrixGrid}>
        {stats.map((item) => (
          <article key={item.channel} className={styles.matrixCard}>
            <header>
              <span className={styles.channelLabel}>{mapChannelLabel(item.channel)}</span>
              <span className={styles.sequenceTag}>{item.activeSequences} live sequences</span>
            </header>
            <div className={styles.kpiRow}>
              <div>
                <strong>{item.openRate}%</strong>
                <span>Open rate</span>
              </div>
              <div>
                <strong>{item.winRate}%</strong>
                <span>Deal win rate</span>
              </div>
              <div>
                <strong>${item.pipelineUsd.toLocaleString()}</strong>
                <span>Pipeline</span>
              </div>
            </div>
            <ul className={styles.playbookList}>
              <li>
                <span>🔥</span>
                {item.channel === "linkedin"
                  ? "Use voice memos for second touch to lift replies 12%."
                  : item.channel === "whatsapp"
                  ? "Share HS codes & delivery windows upfront to build trust."
                  : "Lead with landed-cost comparison vs. last supplier."}
              </li>
              <li>
                <span>🧠</span>
                {item.channel === "linkedin"
                  ? "Segment by buyer persona—Ops vs Procurement." 
                  : item.channel === "whatsapp"
                  ? "Set availability windows so the agent replies instantly."
                  : "Always propose two time slots and offer Teams/Zoom link."}
              </li>
              <li>
                <span>📈</span>
                {item.channel === "linkedin"
                  ? "Target 30 connections/day, 5 warmed intros/week."
                  : item.channel === "whatsapp"
                  ? "Limit broadcast messages; keep conversations 1:1."
                  : "Send pricing updates before local business hours."}
              </li>
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
