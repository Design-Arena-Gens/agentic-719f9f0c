import styles from "./InsightPanel.module.css";

const insights = [
  {
    title: "Priority WhatsApp Follow-up",
    detail: "Carlos replied asking for CIF pricing. Send landed-cost breakdown before 4pm CST.",
    impact: "+28% close odds",
    tag: "whatsapp"
  },
  {
    title: "LinkedIn Nurture",
    detail: "Hiro viewed your case study. Drop a voice note referencing Japan's textile quota updates.",
    impact: "+62% reply chance",
    tag: "linkedin"
  },
  {
    title: "Gmail Cadence",
    detail: "Laura hasn't opened the intro mail. Resend with subject: 'Basmati allocation for Q4 shipments'",
    impact: "Refresh sequence",
    tag: "gmail"
  }
];

export function InsightPanel() {
  return (
    <section className={styles.wrapper}>
      <h4>AI Agent Alerts</h4>
      <ul>
        {insights.map((item) => (
          <li key={item.title}>
            <div className={styles.tag} data-channel={item.tag}>
              {item.tag}
            </div>
            <div className={styles.content}>
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </div>
            <div className={styles.impact}>{item.impact}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
