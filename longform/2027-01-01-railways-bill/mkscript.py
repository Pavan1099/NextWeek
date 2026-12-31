"""Write script-part1.json / script-part2.json. Each row: (sec, kind, tts, sub or None, gap[, (chapter n, title)]).
kind: fact | opinion | joke | bridge. Numbers spelled out in tts, digits in sub. Voice: Kokoro af_heart, en-us, speed 1.05 (BRAND.md)."""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__))
P1 = [
 # S1 hook + thesis (caption-news)
 ('S1', 'fact', "On Monday afternoon, a new railway law reached the Rajya Sabha.", None, .3),
 ('S1', 'fact', "By that evening, the Rajya Sabha had passed it. By voice vote.", None, .3),
 ('S1', 'fact', "The next night, the Lok Sabha passed it too.", None, .4),
 ('S1', 'opinion', "Now, a lot of this bill is good. Some of it is overdue.", None, .3),
 ('S1', 'fact', "Throw a stone at a train, and you now face a penalty of three thousand rupees.", "Throw a stone at a train, and you now face a penalty of ₹3,000.", .3),
 ('S1', 'opinion', "Fine. I have no sympathy there.", None, .3),
 ('S1', 'opinion', "But tucked into the same bill is a power that worries me far more than any stone.", None, .3),
 ('S1', 'fact', "The government can pick any railway, call it a notified railway, and exempt it from any of the provisions of the Railways Act.", None, .6),
 ('S1', 'opinion', "So here's what I think. Fine the stone-throwers. But Parliament should not have signed a blank cheque in two days.", None, .3),
 ('S1', 'opinion', "That power needs limits written into the law before the first railway is notified.", None, .3),
 ('S1', 'opinion', "Some things, like compensation for passengers and inquiries into accidents, nobody should be able to switch off.", None, .6),
 ('S1', 'bridge', "Let me show you how I got there. Starting with those two days.", None, .3),
 # S2 ch1 what happened (news-package)
 ('S2', 'fact', "The Railways Act dates from nineteen eighty-nine. It's the rulebook for Indian tracks.", "The Railways Act dates from 1989. It's the rulebook for Indian tracks.", .3, (1, 'A 37-year-old law, rewritten in two days')),
 ('S2', 'fact', "Who runs a train. Who pays when a passenger is hurt. Who investigates when something goes wrong.", None, .3),
 ('S2', 'fact', "This amendment's statement of reasons is dated the twenty-fourth of December. Christmas Eve.", "This amendment's statement of reasons is dated 24 December. Christmas Eve.", .3),
 ('S2', 'fact', "On Monday the twenty-eighth, Railway Minister Ashwini Vaishnaw introduced it in the Rajya Sabha.", "On Monday 28 December, Railway Minister Ashwini Vaishnaw introduced it in the Rajya Sabha.", .3),
 ('S2', 'fact', "The opposition asked for it to go to a parliamentary committee first. Congress, the DMK and the Left all objected.", None, .3),
 ('S2', 'fact', "Congress's Jairam Ramesh said: clause three of the bill opens the door for privatisation.", "Congress's Jairam Ramesh: \"Clause 3 of the Bill opens the door for privatisation.\"", .3),
 ('S2', 'fact', "The Deccan Herald reported the government had given no commitment to send it to a committee.", None, .3),
 ('S2', 'fact', "The debate went ahead that same evening. Congress walked out. The House passed the bill by voice vote.", None, .3),
 ('S2', 'fact', "Tuesday, the Lok Sabha. Nearly five hours of debate. Another voice vote, late at night.", None, .6),
 ('S2', 'opinion', "So, introduced on Monday afternoon. Passed by both Houses before Tuesday was over.", None, .3),
 ('S2', 'joke', "That's faster than most of us get a Tatkal refund.", None, .6),
 ('S2', 'opinion', "Now, speed alone isn't a crime. Parliament passes small, simple bills quickly all the time.", None, .3),
 ('S2', 'opinion', "But this bill isn't small. And to be fair to it, let's start with the part I actually like.", None, .3),
 # S3 ch2 the good half (caption-news)
 ('S3', 'fact', "The minister told Parliament there have been about fifteen thousand cases of stone-pelting on trains in the last four to five years.", "The minister told Parliament there have been about 15,000 cases of stone-pelting on trains in the last 4-5 years.", .3, (2, 'The stone-throwers deserve the fine')),
 ('S3', 'fact', "And five hundred and twenty-five attempts to derail trains, by putting things on the tracks.", "And 525 attempts to derail trains, by putting things on the tracks.", .3),
 ('S3', 'fact', "The new rule is simple. Throw a stone, or anything else, at a train: a penalty of three thousand rupees.", "The new rule is simple. Throw a stone, or anything else, at a train: a penalty of ₹3,000.", .3),
 ('S3', 'fact', "Don't pay, and you're taken to court.", None, .3),
 ('S3', 'fact', "Hurt someone or damage the train, and it's up to a year in jail, a five-thousand-rupee fine, or both. A repeat offence can mean three years.", "Hurt someone or damage the train: up to 1 year in jail, a ₹5,000 fine, or both. A repeat offence can mean 3 years.", .3),
 ('S3', 'fact', "Damage a seat or a switch: three thousand rupees. Walk off with the railway's linen: two thousand.", "Damage a seat or a switch: ₹3,000. Walk off with the railway's linen: ₹2,000.", .3),
 ('S3', 'fact', "And the minister had a number for the linen, too. About thirty-five lakh bedsheets, twenty-eight lakh pillowcases and eight lakh blankets, stolen in four years.", "The minister's linen numbers: about 35 lakh bedsheets, 28 lakh pillowcases and 8 lakh blankets, stolen in 4 years.", .3),
 ('S3', 'joke', "Thirty-five lakh bedsheets. That's not petty theft. That's a textile industry.", "35 lakh bedsheets. That's not petty theft. That's a textile industry.", .6),
 ('S3', 'fact', "The worst crime, wrecking a train in a way meant to kill, can now be investigated by the National Investigation Agency.", None, .3),
 ('S3', 'opinion', "I think all of this is fair. A stone through a window isn't mischief. It can blind somebody.", None, .3),
 ('S3', 'opinion', "And a small penalty that people actually pay can do more than a big sentence that stays on paper.", None, .3),
 ('S3', 'opinion', "Honestly, if the bill were only this, I'd have voted for it on Monday afternoon.", None, .6),
 ('S3', 'bridge', "But it isn't only this. Clause three is short. Let's read it.", "But it isn't only this. Clause 3 is short. Let's read it.", .3),
 # S4 ch3 the blank cheque (visual-investigation)
 ('S4', 'fact', "Clause three adds a new section to the Railways Act. Section two C.", "Clause 3 adds a new section to the Railways Act. Section 2C.", .3, (3, 'Clause 3 is a blank cheque')),
 ('S4', 'fact', "It says the central government may notify one or more railways, or part thereof.", "It says the Central Government \"may notify one or more railways or part thereof\".", .3),
 ('S4', 'fact', "And that it may exempt such notified railway from any of the provisions of this Act.", "And it \"may exempt such notified railway from any of the provisions of this Act\".", .6),
 ('S4', 'opinion', "Any of the provisions. Hold on to those four words.", None, .3),
 ('S4', 'fact', "The bill also lets the government decide who runs a notified railway. In its words, such person as the central government may notify.", "The bill also lets the government decide who runs a notified railway. In its words: \"such person as the Central Government may notify\".", .3),
 ('S4', 'fact', "And for a notified railway, it can name an authority, a board, or any other body as the safety commissioner.", None, .3),
 ('S4', 'fact', "Now look at what lives inside the Railways Act today.", None, .3),
 ('S4', 'fact', "Section one twenty-four A. If a passenger is killed or hurt in an untoward incident, the railway pays compensation, whether or not it was at fault.", "Section 124A: if a passenger is killed or hurt in an untoward incident, the railway pays compensation, whether or not it was at fault.", .3),
 ('S4', 'fact', "Section one fourteen. After a serious passenger train accident, the Commissioner of Railway Safety must hold an inquiry.", "Section 114: after a serious passenger train accident, the Commissioner of Railway Safety must hold an inquiry.", .6),
 ('S4', 'opinion', "On my reading of the bill, nothing in it stops a future government from switching either of those off for a notified railway.", None, .3),
 ('S4', 'opinion', "I'm not saying this government will. I'm saying the law no longer says it can't.", None, .6),
 ('S4', 'fact', "Here's what the government says it's for. The bill calls this framework generic and technology agnostic. It's meant for high-speed rail, and for things like maglev and hyperloop.", "Here's what the government says it's for. The bill calls this framework \"generic\" and \"technology agnostic\". It's meant for high-speed rail, and for things like maglev and hyperloop.", .3),
 ('S4', 'fact', "The minister told Parliament there was no question of privatising the railways. The bullet train company, he said, belongs to the Centre, Maharashtra and Gujarat.", None, .3),
 ('S4', 'opinion', "I believe him about the bullet train. My problem is that the law isn't about this bullet train.", None, .3),
 ('S4', 'opinion', "It says any railway, or part of one. Any person to run it. Any provision switched off.", None, .3),
 ('S4', 'joke', "It's like giving your building's watchman a master key, and promising he'll only use it for the new lift.", None, .3),
 ('S4', 'opinion', "Maybe he will. But the next watchman gets the same key.", None, .6),
 ('S4', 'bridge', "So why did nobody in Parliament get the time to fix this? That's the bigger story. And it's not really about trains.", None, .3),
]
P2 = [
 # S5 ch4 Parliament stopped reading (dataviz)
 ('S5', 'fact', "Parliament has a place where bills are meant to be read slowly. Its committees.", None, .3, (4, 'Parliament has stopped reading its laws')),
 ('S5', 'fact', "MPs from every party sit together, call in experts, and go through a bill clause by clause. No cameras, no walkouts.", None, .3),
 ('S5', 'fact', "Between two thousand four and two thousand fourteen, the fourteenth and fifteenth Lok Sabhas sent sixty and seventy-one percent of bills to committees.", "Between 2004 and 2014, the 14th and 15th Lok Sabhas sent 60% and 71% of bills to committees.", .3),
 ('S5', 'fact', "The sixteenth Lok Sabha: about a quarter. The seventeenth: sixteen percent.", "The 16th Lok Sabha: about a quarter. The 17th: 16%.", .3),
 ('S5', 'fact', "This Lok Sabha, up to this monsoon: twenty-two percent.", "This Lok Sabha, up to the 2026 Monsoon Session: 22%.", .6),
 ('S5', 'fact', "And more than half the bills in this Lok Sabha were passed in the same session they were introduced.", None, .3),
 ('S5', 'fact', "In the monsoon session, nine bills passed the Lok Sabha with no MP speaking except the minister.", "In the 2026 Monsoon Session, 9 bills passed the Lok Sabha with no MP speaking except the minister.", .6),
 ('S5', 'opinion', "Now, I want to be fair here. The decline began under this government, but committees aren't a gift any government enjoys giving.", None, .3),
 ('S5', 'fact', "And this year, some bills did go to committees. The foreign contribution amendment went to a joint committee in August.", None, .3),
 ('S5', 'opinion', "So it can be done. The question is who decides which bills deserve it.", None, .3),
 ('S5', 'opinion', "Right now, the answer is the government of the day. And a government will always think its own bill is simple.", None, .6),
 ('S5', 'bridge', "But let me give the other side its best shot. Because there is a serious case for moving fast.", None, .3),
 # S6 ch5 case against us (kino-montage)
 ('S6', 'opinion', "Here's how the bill's supporters would put it, and they're not wrong about much.", None, .3, (5, 'The case against us: a bullet train cannot wait')),
 ('S6', 'fact', "India's first high-speed line, Mumbai to Ahmedabad, is five hundred and eight kilometres long, built for three hundred and fifty kilometres an hour.", "India's first high-speed line, Mumbai to Ahmedabad, is 508 km long, built for 350 km/h.", .3),
 ('S6', 'fact', "The bill itself says that corridor is getting ready to run commercially.", None, .3),
 ('S6', 'fact', "The minister says seven more high-speed corridors, about four thousand kilometres, were announced in the Budget.", "The minister says 7 more high-speed corridors, about 4,000 km, were announced in the Budget.", .3),
 ('S6', 'opinion', "And a law written in nineteen eighty-nine, for diesel engines and paper tickets, wasn't built for any of that.", "And a law written in 1989, for diesel engines and paper tickets, wasn't built for any of that.", .3),
 ('S6', 'fact', "The government's answer to the committee demand: every rule made under this law will be laid before Parliament. And the standing committees can still ask questions.", None, .3),
 ('S6', 'opinion', "Their case, in one line: you don't send a bullet train to a committee and wait a year.", None, .6),
 ('S6', 'opinion', "Here's what I concede. The old Act doesn't fit a bullet train. A new framework was needed. And the minister may well be right that this is about technology, not a sale.", None, .3),
 ('S6', 'opinion', "Here's my problem. Laying rules before Parliament isn't the same as Parliament reading them.", None, .3),
 ('S6', 'opinion', "And the fix I'm asking for doesn't take a year. It takes one list. The sections nobody can switch off.", None, .3),
 ('S6', 'opinion', "A committee could write that in a week. The bullet train would not have noticed.", None, .6),
 ('S6', 'opinion', "What would change my mind? If the first notification and its rules arrive with those protections already in them, and Parliament gets to debate them. I'd happily say I was too worried.", None, .3),
 ('S6', 'bridge', "So what should happen now? The good news is it isn't too late.", None, .3),
 # S7 ch6 what next + verdict (caption-news)
 ('S7', 'fact', "The bill still needs the President's assent, and the new rules start only on a date the government notifies.", None, .3, (6, 'Fence the cheque before anyone cashes it')),
 ('S7', 'opinion', "So, three things. First, before any railway is notified, send the draft rules to the Standing Committee on Railways.", None, .3),
 ('S7', 'opinion', "Second, in the next session, amend section two C with a short list of protections no notification can touch.", "Second, in the next session, amend Section 2C with a short list of protections no notification can touch.", .3),
 ('S7', 'opinion', "Compensation for passengers. Accident inquiries. The stone-pelting penalties themselves.", None, .3),
 ('S7', 'opinion', "Third, every notification should say, in plain words, which sections it switches off and why. And Parliament should debate it.", None, .6),
 ('S7', 'opinion', "None of that slows a single train. All of it protects the passenger who'll be sitting on one.", None, .3),
 ('S7', 'opinion', "So here's where I land. The stone-throwers got what they deserved. A fine they'll actually feel.", None, .3),
 ('S7', 'opinion', "Parliament gave away something it shouldn't have. A power with no fence around it, in less than two days, without reading it in a committee.", None, .3),
 ('S7', 'opinion', "Fine the stone-throwers. Fence the blank cheque.", None, .6),
 ('S7', 'bridge', "Now, I'd like to hear from people who disagree. Should Parliament be allowed to pass a bill like this in two days without a committee? And if not, where would you draw the line? Tell me in the comments.", None, .3),
]
def build(rows, pref, part):
    out = []
    for i, r in enumerate(rows, 1):
        sec, kind, tts, sub, gap = r[:5]; ch = r[5] if len(r) > 5 else None
        L = {'id': f'{pref}_{i:02d}', 'sec': sec, 'kind': kind, 'tts': tts, 'sub': sub or tts, 'gap': gap}
        if ch: L['chapter'] = {'n': ch[0], 'title': ch[1]}
        out.append(L)
    return {'part': part, 'lead': 0.45 if part == 1 else 0.6, 'voice': {'engine': 'kokoro', 'voice': 'af_heart', 'lang': 'en-us', 'speed': 1.05}, 'lines': out}
if __name__ == '__main__':
    for rows, pref, part in ((P1, 'p1', 1), (P2, 'p2', 2)):
        S = build(rows, pref, part); json.dump(S, open(f'{H}/script-part{part}.json', 'w'), indent=1, ensure_ascii=False)
        w = sum(len(re.findall(r"[\w'’-]+", L['tts'])) for L in S['lines']); kinds = {}
        for L in S['lines']: kinds[L['kind']] = kinds.get(L['kind'], 0) + 1
        print(part, len(S['lines']), 'lines', w, 'words', kinds)
