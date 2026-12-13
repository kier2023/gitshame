import { runGitHub } from "./client.js";
import type { GitHubUser } from "./auth.js";
import type { GitHubRepository } from "./repositories.js";
import type { Commit } from "../git/history.js";
import { parseGitHubJson } from "./json.js";
import { isSafeRepositoryName } from "./repositoryName.js";
import { isGitObjectId } from "../git/objectId.js";
import type { RepositorySnapshot } from "../git/snapshot.js";

export function parseAttributedCommitHashes(
    value: unknown,
    userId: number
): string[] {
    if (!Number.isSafeInteger(userId) || userId <= 0) {
        throw new Error("Invalid GitHub author identity.");
    }

    if (
        !Array.isArray(value) ||
        !value.every(page => Array.isArray(page))
    ) {
        throw new Error(
            "GitHub returned an invalid commit structure."
        );
    }

    const hashes = new Set<string>();

    for (const entry of value.flat()) {
        if (
            typeof entry !== "object" ||
            entry === null ||
            Array.isArray(entry)
        ) {
            throw new Error(
                "GitHub returned a malformed commit record."
            );
        }

        const commit = entry as Record<string, unknown>;

        if (!isGitObjectId(commit.sha)) {
            throw new Error(
                "GitHub returned an invalid commit hash."
            );
        }

        if (commit.author === null) {
            continue;
        }

        if (
            typeof commit.author !== "object" ||
            commit.author === null ||
            Array.isArray(commit.author)
        ) {
            throw new Error(
                "GitHub returned malformed commit author metadata."
            );
        }

        const author = commit.author as Record<string, unknown>;

        if (
            typeof author.id !== "number" ||
            !Number.isSafeInteger(author.id) ||
            author.id <= 0
        ) {
            throw new Error(
                "GitHub returned an invalid commit author identity."
            );
        }

        if (author.id === userId) {
            hashes.add(commit.sha);
        }
    }

    return [...hashes];
}

export function getAttributedCommitHashes(repository: GitHubRepository, user: GitHubUser, revision: string = repository.default_branch): string[] {
    if (!isSafeRepositoryName(repository.full_name)) {
        throw new Error(
            "Unsafe repository name detected. Investigation aborted."
        );
    }

    if (
        !Number.isSafeInteger(user.id) ||
        user.id <= 0 ||
        typeof user.login !== "string" ||
        user.login.length === 0 ||
        user.login.length > 39 ||
        /[^a-zA-Z0-9-]/.test(user.login)
    ) {
        throw new Error(
            "Invalid GitHub author identity."
        );
    }

    if (typeof revision !== "string" || revision.trim().length === 0 || /[\u0000-\u001f\u007f-\u009f]/.test(revision)) {
        throw new Error(
            "Invalid Git revision. The evidence is inadmissible."
        );
    }

    const params = new URLSearchParams({
        author: user.login,
        sha: revision,
        per_page: "100"
    });

    const response = runGitHub([
        "api",
        "--hostname",
        "github.com",
        "--paginate",
        "--slurp",
        `repos/${repository.full_name}/commits?${params}`
    ]);

    return parseAttributedCommitHashes(
        parseGitHubJson(response),
        user.id
    );
}

export function getPinnedAttributedCommitHashes(
    repository: GitHubRepository,
    user: GitHubUser,
    revisions: readonly string[],
    readAttribution: typeof getAttributedCommitHashes = getAttributedCommitHashes
): Set<string> {
    if (!isSafeRepositoryName(repository.full_name)) {
        throw new Error(
            "Unsafe repository name detected. Investigation aborted."
        );
    }

    if (!revisions.every(revision => isGitObjectId(revision))) {
        throw new Error(
            "Invalid pinned Git revision. The evidence is inadmissible."
        );
    }

    const attributedHashes = new Set<string>();

    for (const revision of new Set(revisions)) {
        const hashes = readAttribution(
            repository,
            user,
            revision
        );

        for (const hash of hashes) {
            attributedHashes.add(hash);
        }
    }

    return attributedHashes;
}

export function filterCommitsByHashes(commits: Commit[], attributedHashes: ReadonlySet<string>): Commit[] {
    return commits.filter(commit =>
        attributedHashes.has(commit.hash)
    );
}

export function getSnapshotAttributedCommits(
    repository: GitHubRepository,
    user: GitHubUser,
    snapshot: RepositorySnapshot,
    readAttribution: typeof getAttributedCommitHashes = getAttributedCommitHashes
): Commit[] {
    const attributedHashes = getPinnedAttributedCommitHashes(
        repository,
        user,
        snapshot.revisions,
        readAttribution
    );

    const matchedCommits = filterCommitsByHashes(
        snapshot.commits,
        attributedHashes
    );

    const matchedHashes = new Set(
        matchedCommits.map(commit => commit.hash)
    );

    if (matchedHashes.size !== attributedHashes.size || matchedCommits.length !== matchedHashes.size) {
        throw new Error(
            "GitHub attribution does not match the retrieved history. " +
            "The evidence has been compromised. Verdict withheld."
        );
    }

    return matchedCommits;
}