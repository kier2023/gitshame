import chalk from "chalk";
import boxen from "boxen";

// Just makes your terminal pretty when using the command. I dunmo. Who gives a shit.
export function renderBanner(): void {
    const banner = [
        chalk.bold.red("╰（‵□′）╯ G I T S H A M E"),
        chalk.dim("Your Git history is admissible evidence."),
        "",
        chalk.white("A CLI that inspects your Git history and tells"),
        chalk.white("you exactly how shit you are at software development.")
    ].join("\n");

    console.log(
        boxen(banner, {
            padding: 1,
            margin: 1,
            borderStyle: "double",
            borderColor: "red",
            textAlignment: "center"
        })
    );

    console.log(
        chalk.bold.yellow("Let's find out how much of a fucking disaster you are.")
    )
};