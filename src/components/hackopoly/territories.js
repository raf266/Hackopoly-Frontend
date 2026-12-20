// The 12 servers, by territory number (boardIndex): the same as the backend's
// seed/seedTerritories.js. Used until GET /territories answers, and for any server
// the database doesn't have yet (before the seed is run again), so a square never
// shows without a name.
export const TERRITORIES = [
  { name: "Email Server", category: "Phishing Analysis", value: 200, boardIndex: 0 },
  { name: "Web Server", category: "Web Security", value: 250, boardIndex: 1 },
  { name: "Workstation", category: "Digital Forensics", value: 250, boardIndex: 2 },
  { name: "Database", category: "Cryptography", value: 300, boardIndex: 3 },
  { name: "Dark Market", category: "OSINT", value: 300, boardIndex: 4 },
  { name: "Firewall", category: "Networking", value: 350, boardIndex: 5 },
  { name: "Cloud Server", category: "Cloud Security", value: 400, boardIndex: 6 },
  { name: "Security Operations Center", category: "Log Analysis", value: 500, boardIndex: 7 },
  { name: "Data Center", category: "Mixed", value: 750, boardIndex: 8 },
  { name: "Headquarters", category: "Advanced CTF", value: 1000, boardIndex: 9 },
  { name: "AI Core", category: "Prompt Injection", value: 850, boardIndex: 10 },
  { name: "Git Repository", category: "Secrets Exposure", value: 150, boardIndex: 11 },
]
