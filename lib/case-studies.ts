export interface CaseSection {
  id: string;
  title: string;
  paragraphs: string[];
}
export interface CaseStory {
  id: string;
  category: string;
  title: string;
  headline: string;
  intro: string;
  role: string;
  context: string;
  status: string;
  stack: string[];
  takeaway: string;
  sections: CaseSection[];
  next: string;
}

export const caseStories: Record<string, CaseStory> = {
  nightshift: {
    id: 'nightshift', category: 'Engineering automation', title: 'Nightshift',
    headline: 'The upkeep nobody owns, done on a schedule. A person merges every change.',
    intro: 'Nightshift is a set of scheduled jobs I built at Loweconex for the engineering upkeep that piles up when nobody owns it. It keeps about 25 service repositories on the current shared pipeline, turns security scan findings into one ticket and one fix pull request per fix, and follows each ticket until the fix is running in production. It never merges anything.',
    role: 'Designed, built and run the service', context: 'Loweconex', status: 'Running',
    stack: ['Python', 'Kubernetes', 'Argo CD', 'Claude Code', 'LiteLLM', 'Jira', 'Bitbucket', 'Amazon S3', 'Prometheus'],
    takeaway: 'Nine capabilities on eight schedules, running unattended since October 2026. Most of it is plain, tested code. A model works in three bounded places, and a person reviews and merges every change.',
    sections: [
      { id: 'problem', title: 'Work that belongs to nobody', paragraphs: [
        'Every service pins a version of our shared pipeline. A pipeline release means the same one-line pull request in about 25 repositories, and somebody has to open each one. Security scanners report per vulnerability, so one library upgrade arrives as a pile of tickets. On our three pilot repositories, 30 scanner tickets turned out to be 8 fixes.',
        'None of this is hard. It gets skipped because it is nobody’s job. An earlier agent had been run by hand from a laptop, and it stopped one day without anyone noticing. So the first rule for Nightshift was that everything is a scheduled job in Git, and a new job lands switched off until a reviewed change turns it on.'
      ] },
      { id: 'approach', title: 'Mostly not a model', paragraphs: [
        'Choosing the work, choosing versions, editing files, judging pipelines and moving tickets are ordinary Python with tests. A pipeline bump edits the pin lines and nothing else. A security fix changes only dependency versions: it prefers a framework patch release, pins a library only when no patch covers it, and removes its own pin once the framework catches up.',
        'A fix pull request goes ready only when every pipeline on it has passed and its own scan no longer reports the versions it replaced. After a person merges it, the ticket follows the commit. It moves to Ready for QA when the QA environment is running an image that contains the merge commit, and to Done when production is. A ticket only moves when a run has seen the evidence for the move.',
        'A model is used in three places. It writes code for a ticket that a trusted person has queued. It reviews pull requests through an identity that can only comment. And it reads the free-text replies people leave on fix pull requests, where its answer is reduced to a short list of allowed actions. Each has its own model key and budget on our gateway.'
      ] },
      { id: 'decisions', title: 'Sealing in the part that writes code', paragraphs: [
        'When a model does write code, the run is four containers in sequence. The first holds the Jira and Bitbucket tokens and prepares the workspace. The second holds one scoped model key and nothing else, and that is where the model works. The third holds no credentials at all: it rebuilds the change from a clean checkout and runs the checks we have reviewed for that repository. Only the fourth can push, and it re-checks the scope and scans for secrets first.',
        'The details mattered more than the diagram. A network policy attaches a few seconds after a pod starts, so each stage first proves it cannot reach cloud metadata or the cluster API, and refuses to run if it can. A repository can carry settings that point a coding tool at another host, so the runner ignores repository settings, and the image build proves that against a deliberately hostile repository. The stages that hold tokens never run Git inside the model’s workspace.',
        'In the supervised pilot, the first model-written fix broke the service’s own tests. The verifier rebuilt it, refused it, and nothing was published. That was the design doing its job.'
      ] },
      { id: 'result', title: 'What running it taught me', paragraphs: [
        'Bitbucket once created a pull request as ready when I had asked for a draft. Nightshift now fetches every pull request it opens and corrects it. I stopped trusting the response to a create call.',
        'One day, three small rule changes each exposed an interaction I had not thought through, and one of them made Nightshift rebuild the same pull request in a loop. The decision about a fix pull request’s next step is now a single pure function over plain facts, tested against every combination of those facts.',
        'A scan once reported itself complete while listing none of its findings, so an incomplete scan can never prove a fix. And Nightshift’s own cost figures ran at more than double the gateway’s bill until it priced usage from the gateway’s rates and showed nothing where it did not know.',
        'Every run publishes what it checked, what it wrote and what it is waiting on. Heimdall reads that record, so each ask on a Teams card has a page explaining who it is for and why.'
      ] },
      { id: 'limits', title: 'What it does not do', paragraphs: [
        'Nothing merges without a person, and for now that is deliberate. Automatic dependency fixes cover Maven projects only. Flaws in our own code have no automatic fix, and a committed secret is only ever fixed by rotating it.',
        'Ticket delivery, where a model writes the change, is still supervised and lightly used. Alert triage is planned and not built.',
        'The harder problem now is not opening the pull request. It is getting the request in front of the person who can merge it, and making it easy to say yes or no. That is what I am working on next.'
      ] },
    ], next: 'heimdall',
  },
  clarity: {
    id: 'clarity', category: 'Applied AI', title: 'Clarity',
    headline: 'Customer data, queried in plain English.',
    intro: 'Clarity lets customers ask questions about their data and download CSV reports. I built on a colleague’s Java prototype, developed the query, reporting and access controls, and took the service into production.',
    role: 'Developed the service and took it to production', context: 'Loweconex', status: 'Production',
    stack: ['Java', 'Spring Boot', 'Spring AI', 'PostgreSQL', 'Kubernetes'],
    takeaway: 'Customers can ask for a report in plain English and inspect the SQL used to produce it.',
    sections: [
      { id: 'problem', title: 'Getting an answer from the database', paragraphs: [
        'Our customers operate sites such as supermarkets and warehouses, with sensors and HVAC equipment reporting into their databases. Getting a report meant knowing the schema or raising a ticket with someone who did.',
        'Clarity identifies the relevant tables, runs a query and returns the answer with its SQL. Users can inspect that query or download the results as a CSV.'
      ] },
      { id: 'approach', title: 'Schema context and query controls', paragraphs: [
        'A nightly job compiles a document describing each customer’s tables and relationships. The model uses that document as its starting point and can fall back to live schema discovery. This did not require a vector database.',
        'Generated SQL is lexed and validated before execution. Comments can disguise a table reference such as FROM/**/pg_tables, so a simple text match is insufficient. Queries run with a read-only role, row limits and timeouts. If the read-only connection is unavailable, the request fails.',
        'CSV reports stream to storage rather than being assembled in memory, allowing the service to handle larger exports.'
      ] },
      { id: 'decisions', title: 'Checking the response against the query', paragraphs: [
        '“Which sites are running hottest?” should have been a straightforward question. Clarity said no data was available, even though the database contained it. The request looked successful in the logs. The customer would still have received the wrong answer.',
        'I added checks that compare the final response with the tool results: whether the query succeeded, whether named items appear in the returned data, and whether a claimed action actually happened. The application also limits tool calls and request rates.'
      ] },
      { id: 'result', title: 'In production', paragraphs: [
        'Customers can now ask questions and export reports without writing SQL or waiting for a reporting ticket. The production service includes tracing and usage records by customer and feature, with checks in the dev and QA delivery path.'
      ] },
    ], next: 'heimdall',
  },
  heimdall: {
    id: 'heimdall', category: 'Developer tooling', title: 'Heimdall',
    headline: 'Where has my change got to, and is it done?',
    intro: 'Heimdall answers one question for every ticket: which environments is this change running in right now, and is it done? I built it at Loweconex and I run it. It follows work across 30 services and four environments by reading the GitOps history, the service repositories, Jira, Bitbucket and cluster metrics.',
    role: 'Designed, built and run the service', context: 'Loweconex', status: 'Production',
    stack: ['Python', 'Flask', 'PostgreSQL', 'TimescaleDB', 'Git', 'Kubernetes', 'Thanos'],
    takeaway: 'One place to see what each environment is running, which tickets that build contains, what is waiting and whether a deploy actually worked. Nightshift reports into it too.',
    sections: [
      { id: 'problem', title: 'Checking a release across several tools', paragraphs: [
        'To check whether a change had reached QA, an engineer needed the ticket in Jira, the pull request in Bitbucket, the intended revision in GitOps and the running revision from the cluster. We often ended up pasting kubectl output into Teams to compare what we were seeing.',
        'My first attempt, in December 2025, was a Python service that exported DORA metrics to Prometheus. It produced the metrics, and the team did not use it. Nobody wanted a score. They wanted to find one change, so I rebuilt it around that question.'
      ] },
      { id: 'approach', title: 'Facts from Git, everything else worked out', paragraphs: [
        'Heimdall polls. Every seven and a half minutes in working hours it reads the GitOps repository’s history, a commits-only mirror of each service repository, Jira, Bitbucket and cluster metrics through Thanos. Pages read a prepared snapshot, so opening the dashboard never sends a request to any of those systems.',
        'It stores each fact once: this image tag was set in this environment at this time, and this build is this commit. Everything else is derived. A ticket is in QA when the build QA is running contains its commits. A ticket is done by one rule, in one function.',
        'Because the delivery record comes from Git alone, it can be rebuilt from nothing. Every night Heimdall does exactly that and compares the result with what it has stored.'
      ] },
      { id: 'decisions', title: 'What Git history actually looks like', paragraphs: [
        'Most of the work went into the cases a simple version gets wrong. A squash merge lists the commits it folded in, followed by the pull request description, which often names related tickets that did not ship. Heimdall reads the first and never the second.',
        'A rollback is a deploy to an ancestor of the build it replaced. When neither build contains the other it is a branch switch, and counting that as a rollback inflates the failure rate. A hotfix redone on main under a new ticket is one piece of work, not two.',
        'After a history rewrite on one service, a single deploy appeared to bring 2,307 commits. Treating a commit with the same author, time and subject as a copy left the 54 that were new.',
        'When I change one of these rules, each stored row remembers which version of the rules wrote it and is read again a few at a time. Nothing on a page goes blank while the new version rolls out.'
      ] },
      { id: 'evidence', title: 'Did it actually work?', paragraphs: [
        'ArgoCD can report an application as healthy while the old pods keep serving and the new one is crash-looping. Heimdall checks pod state first, and a crash loop on the build GitOps asked for overrides the green status.',
        'Missing evidence is shown as missing. A deploy that synced with no test result reads as synced, not healthy. The alert check never says “no alerts” for a period it has no data for. Where Heimdall cannot see a cluster, the page says so.',
        'Most alert firings ended within one collection cycle, so reading what is firing now would have missed them. Heimdall reads the alert history instead, and uses the always-firing watchdog alert as each environment’s heartbeat.',
        'It also has to be a good neighbour. It keeps to its own limit of 800 Bitbucket requests an hour, under the 1,000 Bitbucket allows, sorts requests into critical and optional, and defers a request rather than failing a page.'
      ] },
      { id: 'result', title: 'What it has grown into', paragraphs: [
        'Around the ticket question there is now a page for each environment and each service, open pull requests sorted by what they need, releases with what is left in each, and a view of what one environment has that the next does not.',
        'A model drafts release notes and a daily changelog of what reached production. Heimdall decides the scope and the dates and the model only writes the words. Any ticket it names that was not in scope is dropped.',
        'The Security and Nightshift pages show what Nightshift did, what is waiting on a person and why. Heimdall owns what is true about the estate. Nightshift owns what is being done about it.',
        'We use it in standup and in release discussions. Other engineers have added features, and QA asked for the export they now use. I still run it, with about 3,000 tests and three scheduled checks of its own data.'
      ] },
      { id: 'limits', title: 'What it cannot see', paragraphs: [
        'Heimdall only knows what commit messages tell it. A ticket key that is not in a commit subject, a pull request title or a squash list is invisible to it, and a revert made by hand is not recognised.',
        'It polls, so a page can be one interval behind. Post-deploy test evidence exists for dev and QA only, and Heimdall reports readiness without enforcing it: promotion is still a person’s decision.'
      ] },
    ], next: 'nightshift',
  },
  'pipeline-platform': {
    id: 'pipeline-platform', category: 'Software delivery', title: 'Delivery platform',
    headline: 'A shared path from commit to deployment.',
    intro: 'I built the foundations of our shared Java and Node delivery pipelines and continued to own the platform as other engineers contributed. It now serves 25 repositories across four environments, handling roughly 400 deployments a month.',
    role: 'Built the shared pipelines and own the integrations', context: 'Loweconex', status: 'Production',
    stack: ['Bitbucket Pipelines', 'ArgoCD', 'Kubernetes', 'Bash', 'Java', 'Node.js'],
    takeaway: 'Twenty-five repositories build through versioned shared pipelines, with post-deploy tests controlling promotion from dev to QA.',
    sections: [
      { id: 'problem', title: 'Maintaining a pipeline in every repository', paragraphs: [
        'Each service had its own bitbucket-pipelines.yml, with hundreds of lines of copied shell and YAML. The copies drifted apart, and a shared improvement needed a separate pull request in every repository.'
      ] },
      { id: 'approach', title: 'Versioned Java and Node libraries', paragraphs: [
        'I moved the common logic into java-shared-pipeline and node-shared-pipeline. Each service pins a library version and keeps its own settings in .ci/builds.yaml. The shared pipeline builds, tests, scans and publishes the image. It also writes a build.json containing the commit, image digest and tags, which the test dashboard reads.',
        'Veracode, SourceClear and Jira fix-version gates can be enabled per service. For dev deployments, Image Updater records the new image in GitOps and ArgoCD rolls it out. A Git revert restores the previous desired image.'
      ] },
      { id: 'decisions', title: 'Test what was deployed', paragraphs: [
        'Some of our “flaky” tests were simply too early: the pod had started, but it wasn’t ready to serve requests. I integrated our test framework as an ArgoCD PostSync hook in dev and QA, with results in an internal dashboard called Sentry.',
        'Promotion from dev to QA checks that the tested image is still running. Missing results, all-skipped suites and ambiguous failures stop promotion. Preprod and production remain human decisions.'
      ] },
      { id: 'result', title: 'Where it is now', paragraphs: [
        'Twenty-five repositories build through the shared libraries. Pipeline fixes are released as a library version that services can adopt, reducing the amount of duplicated configuration to maintain.',
        'Other engineers have added to the platform as the team has grown. Keeping every service on the current library version used to mean a pull request per repository that someone had to remember to open. Nightshift now opens them when a release is published.'
      ] },
    ], next: 'observability',
  },
  observability: {
    id: 'observability', category: 'Platform operations', title: 'Observability',
    headline: 'Metrics, logs and traces across four environments.',
    intro: 'I built and run our Kubernetes monitoring stack so engineers can investigate failures across services. It connects metrics, logs and traces, with 72 alerts linked to runbooks.',
    role: 'Built and operate the monitoring platform', context: 'Loweconex', status: 'Production',
    stack: ['Kubernetes', 'Prometheus', 'Thanos', 'Loki', 'Tempo', 'Grafana'],
    takeaway: 'Engineers can follow a request from a metric to its trace and logs, and open a runbook from an alert.',
    sections: [
      { id: 'problem', title: 'A shared view of service failures', paragraphs: [
        'Services ran across four environments, but we had no shared way to investigate what they were doing. Too often, a problem was reported from outside the engineering team before we saw it ourselves.',
        'I deployed Prometheus and Thanos for metrics, Loki for logs, Tempo for traces and Grafana to explore them. We used existing cluster capacity and kept the configuration in Git. Self-hosting kept costs down, with the operational work staying with us.'
      ] },
      { id: 'approach', title: 'Connecting metrics, traces and logs', paragraphs: [
        'A metric exemplar opens the matching trace, and the trace links to the relevant service logs. Log lines include a trace ID to navigate back to the request. I wrote the shared structured logging configuration and OpenTelemetry conventions for our Java services to make those links work.',
        'Each environment has its own stack, and a federated query layer joins them across AWS accounts. Older data moves to object storage, with retention set per signal.'
      ] },
      { id: 'decisions', title: 'Alert thresholds, routing and runbooks', paragraphs: [
        'I checked the alert rules against the available metrics and linked 72 alerts to runbooks. Thresholds for the monitoring pipeline came from its recorded history.',
        'Production alerts page on-call at any hour. QA alerts go to Teams, and dev notifications wait for business hours. Inhibition rules suppress related alerts when a broader failure already explains them.'
      ] },
      { id: 'result', title: 'Using and maintaining the stack', paragraphs: [
        'Incident discussions now usually start with a Grafana link. Engineers can follow requests across services and use the linked runbooks to investigate alerts.',
        'I also maintain retention policies, upgrades and capacity, and investigate failures in the monitoring system itself.'
      ] },
    ], next: 'ai-gateway',
  },
  'ai-gateway': {
    id: 'ai-gateway', category: 'AI infrastructure', title: 'AI gateway',
    headline: 'Shared model access with usage tracked per consumer.',
    intro: 'I took a colleague’s LiteLLM setup in dev and made it a shared gateway for our AI features and engineering tools. I deployed it on a dedicated platform cluster, migrated the consumers and added scoped access and usage tracking.',
    role: 'Deployed the gateway and integrated its consumers', context: 'Loweconex', status: 'Production',
    stack: ['LiteLLM', 'Kubernetes', 'AWS', 'Grafana', 'ArgoCD'],
    takeaway: 'Clarity and Nightshift share model access, each capability with its own key, limits and usage record.',
    sections: [
      { id: 'problem', title: 'Managing access across several AI features', paragraphs: [
        'Our early AI features kept provider keys in their own configuration. As more services and tools needed models, we needed a common way to manage access, select models and attribute usage.'
      ] },
      { id: 'approach', title: 'Keys, model aliases and usage records', paragraphs: [
        'Each workload calls the shared endpoint with a scoped virtual key and a model alias. The gateway holds the model catalogue. Clarity tags usage by customer, environment and feature; Nightshift adds its workflow and run ID.',
        'LiteLLM provides the proxy. My work covered deployment, consumer migration, access configuration and the records needed to trace a model call back to its source.'
      ] },
      { id: 'decisions', title: 'Access and budget limits', paragraphs: [
        'A key can only use its permitted models. A request for an unapproved model returns an error, even if that model is deployed at the gateway.',
        'The gateway enforces budgets and rate limits alongside each application’s own controls. Concurrent requests and delayed usage records can overshoot a budget threshold, so application limits remain necessary.'
      ] },
      { id: 'result', title: 'The services using it', paragraphs: [
        'Clarity and Nightshift use the gateway. Each Nightshift capability that calls a model has its own key and budget, so one can be starved without touching the others. Changing the model behind an alias is a gateway change, not a release of every consumer.',
        'Our spend dashboard once made the gateway look more expensive than it was. The token counts were fine; the price variables referred to a different model. That is one of the less glamorous parts of running the gateway: checking that the cost figures match what we are actually calling.'
      ] },
    ], next: 'nightshift',
  },
  'smart-home': {
    id: 'smart-home', category: 'Personal project', title: 'The homelab',
    headline: 'Home Assistant on a Raspberry Pi Kubernetes cluster.',
    intro: 'I run Home Assistant on K3s to control the lights, plugs and sensors in my flat. It also gives me a small cluster for trying ideas outside work, with deployments managed through Git.',
    role: 'Built and maintain the homelab', context: 'Home', status: 'Running at home',
    stack: ['K3s', 'Home Assistant', 'Zigbee', 'MQTT', 'ArgoCD', 'Prometheus', 'Grafana', 'Tailscale'],
    takeaway: 'Local device control keeps working when the internet is unavailable.',
    sections: [
      { id: 'problem', title: 'Keeping device control local', paragraphs: [
        'I wanted the lights and sensors to work without relying on an internet connection. Home Assistant handles the automations, Zigbee connects the devices locally and MQTT carries messages.',
        'There are more than twenty devices, including Hue bulbs, Innr plugs, motion and contact sensors, and a solar-powered camera. The kitchen heater and hallway lamp are part of it too: ordinary things I use every day, running on the little cluster.'
      ] },
      { id: 'approach', title: 'The hardware and cluster', paragraphs: [
        'The cluster runs on a Raspberry Pi 5 with a 1TB NVMe drive and a UPS. ArgoCD reconciles deployments from Git, and Prometheus and Grafana provide monitoring.',
        'Tailscale provides remote access without opening inbound ports to the internet. The IoT devices have their own VLAN.'
      ] },
      { id: 'decisions', title: 'Trying a local language model', paragraphs: [
        'I’m experimenting with a local language model for issuing commands. It is an additional interface; the existing controls and automations work independently of it.'
      ] },
      { id: 'next', title: 'What’s next', paragraphs: [
        'I want to add smart radiator valves and improve presence detection. A motion sensor can tell me someone passed through the hallway, but detecting whether anyone is still home needs more information.'
      ] },
    ], next: 'ml-scheduler',
  },
  'ml-scheduler': {
    id: 'ml-scheduler', category: 'MSc research', title: 'Kubernetes recovery',
    headline: 'Recovering workloads when the remaining nodes are full.',
    intro: 'For my MSc at Queen’s University Belfast, I studied which workloads Kubernetes should recover after a node failure when there is too little capacity for everything. My dissertation, “Evict the Guilty, Not the Innocent”, was supervised by Prof. Javid Taheri. I completed the MSc with Distinction.',
    role: 'Designed, implemented and evaluated the scheduler', context: 'Queen’s University Belfast', status: 'Completed · Distinction',
    stack: ['Python', 'Kubernetes', 'Amazon EKS', 'Terraform', 'Optimisation'],
    takeaway: 'The main comparison recovered 84.9% of importance-weighted work, versus 79.1% for the stock scheduler, without evicting healthy pods.',
    sections: [
      { id: 'problem', title: 'Choosing what to recover', paragraphs: [
        'After a node failure, the surviving nodes may not have room for every displaced workload. Recovering in priority order can leave a less valuable set running than choosing the combination that best uses the available capacity.',
        'I built a scheduler that treats this as a knapsack problem: choose the set of workloads with the highest total importance that fits. I also built a model using kubelet signals to estimate whether a workload is serving, so the scheduler can consider more than its assigned importance label.'
      ] },
      { id: 'approach', title: 'Testing on Amazon EKS', paragraphs: [
        'I deliberately failed nodes on Amazon EKS and compared the scheduler with the stock scheduler and PriorityClass preemption. Workloads came from the Alibaba 2018 cluster trace, with nine importance grades. I committed the analysis plan before collecting the confirmatory data and recorded 199 runs.',
        'The results describe controlled research workloads on a small cluster. They do not establish performance on a production workload.'
      ] },
      { id: 'result', title: 'The results', paragraphs: [
        'In the main comparison, the knapsack scheduler kept 84.9% of importance-weighted work running, compared with 79.1% for the stock scheduler. It did so without evicting healthy pods. PriorityClass recovered more work, but evicted healthy workloads to make room.',
        'A separate experiment included services labelled important that were not serving. Using measured behaviour to guide the choice improved the result by 12.9 percentage points; my written prediction was 12.7. The five recorded pairs below are from that experiment. Some follow-up comparisons are descriptive rather than confirmatory.'
      ] },
    ], next: 'heimdall',
  },
};
