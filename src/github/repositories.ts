import { runGitHub } from "./client.js";
import { isSafeRepositoryName } from "./repositoryName.js";
import { parseGitHubJson } from "./json.js";

export interface GitHubRepository {
    id: number;
    full_name: string;
    private: boolean;
    visibility: "public" | "private" | "internal";
    archived: boolean;
    fork: boolean;
    default_branch: string;
}

export function parseRepository(value: unknown): GitHubRepository {
    if (
        typeof value !== "object" ||
        value === null ||
        Array.isArray(value)
    ) {
        throw new Error("GitHub returned an invalid repository.");
    }

    const repository = value as Record<string, unknown>;

    if (
        typeof repository.id !== "number" ||
        !Number.isSafeInteger(repository.id) ||
        repository.id <= 0 ||
        !isSafeRepositoryName(repository.full_name) ||
        typeof repository.private !== "boolean" ||
        typeof repository.archived !== "boolean" ||
        typeof repository.fork !== "boolean" ||
        typeof repository.default_branch !== "string" ||
        repository.default_branch.trim().length === 0 ||
        (
            repository.visibility !== "public" &&
            repository.visibility !== "private" &&
            repository.visibility !== "internal"
        )
    ) {
        throw new Error(
            "GitHub returned invalid repository metadata. " +
            "The evidence has been compromised."
        );
    }

    return {
        id: repository.id,
        full_name: repository.full_name,
        private: repository.private,
        visibility: repository.visibility,
        archived: repository.archived,
        fork: repository.fork,
        default_branch: repository.default_branch
    };
}

export function getAccessibleRepositories(): GitHubRepository[] {
    const response = runGitHub([
        "api",
        "--hostname",
        "github.com",
        "--paginate",
        "--slurp",
        "user/repos?per_page=100&affiliation=owner,collaborator,organization_member&visibility=all"
    ]);

    const pages = parseGitHubJson(response);

    if (!Array.isArray(pages) || !pages.every(page => Array.isArray(page))) {
        throw new Error(
            "GitHub returned an unexpected repository structure. " +
            "Bruh, even your Github is fucking complicated."
        );
    }

    return pages.flat().map(parseRepository);
}

export function getRepository(repositoryName: string): GitHubRepository {
    if (!isSafeRepositoryName(repositoryName)) {
        throw new Error(
            "Invalid repository format. Expected owner/repository. " +
            "It's not fucking rocket science."
        );
    }

    const response = runGitHub([
        "api",
        "--hostname",
        "github.com",
        `repos/${repositoryName}`
    ]);

    return parseRepository(parseGitHubJson(response));
}