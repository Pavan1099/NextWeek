"""Write script-part1.json / script-part2.json. Each row: (sec, kind, tts, sub or None, gap[, (chapter n, title)]).
kind: fact | opinion | joke | bridge. Numbers spelled out in tts, digits in sub. Voice: Kokoro af_heart, en-us, speed 1.05 (BRAND.md)."""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__))
P1 = [
 # S1 hook + thesis (caption-news)
 ('S1', 'fact', "On a Sunday evening in West Bengal, sixty-one men went down a coal mine for the second shift.", "On a Sunday evening in West Bengal, 61 men went down a coal mine for the second shift.", .3),
 ('S1', 'fact', "At about seven o'clock, the mine exploded.", "At about 7 pm, the mine exploded.", .9),
 ('S1', 'fact', "Three came out alive. Ten days later, rescuers had found forty-two bodies. At least sixteen men are still missing.", "3 came out alive. 10 days later, rescuers had found 42 bodies. At least 16 men are still missing.", .3),
 ('S1', 'fact', "The mine is called Chinakuri Number Three, near Asansol. Coal India owns it. A private company ran it.", "The mine is called Chinakuri No. 3, near Asansol. Coal India owns it. A private company ran it.", .3),
 ('S1', 'opinion', "And that last sentence is the whole argument of this video.", None, .5),
 ('S1', 'opinion', "Here's what I think. India can keep reopening its old mines with private operators.", None, .3),
 ('S1', 'opinion', "I'm not against that. The country needs the coal, and those towns need the jobs.", None, .3),
 ('S1', 'opinion', "But Chinakuri shows what happens when you outsource the risk and not the responsibility.", None, .3),
 ('S1', 'opinion', "So three things have to change. Coal India stays on the hook for every mine it hands over.", None, .3),
 ('S1', 'opinion', "Someone independent checks the gas before anyone trusts the contractor's word.", None, .3),
 ('S1', 'opinion', "And a contract miner's life is insured for the same as anybody else's.", None, .6),
 ('S1', 'bridge', "Let me show you how I got there. Starting with the deal that put this mine back to work.", None, .3),
 # S2 ch1 what happened + the deal (news-package)
 ('S2', 'fact', "Chinakuri sits in the Raniganj coalfield. This map was printed in eighteen sixty-seven, and Chinakuri is already on it.", "Chinakuri sits in the Raniganj coalfield. This map was printed in 1867, and Chinakuri is already on it.", .3, (1, 'Coal India sold the risk for 8%')),
 ('S2', 'fact', "Coal India's subsidiary, Eastern Coalfields, had shut Chinakuri Three. The ministry says the coal lies more than five hundred metres down.", "Coal India's subsidiary, Eastern Coalfields, had shut Chinakuri 3. The ministry says the coal lies more than 500 metres down.", .3),
 ('S2', 'fact', "Then, in twenty twenty-two, Coal India offered twenty of its closed underground mines to private companies.", "Then, in 2022, Coal India offered 20 of its closed underground mines to private companies.", .3),
 ('S2', 'fact', "The deal was revenue sharing. The private firm mines the coal, sells it, and pays Coal India a cut.", None, .3),
 ('S2', 'fact', "The government's press release said this would cut coal imports and create local jobs.", None, .3),
 ('S2', 'fact', "It also said it would ensure safety, through the help of private participation.", "It also said it would \"ensure safety\" — \"through the help of private participation\".", .6),
 ('S2', 'opinion', "Hold on to that line. We'll come back to it.", None, .3),
 ('S2', 'fact', "In December twenty twenty-two, Chinakuri Three went to a Ranchi transport and excavation contractor, for twenty-five years.", "In December 2022, Chinakuri 3 went to a Ranchi transport and excavation contractor, for 25 years.", .3),
 ('S2', 'fact', "Eastern Coalfields' share of the revenue: eight percent. The operator keeps ninety-two.", "Eastern Coalfields' share of the revenue: 8%. The operator keeps 92.", .3),
 ('S2', 'fact', "The company that actually ran the mine, Innovative Mining Projects, is the contractor's subsidiary. It was registered in March twenty twenty-three.", "The company that actually ran the mine, Innovative Mining Projects, is the contractor's subsidiary. It was registered in March 2023.", .3),
 ('S2', 'fact', "That's three months after the contract was awarded.", None, .3),
 ('S2', 'opinion', "That's legal, and common. It also means the name on the gate of a gassy mine was a firm barely two years old.", None, .3),
 ('S2', 'fact', "The mine was handed over in June twenty twenty-five. Eighteen months later, it blew up.", "The mine was handed over in June 2025. 18 months later, it blew up.", .3),
 ('S2', 'opinion', "Now, eight percent isn't the scandal. Revenue sharing is a normal way to revive a mine nobody wants.", None, .3),
 ('S2', 'opinion', "My problem is what Coal India seems to have thought it was selling. Not just the coal. The worry.", None, .3),
 ('S2', 'fact', "When The Wire asked Eastern Coalfields about labour and safety at mines it had handed over, it said those were matters for the respective authority.", "When The Wire asked Eastern Coalfields about labour and safety at mines it had handed over, it said those were matters for \"the respective authority\".", .3),
 ('S2', 'opinion', "The respective authority. In a mine it owns, with its own officers on site.", None, .6),
 ('S2', 'bridge', "And the respective authorities, it turns out, had been warned.", None, .3),
 # S3 ch2 the warning (visual-investigation)
 ('S3', 'fact', "Here's the timeline, as the unions and the reports tell it.", None, .3, (2, 'The warning arrived two days early')),
 ('S3', 'fact', "Thursday, the tenth of December. A transformer blows up at the neighbouring Chinakuri One and Two. A contract worker is hurt.", "Thursday, 10 December. A transformer blows up at the neighbouring Chinakuri 1 and 2. A contract worker is hurt.", .3),
 ('S3', 'fact', "Friday, the eleventh. A union writes to Eastern Coalfields, the mine safety regulator, and the labour office.", "Friday, 11 December. A union writes to Eastern Coalfields, the mine safety regulator, and the labour office.", .3),
 ('S3', 'fact', "It alleges unreported accidents and unapproved mining. It asks for an independent inspection.", None, .3),
 ('S3', 'fact', "The Wire has seen the stamps. The regulator and the labour office received it that day. Eastern Coalfields' headquarters, the next day.", None, .3),
 ('S3', 'fact', "Sunday, the thirteenth. Seven p m. The explosion.", "Sunday, 13 December. 7 pm. The explosion.", .9),
 ('S3', 'fact', "Families have told police the ventilation fan was off before the men went in. A workers' federation says blasting went on while it was down.", None, .3),
 ('S3', 'fact', "Those are allegations. They haven't been proven. The company hasn't answered them in public.", None, .3),
 ('S3', 'fact', "Here's what isn't disputed. Ventilation is what carries methane out of a mine. The minister told Parliament the blast damaged the exhaust fan.", None, .3),
 ('S3', 'fact', "And this is not a mine without a history. In February nineteen fifty-eight, a gas outburst at Chinakuri killed more than a hundred and seventy miners.", "And this is not a mine without a history. In February 1958, a gas outburst at Chinakuri killed more than 170 miners.", .6),
 ('S3', 'opinion', "So I don't think anyone can say nobody knew this was a dangerous place.", None, .3),
 ('S3', 'fact', "Then there's the headcount. Officials first said forty-eight men were trapped. Then fifty-eight. Families demanded the original shift roster.", "Then there's the headcount. Officials first said 48 men were trapped. Then 58. Families demanded the original shift roster.", .3),
 ('S3', 'fact', "The mine manager, the man responsible for recording who went in and out, was arrested.", None, .3),
 ('S3', 'opinion', "Think about that. For days, officials gave different numbers for how many people were underground.", None, .3),
 ('S3', 'opinion', "If you can't count the men going in, I don't believe you were counting the methane.", None, .6),
 ('S3', 'fact', "Eight people have been arrested, including the operator's managing director. Two more, including a director, are being looked for.", None, .3),
 ('S3', 'fact', "Eastern Coalfields says it has begun moving to suspend the operator's agreement.", None, .3),
 ('S3', 'opinion', "Fair enough. But notice who's in the dock. The contractor. Not the owner who read the letter.", None, .6),
 ('S3', 'bridge', "And this isn't one bad mine. The people meant to catch this are doing less of it.", None, .3),
 # S4 ch3 the watchmen (caption-news)
 ('S4', 'fact', "On the twenty-first of December, the coal ministry gave Parliament its own numbers.", "On 21 December, the coal ministry gave Parliament its own numbers.", .3, (3, 'The watchmen thinned out as the risk grew')),
 ('S4', 'fact', "Deaths in India's coal mines: twenty-eight in twenty twenty-two. Fifty-two in twenty twenty-five.", "Deaths in India's coal mines: 28 in 2022. 52 in 2025.", .3),
 ('S4', 'fact', "Inspections went the other way. Four thousand two hundred and seventy-eight in twenty twenty-four. Three thousand five hundred and sixty-five last year.", "Inspections went the other way. 4,278 in 2024. 3,565 last year.", .3),
 ('S4', 'opinion', "So more deaths. Fewer checks. That's not a coincidence I'm comfortable with.", None, .3),
 ('S4', 'opinion', "Remember that press release? Private participation would ensure safety. Well, the private part happened.", None, .6),
 ('S4', 'fact', "And more than half of the dead, every year since twenty twenty-three, were contract workers.", "And more than half of the dead, every year since 2023, were contract workers.", .3),
 ('S4', 'fact', "A former coal secretary, Anil Swarup, told Reuters: the real problem is with underground mining.", "A former coal secretary, Anil Swarup, told Reuters: \"The real problem is with underground mining.\"", .3),
 ('S4', 'opinion', "He's right. And underground is exactly what these closed mines are.", None, .3),
 ('S4', 'opinion', "It's like a housing society that hires a new guard, then stops checking the gate. That's roughly what we did.", None, .3),
 ('S4', 'opinion', "We let more people into the hardest mines, and we sent fewer inspectors after them.", None, .6),
 ('S4', 'fact', "The ministry has now set up a high-level committee. Its report is due within fifteen days of the seventeenth of December.", "The ministry has now set up a high-level committee. Its report is due within 15 days of 17 December.", .3),
 ('S4', 'fact', "Coal Minister Kishan Reddy told the Rajya Sabha that no stone will be left unturned in fixing full accountability.", "Coal Minister Kishan Reddy told the Rajya Sabha that \"no stone will be left unturned in fixing full accountability\".", .3),
 ('S4', 'opinion', "Good. I'll hold him to the word full. Because full accountability has to include the owner.", None, .3),
 ('S4', 'opinion', "And it has to answer one more question. What is a contract miner's life worth, compared to the man beside him?", None, .6),
 ('S4', 'bridge', "Because the answer the government gave Parliament is not the same number.", None, .3),
]
P2 = []
def build(rows, pref, part):
    out = []
    for i, r in enumerate(rows, 1):
        sec, kind, tts, sub, gap = r[:5]; ch = r[5] if len(r) > 5 else None
        L = {'id': f'{pref}_{i:02d}', 'sec': sec, 'kind': kind, 'tts': tts, 'sub': sub or tts, 'gap': gap}
        if ch: L['chapter'] = {'n': ch[0], 'title': ch[1]}
        out.append(L)
    return {'part': part, 'lead': 0.45 if part == 1 else 0.6, 'voice': {'engine': 'kokoro', 'voice': 'af_heart', 'lang': 'en-us', 'speed': 1.05}, 'lines': out}
if __name__ == '__main__':
    try:
        from p2rows import P2 as _P2; P2[:] = _P2
    except ImportError: pass
    for rows, pref, part in ((P1, 'p1', 1), (P2, 'p2', 2)):
        if not rows: continue
        S = build(rows, pref, part); json.dump(S, open(f'{H}/script-part{part}.json', 'w'), indent=1, ensure_ascii=False)
        w = sum(len(re.findall(r"[\w'’-]+", L['tts'])) for L in S['lines']); kinds = {}
        for L in S['lines']: kinds[L['kind']] = kinds.get(L['kind'], 0) + 1
        print(part, len(S['lines']), 'lines', w, 'words', kinds)
