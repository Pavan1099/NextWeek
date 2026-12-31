import json, urllib.parse, sys
A = [  # name, Commons title, author, licence, date, used as
 ('lud_arr/lud_plat', 'Ludhiana Punjab India Railway station 24 09 2016 Rajdani Express train Pulling into Station WAP-5.webm', 'Sohan Lal Saini', 'CC BY 3.0', '2016-09-24', 'video'),
 ('ml_a/ml_b', 'Mumbai Local Train.webm', 'Anita Paliwal', 'CC BY 3.0', '2014-12-17', 'video'),
 ('dumdum', 'A WAG-9 changing track at Dum Dum Junction.webm', 'Projjalm', 'CC0', '2025-01-07', 'video'),
 ('ddj', 'WAP-7 & WAG-5 pulling an Indian freight train at DDJ.webm', 'Projjalm', 'CC0', '2024-10-22', 'video'),
 ('tvm', 'WAG9 with ICFCOACHES AT TVMNORTH.webm', '4-RAZOR 01', 'CC BY 4.0', '2025-01-18', 'video'),
 ('gwalior', 'Narrow gauge railway line Gwalior to Sheopur.webm', 'Yann Forget', 'CC BY 3.0', '2018-02-08', 'video'),
 ('ghum', 'Ghum Railway Station, Darjeeling 01.webm', 'Indrajit Das', 'CC BY 3.0', '2021-01-11', 'video'),
 ('aurangabad', 'Train is arriving to Aurangabad Railway Station, Aurangabad, India.webm', 'Maciek Roszkowski', 'CC BY 3.0', '2015-04-27', 'video'),
 ('crowded', 'Crowded train in India.webm', 'ICE trainrider', 'CC BY 3.0', '2012-01-04', 'video'),
 ('suryanagari', '12479 Suryanagari Express (from Jodhpur to Bandra) passing Basni railway station, -12 July 2022.webm', 'Vijay Singh Choudhary', 'CC BY 3.0', '2022-07-12', 'video'),
 ('cst', 'The changing colours of Mumbai CST railway station.webm', 'Rajendra B. Aklekar', 'CC BY 3.0', '2014-09-28', 'video'),
 ('kol_pis', 'Passenger information system on a newer Kolkata local train rake.webm', 'Projjalm', 'CC0', '2025-02-28', 'video'),
 ('vaishnaw_rb', 'Ashwini Vaishnaw assumed charge as the Minister of Railways at Rail Bhavan.jpg', 'Ministry of Railways', 'GODL-India', '2024-06-11', 'photo'),
 ('vaishnaw_media', 'Ashwini Vaishnaw addressing the Media after assuming charge as the Minister of Railways at Rail Bhavan.jpg', 'Ministry of Railways', 'GODL-India', '2024-06-11', 'photo (thumbnail)'),
 ('vaishnaw_cab', 'The Union Minister for Railways, Shri Ashwini Vaishnaw and the Union Minister for Health & Family Welfare, Shri Mansukh Mandaviya briefing the media on Cabinet decisions, in New Delhi on May 17, 2023 (4).jpg', 'Government of India (PIB)', 'GODL-India', '2023-05-17', 'photo'),
 ('vb_katra', 'Prime Minister of Bharat, Shri Narendra Damodardas Modi flags-off the Vande Bharat Express train from Shri Mata Vaishno Devi Katra railway station to Srinagar.jpg', "Prime Minister's Office", 'GODL-India', '2025', 'photo'),
 ('vb_bhopal', 'PM flags off 5 Vande Bharat Express at Rani Kamalapati Railway Station (Bhopal), in Madhya Pradesh on June 27, 2023.jpg', "Prime Minister's Office", 'GODL-India', '2023-06-27', 'photo'),
 ('chenab', 'Prime Minister of Bharat Shri Narendra Damodardas Modi inaugurates Chenab Bridge.jpg', "Prime Minister's Office", 'GODL-India', '2025-06-06', 'photo'),
 ('parl', 'Glimpses of the new Parliament Building, in New Delhi (2).jpg', 'Ministry of Parliamentary Affairs', 'GODL-India', '2023-05-27', 'photo'),
 ('parl_old', 'A view of an illuminated Parliament House, during the Beating the Retreat Ceremony, in New Delhi on January 29, 2010.jpg', 'Government of India (PIB)', 'GODL-India', '2010-01-29', 'photo'),
]
used = set(sys.argv[2].split(',')) if len(sys.argv) > 2 else None
out = sys.argv[1]; J = open(out + '/SOURCES.jsonl', 'w'); M = open(out + '/SOURCES.md', 'w')
M.write('# Footage and photo sources (all reusable: CC0, CC BY, GODL-India)\n\n')
for n, t, a, l, d, k in A:
    if used and not any(x in used for x in n.split('/')): continue
    u = 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(t.replace(' ', '_'))
    J.write(json.dumps({'name': n, 'title': t, 'author': a, 'license': l, 'date': d, 'kind': k, 'page': u}) + '\n')
    M.write(f'- **{n}** — "{t}" — {a}, {l}, {d} ({k}) — {u}\n')
print('ok')
