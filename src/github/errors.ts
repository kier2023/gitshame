export type GitHubErrorCode =
    | "AUTHENTICATION"
    | "PERMISSION_DENIED"
    | "NOT_FOUND"
    | "RATE_LIMIT"
    | "SERVICE_UNAVAILABLE"
    | "REQUEST_FAILED";

export class GitHubRequestError extends Error {
    constructor(
        public readonly code: GitHubErrorCode,
        message: string
    ) {
        super(message);
        this.name = "GitHubRequestError";
    }
}

export function classifyGitHubError(stderr: string): GitHubRequestError {
    const diagnostic = stderr.toLowerCase();
    const statusMatch = stderr.match(/\(HTTP (\d{3})\)\s*$/im);
    const status = statusMatch ? Number(statusMatch[1]) : undefined;

    if (status === 429 || (status === 403 && diagnostic.includes("rate limit"))) {
        return new GitHubRequestError(
            "RATE_LIMIT",
            "GitHub API rate limit reached. " +
            "Even GitHub needs a fucking break. " +
            "Wait for the rate limit to reset before retrying."
        );
    }

    if (status === 401 || diagnostic.includes("gh auth login")) {
        return new GitHubRequestError(
            "AUTHENTICATION",
            "GitHub authentication failed. " +
            "Run gh auth status to check your authentication."
        );
    }

    if (status === 403) {
        return new GitHubRequestError(
            "PERMISSION_DENIED",
            "GitHub refused the request. " +
            "Check your account permissions and API limits."
        );
    }

    if (status === 404) {
        return new GitHubRequestError(
            "NOT_FOUND",
            "The requested GitHub resource does not exist " +
            "or is inaccessible to your account."
        );
    }

    if (status !== undefined && status >= 500 && status <= 599) {
        return new GitHubRequestError(
            "SERVICE_UNAVAILABLE",
            "GitHub is experiencing a service error. " +
            "For once, this might not be your fault."
        );
    }

    return new GitHubRequestError(
        "REQUEST_FAILED",
        "GitHub CLI request failed. " +
        "Even GitHub has had enough of your shit."
    );
}