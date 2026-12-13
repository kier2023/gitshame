import { runProcess } from "../utils/process.js";
import { isGitObjectId } from "./objectId.js";

export function parseRevisionHashes(output: string): string[] {
    if (output === "") {
        return [];
    }

    if (!output.endsWith("\n")) {
        throw new Error(
            "Incomplete Git revision output. " +
            "The evidence is inadmissible."
        );
    }

    const hashes = output.split(/\r?\n/);
    hashes.pop();

    const revisions = new Set<string>();

    for (const hash of hashes) {
        if (!isGitObjectId(hash)) {
            throw new Error(
                "Invalid Git revision hash detected."
            );
        }

        revisions.add(hash);
    }

    return [...revisions];
}

export function getCommitRevisions(repositoryPath: string = process.cwd(), env: NodeJS.ProcessEnv = process.env, timeoutMs: number = 60000): string[] {
    const result = runProcess(
        "git",
        [
            "rev-list",
            "--all",
            "--no-walk=unsorted"
        ],
        {
            cwd: repositoryPath,
            env,
            timeoutMs
        }
    );

    if (result.status !== 0) {
        throw new Error(
            "Unable to establish Git revision boundaries. " +
            "The evidence could not be secured."
        );
    }

    return parseRevisionHashes(result.stdout);
}