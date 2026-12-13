import chalk from "chalk";

export function renderSection(title: string): void {
    console.log();
    console.log(chalk.bold.cyan(title));
    console.log(chalk.dim("─".repeat(58)));
}

export function renderStatistic(label: string, value: string | number): void {
    console.log(
        `  ${chalk.dim(label.padEnd(30))}${chalk.bold(String(value))}`
    );
}

export function formatPercentage(count: number, percentage: number): string {
    return `${count.toLocaleString()} (${percentage.toFixed(2)}%)`;
}