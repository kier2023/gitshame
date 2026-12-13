import type { CommitTimingAnalysis } from "../analysis/commitTiming.js";
import { pickRoast } from "./picker.js";

export function roastLateNightCommits(analysis: CommitTimingAnalysis): string {
    const {
        totalCommits,
        lateNightCommits,
        lateNightPercentage
    } = analysis;

    if (totalCommits === 0) {
        return pickRoast([
            "No commits. Apparently even your insomnia is unproductive.",
            "Nothing committed during the night. Or during the fucking day, for that matter.",
            "An entirely empty Git history. What an exhausting day of achieving fuck all. You pointless fuck.",
            "At least you're not sacrificing sleep for this imaginary fucking career of yours.",
            "You've managed to disappoint us without even getting out of bed.",
            "I'd question your sleeping habits, but I'm considerably more interested in what the fuck you do when you're awake."
        ]);
    }

    if (lateNightCommits === 0) {
        return pickRoast([
            "Not a single late-night commit. There's no way you're a fucking software developer.",
            "A healthy sleep schedule? Disgusting. Absolutely no commitment to the stereotype.",
            "You appear to understand how bedtime works. Fucking revolutionary.",
            "Look at you, getting eight hours of sleep like a smug little cunt that you are.",
            "No late-night commits. Apparently you've discovered that your employer doesn't own your fucking bedroom.",
            "A functional sleeping pattern. Shall we put that on your LinkedIn alongside all the other mundane shit you're proud of and that no one else actually gives a fuck about?",
            "Not a single commit after midnight. Either you're remarkably disciplined or your mum still turns the Wi-Fi off.",
            "Apparently you're capable of closing your laptop without experiencing a fucking identity crisis.",
            "You go to bed at a reasonable hour. Congratulations on successfully completing an activity mastered by domestic livestock.",
            "A developer who sleeps. What a spectacularly disappointing cunt you are."
        ]);
    }

    if (lateNightPercentage <= 10 || lateNightCommits < 5) {
        return pickRoast([
            `${lateNightCommits} commits between midnight and 5 AM. Were the bugs keeping you awake or was it the existential dread?`,
            "Apparently poor decisions aren't exclusively a daytime activity.",
            "Nothing good happens after midnight, especially when you've got write access.",
            "Imagine opening your IDE when you could be having a perfectly respectable wank and going to sleep.",
            "Your evening entertainment occasionally consists of arguing with a fucking compiler. How riveting.",
            "The occasional midnight commit. Because apparently you hadn't disappointed yourself enough during office hours.",
            "Some people make regrettable decisions after midnight involving alcohol and ex-partners. You involve Git.",
            "Have you considered that being a tired cunt might not improve your ability to write software?",
            "Apparently your laptop occasionally receives the sort of attention your bed can only fucking dream of.",
            "One minute you're checking something before bed. The next you're sitting there in your pants debugging somebody else's bollocks."
        ]);
    }

    if (lateNightPercentage <= 25) {
        return pickRoast([
            `${lateNightPercentage.toFixed(2)}% of your commits happen between midnight and 5 AM. Your circadian rhythm has an unresolved merge conflict. Do you even know what circadian means or should I talk to you like a thick cunt?`,
            "Your sleep schedule is apparently maintained on an abandoned branch.",
            `${lateNightCommits} late-night commits. Your bed has filed a missing person report.`,
            "Your idea of a late-night adventure is apparently updating fucking dependencies.",
            "You're sitting in your underwear at three in the morning arguing with a compiler. Where exactly did your life take this catastrophic fucking turn?",
            "Your employer has somehow convinced you that exhaustion is a personality trait. What an accommodating little prick you are.",
            "Have you considered spending some of that time getting your leg over instead of getting your code over the fucking finish line?",
            "You probably look like a Victorian chimney sweep after a particularly aggressive production deployment.",
            "Your sleeping pattern has the structural integrity of a wet fucking cardboard box.",
            "The only thing getting any action in your bedroom is your fucking keyboard.",
            "Your body is begging for sleep and you're responding with another fucking pull request.",
            "You're sacrificing perfectly good REM sleep to produce code that somebody will inevitably describe as shit during tomorrow's review."
        ]);
    }

    return pickRoast([
        `${lateNightPercentage.toFixed(2)}% of your commits happen between midnight and 5 AM. What the actual fuck are you doing with your life?`,
        "Have you considered that the bugs you're fixing at 3 AM might be caused by the code you wrote at 3 AM?",
        "Your sleep schedule isn't broken. It's been fucking deprecated.",
        "Even the fucking bats have a healthier work-life balance than you.",
        "The only thing separating you from a Victorian workhouse employee is that you're voluntarily doing this shit.",
        "You're voluntarily sitting in a dark room, staring at a glowing rectangle and getting angry at punctuation. What a fucking existence.",
        "Your relationship with your IDE is beginning to resemble a particularly depressing marriage.",
        "At this point, your mattress is just an expensive piece of fucking decorative furniture.",
        "You absolute nocturnal cunt. I literally can't even be fucked to finish this insult because it's currently 02:04 in the morning for me, we have something in the common I guess. Prick.",
        "Your bedroom probably smells like stale coffee, warm electronics and the gradual decomposition of professional ambition.",
        "Your idea of getting lucky at three in the morning is apparently a successful fucking compilation.",
        "I'd recommend counting sheep, but you'd probably open a fucking Jira ticket for each one.",
        "Somewhere, an owl is looking through your window wondering why this particular dickhead refuses to go to bed.",
        "You've turned software development into a miserable fucking endurance sport for people who consider daylight an inconvenience.",
        "Imagine sacrificing hundreds of perfectly good sleeping hours just to produce something your colleagues will eventually rewrite anyway.",
        "Your employer probably doesn't even know you're doing this. You're voluntarily shagging your own work-life balance whilst nobody's fucking watching.",
        "Congratulations on discovering the only occupation where you can spend an entire night touching yourself emotionally through a keyboard.",
        "A compiler doesn't love you. It doesn't care about you. And judging by these statistics, you're still going to spend another fucking night trying to please it."
    ]);
}

export function roastWeekendCommits(analysis: CommitTimingAnalysis): string {
    const {
        totalCommits,
        weekendCommits,
        weekendPercentage
    } = analysis;

    if (totalCommits === 0) {
        return pickRoast([
            "You've taken every weekend off. And apparently every weekday too.",
            "An impressive commitment to work-life balance, achieved by completely removing the fucking work.",
            "No weekend commits. No weekday commits. What a remarkably consistent waste of life.",
            "Your entire development schedule appears to consist of annual fucking leave.",
            "You can't be accused of working weekends when there's fuck all evidence that you work at all.",
            "Even your repository is wondering when you're going to get off your arse."
        ]);
    }

    if (weekendCommits === 0) {
        return pickRoast([
            "No weekend commits. Congratulations on having a fucking life.",
            "You understand the concept of a weekend. An endangered trait among developers.",
            "Two entire days without Git. If you don't want to be a software engineer, then at least do some fucking work.",
            "Look at you, behaving like a functioning member of society instead of an ass-licking lapdog.",
            "Apparently you have interests outside of software development. Either put some effort into your career or find another hobby for fuck's sake.",
            "Not a single weekend commit. Your employer must be devastated that you're not a completely exploitable cunt.",
            "You've successfully discovered the concept of fucking off at five on a Friday.",
            "A developer with boundaries. Somebody inform HR before this dangerous ideology spreads.",
            "You spend your weekends doing something other than debugging. Shall we erect a fucking statue?",
            "Apparently your personality extends beyond a GitHub contribution graph. How deeply fucking unusual."
        ]);
    }

    if (weekendPercentage <= 15 || weekendCommits < 5) {
        return pickRoast([
            `${weekendCommits} weekend commits. You do realise Saturday and Sunday aren't fucking environment variables?`,
            "Apparently disappointment is available seven days a week.",
            "Even God took Sunday off, and he was working on a significantly bigger project than whatever shite you're maintaining.",
            "Your weekend occasionally includes software development. What a fucking thrilling individual you must be.",
            "Imagine declining a perfectly good trip to the pub because you've got some JSON to fucking rearrange.",
            "You've voluntarily donated some of your weekend to a computer. The computer remains understandably indifferent by the way.",
            "Your employer already gets five days of your miserable existence. Don't start giving the cunt free samples.",
            "Somewhere, a perfectly good pint is going unconsumed because you're arsing around with Git.",
            "You occasionally spend your weekends doing the same shit you complained about all week. Fascinating psychological consistency.",
            "Apparently the prospect of doing absolutely anything enjoyable occasionally loses to the excitement of a fucking commit."
        ]);
    }

    if (weekendPercentage <= 35) {
        return pickRoast([
            `${weekendPercentage.toFixed(2)}% of your commits happen on weekends. I take it your project manager is a cunt?`,
            "Your idea of a relaxing weekend is apparently resolving merge conflicts. Have you ever heard of grass?",
            "Have you considered a hobby that doesn't require version control, you miserable bastard?",
            "Somewhere, your family is enjoying a Sunday roast whilst you're being defeated by a missing fucking semicolon.",
            "Your weekends have all the recreational value of a mandatory corporate training seminar.",
            "You've managed to turn your Saturday afternoon into an unpaid extension of Friday's bollocks.",
            "Most people spend Sundays recovering from Saturday night. You're recovering a fucking database.",
            "You probably consider a successful build to be adequate compensation for missing an entire social occasion.",
            "Your weekend plans read like the itinerary of someone being punished by a particularly vindictive project manager.",
            "There's an entire world outside your fucking window, and you're inside arguing with package.json.",
            "Have you ever considered that your employer's inability to organise a project isn't actually your fucking problem?",
            "You're spending your leisure time manufacturing more technical debt. What a spectacularly self-sustaining little shitshow."
        ]);
    }

    return pickRoast([
        `${weekendPercentage.toFixed(2)}% of your commits happen on weekends. Even your unpaid overtime has unpaid overtime.`,
        "Your work-life balance is a fucking rounding error.",
        "Some people spend weekends with loved ones. You spend yours with Git.",
        "The concept of recreational activity appears to have been removed in your latest release.",
        "Your employer gets five days of your miserable fucking existence. Why are you donating the other two?",
        "Imagine sacrificing your entire social life and still producing code that needs a fucking review.",
        "You've successfully recreated the Victorian working week, except the factory owner doesn't even need to fucking ask.",
        "You're not a dedicated developer. You're a walking advertisement for the abolition of unpaid overtime.",
        "Your idea of a romantic weekend away is probably working from a different fucking directory.",
        "Some people get absolutely shitfaced on Saturday nights. You update dependencies. I'd rather listen to the drunk.",
        "You've somehow managed to turn the concept of a weekend into a fucking subscription service for your employer.",
        "Your colleagues are enjoying their lives whilst you're spending Sunday afternoon trying to centre a fucking div.",
        "Your GitHub contribution graph looks lovely. Shame it appears to have been fertilised with the remains of your social life.",
        "You absolute corporate bootlicking cunt. At least negotiate a fucking salary increase before surrendering your weekends.",
        "Your laptop has become the electronic equivalent of a controlling partner, and you're apparently quite happy with the arrangement.",
        "I'd suggest taking a holiday, but you'd probably spend the entire fucking flight reviewing pull requests.",
        "You could spend the weekend shagging, drinking, travelling or doing literally anything worthwhile. Instead, you're voluntarily maintaining JavaScript.",
        "Imagine lying on your deathbed reminiscing about all those beautiful Saturday afternoons you spent fucking about with npm.",
        "You don't need another development framework. You need a fucking hobby, a pint and somebody to confiscate your laptop.",
        "Your weekends have been successfully merged into your working week. Unfortunately, nobody remembered to preserve your fucking dignity."
    ]);
}