import { Hero } from "@/components/Hero";
import { ChannelMatrix } from "@/components/ChannelMatrix";
import { LeadBoard } from "@/components/LeadBoard";
import { MessageComposer } from "@/components/MessageComposer";
import { AutomationBuilder } from "@/components/AutomationBuilder";
import { InsightPanel } from "@/components/InsightPanel";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <section className={styles.metaStats}>
        <div>
          <span>Avg. response lift</span>
          <strong>+34%</strong>
        </div>
        <div>
          <span>Meetings booked</span>
          <strong>23 / month</strong>
        </div>
        <div>
          <span>Export lanes activated</span>
          <strong>7</strong>
        </div>
        <div>
          <span>Agent availability</span>
          <strong>24/7</strong>
        </div>
      </section>

      <div className={styles.gridLayout}>
        <div className={styles.primaryColumn}>
          <LeadBoard />
          <MessageComposer />
          <AutomationBuilder />
        </div>
        <aside className={styles.secondaryColumn}>
          <ChannelMatrix />
          <InsightPanel />
        </aside>
      </div>
    </main>
  );
}
