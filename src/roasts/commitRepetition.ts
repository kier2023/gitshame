import type { CommitRepetitionAnalysis } from "../analysis/commitRepetition.js";
import { pickRoast } from "./picker.js";

export function roastCommitRepetition(analysis: CommitRepetitionAnalysis): string {
    const {
        analysedCommits,
        duplicatePercentage,
        duplicateCommits,
        mostRepeatedMessages
    } = analysis;

    if (analysedCommits === 0) {
        return pickRoast([
            "Nothing to repeat. Nothing to admire either.",
            "No analysable commits. Difficult to establish a pattern of incompetence when you've achieved fuck all.",
            "The prosecution would like to present Exhibit A: absolutely fucking nothing.",
            "Even your failures are failing to materialise.",
            "There's nothing here worth repeating, which is probably also true of your contributions in meetings.",
            "An astonishing amount of fuck all. At least you're consistent."
        ]);
    }

    if (duplicateCommits === 0) {
        return pickRoast([
            "An original thought on every commit? Is this why it takes you longer to write a commit message than it does to code?",
            "No repeated commit messages. Tell your AI subscription to stop taking all the fucking credit.",
            "A different commit message every time. Congratulations on discovering the fucking alphabet.",
            "Not a single repeated message. You must be absolutely fucking unbearable at a dinner party.",
            "Look at you, expressing yourself differently every time. The fucking Shakespeare of dependency updates.",
            "Originality in every commit message. Shame your entire personality is probably copied from a senior developer on YouTube.",
            "You've successfully avoided repeating yourself. Perhaps you could demonstrate the same restraint during a stand-up.",
            "No repetition detected. Go and polish your LinkedIn profile, you self-congratulatory prick.",
            "An apparently limitless vocabulary. I bet you call yourself a thought leader, you insufferable cunt.",
            "Every commit message is unique. Nobody gives a fuck, but well done."
        ]);
    }

    const mostRepeated = mostRepeatedMessages[0];

    if (!mostRepeated) {
        return "Your commit history is repetitive enough to warrant a fucking complaint.";
    }

    const subject = mostRepeated.subject.replace(
        /[\u0000-\u001f\u007f-\u009f]/g,
        ""
    );

    const count = mostRepeated.count;

    if (duplicatePercentage > 50) {
        return pickRoast([
            `${duplicatePercentage.toFixed(2)}% of your analysed commits repeat an earlier message. Imagine having access to the entirety of the English language and still being this repetitive a cunt.`,
            "I've seen more literary variety in the instructions for inserting a fucking suppository.",
            "Your keyboard has 104 keys and apparently you only use fucking four of them: Ctrl, C, V and Enter.",
            "Your Git history reads like a photocopier having a nervous breakdown.",
            "You could replace your entire commit history with a single recording of someone repeatedly shouting 'I haven't got a fucking clue'.",
            "I've seen more original material in the contents of a septic tank.",
            "Your clipboard has contributed more to this repository than your fucking imagination.",
            "Even a malfunctioning self-checkout occasionally comes out with something different.",
            "You're not documenting software development. You're producing the extended remix of a catastrophic fuck-up.",
            "Your Git history has the creative diversity of a prison menu.",
            "Somewhere between your first commit and your latest, your vocabulary apparently got flushed down the fucking toilet.",
            "I'd tell you to learn some new words, but you'd probably commit the fucking dictionary under 'update'.",
            "Your commit history looks like someone repeatedly wiping their arse with the same sheet of toilet paper and expecting a different result.",
            "If your code is as repetitive as your commit messages, your repository is probably held together by duplicated shite and misplaced confidence.",
            "How the fuck do you manage to plagiarise yourself this extensively and still call it professional development?"
        ]);
    }

    if (count >= 10) {
        return pickRoast([
            `You've committed "${subject}" ${count} fucking times. At what point did you consider doing it properly?`,
            `"${subject}" appears ${count} times. Was the first attempt just a fucking rehearsal?`,
            "Ctrl+C and Ctrl+V aren't a fucking development methodology.",
            `${count} occurrences of "${subject}". Were you fixing software or repeatedly failing to pull your head out of your arse?`,
            `You've written "${subject}" ${count} times. Even a fucking parrot would have expanded its vocabulary by now.`,
            `"${subject}" again? Fuck me, even the Catholic Church has updated its material occasionally.`,
            `${count} identical commit messages. I've seen more convincing evidence of progress from a dog trying to shag a cushion.`,
            "Your Git history is beginning to resemble the minutes of a meeting where everyone has forgotten why they're there.",
            `You've immortalised "${subject}" in Git history ${count} times. Apparently the first few monuments to your incompetence weren't sufficient.`,
            "You're the reason the phrase 'lessons learned' has become meaningless corporate bollocks.",
            "I'd ask what you've changed, but judging by your Git history, fuck all has changed intellectually.",
            "At this point, your commit messages are less a historical record and more a fucking recurring direct debit."
        ]);
    }

    if (count >= 5) {
        return pickRoast([
            `${count} commits titled "${subject}". Have you considered expanding your vocabulary beyond the fucking clipboard?`,
            `You've written "${subject}" ${count} times. Were you hoping repetition would eventually make it sound intelligent?`,
            `"${subject}", again? Your Git history has the plot development of a particularly shit episode of EastEnders.`,
            `${count} identical commit messages. You absolute fucking cunt of habit.`,
            "I've heard more varied excuses from a bloke caught with his trousers round his ankles.",
            "Your commit messages have all the originality of a cover band performing in a fucking Wetherspoons.",
            `Apparently "${subject}" is the intellectual ceiling we're working with here.`,
            "Your colleagues must be absolutely thrilled to discover that every technical change is described using the same fucking sentence.",
            "The human brain contains billions of neurons. It's a shame yours appear to be operating on a fucking rota.",
            "You've managed to turn documenting your work into a repetitive administrative wank.",
            "There's a fine line between consistency and being a boring cunt. You've made that line considerably less fine."
        ]);
    }

    return pickRoast([
        `"${subject}" appears ${count} times. Apparently déjà vu is a development methodology.`,
        "A few repeated commit messages. Not quite plagiarism, but you're certainly boring yourself. And me. FUCK.",
        `${duplicatePercentage.toFixed(2)}% duplicate occurrences. Even your mistakes are becoming reusable components.`,
        "A little bit of repetition. Even your vocabulary occasionally can't be fucking arsed.",
        `"${subject}" again? Was there genuinely nothing else rattling around inside your thick fucking skull?`,
        "You've repeated yourself. How wonderfully fucking tedious.",
        "A mostly original Git history, punctuated by the occasional intellectual skid mark.",
        "Not enough repetition to be catastrophic, but just enough to establish that you're occasionally a lazy prick.",
        "Even your documentation is beginning to develop the conversational qualities of a drunk uncle at Christmas.",
        "Apparently recycling extends beyond household waste and into whatever shit you're committing.",
        "A few duplicate messages. Shall we blame the clipboard, or would you like to take some fucking responsibility?",
        "You're not quite a repetitive cunt yet, but you're certainly demonstrating potential."
    ]);
}