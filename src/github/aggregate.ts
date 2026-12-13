import type { Commit } from "../git/history.js";
import type { GitHubUser } from "./auth.js";
import type { GitHubRepository } from "./repositories.js";
import { getRemoteRepositorySnapshot } from "./history.js";
import type { RepositorySnapshot } from "../git/snapshot.js";
import { filterCommitsByIdentity } from "./attribution.js";
import { deduplicateCommits } from "../git/deduplication.js";
import { GitHubRequestError } from "./errors.js";
import { TemporaryDirectoryError } from "../utils/temporaryDirectory.js";

export interface GitHubAggregationResult {
    commits: Commit[];
    repositoriesDiscovered: number;
    repositoriesAnalysed: number;
    repositoriesFailed: number;
    totalCommitsRetrieved: number;
    attributedCommits: number;
    duplicateCommitsRemoved: number;
    failedRepositories: string[];
}

export function aggregateGitHubHistory(
    repositories: GitHubRepository[],
    user: GitHubUser,
    verifiedEmails: string[],
    onProgress?: (current: number, total: number) => void,
    readSnapshot: (
        repository: GitHubRepository
    ) => RepositorySnapshot = getRemoteRepositorySnapshot,
    attributeCommits: (
        snapshot: RepositorySnapshot,
        repository: GitHubRepository
    ) => Commit[] = snapshot => filterCommitsByIdentity(
        snapshot.commits,
        user,
        verifiedEmails
    )
): GitHubAggregationResult {
    const attributedCommits: Commit[] = [];
    const failedRepositories: string[] = [];

    let repositoriesAnalysed = 0;
    let totalCommitsRetrieved = 0;

    for (const [index, repository] of repositories.entries()) {
        onProgress?.(index + 1, repositories.length);

        try {
            const snapshot = readSnapshot(repository);

            totalCommitsRetrieved += snapshot.commits.length;

            const matchedCommits = attributeCommits(
                snapshot,
                repository
            );

            for (const commit of matchedCommits) {
                attributedCommits.push(commit);
            }

            repositoriesAnalysed++;
        } catch (error) {
            if (error instanceof TemporaryDirectoryError) {
                throw error;
            }

            if (error instanceof GitHubRequestError && (error.code === "RATE_LIMIT" || error.code === "AUTHENTICATION")) {
                throw error;
            }

            failedRepositories.push(repository.full_name);
        }
    }

    const uniqueCommits = deduplicateCommits(attributedCommits);

    return {
        commits: uniqueCommits,
        repositoriesDiscovered: repositories.length,
        repositoriesAnalysed,
        repositoriesFailed: failedRepositories.length,
        totalCommitsRetrieved,
        attributedCommits: attributedCommits.length,
        duplicateCommitsRemoved: attributedCommits.length - uniqueCommits.length,
        failedRepositories
    };
}