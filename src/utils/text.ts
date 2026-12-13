export function wrapText(text: string, maxLength: number): string[] {
    const words = text.trim().split(/\s+/);
    const lines: string[] = [];

    let currentLine = "";

    for (const word of words) {
        const candidate = currentLine ? `${currentLine} ${word}` : word;

        if (candidate.length > maxLength && currentLine) {
            lines.push(currentLine);
            currentLine = word;
        } else {
            currentLine = candidate;
        }
    }

    if (currentLine) {
        lines.push(currentLine);
    }

    return lines;
}