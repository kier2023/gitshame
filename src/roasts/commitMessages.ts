import type { CommitMessageAnalysis } from "../analysis/commitMessages.js";
import { pickRoast } from "./picker.js";

export function roastCommitMessages(analysis: CommitMessageAnalysis): string {
    const {
        totalCommits,
        vagueMessages,
        vaguePercentage
    } = analysis;

    if (totalCommits === 0) {
        return pickRoast([
            "Zero commits. All that fucking confidence and nothing to show for it.",
            "There's no evidence because you've achieved absolutely fuck all.",
            "I'd insult your work, but apparently you haven't done any.",
            "An empty repository. Finally, a codebase that accurately reflects your fucking contribution.",
            "You've installed GitShame before writing any code. What a spectacularly backwards cunt you are.",
            "Not a single commit. What exactly have you been doing, wanking into the documentation?",
            "Your repository contains approximately the same amount of useful material as the inside of your fucking skull.",
            "You've managed to create a directory. Shall we contact the fucking press?",
            "Even your technical debt is unemployed.",
            "Fucking magnificent. Another self-proclaimed software engineer with absolutely no evidence of either software or engineering."
        ]);
    }

    if (vagueMessages === 0) {
        return pickRoast([
            `${totalCommits} commits and not a single vague message detected. Your reliance on AI doesn't make you any less of a cunt.`,
            "Apparently you can articulate your thoughts. How fucking inconvenient for us.",
            "Competent commit messages? Tell your AI assistant I said well done, you talentless prick.",
            "Well-written commit messages. Shall we organise a fucking parade and let you wank from the balcony?",
            "Congratulations on successfully converting thoughts into sentences. A monumental fucking achievement for a fully grown adult.",
            "Look at you, documenting your work like a smug fat cunt.",
            "Immaculate commit messages. I suspect you're an absolute nightmare to sit next to in a code review.",
            "Not a single vague message. Have you considered getting your head out of your own arse?",
            "You're probably the sort of prick who corrects someone's grammar in a pull request whilst introducing six fucking regressions.",
            "Excellent documentation. It's a shame we can't measure just exactly how fucking insufferable you are in meetings."
        ]);
    }

    if (vaguePercentage <= 5) {
        return pickRoast([
            `Only ${vagueMessages} vague commit messages out of ${totalCommits}. Congratulations on meeting the bare fucking minimum.`,
            `${vagueMessages} vague commit messages. You were doing so well before your brain decided to fuck off for lunch.`,
            "Your commit messages are mostly coherent. Unfortunately, GitShame doesn't award medals for basic fucking literacy.",
            "Mostly competent, with the occasional skid mark across an otherwise respectable Git history.",
            "You clearly know how to document your work. That makes the shit commit messages a deliberate act of being a cunt.",
            "A relatively clean Git history. Like finding a used condom in an otherwise immaculate hotel room.",
            "You've demonstrated that you're capable of writing decent commit messages. What's your fucking excuse for the rest?",
            "Almost respectable. Unfortunately, being occasionally shit is still being shit.",
            "I'd congratulate you, but I suspect you've already spent enough time sucking your own limp cock."
        ]);
    }

    if (vaguePercentage <= 20) {
        return pickRoast([
            `${vaguePercentage.toFixed(2)}% of your commit messages are vague. Is forming a complete fucking sentence outside your skill set?`,
            `You've written ${vagueMessages} vague commit messages. Even the instructions on a packet of condoms are more informative.`,
            "Your commit history reads like someone trying to explain a crime without incriminating themselves.",
            "Some developers leave documentation. You leave a trail of shit for the next poor cunt to follow.",
            "Your colleagues shouldn't need to conduct a fucking séance every time they want to establish what you've changed.",
            "You write commit messages like a politician explaining why his cock was in somebody else's wife.",
            "Git gave you an opportunity to explain yourself and you responded with the literary equivalent of a wet fart.",
            "You're the sort of inconsiderate cunt who leaves a mess in the communal kitchen and assumes someone else will deal with it.",
            "Reading your Git history feels like trying to extract a confession from a particularly thick fucking toddler.",
            "I hope your next developer writes their handover notes with exactly the same disregard for your existence."
        ]);
    }

    return pickRoast([
        `${vaguePercentage.toFixed(2)}% of your commit messages are vague. Your Git history is a fucking ransom note written by someone who failed English.`,
        `${vagueMessages} vague commit messages. Were you being paid by the character, or have you always been a miserably fat and lazy cunt?`,
        "Future maintainers will need a forensic linguist, a bottle of whisky and considerably lower expectations of humanity to understand this absolute horse shit of code.",
        "I've seen more comprehensive documentation on the back of a fucking pregnancy test.",
        "Your commit history has the literary sophistication of a cock drawn on a toilet cubicle wall.",
        "Archaeologists reconstructed entire civilisations from fragments of pottery. They'd take one look at your Git history and tell you to go fuck yourself.",
        "You're the sort of cunt who commits 'fixed', fucks off on annual leave and leaves everybody else to establish what the fuck you broke.",
        "Your colleagues aren't maintaining software. They're conducting a fucking post-mortem on your decision-making.",
        "Every vague commit is another little monument to your spectacular inability to give a shit.",
        "I'd ask you to document your work, but I suspect you'd struggle to write instructions for getting your own trousers off.",
        "Your approach to documentation is apparently to shit on the floor and let the next developer identify what you had for dinner.",
        "Somewhere, a recruitment agency is desperately trying to justify the commission they received for placing you.",
        "You absolute fucking liability. Git literally provides a dedicated field for explaining your changes and you've treated it like an optional GCSE question.",
        "If your technical knowledge is anywhere near as comprehensive as your commit messages, your employer has been financially supporting a fucking illusion.",
        "I've had more informative conversations with a self-service checkout telling me there's an unexpected item in the bagging area.",
        "Your Git history isn't a record of software development. It's a collection of written apologies waiting to fucking happen. Or perhaps you're still unemployed, thank fuck.",
        "The most impressive thing about your commit history is that someone presumably interviewed you and decided you were worth paying.",
        "You could automate your entire documentation process by repeatedly slapping your bollocks against the keyboard, and I doubt anyone would notice the difference."
    ]);
}