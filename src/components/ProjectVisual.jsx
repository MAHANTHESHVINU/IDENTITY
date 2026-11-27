function CropPreview() {
  return (
    <div className="mock-window">
      <div className="mock-bar">
        <b>CropSight</b>
        <span>● ● ●</span>
      </div>
      <div className="mock-body">
        <div className="mock-heading">
          <span>Yield overview</span>
          <small>2026 season</small>
        </div>
        <div className="metric-row">
          <div>
            <small>Predicted yield</small>
            <strong>
              4.82 <i>t/ha</i>
            </strong>
          </div>
          <div>
            <small>Model confidence</small>
            <strong>
              92.4<i>%</i>
            </strong>
          </div>
        </div>
        <div className="chart">
          <div className="chart-labels">
            <span>Wheat</span>
            <span>Rice</span>
            <span>Corn</span>
            <span>Soy</span>
          </div>
          <div className="chart-bars">
            {[42, 72, 55, 91].map((height, index) => (
              <i key={index} style={{ "--bar": `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FinancePreview() {
  return (
    <div className="mock-window">
      <div className="mock-bar">
        <b>
          Ledgerly <span className="mock-pill">Finance</span>
        </b>
        <span>•••</span>
      </div>
      <div className="mock-body">
        <div className="mock-heading">
          <span>Reconciliation</span>
          <small>April 2026</small>
        </div>
        <div className="finance-total">
          <small>Total matched</small>
          <strong>₹ 8,42,500</strong>
          <span>↑ 12.8% this month</span>
        </div>
        <div className="finance-list">
          <div>
            <span className="check">✓</span>
            <span>
              Invoice #2048
              <small>Northstar Supply</small>
            </span>
            <b>₹24,500</b>
          </div>
          <div>
            <span className="check">✓</span>
            <span>
              Invoice #2049
              <small>Acme Logistics</small>
            </span>
            <b>₹18,200</b>
          </div>
          <div>
            <span className="alert">!</span>
            <span>
              Invoice #2050
              <small>Needs review</small>
            </span>
            <b>₹12,800</b>
          </div>
        </div>
      </div>
    </div>
  );
}

function CompliancePreview() {
  return (
    <div className="mock-window">
      <div className="mock-bar">
        <b>
          Clearframe <span className="mock-pill">AI review</span>
        </b>
        <span>•••</span>
      </div>
      <div className="mock-body">
        <div className="video-frame">
          <div className="scan-line" />
          <span className="video-badge">LIVE ANALYSIS</span>
          <span className="play-mark">▶</span>
          <div className="video-caption">Warehouse inspection · 04:32</div>
        </div>
        <div className="compliance-summary">
          <span className="summary-icon">✳</span>
          <span>
            <small>AI-generated summary</small>
            <strong>3 observations detected</strong>
          </span>
          <b>›</b>
        </div>
        <div className="summary-tags">
          <span>OCR</span>
          <span>Retrieval</span>
          <span>Analysis</span>
        </div>
      </div>
    </div>
  );
}

function NexusNotifyPreview() {
  return (
    <div className="mock-window notify-window">
      <div className="mock-bar">
        <b>NexusNotify</b>
        <span className="mock-pill">AI INBOX</span>
      </div>
      <div className="mock-body">
        <div className="mock-heading">
          <span>Notification intelligence</span>
          <small>Today</small>
        </div>
        <div className="notify-score-row">
          <div>
            <small>Messages prioritized</small>
            <strong>42 <i>analyzed</i></strong>
          </div>
          <span className="notify-score">92%</span>
        </div>
        <div className="notify-list">
          <div>
            <span className="notify-dot important" />
            <span>Account sign-in alert<small>High priority · Notify</small></span>
            <b>HIGH</b>
          </div>
          <div>
            <span className="notify-dot safe" />
            <span>Weekly product update<small>Low priority · Summarize</small></span>
            <b>LOW</b>
          </div>
          <div>
            <span className="notify-dot review" />
            <span>Unusual payment request<small>Suspicious · Review</small></span>
            <b>CHECK</b>
          </div>
        </div>
      </div>
    </div>
  );
}

function NexusComplyPreview() {
  return (
    <div className="mock-window comply-window">
      <div className="mock-bar">
        <b>NEXUS COMPLY</b>
        <span className="mock-pill">EVIDENCE AUDIT</span>
      </div>
      <div className="mock-body">
        <div className="video-frame comply-video">
          <div className="scan-line" />
          <span className="video-badge">VIDEO · 04:32</span>
          <span className="play-mark">▶</span>
          <div className="video-caption">Speech and on-screen evidence</div>
        </div>
        <div className="comply-result">
          <span className="comply-check">✓</span>
          <span><small>POLICY FINDING</small><strong>Evidence linked to source</strong></span>
          <b>01</b>
        </div>
        <div className="comply-evidence">
          <span>00:18 · transcript</span>
          <span>Policy § 2.4</span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectVisual({ type }) {
  if (type === "crop") return <CropPreview />;
  if (type === "finance") return <FinancePreview />;
  if (type === "nexus-notify") return <NexusNotifyPreview />;
  if (type === "nexus-comply") return <NexusComplyPreview />;
  if (type === "compliance") return <CompliancePreview />;

  return null;
}
