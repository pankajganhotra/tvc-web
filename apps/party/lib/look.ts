/** Player identity colours (light jewel tones, ink text on top passes AA). Index = join order. */
export const PLAYER_COLOURS = ["#F4978E", "#8EC5FC", "#C3A6FF", "#6FD6C9", "#F7A8D0", "#E8C68E", "#A3B4FF", "#FFB38A", "#B8E1A0", "#F9D27A", "#9FD8F0", "#E0B0FF"];
export const colourOf = (players: { id: string }[], id: string | undefined) =>
  PLAYER_COLOURS[Math.max(0, players.findIndex((p) => p.id === id)) % PLAYER_COLOURS.length];
