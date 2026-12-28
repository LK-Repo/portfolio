// Edit this file to change the text on the page.
export const profile = {
  name: 'Lakshmanan R',
  roles: ['Gen AI Engineer', 'LLM Agent Builder', 'DevOps Engineer', 'Python Automation'],
  tagline: 'Building LLM-powered agents with Python and MCP, on a strong DevOps and cloud foundation.',
  location: 'Bangalore, India',
  github: 'https://github.com/LK-Repo',
  linkedin: 'https://www.linkedin.com/in/lakshmanan-ragunathan/',
}
export const stats = [[8, '+', 'Years in IT'], [3.5, '+', 'Years DevOps and cloud'], [3, '', 'Certifications']]
export const orbit = ['MCP', 'RAG', 'LLM', 'K8s', 'AWS', 'GCP']
export const ticker = ['LLM Agents', 'MCP', 'RAG', 'AWS Bedrock', 'Ollama', 'Python', 'Kubernetes', 'Helm', 'Argo CD', 'Terraform', 'Jenkins', 'GitHub Actions', 'Docker', 'Prometheus', 'Grafana', 'Ansible']
export const skills = [
  ['Generative AI', 'AI agents, agentic workflows, tool calling, MCP, Bedrock, Ollama'],
  ['RAG and Vectors', 'Chunking, embeddings, similarity search (learning and practice)'],
  ['Programming', 'Python, REST APIs, Shell, PowerShell, Ansible'],
  ['Cloud', 'AWS, GCP, Docker, Kubernetes, Helm, Terraform'],
  ['CI/CD and GitOps', 'Jenkins, GitHub Actions, Argo CD, blue-green, canary'],
  ['Monitoring', 'Prometheus, Grafana, Node Exporter, kube-state-metrics'],
]
export const projects = [
  { name: 'AI-Assisted NOC Automation Lab', gif: 'noc-assist.gif', tag: 'Personal project, 2026', text: 'An LLM agent investigates monitoring alerts through MCP tools, then closes, rechecks or escalates each one.', stack: 'Python, MCP, AWS, Ollama, Zammad' },
  { name: 'RAG and LLM on Kubernetes', gif: 'glue-assist.gif', tag: 'In progress, 2026', text: 'Designing a retrieval pipeline and planning its delivery with Helm and Argo CD.', stack: 'RAG, Embeddings, Kubernetes' },
  { name: '3D Portfolio', gif: 'automation-api.gif', tag: 'This site', text: 'Animated React site with a walking robot, built and deployed by GitHub Actions.', stack: 'React, Three.js, Vite' },
]
// Demo script shown in the terminal. It is a simulation, not a live system.
export const agentRun = [
  ['alert', 'ALERT  server offline (demo)'],
  ['plan', 'AGENT  plan: check the device before raising a ticket'],
  ['tool', 'TOOL   run_ping_probe  ->  no reply'],
  ['tool', 'TOOL   check_idrac     ->  powered on'],
  ['plan', 'AGENT  recheck in a few minutes'],
  ['tool', 'TOOL   run_ping_probe  ->  reply received'],
  ['ok', 'AGENT  recovered: add note and close ticket'],
]
export const experience = [
  ['Jan 2023 – Present', 'DevOps Engineer', 'Kaseya Software', 'CI/CD, GitOps, Terraform, Kubernetes on AWS and GCP, observability.'],
  ['Mar 2021 – Jan 2023', 'Senior System Engineer', 'Eliga Innovative Services', 'PowerShell automation, SCCM patching, Windows Server.'],
  ['Jun 2018 – Sep 2020', 'L2 Technical Support Engineer', 'Magna Infotech (Wipro)', 'Active Directory, routing, VPN and ACLs.'],
  ['May 2017 – May 2018', 'IT Support Engineer', 'Cyber Trends, Chennai', 'Help desk for Windows, Linux and iOS.'],
]
export const education = ['B.Tech IT, Anna University, 2013–2017', 'Applied AI and ML, self-paced (in progress)', 'CCNA, CCNP, MCSA']
