"""Write script-part1.json / script-part2.json. Each line: (id, sec, kind, tts, sub or None, gap, chapter or None).
kind: fact | opinion | joke | bridge. Numbers spelled out in tts, digits in sub. Voice: Kokoro af_heart, en-us, speed 1.05 (BRAND.md)."""
import json, sys, os
H = os.path.dirname(os.path.abspath(__file__))
P1 = [
 # S1 hook + thesis (caption-news)
 ('S1', 'fact', "On the fifteenth of May, in the Supreme Court of India, one word got said out loud.", "On 15 May, in the Supreme Court of India, one word got said out loud.", .3),
 ('S1', 'fact', "Cockroaches.", None, 1.4),
 ('S1', 'fact', "Reports said the Chief Justice had used it about young people who can't find work.", None, .3),
 ('S1', 'fact', "The next day, he said he'd been misquoted. He meant people with fake degrees.", None, .3),
 ('S1', 'joke', "Too late. The internet had already heard what it heard.", None, .3),
 ('S1', 'fact', "The day after the remark, somebody founded a party and named it after the insult.", None, .3),
 ('S1', 'fact', "Within a week, its Instagram page had more followers than the BJP's. And more than Congress's.", None, .3),
 ('S1', 'fact', "Seven months on, it has been called Pakistani, blocked, taken to court, split, and put on airport watch lists.", None, .3),
 ('S1', 'opinion', "So what is the Cockroach Janta Party? A joke, a threat, or a party?", None, .3),
 ('S1', 'opinion', "Here's what I think. It isn't a threat, and the government should stop treating it like one.", None, .3),
 ('S1', 'opinion', "The Pakistan claim fell apart. The courts keep handing it wins. And lookout circulars over a protest are a sledgehammer.", None, .3),
 ('S1', 'opinion', "But I also think a group that marches thousands of people on Parliament owes us more than memes.", None, .3),
 ('S1', 'opinion', "It should tell us who pays for it. And it should own what happens at its marches.", None, .6),
 ('S1', 'bridge', "Let me show you how I got there. Starting with how a joke became a movement in about a week.", None, .3),
 # S2 ch1 what happened (news-package)
 ('S2', 'fact', "The founder is Abhijeet Dipke, a communications graduate of Boston University.", None, .3, (1, 'A joke became a movement in a week')),
 ('S2', 'fact', "He's also a former volunteer on the Aam Aadmi Party's social media team. Remember that. It comes back.", None, .3),
 ('S2', 'fact', "He launched the party on the sixteenth of May. No office. A website, a manifesto, and a slogan.", "He launched the party on 16 May. No office. A website, a manifesto, and a slogan.", .3),
 ('S2', 'fact', "The slogan was: Voice of the Lazy and Unemployed.", "The slogan was: \"Voice of the Lazy & Unemployed.\"", .3),
 ('S2', 'joke', "It may be the only party slogan in India that somebody else wrote for them.", None, .3),
 ('S2', 'opinion', "On its own, that's a good joke. What turned it into a movement was an exam.", None, .3),
 ('S2', 'fact', "The NEET medical entrance exam had leaked. It was cancelled, handed to the CBI, and held again on the twenty-first of June.", "The NEET medical entrance exam had leaked. It was cancelled, handed to the CBI, and held again on 21 June.", .3),
 ('S2', 'opinion', "If you've ever watched a cousin study for that exam for two years, you know why young people were angry.", None, .3),
 ('S2', 'fact', "On the twentieth of July, thousands of them tried to march on Parliament.", "On 20 July, thousands of them tried to march on Parliament.", .3),
 ('S2', 'fact', "Police used tear gas and sticks. Delhi Police said a hundred and eighteen of its personnel were hurt, and sixty protesters.", "Police used tear gas and sticks. Delhi Police said 118 of its personnel were hurt, and 60 protesters.", .3),
 ('S2', 'fact', "Five days later, Education Minister Dharmendra Pradhan resigned.", None, .3),
 ('S2', 'fact', "He said he was going so that anti-national forces couldn't exploit the situation.", "He said he was going so that \"anti-national forces\" couldn't exploit the situation.", .3),
 ('S2', 'opinion', "Look at what both sides did there. The minister went, but on his way out he called his critics anti-national.", None, .3),
 ('S2', 'opinion', "And the movement took his resignation as a trophy. That's the pattern of this whole story.", None, .3),
 ('S2', 'fact', "Since then, it has gone after the Chief Election Commissioner, Gyanesh Kumar, over the revision of voter rolls.", None, .3),
 ('S2', 'fact', "And it says it will never register as a political party. Dipke calls it an independent pressure group.", None, .3),
 ('S2', 'bridge', "So that's the movement. Now the accusations. Starting with the loudest one.", None, .3),
 # S3 ch2 Pakistan claim (visual-investigation)
 ('S3', 'fact', "On the twenty-first of May, a graphic went round on X.", "On 21 May, a graphic went round on X.", .3, (2, 'The Pakistan claim fell apart in a day')),
 ('S3', 'fact', "It said forty-nine percent of the party's followers were in Pakistan. And only nine percent in India.", "It said 49% of the party's followers were in Pakistan. And only 9% in India.", .3),
 ('S3', 'fact', "Union Minister Sukanta Majumdar repeated those numbers.", None, .3),
 ('S3', 'fact', "Union Minister Kiren Rijiju posted: no need to seek validation from the anti-India gang.", "Union Minister Kiren Rijiju posted: \"No need to seek validation from the anti India gang.\"", .3),
 ('S3', 'opinion', "That's a heavy charge. Two ministers, a hostile neighbour, and millions of young people.", None, .3),
 ('S3', 'opinion', "So the obvious question is: where did the forty-nine percent come from?", "So the obvious question is: where did the 49% come from?", .6),
 ('S3', 'fact', "No report I could find names a source for it. Not one.", None, .3),
 ('S3', 'fact', "Dipke then shared a screen recording of the page's own audience data.", None, .3),
 ('S3', 'fact', "India: ninety-four point seven percent. The United States was next, at one percent.", "India: 94.7%. The United States was next, at 1%.", .3),
 ('S3', 'fact', "Pakistan wasn't in the top five at all. The fact-checking site Alt News called the Pakistan claim false.", None, .3),
 ('S3', 'opinion', "Now, I want to be fair here. That data came from the founder. It isn't an independent audit.", None, .3),
 ('S3', 'opinion', "But here's my problem. One side showed its numbers. The other side showed a picture with no source.", None, .3),
 ('S3', 'opinion', "If you're a minister calling millions of young Indians a Pakistani project, you need more than a forward.", None, .3),
 ('S3', 'opinion', "And I think that graphic told us something. Not about the followers. About how the state had decided to see them.", None, .3),
 ('S3', 'opinion', "Not as critics to answer. As a threat to manage.", None, .6),
 ('S3', 'bridge', "And the first serious attempt to manage them went to court.", None, .3),
 # S4 ch3 the courts (news-package)
 ('S4', 'fact', "Around the twenty-first of May, the party's X account was withheld in India, on a government order.", "Around 21 May, the party's X account was withheld in India, on a government order.", .3, (3, 'The courts keep handing the joke its wins')),
 ('S4', 'fact', "Dipke went to the Delhi High Court.", None, .3),
 ('S4', 'fact', "Solicitor General Tushar Mehta argued the posts could lead to chaos among students and parents during the NEET exam.", "Solicitor General Tushar Mehta argued the posts \"can lead to chaos among students and parents during the NEET exam\".", .3),
 ('S4', 'opinion', "Think about that for a second. The exam had leaked. The chaos was already there.", None, .3),
 ('S4', 'opinion', "Blocking the people complaining about a leak doesn't fix the leak.", None, .3),
 ('S4', 'fact', "On the seventh of July, with the re-exam over, the Centre told the court it had no objection to unblocking.", "On 7 July, with the re-exam over, the Centre told the court it had no objection to unblocking.", .3),
 ('S4', 'fact', "Justice Swarana Kanta Sharma ordered the account restored.", None, .3),
 ('S4', 'fact', "Back in May, petitioners had also asked the Supreme Court for a CBI probe into the party.", None, .3),
 ('S4', 'fact', "The Chief Justice refused to hear it urgently. Don't take it sentimentally, he told the lawyer.", "The Chief Justice refused to hear it urgently. \"Don't take it sentimentally,\" he told the lawyer.", .3),
 ('S4', 'joke', "So the judge whose remark started all this told the other side to lighten up.", None, .6),
 ('S4', 'opinion', "In the two tests we can actually check, the case against the party didn't hold.", None, .3),
 ('S4', 'opinion', "And every loss made it bigger. A block becomes a headline. A petition becomes a meme.", None, .3),
 ('S4', 'opinion', "Which is why what happened next worries me more than anything so far.", None, .3),
 ('S4', 'fact', "In November, lookout circulars were issued against three of the party's leaders, at the request of Mumbai Police.", None, .3),
 ('S4', 'fact', "One of them, the journalist Saurav Das, was stopped at Delhi airport on his way to London.", None, .3),
 ('S4', 'bridge', "A lookout circular is meant for people who might flee the country. So what were these three accused of? That's next.", None, .6),
]
P2 = [  # DRAFT — expand/re-check in the Part 2 run (facts F25-F29 re-checked that day)
 ('S5', 'fact', "Here's the case behind those lookout circulars.", None, .3, (4, 'A lookout circular for a protest is a sledgehammer')),
 ('S5', 'fact', "On the second of October, Gandhi Jayanti, the party called a protest at Shivaji Park in Mumbai.", "On 2 October, Gandhi Jayanti, the party called a protest at Shivaji Park in Mumbai.", .3),
 ('S5', 'fact', "Police had refused permission. Shivaji Park is a designated silence zone, and there was no permission letter from the city corporation.", None, .3),
 ('S5', 'fact', "The protest went ahead anyway. The demand: the Chief Election Commissioner should resign.", None, .3),
 ('S5', 'fact', "The next day, police registered an FIR for unlawful assembly and disobeying a lawful order.", None, .3),
 ('S5', 'fact', "It named the organisers and four to five hundred unidentified people. Nobody was arrested.", "It named the organisers and 400 to 500 unidentified people. Nobody was arrested.", .3),
 ('S5', 'opinion', "So far, that's normal. You hold a rally the police refused, you get an FIR. I have no problem with that.", None, .3),
 ('S5', 'fact', "Then, about seven weeks later, came the lookout circulars.", None, .3),
 ('S5', 'fact', "On the twenty-third of November, Saurav Das was stopped at Delhi airport as he tried to fly to London.", "On 23 November, Saurav Das was stopped at Delhi airport as he tried to fly to London.", .3),
 ('S5', 'fact', "On the sixteenth of December, Dipke was questioned at Shivaji Park police station for nearly two hours.", "On 16 December, Dipke was questioned at Shivaji Park police station for nearly two hours.", .3),
 ('S5', 'opinion', "Two hours of questions for a rally. Fine. But a lookout circular, for an offence where nobody was even arrested?", None, .3),
 ('S5', 'fact', "There's a second thread. The Centre says Das was sent a notice over discrepancies in his passport.", None, .3),
 ('S5', 'fact', "The passport office told the Delhi High Court that police found no record of his birth in Puducherry, the birthplace on his passport.", None, .3),
 ('S5', 'fact', "It also said his passport remains valid, and no order has been passed.", None, .3),
 ('S5', 'fact', "Das called the lookout circular clearly an afterthought. His lawyer says he will answer the notice.", "Das called the lookout circular \"clearly an afterthought\". His lawyer says he will answer the notice.", .3),
 ('S5', 'opinion', "My view: the passport questions are fair questions. They should be answered, in the passport process, with a hearing.", None, .3),
 ('S5', 'opinion', "But that is a separate case. It doesn't turn a protest into a reason to watch the airports.", None, .6),
 ('S6', 'opinion', "Now let me give you the best case against everything I've said. And it's a real case.", None, .3, (5, "The case against us: it isn't a joke any more")),
 ('S6', 'fact', "Start with the march. Delhi Police say a hundred and eighteen of their people were injured that day.", "Start with the march. Delhi Police say 118 of their people were injured that day.", .3),
 ('S6', 'fact', "In Mumbai, the party held a rally that the police had refused.", None, .3),
 ('S6', 'fact', "ThePrint found that six of the twelve people in its core team had links to the Aam Aadmi Party.", "ThePrint found that 6 of the 12 people in its core team had links to the Aam Aadmi Party.", .3),
 ('S6', 'fact', "Co-convenor Ashutosh Ranka appears in AAP's own donor filing, for twenty-one thousand, one hundred rupees.", "Co-convenor Ashutosh Ranka appears in AAP's own donor filing, for ₹21,100.", .3),
 ('S6', 'fact', "A former supporter, Manish Brahmbhatt, broke away in September and accused it of becoming a handpicked team aligned with AAP.", None, .3),
 ('S6', 'fact', "And because it refuses to register as a party, it doesn't file the disclosures a party files.", None, .3),
 ('S6', 'opinion', "Put that together and you get the other side's argument. This isn't satire. It's politics with a mask on.", None, .3),
 ('S6', 'opinion', "And some of that, I accept. The AAP links are a fair question. Voters should know them.", None, .3),
 ('S6', 'opinion', "The injuries were real. So were the videos of police beating protesters that day.", None, .3),
 ('S6', 'opinion', "But here's the thing. Every one of those problems already has a normal answer.", None, .3),
 ('S6', 'opinion', "An FIR for a refused rally. A court case for violence. A question at a press conference about AAP.", None, .3),
 ('S6', 'opinion', "None of them needs the word Pakistan. And none of them needs a lookout circular.", None, .6),
 ('S7', 'opinion', "So what should happen next? Two lists.", None, .3, (6, 'What should happen next')),
 ('S7', 'opinion', "For the government: withdraw the lookout circulars, unless police can show a court a real flight risk.", None, .3),
 ('S7', 'opinion', "Ministers who said Pakistan should show their data, or take it back.", None, .3),
 ('S7', 'opinion', "And let the passport case run its course, with a hearing, in the open.", None, .3),
 ('S7', 'opinion', "For the Cockroach Janta Party: publish who funds you, and what you spend.", None, .3),
 ('S7', 'opinion', "Say plainly who on your team came from which party.", None, .3),
 ('S7', 'opinion', "Put marshals at your marches. And answer your FIR in court, not on Instagram.", None, .3),
 ('S7', 'opinion', "What would change my mind? An official finding of foreign money behind it. Or of its leaders organising violence.", None, .3),
 ('S7', 'opinion', "I haven't seen either. If one turns up, I'll say so, right here.", None, .6),
 ('S7', 'opinion', "A cockroach survives being stepped on. That's the whole point of the name.", None, .3),
 ('S7', 'opinion', "So stop stepping on it. Make it answer questions instead.", None, .6),
 ('S7', 'bridge', "Here's my question for you. Should a pressure group with twenty million followers have to open its books like a party? Tell me in the comments.", "Here's my question for you. Should a pressure group with 20 million followers have to open its books like a party? Tell me in the comments.", .6),
]
def build(rows, pref, part):
    out = []
    for i, r in enumerate(rows, 1):
        sec, kind, tts, sub, gap = r[:5]; ch = r[5] if len(r) > 5 else None
        L = {'id': f'{pref}_{i:02d}', 'sec': sec, 'kind': kind, 'tts': tts, 'sub': sub or tts, 'gap': gap}
        if ch: L['chapter'] = {'n': ch[0], 'title': ch[1]}
        out.append(L)
    return {'part': part, 'lead': 0.45 if part == 1 else 0.6, 'voice': {'engine': 'kokoro', 'voice': 'af_heart', 'lang': 'en-us', 'speed': 1.05}, 'lines': out}
import re
for rows, pref, part in ((P1, 'p1', 1), (P2, 'p2', 2)):
    S = build(rows, pref, part); json.dump(S, open(f'{H}/script-part{part}.json', 'w'), indent=1, ensure_ascii=False)
    w = sum(len(re.findall(r"[\w'’-]+", L['tts'])) for L in S['lines']); kinds = {}
    for L in S['lines']: kinds[L['kind']] = kinds.get(L['kind'], 0) + 1
    print(part, len(S['lines']), 'lines', w, 'words', kinds)
