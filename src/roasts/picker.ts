export function pickRoast(roasts: readonly [string, ...string[]]): string {
    const index = Math.floor(Math.random() * roasts.length);
    return roasts[index] ?? roasts[0];
}