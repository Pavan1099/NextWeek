import json, re
# (sec, kind, tts, sub, gap, chapter)
L = [
# ---------- S1 hook + title + thesis (caption-news)
("S1","fact","Twenty-two thousand, four hundred and ninety-eight.","22,498.",0.5),
("S1","fact","That's how many Indian organisations have had their licence to take foreign money cancelled.",None,0.3),
("S1","fact","About fourteen thousand still hold one.","About 14,000 still hold one.",0.3),
("S1","fact","And some of the cancelled ones built things with that money. Hostels. Clinics. Schools.",None,0.3),
("S1","opinion","So when the licence goes, who owns the building?",None,0.6),
("S1","fact","Parliament has a bill that answers that question. The F C R A Amendment Bill, twenty twenty-six.","Parliament has a bill that answers that question. The FCRA Amendment Bill, 2026.",0.3),
("S1","opinion","I think India should pass it.",None,0.5),
("S1","opinion","Just not the way it's written.",None,0.6),
("S1","opinion","Here's my case in one line. Foreign money in India should answer to Indian law.",None,0.3),
("S1","opinion","And a law that can take a charity's building should have to answer to a judge.",None,0.3),
("S1","opinion","So: pass it, with three fixes. A hearing, a deadline, and a judge.",None,0.4),
("S1","bridge","First, what the bill does. Then why policing foreign money is fair, and the gap this bill closes.",None,0.4),
# ---------- S2 ch1 what the bill does (news-package)
("S2","bridge","This bill is about what happens after the licence dies.",None,0.4,[1,"This bill is about what happens after the licence dies"]),
("S2","fact","F C R A is the law that decides who in India can take money from abroad, and what they can do with it.","FCRA is the law that decides who in India can take money from abroad, and what they can do with it.",0.3),
("S2","fact","An NGO needs a certificate from the Home Ministry. It lasts five years, and has to be renewed.",None,0.3),
("S2","fact","Parties, election candidates, judges and the news media can't take this money at all.",None,0.3),
("S2","fact","On the twenty-fifth of March, the government brought this amendment to the Lok Sabha.","On 25 March, the government brought this amendment to the Lok Sabha.",0.3),
("S2","fact","In August, it went to a joint committee of thirty-one MPs, chaired by the B J P's Sanjay Jaiswal.","In August, it went to a joint committee of 31 MPs, chaired by the BJP's Sanjay Jaiswal.",0.4),
("S2","bridge","The heart of it works in four steps.",None,0.3),
("S2","fact","One. The licence ends. Cancelled, surrendered, or simply not renewed in time.",None,0.3),
("S2","fact","Two. The foreign money, and everything it paid for, moves provisionally to a new body: the Designated Authority.",None,0.3),
("S2","fact","Three. If the licence comes back, the assets come back too.",None,0.3),
("S2","fact","Four. If it doesn't come back within a period the government will set later, the assets are the state's for good.",None,0.3),
("S2","fact","It can hand them to a ministry, or sell them. The money goes to the Consolidated Fund of India.",None,0.4),
("S2","fact","If a building was only partly paid for from abroad, the whole building still moves. The NGO can ask for its Indian share back.",None,0.3),
("S2","fact","And a place of worship stays one. The bill says its religious character must be kept.",None,0.3),
("S2","fact","On the ninth of December, the committee decided to ask for more time. If it gets it, the bill is unlikely to come up this Winter Session.","On 9 December, the committee decided to ask for more time. If it gets it, the bill is unlikely to come up this Winter Session.",0.4),
("S2","bridge","That's what it does. Now, is the idea behind it fair?",None,0.4),
# ---------- S3 ch2 argument 1 (kino-montage)
("S3","opinion","Policing foreign money is not an attack on charity.",None,0.4,[2,"Policing foreign money is not an attack on charity"]),
("S3","opinion","I think the idea is fair. And it's older than this government.",None,0.3),
("S3","fact","India's first foreign contribution law came in nineteen seventy-six, during the Emergency.","India's first foreign contribution law came in 1976, during the Emergency.",0.3),
("S3","fact","The fear then was foreign powers paying to shape Indian politics.",None,0.3),
("S3","fact","In twenty ten, a Congress-led government replaced it with a stricter law.","In 2010, a Congress-led government replaced it with a stricter law.",0.3),
("S3","fact","And when that bill reached the Lok Sabha, the opposition backed it.",None,0.3),
("S3","fact","The B J P's Nishikant Dubey told the House, on behalf of my party, I stand in support of this bill.","BJP MP Nishikant Dubey, 27 Aug 2010: “On behalf of my party, I stand in support of this bill.” (translated)",0.4),
("S3","fact","In twenty twenty, this government tightened it again.","In 2020, this government tightened it again.",0.3),
("S3","opinion","So this isn't one party's obsession. Both sides have pulled this rope tighter.",None,0.4),
("S3","fact","And the Supreme Court has said it's allowed. In April twenty twenty-two, it upheld the last tightening.","And the Supreme Court has said it's allowed. In April 2022, it upheld the last tightening.",0.3),
("S3","fact","Its words: receiving foreign donations cannot be an absolute, or even a vested, right.","Its words: “Receiving foreign donations cannot be an absolute or even a vested right.”",0.6),
("S3","fact","It also called the idea that foreign money can sway a country's politics, globally recognised.","It also called the idea that foreign money can sway a country's politics “globally recognised”.",0.3),
("S3","opinion","Here's how I see it. Nobody wants a political party run on foreign cheques.",None,0.3),
("S3","opinion","An organisation that campaigns on dams, mines or laws is in a similar business. It's trying to change what India decides.",None,0.3),
("S3","fact","The committee's chairman points to protests against the Narmada dam and the Kudankulam nuclear plant.",None,0.3),
("S3","opinion","That's his example, and it's fiercely disputed. But the principle doesn't need it.",None,0.3),
("S3","opinion","Most foreign money isn't sinister at all. A family abroad paying for a village school. A foundation paying for vaccines.",None,0.3),
("S3","opinion","That's exactly why the rules should be clear. So the honest ones have nothing to fear.",None,0.3),
("S3","joke","Asking where money came from isn't an insult. My bank asks for my PAN card if I deposit more than fifty thousand rupees in cash.","Asking where money came from isn't an insult. My bank asks for my PAN card if I deposit more than ₹50,000 in cash.",0.5),
# ---------- S4 ch3 argument 2 (caption-news)
("S4","opinion","The gap this bill closes is real.",None,0.4,[3,"The gap this bill closes is real"]),
("S4","fact","Look at the official register. Fourteen thousand, four hundred and forty-nine licences active.","Look at the official register. 14,449 licences active.",0.3),
("S4","fact","Twenty-two thousand, four hundred and ninety-eight cancelled. Another fifteen thousand, two hundred and twelve deemed expired.","22,498 cancelled. Another 15,212 deemed expired.",0.4),
("S4","fact","Between twenty nineteen and twenty twenty-two, about thirteen and a half thousand groups received more than fifty-five thousand crore rupees from abroad.","Between 2019 and 2022, about 13,500 groups received over ₹55,000 crore from abroad.",0.3),
("S4","opinion","That's real money. And some of it became land, buildings and vehicles.",None,0.3),
("S4","fact","The current law says those assets go to an authority, quote, as may be prescribed.","The current law says those assets go to an authority “as may be prescribed”.",0.3),
("S4","fact","The government's own bill says this has led to administrative uncertainty, and scope for misuse.","The government's own bill says this has led to “administrative uncertainty and scope for misuse”.",0.4),
("S4","opinion","Picture it. A licence lapses. The trustees quietly sell the hostel, and the money that came for children ends up in somebody's flat.",None,0.3),
("S4","opinion","A law should stop that. This one would.",None,0.4),
("S4","fact","It also puts names on responsibility. Trustees and office bearers are presumed liable, unless they show they took due care.",None,0.3),
("S4","opinion","I like that. Charity shouldn't be a hiding place. Not for any group, of any faith, or none.",None,0.3),
("S4","fact","The government says the bill isn't religion-specific, and has challenged critics to find one clause that targets minorities.",None,0.4),
("S4","opinion","So the goal is right. And the gap is real.",None,0.6),
("S4","opinion","But here's my problem.",None,0.5),
("S4","opinion","A power strong enough to take a building from a crook is strong enough to take one from a hospital.",None,0.3),
("S4","opinion","And this bill hands that power to an official, on a clock that isn't even written into the bill.",None,0.4),
("S4","bridge","Christmas Day, twenty twenty-one, shows how that can go wrong. That's where part two begins.","Christmas Day, 2021, shows how that can go wrong. That's where Part 2 begins.",0.6),
]
out=[]
for i,x in enumerate(L,1):
    sec,kind,tts,sub,gap=x[:5]
    d={"id":f"p1_{i:02d}","sec":sec,"kind":kind,"gap":gap,"tts":tts,"sub":sub or tts}
    if len(x)>5: d["chapter"]=x[5]
    out.append(d)
json.dump({"cycle":"2026-12-17-fcra-bill","part":1,"voice":"af_heart","lang":"en-us","speed":1.05,
 "note":"tts = spoken text (numbers spelled out); sub = subtitle text (digits). kind: fact | opinion | joke | bridge. gap = silence after the line (s).",
 "lines":out},open("script-part1.json","w"),indent=1,ensure_ascii=False)
w=sum(len(re.findall(r"[\w'’-]+",d["tts"])) for d in out)
from collections import Counter
print(len(out),"lines",w,"words",Counter(d["kind"] for d in out))
