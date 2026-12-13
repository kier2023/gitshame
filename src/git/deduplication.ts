import type { Commit } from "./history.js";

export function deduplicateCommits(commits: Commit[]): Commit[] {
    const uniqueCommits = new Map<string, Commit>();

    for (const commit of commits) {
        if (!uniqueCommits.has(commit.hash)) {
            uniqueCommits.set(commit.hash, commit);
        }
    }

    return [...uniqueCommits.values()];
}