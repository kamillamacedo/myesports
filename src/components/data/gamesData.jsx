export const games = [
  {
    id: 1,
    name: "Valorant",
  },

  {
    id: 2,
    name: "Counter-Strike 2",
  },

  {
    id: 3,
    name: "League of Legends",
  },
];

 export const suggestionsByGame = {
  Valorant: {
    championship: [
      "VCT Americas",
      "VCT Masters",
      "VALORANT Champions",
      "Game Changers",
    ],
    team: ["LOUD", "Sentinels", "FURIA", "Fnatic"],
    player: ["aspas", "TenZ", "Less", "Boaster"],
  },
  "Counter-Strike 2": {
    championship: [
      "IEM Katowice",
      "BLAST Premier",
      "PGL Major",
      "ESL Pro League",
    ],
    team: ["FURIA", "NAVI", "FaZe Clan", "MIBR"],
    player: ["FalleN", "KSCERATO", "s1mple", "ZywOo"],
  },
  "League of Legends": {
    championship: ["CBLOL", "Worlds", "LCK", "MSI"],
    team: ["LOUD", "paiN Gaming", "T1", "G2 Esports"],
    player: ["Faker", "tinowns", "Caps", "brTT"],
  },
};