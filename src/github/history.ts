import { runProcess } from "../utils/process.js";
import { withTemporaryDirectory } from "../utils/temporaryDirectory.js";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { getCommitHistory } from "../git/history.js";
import type { GitHubRepository } from "./repositories.js";
import { createRemoteGitEnvironment } from "../git/environment.js";
import { isSafeRepositoryName } from "./repositoryName.js";
import { getCommitRevisions } from "../git/revisions.js";
import type { RepositorySnapshot } from "../git/snapshot.js";
import { createRepositorySnapshot } from "../git/snapshot.js";

export function getRemoteRepositorySnapshot(repository: GitHubRepository): RepositorySnapshot {
    if (!isSafeRepositoryName(repository.full_name)) {
        throw new Error(
            "Unsafe repository name detected. Investigation aborted."
        );
    }

    return withTemporaryDirectory(temporaryDirectory => {
        const repositoryPath = join(
            temporaryDirectory,
            "repository.git"
        );

        const globalConfigPath = join(
            temporaryDirectory,
            "isolated.gitconfig"
        );

        try {
            writeFileSync(globalConfigPath, "", {
                encoding: "utf8",
                flag: "wx",
                mode: 0o600
            });
        } catch {
            throw new Error(
                "Unable to initialise isolated Git configuration."
            );
        }

        const env = createRemoteGitEnvironment(globalConfigPath);

        const result = runProcess(
            "git",
            [
                "clone",
                "--bare",
                "--template=",
                "--filter=tree:0",
                "--quiet",
                "--config", "http.sslVerify=true",
                "--config", "http.followRedirects=false",
                "--config", "credential.helper=",
                "--config", "credential.https://github.com.helper=",
                "--config", "credential.https://github.com.helper=!gh auth git-credential",
                "--",
                `https://github.com/${repository.full_name}.git`,
                repositoryPath
            ],
            {
                cwd: temporaryDirectory,
                env,
                timeoutMs: 300000
            }
        );

        if (result.status !== 0) {
            throw new Error(
                "Remote repository retrieval failed. " +
                "The evidence could not be recovered."
            );
        }

        const commits = getCommitHistory(
            repositoryPath,
            env,
            120000
        );

        const revisions = getCommitRevisions(
            repositoryPath,
            env,
            120000
        );

        return createRepositorySnapshot(commits, revisions);
    });
}