"""Write script-part2.json (final, 2 Jan 2027). Rows: (sec, kind, tts, sub or None, gap[, (chapter n, title)]).
kind: fact | opinion | joke | bridge. Numbers spelled out in tts, digits in sub. Voice: Kokoro af_heart, en-us, speed 1.05."""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__))
P2 = [
 # S5 ch4 Parliament stopped reading (dataviz: the 1961 report is the first mark, then five Lok Sabhas)
 ('S5', 'fact', "Parliament does have a place where bills get read slowly. Its committees.", None, .3, (4, 'Parliament has stopped reading its laws')),
 ('S5', 'bridge', "So I went looking for an old example. And I found one about trains.", None, .3),
 ('S5', 'fact', "In May nineteen sixty-one, an Indian Railways Amendment Bill was introduced in the Lok Sabha.", "In May 1961, an Indian Railways (Amendment) Bill was introduced in the Lok Sabha.", .3),
 ('S5', 'fact', "Three days later, the government's own deputy railway minister moved to send it to a select committee. The House agreed the same day.", None, .3),
 ('S5', 'fact', "That committee held six sittings. It received nine written submissions. It heard evidence.", None, .3),
 ('S5', 'fact', "And it went through the bill clause by clause.", None, .3),
 ('S5', 'fact', "It even changed the part about compensation, so that any letter a claimant sent to the railway in time would count as a claim.", None, .3),
 ('S5', 'joke', "It also deleted a phrase about Hindi for being redundant. That's how closely they read.", None, .3),
 ('S5', 'fact', "Start to finish, about three months. And the trains kept running.", None, .6),
 ('S5', 'opinion', "That used to be normal. Here's what happened to it.", None, .3),
 ('S5', 'fact', "Between two thousand four and two thousand fourteen, the fourteenth and fifteenth Lok Sabhas sent sixty and seventy-one percent of bills to committees.", "Between 2004 and 2014, the 14th and 15th Lok Sabhas sent 60% and 71% of bills to committees.", .3),
 ('S5', 'fact', "The sixteenth Lok Sabha: about a quarter. The seventeenth: sixteen percent.", "The 16th Lok Sabha: about a quarter. The 17th: 16%.", .3),
 ('S5', 'fact', "This Lok Sabha, up to this monsoon: twenty-two percent.", "This Lok Sabha, up to the 2026 Monsoon Session: 22%.", .3),
 ('S5', 'fact', "More than half its bills were passed in the same session they were introduced.", None, .3),
 ('S5', 'fact', "And in the monsoon session, nine bills passed the Lok Sabha with no MP speaking except the minister.", "And in the 2026 Monsoon Session, 9 bills passed the Lok Sabha with no MP speaking except the minister.", .6),
 ('S5', 'opinion', "And that matters later. When a judge or a lawyer asks what Parliament meant by a clause, the committee report is where they look.", None, .3),
 ('S5', 'opinion', "Think of it as the law's working notes. This law has none.", None, .6),
 ('S5', 'opinion', "Now, I want to be fair. Committees aren't a gift any government enjoys giving.", None, .3),
 ('S5', 'fact', "And this year, some bills did go. The foreign contribution amendment went to a joint committee in August.", None, .3),
 ('S5', 'opinion', "So it can still be done. The question is who decides which bills deserve it.", None, .3),
 ('S5', 'opinion', "Right now, that's the government of the day. And every government thinks its own bill is simple.", None, .3),
 ('S5', 'fact', "The railways bill got no committee at all. Not for the stone-pelting half. Not for clause three.", "The railways bill got no committee at all. Not for the stone-pelting half. Not for Clause 3.", .3),
 ('S5', 'opinion', "So that's my answer from the end of part one. Nobody had time to fix clause three, because nobody was given any.", "So that's my answer from the end of Part 1. Nobody had time to fix Clause 3, because nobody was given any.", .6),
 # S6 ch5 the case against us (kino-montage)
 ('S6', 'bridge', "But let me give the other side its best shot. Because there's a serious case for moving fast.", None, .3, (5, 'The case against us: a bullet train cannot wait')),
 ('S6', 'bridge', "Here's how the bill's supporters would put it. And they're not wrong about much.", None, .3),
 ('S6', 'fact', "India's first high-speed line, Mumbai to Ahmedabad, is five hundred and eight kilometres long, built for three hundred and fifty kilometres an hour.", "India's first high-speed line, Mumbai to Ahmedabad, is 508 km long, built for 350 km/h.", .3),
 ('S6', 'fact', "The bill itself says that corridor is getting ready to run commercially.", None, .3),
 ('S6', 'fact', "The minister says seven more high-speed corridors, about four thousand kilometres, were announced in the Budget.", "The minister says 7 more high-speed corridors, about 4,000 km, were announced in the Budget.", .3),
 ('S6', 'fact', "And the bill names what comes after that. Maglev. Hyperloop.", None, .3),
 ('S6', 'opinion', "A law written in nineteen eighty-nine, for diesel engines and paper tickets, wasn't built for any of it.", "A law written in 1989, for diesel engines and paper tickets, wasn't built for any of it.", .3),
 ('S6', 'fact', "The company building the bullet train is a government company. The Centre, Maharashtra and Gujarat. Not a private owner.", None, .3),
 ('S6', 'opinion', "And committees aren't free. A bill can sit with one for months, while the project waits.", None, .3),
 ('S6', 'fact', "The government's answer to the committee demand: every rule made under this law will be laid before Parliament.", None, .3),
 ('S6', 'opinion', "And Parliament did debate it. Nearly five hours in the Lok Sabha. The majority voted yes. That's democracy working, they'd say.", None, .3),
 ('S6', 'opinion', "Their case, in one line: you don't send a bullet train to a committee and wait a year.", None, .6),
 ('S6', 'opinion', "Here's what I concede. The old Act doesn't fit a bullet train. A new framework was needed.", None, .3),
 ('S6', 'opinion', "And the minister may well be right that this is about technology, not a sale.", None, .3),
 ('S6', 'opinion', "Here's my problem. Laying rules before Parliament means putting them on the table. It doesn't mean anyone has to debate them.", None, .3),
 ('S6', 'opinion', "And the fix I'm asking for doesn't take a year. It takes one list. The sections nobody can switch off.", None, .3),
 ('S6', 'opinion', "The nineteen sixty-one committee took three months over a bill about lost goods. I'd settle for three weeks.", "The 1961 committee took three months over a bill about lost goods. I'd settle for three weeks.", .3),
 ('S6', 'joke', "The bullet train would not have noticed.", None, .6),
 ('S6', 'opinion', "What would change my mind? If the first notification and its rules arrive with those protections already in them, and Parliament gets to debate them.", None, .3),
 ('S6', 'opinion', "Then I'd happily say I was too worried.", None, .6),
 # S7 ch6 fence the cheque + verdict (caption-news)
 ('S7', 'bridge', "So what should happen now? The good news is, it isn't too late.", None, .3, (6, 'Fence the cheque before anyone cashes it')),
 ('S7', 'fact', "The President has now signed the bill. It's an Act.", None, .3),
 ('S7', 'fact', "But the notified railway powers only matter once the government notifies a railway. And no notified railway has been reported yet.", None, .3),
 ('S7', 'opinion', "So, three things. First, before any railway is notified, send the draft rules to the Standing Committee on Railways.", None, .3),
 ('S7', 'opinion', "Second, in the next session, amend section two C with a short list of protections no notification can touch.", "Second, in the next session, amend Section 2C with a short list of protections no notification can touch.", .3),
 ('S7', 'opinion', "Compensation for passengers. Accident inquiries. The stone-pelting penalties themselves.", None, .3),
 ('S7', 'opinion', "Third, every notification should say, in plain words, which sections it switches off and why. And Parliament should debate it.", None, .3),
 ('S7', 'opinion', "And if the opposition is serious about this, it should table that amendment next session, not just walk out of the last one.", None, .3),
 ('S7', 'opinion', "None of that slows a single train. All of it protects the passenger who'll be sitting on one.", None, .6),
 ('S7', 'opinion', "So here's where I land. The stone-throwers got what they deserved. A fine they'll actually feel.", None, .3),
 ('S7', 'opinion', "But Parliament gave away something it shouldn't have. A power with no fence around it, in less than two days, without a committee reading a word of it.", None, .6),
 ('S7', 'opinion', "Fine the stone-throwers. Fence the blank cheque.", None, .6),
 ('S7', 'bridge', "Now, I'd like to hear from people who disagree. Should Parliament be allowed to pass a bill like this in two days, without a committee?", None, .3),
 ('S7', 'bridge', "And if not, where would you draw the line? Tell me in the comments.", None, .8),
]
lines = []
for i, r in enumerate(P2):
    sec, kind, tts, sub, gap = r[:5]
    L = {'id': f'p2_{i + 1:02d}', 'sec': sec, 'kind': kind, 'tts': tts, 'sub': sub or tts, 'gap': gap}
    if len(r) > 5: L['chapter'] = {'n': r[5][0], 'title': r[5][1]}
    lines.append(L)
json.dump({'part': 2, 'lead': 0.6, 'voice': {'engine': 'kokoro', 'voice': 'af_heart', 'lang': 'en-us', 'speed': 1.05}, 'lines': lines},
          open(f'{H}/script-part2.json', 'w'), indent=1, ensure_ascii=False)
w = sum(len(re.findall(r"[\w'’-]+", L['tts'])) for L in lines)
from collections import Counter
print(len(lines), 'lines', w, 'words', Counter(L['kind'] for L in lines))
