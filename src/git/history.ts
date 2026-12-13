import { runProcess } from "../utils/process.js";
import { isGitObjectId } from "./objectId.js";

export interface Commit {
    hash: string;
    author: string;
    authorEmail: string;
    date: string;
    subject: string;
}

function isValidCommitDate(value: string): boolean {
    if ((value.length !== 20 && value.length !== 25) || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {
        return false;
    }

    const timestamp = Date.parse(value);

    if (!Number.isFinite(timestamp)) {
        return false;
    }

    const localDate = value.slice(0, 19);
    const localTimestamp = Date.parse(`${localDate}Z`);

    if (!Number.isFinite(localTimestamp)) {
        return false;
    }

    return new Date(localTimestamp).toISOString().slice(0, 19) === localDate;
}
export function parseCommitHistory(output: string): Commit[] {
    if (output === "") {
        return [];
    }

    if (!output.endsWith("\0")) {
        throw new Error(
            "Incomplete Git history detected. " +
            "The evidence is inadmissible."
        );
    }

    const fields = output.split("\0");
    fields.pop();

    if (fields.length % 5 !== 0) {
        throw new Error(
            "Unexpected Git history format."
        );
    }

    const commits: Commit[] = [];

    for (let i = 0; i < fields.length; i += 5) {
        const [hash, author, authorEmail, date, subject] =
            fields.slice(i, i + 5);

        if (!isGitObjectId(hash)) {
            throw new Error(
                "Invalid commit hash detected in Git history."
            );
        }

        if (!isValidCommitDate(date)) {
            throw new Error(
                "Invalid commit timestamp detected in Git history."
            );
        }

        commits.push({
            hash,
            author,
            authorEmail,
            date,
            subject
        });
    }

    return commits;
}

export function getCommitHistory(
    repositoryPath: string = process.cwd(),
    env: NodeJS.ProcessEnv = process.env,
    timeoutMs: number = 60000
): Commit[] {
    const result = runProcess(
        "git",
        [
            "log",
            "--all",
            "--no-notes",
            "--no-show-signature",
            "--no-color",
            "-z",
            "--format=%H%x00%an%x00%ae%x00%aI%x00%s"
        ],
        {
            cwd: repositoryPath,
            env,
            timeoutMs
        }
    );

    if (result.status !== 0) {
        throw new Error(
            "Git history retrieval failed. " +
            "The evidence could not be recovered."
        );
    }

    return parseCommitHistory(result.stdout);
}