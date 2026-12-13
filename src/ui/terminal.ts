import chalk from "chalk";
import type { GitShameReport } from "../report/builder.js";
import { roastCommitMessages } from "../roasts/commitMessages.js";
import { roastLateNightCommits, roastWeekendCommits } from "../roasts/commitTiming.js";
import { roastCommitRepetition } from "../roasts/commitRepetition.js";
import { renderSection, renderStatistic, formatPercentage } from "./formatting.js";
import { renderVerdict } from "./verdict.js";

export function renderTerminalReport(report: GitShameReport, developer: boolean = false): void {
    const {
        totalCommits,
        messageAnalysis,
        timingAnalysis,
        repetitionAnalysis,
        dignity
    } = report;

    renderSection("01 / THE EVIDENCE");

    renderStatistic(
        "Commits investigated",
        totalCommits.toLocaleString()
    );

    renderStatistic(
        "Vague commit messages",
        formatPercentage(
            messageAnalysis.vagueMessages,
            messageAnalysis.vaguePercentage
        )
    );

    renderStatistic(
        "Late-night commits",
        formatPercentage(
            timingAnalysis.lateNightCommits,
            timingAnalysis.lateNightPercentage
        )
    );

    renderStatistic(
        "Weekend commits",
        formatPercentage(
            timingAnalysis.weekendCommits,
            timingAnalysis.weekendPercentage
        )
    );

    renderStatistic(
        "Unique commit messages",
        repetitionAnalysis.uniqueMessages.toLocaleString()
    );

    renderStatistic(
        "Repeated commit messages",
        repetitionAnalysis.repeatedMessages.toLocaleString()
    );

    renderStatistic(
        "Duplicate occurrences",
        formatPercentage(
            repetitionAnalysis.duplicateCommits,
            repetitionAnalysis.duplicatePercentage
        )
    );

    console.log(
        chalk.bold.cyan("\n  MOST REPEATED COMMIT MESSAGES")
    );

    if (repetitionAnalysis.mostRepeatedMessages.length === 0) {
        console.log(
            chalk.dim("  Nothing incriminating. How fucking disappointing.")
        );
    } else {
        for (const message of repetitionAnalysis.mostRepeatedMessages) {
            const safeSubject = message.subject.replace(
                /[\u0000-\u001f\u007f-\u009f]/g,
                ""
            );

            console.log(
                `  ${chalk.yellow(`${message.count}x`.padEnd(5))}${chalk.dim(safeSubject)}`
            );
        }
    }

    renderSection("02 / THE PROSECUTION");

    const charges = [
        {
            title: "COMMIT MESSAGE NEGLIGENCE",
            roast: roastCommitMessages(messageAnalysis)
        },
        {
            title: "CRIMES AGAINST SLEEP",
            roast: roastLateNightCommits(timingAnalysis)
        },
        {
            title: "WEEKEND MISCONDUCT",
            roast: roastWeekendCommits(timingAnalysis)
        },
        {
            title: "CRIMINAL REPETITION",
            roast: roastCommitRepetition(repetitionAnalysis)
        }
    ];

    for (const [index, charge] of charges.entries()) {
        const chargeNumber = String(index + 1).padStart(2, "0");

        console.log();
        console.log(
            chalk.bold.red(`  CHARGE ${chargeNumber} — ${charge.title}`)
        );

        console.log(
            chalk.yellow(`  ${charge.roast}`)
        );
    }

    renderVerdict(dignity, developer);
}