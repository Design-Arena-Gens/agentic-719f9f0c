import { leads } from "@/data/leads";
import { mapChannelLabel, recommendedCadence } from "@/lib/strategies";
import styles from "./LeadBoard.module.css";

const statusColor: Record<string, string> = {
  new: "#4b9cfe",
  engaged: "#f6ad55",
  replied: "#3dcf7a",
  closed: "#8a97a8"
};

export function LeadBoard() {
  return (
    <section className="card" id="agent-workspace">
      <div className="section-title">
        <div>
          <div className="badge">Pipeline cockpit</div>
          <h3>Deal radar & next best action</h3>
        </div>
        <small>AI ranks leads by urgency and channel intent.</small>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Lead</th>
              <th>Channel</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Next Best Move</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td>
                  <div className={styles.leadCell}>
                    <strong>{lead.contactName}</strong>
                    <span>{lead.title} · {lead.company}</span>
                    <small>{lead.region}</small>
                  </div>
                </td>
                <td>
                  <span className={styles.channelTag}>{mapChannelLabel(lead.channel)}</span>
                  <small>{lead.lastInteraction}</small>
                </td>
                <td>
                  <span
                    className={styles.statusDot}
                    style={{ background: statusColor[lead.status] }}
                    aria-hidden
                  />
                  <span className={styles.statusText}>{lead.status}</span>
                </td>
                <td>
                  <span className={styles.priority} data-level={lead.priority}>
                    {lead.priority}
                  </span>
                </td>
                <td>
                  <div className={styles.actionCol}>
                    <strong>{recommendedCadence(lead.status, lead.channel)}</strong>
                    <span>{lead.notes}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
