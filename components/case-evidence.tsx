import { ProductTour } from "@/components/product-tour";
import { ProductImage } from "@/components/product-image";
import { heimdallScreens, nightshiftScreens } from "@/lib/screens";

/** Project-specific evidence; diagrams describe the source material, never live data. */
export function CaseEvidence({ id }: { id: string }) {
  if (id === "heimdall") return <ProductTour label="Inside Heimdall" screens={heimdallScreens} />;
  if (id === "clarity") return <ProductImage src="/clarity/answer-with-sql.png" width={2000} height={1025} alt="Clarity’s answer with its underlying SQL visible" caption="Clarity in ConexOS. Customers can inspect the query behind an answer." />;
  if (id === "nightshift") return nightshiftScreens.length > 0 ? <ProductTour label="Nightshift, as Heimdall shows it" screens={nightshiftScreens} tone="night" /> : null;
  if (id === "pipeline-platform") return <div className="system-path"><p className="overline">The delivery path / architecture summary</p><ol>{["Shared pipeline", "Published image", "ArgoCD deployment", "PostSync tests"].map((s, i) => <li key={s}><span>0{i + 1}</span><strong>{s}</strong></li>)}</ol><p>Dev → QA promotion checks the tested image. Preprod and production remain human decisions.</p></div>;
  if (id === "observability") return <ProductImage src="/dashboards/node-metrics.png" width={3450} height={1496} alt="Grafana showing node CPU, memory, network and disk metrics" caption="A node metrics view in Grafana. One entry point into the monitoring stack." />;
  if (id === "ml-scheduler") return <figure className="research-comparison"><figcaption><span className="overline">Main comparison / recorded research</span><h2>Importance-weighted work recovered</h2></figcaption><div><span>Stock scheduler</span><div className="research-track"><span style={{ width: "79.1%" }} /></div><strong>79.1%</strong></div><div><span>Knapsack scheduler</span><div className="research-track"><span style={{ width: "84.9%" }} /></div><strong>84.9%</strong></div><p>On controlled research workloads in EKS. The knapsack scheduler did not evict healthy pods. These results do not establish production performance.</p></figure>;
  const home = id === "smart-home";
  return <div className="system-path"><p className="overline">{home ? "At home" : "Shared model access"} / architecture summary</p><ol>{(home ? ["Zigbee devices", "MQTT messages", "Home Assistant", "Local automations"] : ["Clarity / Nightshift", "Scoped virtual key", "LiteLLM gateway", "Permitted model"]).map((s, i) => <li key={s}><span>0{i + 1}</span><strong>{s}</strong></li>)}</ol><p>{home ? "K3s on a Raspberry Pi 5. Git manages deployments; Tailscale provides remote access." : "Separate identities and usage records per consumer. Budgets and rate limits also apply within each application."}</p></div>;
}
