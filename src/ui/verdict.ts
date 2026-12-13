import chalk from "chalk";
import boxen from "boxen";

import type { DignityResult } from "../scoring/dignity.js";
import { renderSection } from "./formatting.js";

export function renderVerdict(dignity: DignityResult, developer: boolean = false): void {
    renderSection("03 / THE VERDICT");

    const heading = developer ? "D E V E L O P E R   D I G N I T Y" : "R E P O S I T O R Y   D I G N I T Y";

    const { score, verdict } = dignity;

    const colour = score === null ? "gray" : score >= 80 ? "green" : score >= 50 ? "yellow" : "red";
    const style = chalk[colour];
    const barWidth = 20;
    const filled = score === null ? 0 : Math.round((score / 100) * barWidth);

    const progressBar =
        style("█".repeat(filled)) +
        chalk.dim("░".repeat(barWidth - filled));

    const content = [
        chalk.dim(heading),
        "",
        style.bold(score === null ? "N/A" : `${score} / 100`),
        "",
        progressBar,
        "",
        style.bold(verdict)
    ].join("\n");

    console.log(
        boxen(content, {
            padding: 1,
            margin: 1,
            borderStyle: "double",
            borderColor: colour,
            textAlignment: "center"
        })
    );

    console.log(
        chalk.dim("\nProcess completed successfully. Unlike your pathetic career.")
    );
}