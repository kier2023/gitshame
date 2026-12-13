import type { Commit } from "./history.js";

export interface RepositorySnapshot {
    commits: Commit[];
    revisions: string[];
}

export function createRepositorySnapshot(commits: Commit[], revisions: string[]): RepositorySnapshot {
    if (commits.length > 0 && revisions.length === 0) {
        throw new Error(
            "Git history contains no revision boundaries. " +
            "The evidence is inadmissible."
        );
    }

    const commitHashes = new Set(
        commits.map(commit => commit.hash)
    );

    for (const revision of revisions) {
        if (!commitHashes.has(revision)) {
            throw new Error(
                "Git revision does not match the retrieved history. " +
                "The evidence has been compromised."
            );
        }
    }

    return {
        commits,
        revisions
    };
}