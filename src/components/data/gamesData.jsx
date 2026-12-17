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
  {
    id: 4,
    name: "Rainbow Six Siege",
  },
];

const imgPlaceholder = "/assets/icons/img-placeholder.svg";

export const suggestionsByGame = {
  Valorant: {
    championship: [
      { id: 1, name: "VCT Americas" },
      { id: 2, name: "VCT Masters" },
      { id: 3, name: "VALORANT Champions" },
      { id: 4, name: "Game Changers" },
    ],
    team: [
      { id: 1, name: "LOUD", src: imgPlaceholder },
      { id: 2, name: "Sentinels", src: imgPlaceholder },
      { id: 3, name: "FURIA", src: imgPlaceholder },
      { id: 4, name: "Fnatic", src: imgPlaceholder },
    ],
    player: [
      { id: 1, name: "aspas", src: imgPlaceholder },
      { id: 2, name: "TenZ", src: imgPlaceholder },
      { id: 3, name: "Less", src: imgPlaceholder },
      { id: 4, name: "Boaster", src: imgPlaceholder },
    ],
  },

  "Counter-Strike 2": {
    championship: [
      { id: 1, name: "IEM Katowice" },
      { id: 2, name: "BLAST Premier" },
      { id: 3, name: "PGL Major" },
      { id: 4, name: "ESL Pro League" },
    ],
    team: [
      { id: 1, name: "FURIA", src: imgPlaceholder },
      { id: 2, name: "NAVI", src: imgPlaceholder },
      { id: 3, name: "FaZe Clan", src: imgPlaceholder },
      { id: 4, name: "MIBR", src: imgPlaceholder },
    ],
    player: [
      { id: 1, name: "FalleN", src: imgPlaceholder },
      { id: 2, name: "KSCERATO", src: imgPlaceholder },
      { id: 3, name: "s1mple", src: imgPlaceholder },
      { id: 4, name: "ZywOo", src: imgPlaceholder },
    ],
  },

  "League of Legends": {
    championship: [
      { id: 1, name: "CBLOL" },
      { id: 2, name: "Worlds" },
      { id: 3, name: "LCK" },
      { id: 4, name: "MSI" },
    ],
    team: [
      { id: 1, name: "LOUD", src: imgPlaceholder },
      { id: 2, name: "paiN Gaming", src: imgPlaceholder },
      { id: 3, name: "T1", src: imgPlaceholder },
      { id: 4, name: "G2 Esports", src: imgPlaceholder },
    ],
    player: [
      { id: 1, name: "Faker", src: imgPlaceholder },
      { id: 2, name: "tinowns", src: imgPlaceholder },
      { id: 3, name: "Caps", src: imgPlaceholder },
      { id: 4, name: "brTT", src: imgPlaceholder },
    ],
  },

  "Rainbow Six Siege": {
    championship: [
      { id: 1, name: "Six Invitational" },
      { id: 2, name: "Six Major" },
      { id: 3, name: "Brazil League" },
      { id: 4, name: "Europe League" },
    ],
    team: [
      { id: 1, name: "FaZe Clan", src: imgPlaceholder },
      { id: 2, name: "FURIA", src: imgPlaceholder },
      { id: 3, name: "Team Liquid", src: imgPlaceholder },
      { id: 4, name: "G2 Esports", src: imgPlaceholder },
    ],
    player: [
      { id: 1, name: "Cyber", src: imgPlaceholder },
      { id: 2, name: "Kheyze", src: imgPlaceholder },
      { id: 3, name: "Paluh", src: imgPlaceholder },
      { id: 4, name: "Shaiiko", src: imgPlaceholder },
    ],
  },
};