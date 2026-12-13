export function parseGitHubJson(response: string): unknown {
    try {
        return JSON.parse(response);
    } catch {
        throw new Error(
            "GitHub returned an invalid JSON response. " +
            "The evidence is inadmissible."
        );
    }
}