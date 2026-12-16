import json, re
L = [
# ---------- S5 ch4 argument 3 (news-package)
("S5","bridge","Before the hard part, some credit where it's due.",None,0.4,[4,"Two parts of this bill are softer than its critics admit"]),
("S5","fact","Today, breaking this law can mean up to five years in prison. The bill cuts that to one.","Today, breaking this law can mean up to 5 years in prison. The bill cuts that to 1.",0.4),
("S5","opinion","That matters. Most F C R A cases are about paperwork, not plots. A missed form shouldn't cost five years of someone's life.","That matters. Most FCRA cases are about paperwork, not plots. A missed form shouldn't cost 5 years of someone's life.",0.3),
("S5","fact","Second, no investigation under the Act could start without the central government's prior approval.",None,0.3),
("S5","opinion","Critics read that as Delhi taking control. I read it as a brake. A police station in any state can't open an F C R A case on a whim.","Critics read that as Delhi taking control. I read it as a brake. A police station in any state can't open an FCRA case on a whim.",0.4),
("S5","opinion","I could be wrong, but those two changes are the opposite of draconian.",None,0.4),
("S5","fact","Even some of the bill's critics accept the goal. The Telugu Catholic Bishops' Council told the committee the bill should protect national security while preserving legitimate charitable work.",None,0.3),
("S5","fact","The D M K says it opposes the bill in its present form, but could back it with amendments.","The DMK says it opposes the bill in its present form, but could back it with amendments.",0.4),
("S5","opinion","So the argument isn't really whether to regulate. It's about one clause.",None,0.5),
# ---------- S6 ch5 case against + test case (visual-investigation)
("S6","opinion","The asset clause needs a hearing, a clock and a judge.",None,0.4,[5,"The asset clause needs a hearing, a clock and a judge"]),
("S6","fact","Here's the test case. The Missionaries of Charity, founded by Mother Teresa, runs over two hundred and forty homes in India.","Here's the test case. The Missionaries of Charity, founded by Mother Teresa, runs over 240 homes in India.",0.3),
("S6","fact","On Christmas Day, twenty twenty-one, the Home Ministry refused to renew its licence, citing adverse inputs.","On Christmas Day, 2021, the Home Ministry refused to renew its licence, citing “adverse inputs”.",0.3),
("S6","fact","The charity told its own centres not to touch their foreign accounts until it was sorted out.",None,0.3),
("S6","fact","Two weeks later, on the eighth of January, the licence was restored.","Two weeks later, on 8 January, the licence was restored.",0.5),
("S6","opinion","Now run that through this bill. As I read it, the lapse alone would have started moving its foreign-funded assets to the Designated Authority.",None,0.3),
("S6","opinion","For two weeks, an official would have been the custodian of homes for the dying. On inputs nobody outside the ministry has seen.",None,0.5),
("S6","fact","And there's no hearing first. The research group P R S notes that neither the Act nor the bill gives an organisation a chance to be heard before renewal is denied.","And there's no hearing first. The research group PRS notes that neither the Act nor the bill gives an organisation a chance to be heard before renewal is denied.",0.3),
("S6","fact","Under new rules from June, a group that spends less than ten lakh rupees of foreign money in two years can be judged inactive.","Under new rules from June, a group that spends less than ₹10 lakh of foreign money in two years can be judged inactive.",0.3),
("S6","opinion","So a small rural library could lose its licence, and then its building.",None,0.4),
("S6","fact","The global watchdog F A T F rated India only partially compliant on non-profits in twenty twenty-four, because supervision wasn't targeted at the groups actually at risk.","The global watchdog FATF rated India only “partially compliant” on non-profits in 2024, because supervision wasn't targeted at the groups actually at risk.",0.4),
("S6","bridge","Here's the strongest case against the whole bill, as its opponents make it.",None,0.3),
("S6","fact","Congress MP Manish Tewari says it gives wide and unguided executive control over property.","Congress MP Manish Tewari says it gives “wide and unguided executive control over property”.",0.3),
("S6","opinion","Their argument: any power to take buildings will be used against the groups a government dislikes. So don't create it.",None,0.4),
("S6","opinion","I'll concede a lot of that. The fear isn't paranoid, when a licence can be refused and restored inside two weeks.",None,0.3),
("S6","opinion","But killing the bill leaves the gap exactly where it is. Thousands of cancelled licences, and nobody clearly responsible for what they built.",None,0.3),
("S6","opinion","The government has a fair point too. If you announce a hearing first, a crook can empty the account before it's held.",None,0.3),
("S6","opinion","That's solved by a freeze, not a seizure.",None,0.5),
# ---------- S7 what next + verdict + question (caption-news)
("S7","bridge","So here's what I think the committee should write in.",None,0.3),
("S7","opinion","One. A hearing, and written reasons, before anything moves. Until then, a freeze. No sale, no transfer.",None,0.3),
("S7","opinion","Two. Put the deadline in the Act. Twelve months, say. Not a number in rules the government can change on a Tuesday.","Two. Put the deadline in the Act. 12 months, say. Not a number in rules the government can change on a Tuesday.",0.3),
("S7","opinion","Three. Nothing becomes the state's for good without a judge's order.",None,0.3),
("S7","opinion","And publish the data. How many cancelled groups actually hold foreign-funded buildings? Nobody has told us.",None,0.4),
("S7","opinion","What would change my mind? If that data shows misuse is rare, the asset clause is a fix for a problem we don't have.",None,0.3),
("S7","opinion","And if the government refuses a hearing and a judge, I'd oppose the bill as it stands.",None,0.5),
("S7","opinion","Remember twenty-two thousand, four hundred and ninety-eight? Some of those deserved to go. Some were mistakes.","Remember 22,498? Some of those deserved to go. Some were mistakes.",0.3),
("S7","opinion","A good law can tell the difference. This one, as written, can't.",None,0.5),
("S7","opinion","So yes. Watch the foreign money. Just make sure someone is watching the watchman.",None,0.6),
("S7","opinion","Now you tell me. Should an official be able to take a charity's building without a judge saying yes? I'll read the comments.",None,0.8),
]
out=[]
for i,x in enumerate(L,1):
    sec,kind,tts,sub,gap=x[:5]
    d={"id":f"p2_{i:02d}","sec":sec,"kind":kind,"gap":gap,"tts":tts,"sub":sub or tts}
    if len(x)>5: d["chapter"]=x[5]
    out.append(d)
json.dump({"cycle":"2026-12-17-fcra-bill","part":2,"voice":"af_heart","lang":"en-us","speed":1.05,
 "status":"DRAFT from the Part 1 run (17 Dec 2026). Before voicing: re-check JPC extension granted? any 17-19 Dec news; verify MoC 'order asked centres' wording (Quint quotes MoC itself asking centres not to operate FC accounts — fix attribution); second source for FATF R8 'risk-based' line (FATF MER itself); second source for Telugu bishops quote; 'Most FCRA cases are about paperwork' is opinion — keep as opinion or cut; expand to 900-1,200 words.",
 "note":"tts = spoken text (numbers spelled out); sub = subtitle text (digits). kind: fact | opinion | joke | bridge. gap = silence after the line (s).",
 "lines":out},open("script-part2.json","w"),indent=1,ensure_ascii=False)
w=sum(len(re.findall(r"[\w'’-]+",d["tts"])) for d in out)
from collections import Counter
print(len(out),"lines",w,"words",Counter(d["kind"] for d in out))
