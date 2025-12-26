import styles from "./AutomationBuilder.module.css";

const automationSteps = [
  {
    id: "capture",
    title: "Capture",
    icon: "📥",
    description: "Import leads from LinkedIn Sales Navigator, trade fairs, or inbox CSV uploads.",
    kpis: ["Auto-enrich HS codes", "Score by import volume", "Tag compliance blockers"]
  },
  {
    id: "engage",
    title: "Engage",
    icon: "🤖",
    description: "AI crafts multi-channel sequences with localized tone and logistics proof.",
    kpis: ["Draft in 4 languages", "Generate quote ranges", "Sync to WhatsApp Business"]
  },
  {
    id: "escalate",
    title: "Escalate",
    icon: "📞",
    description: "Route hot leads to human reps with recommended call scripts and decks.",
    kpis: ["Surface cross-sell", "Auto-book calendars", "Push notes to CRM"]
  }
];

export function AutomationBuilder() {
  return (
    <section className="card">
      <div className="section-title">
        <div>
          <div className="badge">Automation Map</div>
          <h3>Blueprint your export agent flow</h3>
        </div>
        <small>Drag steps into your flow builder and ship to Vercel Edge functions.</small>
      </div>

      <div className={styles.timeline}>
        {automationSteps.map((step, index) => (
          <article key={step.id} className={styles.stepCard}>
            <div className={styles.timelineBadge}>
              <span>{index + 1}</span>
            </div>
            <div className={styles.icon}>{step.icon}</div>
            <div className={styles.content}>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
              <ul>
                {step.kpis.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
