#!/usr/bin/env node

import chalk from "chalk";
import { renderBanner } from "./ui/banner.js";
import { renderTerminalReport } from "./ui/terminal.js";
import { isGitRepository } from "./git/repository.js";
import { getCommitHistory } from "./git/history.js";
import { buildReport } from "./report/builder.js";
import { parseOptions } from "./commands/options.js";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { renderPlaque } from "./ui/plaque.js";
import { getRepository, getAccessibleRepositories } from "./github/repositories.js";
import { getRemoteRepositorySnapshot } from "./github/history.js";
import type { Commit } from "./git/history.js";
import { getAuthenticatedIdentity, resolveInvestigationIdentity } from "./github/identity.js";
import { filterCommitsByIdentity } from "./github/attribution.js";
import { aggregateGitHubHistory } from "./github/aggregate.js";
import { getSnapshotAttributedCommits } from "./github/commitAttribution.js";

const options = parseOptions();

renderBanner();

try {
    let commits: Commit[];
    let githubUsername: string | undefined;

    if (options.github) {
        console.log(
            chalk.cyan("\n---> 🔎 Establishing the identity of the suspect...")
        );

        const identity = options.author === undefined ? {
            method: "email" as const,
            ...getAuthenticatedIdentity()
        } : resolveInvestigationIdentity(options.author);

        const user = identity.user;
        const emails = identity.method === "email" ? identity.verifiedEmails : [];

        githubUsername = user.login;

        console.log(
            chalk.green(`---> ✅ Suspect identified: @${user.login}`)
        );

        console.log(
            chalk.dim(identity.method === "email" ? "Attribution method: verified email identities." : "Attribution method: GitHub commit records.")
        );

        console.log(
            chalk.dim("Your right to remain silent is irrelevant. Git has receipts.")
        );

        const repositories = getAccessibleRepositories();

        console.log(
            chalk.green(
                `---> ✅ ${repositories.length} accessible repositories discovered.`
            )
        );

        console.log(
            chalk.yellow("\nOh, for fuck's sake. This could be incriminating.\n")
        );

        const startedAt = performance.now();

        const result = aggregateGitHubHistory(
            repositories,
            user,
            emails,
            (current, total) => {
                console.log(
                    chalk.dim(
                        `    [${current}/${total}] Gathering incriminating evidence...`
                    )
                );
            },
            undefined,
            identity.method === "github" ? (snapshot, repository) => getSnapshotAttributedCommits(
                repository,
                user,
                snapshot
            )
            : undefined
        );

        const duration = (
            (performance.now() - startedAt) / 1000
        ).toFixed(2);

        console.log(
            chalk.cyan("\n---> INVESTIGATION SUMMARY")
        );

        console.log(
            `    Repositories discovered: ${result.repositoriesDiscovered}`
        );

        console.log(
            `    Repositories analysed:   ${result.repositoriesAnalysed}`
        );

        console.log(
            `    Repositories failed:     ${result.repositoriesFailed}`
        );

        console.log(
            `    Evidence retrieved:      ${result.totalCommitsRetrieved.toLocaleString("en-GB")}`
        );

        console.log(
            `    Attributed commits:      ${result.attributedCommits.toLocaleString("en-GB")}`
        );

        console.log(
            `    Duplicates dismissed:    ${result.duplicateCommitsRemoved.toLocaleString("en-GB")}`
        );

        console.log(
            `    Investigation duration:  ${duration}s`
        );

        if (result.repositoriesFailed > 0) {
            throw new Error(
                "Investigation incomplete. Verdict withheld. " +
                `${result.repositoriesFailed} repositories could not be analysed.`
            );
        }

        commits = result.commits;

        console.log(
            chalk.green(
                `\n---> ✅ ${commits.length.toLocaleString("en-GB")} unique commits admitted as evidence.`
            )
        );

        console.log(
            chalk.dim("The prosecution is ready to ruin your fucking day.")
        );

    } else if (options.repo !== undefined) {
        console.log(
            chalk.cyan("\n---> 🔎 Locating the crime scene on GitHub...")
        );

        const repository = getRepository(options.repo);
        const identity = options.author !== undefined ? resolveInvestigationIdentity(options.author) : undefined;

        console.log(
            chalk.green(`---> ✅ Repository located: ${repository.full_name}`)
        );

        console.log(
            chalk.dim("You can run, but you can't fucking hide.")
        );

        console.log(
            chalk.cyan("\nRetrieving incriminating evidence...")
        );

        const snapshot = getRemoteRepositorySnapshot(repository);

        commits = snapshot.commits;

        console.log(
            chalk.green(`---> ✅ ${commits.length.toLocaleString("en-GB")} commits retrieved.`)
        );

    if (identity !== undefined) {
        githubUsername = identity.user.login;

        const totalCommits = commits.length;

        if (identity.method === "email") {
            commits = filterCommitsByIdentity(
                commits,
                identity.user,
                identity.verifiedEmails
            );
        } else {
            console.log(
                chalk.dim("Cross-examining GitHub's commit attribution records...")
            );

            commits = getSnapshotAttributedCommits(
                repository,
                identity.user,
                snapshot
            );
        }

            console.log(
                chalk.cyan(`\n---> 🔎 Isolating evidence against @${identity.user.login}...`)
            );

            console.log(
                chalk.green(`---> ✅ ${commits.length.toLocaleString("en-GB")} attributed commits.`)
            );

            console.log(
                chalk.dim(`${(totalCommits - commits.length).toLocaleString("en-GB")} unrelated commits dismissed.`)
            );

            console.log(
                chalk.dim("Other people's incompetence is not your fucking responsibility.")
            );
        }
    } else {
        if (!isGitRepository()) {
            console.error(
                chalk.bold.red("\n---> ❎ ERROR: This isn't a fucking Git repository ffs.")
            );

            console.error(
                chalk.dim("We haven't even started and you've already disappointed us.")
            );

            process.exitCode = 1;
        } else {
            console.log(
                chalk.green("\n---> ✅ Git repository detected.")
            );

            console.log(
                chalk.dim("Congratulations. You've mastered the absolute fucking basics.")
            );
        }

        commits = process.exitCode === 1 ? [] : getCommitHistory();
    }

    if (process.exitCode !== 1) {
        const report = buildReport(commits);

        if (options.plaque) {
            const outputPath = resolve(
                process.cwd(),
                options.output ?? "gitshame.svg"
            );

            writeFileSync(
                outputPath,
                renderPlaque(
                    report,
                    githubUsername,
                    options.github ? "github" : "repository"
                ),
                {
                    encoding: "utf8",
                    flag: options.force ? "w" : "wx"
                }
            );

            console.log(
                chalk.green("\n---> ✅ Certificate of professional disgrace generated.")
            );

            console.log(chalk.dim(outputPath));

            console.log(
                chalk.yellow("\nGo on. Put that on your fucking CV.")
            );
        } else {
            renderTerminalReport(
                report,
                options.github === true || options.author !== undefined
            );
        }
    }
} catch (error) {
    console.error(
        chalk.red("\nGitShame encountered an unexpected error.")
    );

    const message = error instanceof Error ? error.message : String(error);

    console.error(
        chalk.dim(message.replace(/[\u0000-\u001f\u007f-\u009f]/g, " "))
    );

    process.exitCode = 1;
}