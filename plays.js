/* RUGBY ROOKIE PLAYS. Edit this file to add or change plays; index.html draws them.

   The pitch is 100 wide and 90 tall. Red attacks up the screen (towards 0), White attacks down.
   Red players:   Y (you) A B C G H T      White players: D E F W X Z      Referee: R

   cast    'Y42,72 A64,78 D50,40'   where everyone starts. Add * for a player on the ground.
   ball    'Y' or '50,45'           who has it, or where it is
   lines   [[y, label, dashed]]     posts: y of the try line that has posts
   touchL / touchR                  x of a sideline
   f       '15', '7', or '' for both games
   opts    [verdict, choice, stamp, explanation, moves, ball, down, up]
           verdict  good | ok (legal, not best) | bad (against the laws, or a disaster)
           moves    'Y1:44,58 2:45,54|A1:67,52'   player, then second:x,y ...
           ball     'Y 1:Y 1.7:A/5 2.4:60,20/k9'  second:holder-or-spot, /arc for a pass, /k arc for a kick
           down     'Y1.4 D1.4'                   who goes to ground, and when
           up       'Y.8'                         who gets back up, and when                        */

const TOPICS=[['attack','With the ball'],['kick','When to kick'],['ruck','Tackle and ruck'],['defend','Defending'],['set','Lineouts, scrums and mauls'],['sevens','Sevens']];

/* YouTube videos: [id, title as listed on YouTube] */
const CLIPS={
draw:['0n9xobCDdmc','Rugby Draw & Pass, with Portia Woodman'],
offload:['8cvHA3wWoQo','Offload during tackle 1v1'],
advantage:['ljUpr4EViJM','Rugby Law Lounge: Advantage and Knock-on'],
knock:['rX_S6k47r5s','Knock-ons explained'],
in22:['cbti6mLvSJs','Kicking for territory from inside own 22'],
out22:['-72cbI00FD0','Kicking for territory from outside own 22'],
f22:['hmnydnhCZJU','Best of 50:22'],
grubber:['jLjPVSO3G-g','The Grubber Kick: Saracens Analysis'],
chip:['gh7mFnr1sOo','Chip Kicks'],
why:['Pl23Fv-rUsA','Rugby 101: Kicking and why teams use it'],
box:['DXIjVyKhHxk','How to Box Kick in Rugby'],
mark:['nApKOCPOOQQ','The Mark'],
high:['fCy3MoKM6oE','Rugby Catching The High Ball'],
taps:['wYZpUFeHWrI','Quick taps at a penalty'],
present:['sxLELQSS7fo','Drills to improve rugby ball presentation'],
ruck:['Wi99mKZSRlU','Irish Rugby: The Ruck'],
ruckpen:['rSN-lID6MVo','Irish Rugby: Ruck Common Sanctions'],
release:['ZwB9ytkps8I','No clear release: one of the tackle laws'],
jackal:['Czu0xZbBfV4','How to Jackal'],
tackle:['USFXKhsZIbE','Safe Tackle Technique, with Chris Paterson'],
offside:['iZ5ahvVKScE','Rugby: Offside for dummies'],
lineout:['uOZYoRlZTvg','Rugby Basics: The lineout'],
quick:['yyX1Tm2IW24','Rugby Law Lounge: Lineouts & Quick Throws'],
scrum:['ey2aCiT2Wh4','Scrum Halves’ Offside Line'],
maul:['UIoyTrBFmik','Rugby Law Lounge: Maul'],
s7:['LgEc4XzSzcI','What is Rugby 7s? (Explained by a Pro)'],
s7v15:['ALvLU9q3vN8','USA Rugby: The Difference Between Sevens and Fifteens'],
s7try:['udo94ZWufgc','Best tries, Women’s HSBC SVNS 2025/26'],
s7sing:['KjPvIzOVSiI','Best tries, Women’s SVNS Singapore'],
sweeper:['eiX5YgaRWtE','Sweeper: how Fiji use the role'],
restart:['d0Rz65xM8N4','Expert View: Restarts the key to success'],
s7kick:['IMBtajJYglY','Kicking Session for Rugby 7s']
};

const PLAYS=[
/* ---------------- WITH THE BALL ---------------- */
{id:'two-on-one',top:'attack',f:'',name:'Two against one',ask:'One defender to beat. What do you do?',
 lead:'You have the ball. Your teammate is free on your right.',
 cast:'Y42,72 A64,78 D50,40 E16,80 R12,46',ball:'Y',lines:[[16,'Try line'],[34,'',1]],posts:16,clip:'draw',
 rule:['Forward pass','You can run forward and you can kick forward, but you can’t throw the ball forward. Passes go sideways or back.'],
 opts:[
 ['bad','Throw it ahead to your teammate','Forward pass','The ball travelled towards the try line, so play stops. White gets a scrum.','Y1:44,58 2:45,54|A1:67,52 1.7:68,34 2.4:68,28|D1:47,48 2:54,42|E2:24,66','Y 1:Y 1.7:A/5'],
 ['good','Draw the defender in, then pass','Try!','Your run pulled the defender towards you. Once she committed, your teammate had open grass.','Y1.1:45,55 1.8:46,53|A1.1:65,61 1.5:66,57 3:70,9|D1.1:47,49 1.5:49,48 3:63,23|E3:36,42','Y 1.1:Y 1.5:A/3','A2.9'],
 ['ok','Keep the ball and run at her','Tackled','It’s one against one when you had two. You’re stopped short of the line.','Y1.3:47,48 1.7:47,47|A1.3:65,58 2.4:66,52|D1.3:48,44 1.7:48,45|E2.4:30,54','','Y1.45 D1.45']]},

{id:'offload',top:'attack',f:'',name:'Caught, but not down',ask:'You’re being tackled. What now?',
 lead:'A defender is about to bring you down. Your teammate is running close behind you.',
 cast:'Y46,60 A58,74 D46,38 E66,34 F28,30 R12,52',ball:'Y',lines:[[14,'',1],[80,'Halfway']],clip:'offload',
 rule:['Offload','Passing out of a tackle is legal. Do it when you can see a teammate and your arms are free. If not, go to ground and place the ball.'],
 opts:[
 ['good','Free your arms and pass as you fall','Clean break','The defender was busy with you, so your teammate ran straight through the gap.','Y1:46,46|A1:56,58 1.5:58,52 2.9:66,14|D1:46,42|E1.6:62,38 2.9:60,24|F2.8:42,24','Y 1.1:Y 1.5:A/3','Y1.2 D1.2'],
 ['ok','Hold on and place it on the ground','Red ball','This is the safe choice, and often the right one. Here your teammate was free, and White got time to regroup.','Y1:46,46|A1:56,62 1.9:50,57|D1:46,42|E2:58,40|F2:36,40','Y 1.2:Y 1.6:48,53','Y1.1 D1.1'],
 ['bad','Throw it over your shoulder and hope','Lost ball','Nobody was there. A loose ball with your team running the other way is a gift to White.','Y1:46,46|A1:56,58 2:50,62|D1:46,42|F1.8:36,50 2.4:38,64 3.3:42,86','Y 1.1:Y 1.8:38,67/5 2.3:38,68 2.4:F','Y1.2 D1.2']]},

{id:'advantage',top:'attack',f:'',name:'Arm out, no whistle',ask:'The ref’s arm is out. What do you do?',
 lead:'White knocked the ball forward and you picked it up. The ref is signalling, but hasn’t blown the whistle.',
 cast:'Y40,56 A58,64 B74,70 D44,38 E60,34 F28,36 R84,46',ball:'Y',lines:[[16,'Try line']],posts:16,touchR:94,adv:1,clip:'advantage',
 rule:['Advantage','When one team makes a mistake, the ref can let play go on if it might help the other team. If nothing comes of it, play goes back for the scrum or penalty.'],
 opts:[
 ['ok','Stop and wait for the whistle','Chance gone','No whistle means play on. You stood still, and White tackled you.','D1.1:41,51|E1.3:48,48|A1.2:57,62','','Y1.3 D1.3'],
 ['ok','Kick it out so play stops','Chance wasted','You had a free shot at attacking, and you ended it yourself.','Y.6:41,55|D1:43,46','Y .6:Y 2:102,40/k8'],
 ['good','Play on and try something bold','Try!','This is the best time to take a risk. If it had gone wrong quickly, the ref would have brought play back for you.','Y.8:43,50|A.8:58,58 1.2:59,55 2.8:68,10|D.8:44,44|E1.2:58,46 2.8:62,22|B2.8:78,40','Y .8:Y 1.2:A/3','A2.7']]},

{id:'loose',top:'attack',f:'',name:'Loose ball',ask:'The ball’s on the ground. How do you win it?',
 lead:'Nobody has it. A defender is racing you there.',
 cast:'Y50,68 A66,76 D50,28 E72,30 R12,52',ball:'50,50',lines:[[14,'',1],[84,'Halfway']],clip:'knock',
 rule:['Knock-on','If the ball goes forward off your hand or arm, that’s a knock-on, and the other team gets a scrum. If you fall on a loose ball, get up, pass it or let it go straight away.'],
 opts:[
 ['good','Fall on it, then pass straight away','Red ball','Going to ground was the quickest way to win it. Moving it on straight away kept it legal.','Y1:50,53|A1.6:62,62 2:62,61 3.3:76,38|D1.4:50,46 1.8:50,47|E3.2:72,34','50,50 1:Y 1.6:Y 2:A/3','Y1'],
 ['bad','Lie on top of it until help comes','Penalty to White','You can’t trap the ball under you. You have to move it or move yourself.','Y1:50,52|D1.4:50,45|A1.8:58,60|E1.9:58,40','','Y1'],
 ['bad','Slap it ahead with your hand','Knock-on','It went forward off your hand, so White gets a scrum. Kicking it ahead would have been legal.','Y.9:50,55|D1:50,40|E1.6:58,30','50,50 .9:50,50 1.5:56,28']]},

{id:'under-posts',top:'attack',f:'',name:'Where to score',ask:'Nobody can catch you. Where do you score?',
 lead:'You’re clear on the right side with the ball.',
 cast:'Y78,56 A60,74 D56,66 E36,66 R12,40',ball:'Y',lines:[[18,'Try line'],[44,'',1]],posts:18,clip:'s7sing',
 rule:['Conversion','After a try you get a kick worth 2 more points. It’s taken in line with where you scored, so nearer the posts means an easier kick.'],
 opts:[
 ['ok','Dive in at the corner','Try, tough kick','You get your 5 points. But the conversion has to come from way out wide, which is much harder.','Y1.8:88,11|D1.8:72,34|E1.8:50,44|A2:66,50','','Y1.8'],
 ['good','Curve round and score near the posts','Try!','Same 5 points, and now the kick for 2 more is right in front.','Y1.2:76,20 1.7:69,11 2.4:60,10|D1.2:66,40 2.4:64,24|E2.4:52,34|A2.4:62,46','','Y2.4'],
 ['ok','Slow down and wave to the crowd','Caught','Finish first, celebrate after. She never stopped chasing.','Y1.2:79,40 2:79,33|D1.6:77,42 2:78,36|E2:60,46','','Y2 D2']]},

/* ---------------- WHEN TO KICK ---------------- */
{id:'own-22',top:'kick',f:'',name:'Deep in your own 22',ask:'White is closing in fast. What’s safest?',
 lead:'You have the ball close to your own try line.',
 cast:'Y36,66 A76,72 D36,40 E50,42 F72,46 R88,56',ball:'Y',lines:[[80,'Your try line'],[36,'Your 22']],posts:80,touchL:10,high:1,clip:'in22',
 rule:['Kicking out from your 22','From inside your own 22, you can kick straight off the pitch and the lineout is where the ball went out. Further up, the ball has to bounce first.'],
 opts:[
 ['good','Kick it off the side of the pitch','Danger cleared','White throws into the lineout, but now it’s far from your try line and your team can reset.','Y.6:34,68 .9:34,66|D.9:35,57 1.6:35,58|E1.4:43,58|F1.4:66,58','Y .9:Y 2.6:4,8/k9'],
 ['ok','Run straight at them','Tackled','You’re stuck near your own line, and one mistake there could give White a try.','Y1:40,56 1.3:40,57 2:40,62|D1:38,52 2:39,58|E1:44,52 2:43,58|F2:60,56','','Y1.5 D1.5'],
 ['bad','Throw a long pass across the pitch','White try','A long, slow pass in front of your own posts is easy to read. White caught it and scored.','A1.1:74,74 2.4:68,82|F1.1:60,68 2.3:64,86|D1.2:36,58|E1.2:46,58|Y1.1:37,65 2.3:48,74','Y .4:Y 1.1:F/4','F2.3']]},

{id:'outside-22',top:'kick',f:'',name:'Just outside your 22',ask:'You need distance. How do you kick?',
 lead:'White is closing in again, but this time you’re further up the pitch.',
 cast:'Y36,58 A70,68 D36,32 E50,34 F64,36 R88,50',ball:'Y',lines:[[76,'Your 22'],[24,'Halfway']],touchL:10,clip:'out22',
 rule:['Bounce it first','Outside your own 22, a kick that goes out without bouncing brings the lineout back level with where you kicked. If it bounces in play first, you keep the distance.'],
 opts:[
 ['bad','Straight off the pitch, no bounce','No gain','It didn’t bounce first, so the lineout comes all the way back. White throws, and you gained nothing.','Y.7:35,59|D1.1:36,48|E1.3:46,50|F1.6:56,48','Y .7:Y 2.1:4,8/k9 2.4:4,8 3.3:4,55'],
 ['good','Low, so it bounces before it goes out','Ground gained','It bounced in play, so the lineout is where it went out. White throws, but a long way back.','Y.7:35,59|D1.1:36,48|E1.3:46,50|F1.6:56,48','Y .7:Y 1.7:17,26/k4 2:13,17/2 2.4:4,9'],
 ['ok','Don’t kick. Run into the three of them','Tackled','You kept the ball, but you’re alone against three and going nowhere.','Y1:40,50|D1:39,46|E1:44,46|F1.6:49,47|A1.6:58,62','','Y1.1 D1.1']]},

{id:'fifty-22',top:'kick',f:'15',name:'The empty corner',ask:'The back left corner is empty. What’s on?',
 lead:'You’re in your own half. White’s winger has moved up into the front line.',
 cast:'Y46,76 A66,82 D46,52 E62,50 F28,52 W62,14 R88,60',ball:'Y',lines:[[64,'Halfway'],[24,'White’s 22']],touchL:10,clip:'f22',
 rule:['The 50:22','Kick from your own half, bounce it in play, and have it go out inside the other team’s 22. Your team gets to throw into the lineout.'],
 opts:[
 ['ok','Kick it high to their full-back','White ball','She had time and space to catch it. You gave the ball away for a few metres.','Y.7:46,74|W2.4:58,22 3.3:52,36|A3:64,56|D1.2:46,60','Y .7:Y 2.4:W/k12'],
 ['good','Kick low into that corner','Your lineout','It bounced in play and went out inside their 22. That’s a 50:22, so you get the throw.','Y.7:46,74|W2.5:30,13|D1.2:46,60|F2:24,40','Y .7:Y 1.8:20,28/k5 2.1:14,19/2 2.5:4,11'],
 ['ok','Run at the front line','Tackled','That’s where all their defenders are. The space was behind them.','Y1:46,62|D1:46,58|F1.4:41,59|E1.4:52,59|A1.5:58,74','','Y1.1 D1.1']]},

{id:'high-kick',top:'kick',f:'15',name:'Going nowhere',ask:'Your attack is stuck. How do you kick?',
 lead:'You’re near halfway, and White’s defence is set. You want the ball back further up the pitch.',
 cast:'Y50,68 B44,61* A66,74 C78,46 D50,50 E36,50 F62,50 W54,14 R92,56',ball:'Y',lines:[[56,'Halfway'],[20,'White’s 22']],clip:'box',
 rule:['Chasing a kick','Anyone in front of the kicker is offside and can’t join in until she’s back onside. Kick high enough for the players behind you to arrive as it lands.'],
 opts:[
 ['bad','Kick to your teammate who’s up ahead','Penalty to White','She was in front of you when you kicked, so she was offside and couldn’t play it.','Y.8:50,67|C2.2:78,30|W2.2:68,20|D1.4:50,58','Y .8:Y 2.2:C/k8'],
 ['good','High and short, for your chaser','Won it back','Your teammate arrived just as it came down. You won’t win every one of these, but it’s a fair contest.','Y.8:50,67|A.8:66,68 2.7:64,36 3.4:62,26|W2.7:60,28|D1.4:50,58|F2.6:62,42','Y .8:Y 2.7:A/k18'],
 ['ok','Long, straight to their full-back','White ball','Nobody could reach her in time, so she picks where to run or kicks it back.','Y.8:50,67|A.8:66,68 2.4:65,46 3.4:58,36|W2.4:52,12 3.4:44,28|D1.4:50,58','Y .8:Y 2.4:W/k12']]},

{id:'grubber',top:'kick',f:'',name:'Space behind them',ask:'They’re rushing up in a flat line. What’s on?',
 lead:'You’re close to White’s line, and nobody is covering behind.',
 cast:'Y42,64 A66,70 D40,46 E54,44 F70,46 R12,40',ball:'Y',lines:[[16,'Try line'],[54,'White’s 22']],posts:16,clip:'grubber',
 rule:['Grubber kick','A low kick that rolls along the ground. Use it when defenders rush up together and leave space behind. Your chaser has to start behind you.'],
 opts:[
 ['ok','Kick it long and hard','Too long','It ran off the end of the pitch. This close to the line, a kick has to be soft.','Y.8:43,60|D.8:42,54|E.8:52,52|F.8:68,52|A.8:66,64 2:68,36','Y .8:Y 2:74,-8/k8'],
 ['ok','Pass along the line','Tackled','They were rushing up so fast that the pass and the tackle arrived together.','Y.8:42,63|A1.2:64,68|D1:42,58|E1.2:52,56|F1.5:65,63','Y .8:Y 1.2:A/3','A1.6 F1.6'],
 ['good','Stab it along the ground behind them','Try!','They were all running the wrong way. Your teammate started behind you, so she was onside to chase.','Y.8:43,60|A.8:66,64 2.1:72,28 2.9:74,9|D.8:42,54|E.8:52,52 2.6:64,32|F.8:68,52 2.7:72,30','Y .8:Y 1.8:72,28/k1 2.1:73,23 2.2:A','A2.9']]},

{id:'keep-it',top:'kick',f:'',name:'Four against two',ask:'Should you kick this?',
 lead:'You’ve got three teammates on your right, and only two defenders in front.',
 cast:'Y28,60 A46,66 B64,72 C82,78 D28,42 E46,40 W58,10 R10,34',ball:'Y',lines:[[24,'White’s 22'],[84,'',1]],clip:'why',
 rule:['Count first','More of you than them? Keep the ball and move it. Fewer of you, or a wall in front, is when a kick starts to make sense.'],
 opts:[
 ['good','No. Move it wide, quickly','Clean break','You had the numbers. The ball moves faster than any defender can run.','Y.5:28,56|A.9:47,61 1.2:47,58|B1.6:65,64 1.9:65,61|C2.3:84,65 3.6:88,16|D1.2:36,50|E1.2:48,50 2.2:62,50 3.5:78,36|W3.5:78,16','Y .5:Y .9:A/2 1.2:A 1.6:B/2 1.9:B 2.3:C/2'],
 ['ok','Yes. Kick it downfield','White ball','You gave the ball away in your best attacking position of the match.','Y.5:28,58|W2:54,14 3.2:48,28|D1:29,50','Y .5:Y 2:W/k11'],
 ['ok','No. Run it yourself','Tackled','You ran into the two defenders and left three free teammates watching.','Y1:32,48|D1:31,44|E1.1:37,46|A1.4:44,56','','Y1.1 D1.1']]},

{id:'mark',top:'kick',f:'',name:'Under a high ball',ask:'It’s coming down on you. What’s your plan?',
 lead:'White has kicked it high, and you’re inside your own 22. A chaser is almost on you.',
 cast:'Y50,64 A72,72 B26,72 D46,22 E64,24 R88,52',ball:'50,4',lines:[[32,'Your 22'],[80,'Your try line']],posts:80,high:1,clip:'mark',
 rule:['Mark','Inside your own 22, catch the other team’s kick before it bounces and shout “Mark!” The ref stops play and gives you a free kick.'],
 opts:[
 ['ok','Catch it and run','Tackled','Great catch, but the chaser was right there. You’re pinned close to your own line.','D1.6:48,55 2.1:49,58|Y1.6:50,64 2.1:50,62|E2:58,52','50,4 1.6:Y/k14','Y2.1 D2.1'],
 ['good','Catch it and shout “Mark!”','Free kick to Red','Play stops, the chaser has to back off, and you get time to kick clear.','D1.6:48,54 2.4:46,42|E1.6:60,48 2.4:62,40','50,4 1.6:Y/k14'],
 ['bad','Let it bounce','White try','A rugby ball bounces anywhere. This one went straight to the chaser.','D1.6:44,50 2.3:38,62 3.2:34,86|Y1.6:52,60 2.6:42,72|E2.4:56,58','50,4 1.6:50,58/k14 2.2:39,64/4 2.3:D','D3.2']]},

{id:'far-penalty',top:'kick',f:'15',name:'Penalty, far from the posts',ask:'It’s your penalty. What’s the smart call?',
 lead:'It’s early in the match. You’re near halfway, and the posts are a long way off.',
 cast:'Y60,68 A76,74 B36,74 D40,38 E56,38 F72,38 W48,8 R14,58',ball:'56,60',lines:[[64,'Halfway'],[20,'White’s 22']],touchR:92,clip:'lineout',
 rule:['Kicking a penalty out','Normally, if you kick it out, the other team throws in. After a penalty, your team keeps the throw, and it can go out without bouncing.'],
 opts:[
 ['ok','Kick at the posts','Short','You’re allowed to try from anywhere, but this one dropped short and White has it.','Y.9:56,63|W2.4:50,12 3.3:46,24','56,60 .9:56,60 2.4:W/k13'],
 ['good','Kick it out near their line','Your lineout','You gained a big chunk of the pitch, and your team still throws in.','Y.9:56,63','56,60 .9:56,60 2.4:98,14/k11'],
 ['ok','Tap it and run','Tackled','That works if White isn’t looking. Here they were lined up and waiting.','Y.5:56,62 1.7:55,48|E1.7:55,44|D1.8:49,45|F1.8:61,45|A1.8:72,60','56,60 .5:Y','Y1.8 E1.8']]},

{id:'last-kick',top:'kick',f:'15',name:'Last kick of the match',ask:'You’ve won a penalty. What’s the call?',
 lead:'You’re losing by two, time is up, and you’re right in front of the posts.',
 cast:'Y60,69 A76,72 B36,74 D38,30 E54,30 F70,30 R16,58',ball:'56,58',lines:[[18,'Try line'],[62,'',1]],posts:18,touchR:92,score:['17','19','80:00'],clip:'taps',
 rule:['Points','A try is 5, the conversion after it is 2, and a penalty kick or drop goal is 3.'],
 opts:[
 ['ok','Tap it and run for the try','Full time','You can restart fast like this, but White was set and stopped you. You lose 19–17.','Y.5:56,60 1.7:54,40 2:54,41|D1.7:49,36|E1.7:54,35 2:54,37|F1.7:60,36|A1.7:72,54|B1.7:42,56','56,58 .5:Y','Y1.8 E1.8'],
 ['ok','Kick to the corner for a lineout','Still alive','After a penalty you do get to play the lineout, even with time up. But now you need a score from there, when an easy kick would have won it.','Y.8:56,61 1.1:57,58','56,58 .9:56,58 2.3:98,25/k8'],
 ['good','Kick at the posts','You win 20–19','A penalty kick through the posts is worth 3 points. You only needed 2.','Y.8:56,61 1.1:56,57','56,58 .9:56,58 2.3:50,6/k9','','',['20','19','80:00']]]},

/* ---------------- TACKLE AND RUCK ---------------- */
{id:'on-ground',top:'ruck',f:'',name:'On the ground',ask:'You’ve been tackled. What now?',
 lead:'You’re on the ground with the ball. Your team is a few steps behind you.',
 cast:'Y50,46* A42,70 B68,76 D48,38 E70,26 F28,24 R88,48',ball:'Y',lines:[[14,'',1],[60,'Halfway']],clip:'present',
 rule:['Not releasing','A tackled player must pass, place or let go of the ball straight away. Placing it back towards your team is the usual choice.'],
 opts:[
 ['good','Reach back and place the ball','Red ball','Your teammate pushed the defender off the ball, and the next player picked it up. Your attack keeps going.','A1.1:47,50 1.4:47,43 2.2:46,34|B1.9:55,58 2.2:57,54 3.4:78,38|D1.4:48,38 2.2:46,27|E3.4:74,28|F3.4:36,28','Y .5:52,54 2:52,54 2.2:B'],
 ['ok','Pop a pass up from the ground','Lost ball','You’re allowed to do this right away, but nobody was close enough to catch it. White got there first.','A1.6:44,60|B1.4:70,70 2.4:74,72|E1.6:65,57 3:88,74|D1.6:52,40','Y .4:Y 1:64,58/4 1.6:65,58 1.7:E'],
 ['bad','Hold on tight until help comes','Penalty to White','Once you’re tackled, you have to let the ball go. Holding on stops the other team from competing for it.','A1.8:46,58|D.7:49,41 1.1:48,40 1.5:49,41|B1.8:64,66','']]},

{id:'join-ruck',top:'ruck',f:'',name:'Join the ruck',ask:'Your team needs help. How do you join?',
 lead:'Players from both teams are pushing over a ball on the ground. That’s a ruck.',
 cast:'T42,46* A50,51 D50,40 Y76,58 B36,68 E70,30 F30,28 R88,40',ball:'50,45.5',lines:[[12,'',1],[78,'Halfway']],mark:[56,'Back foot'],clip:'ruck',
 rule:['Entering a ruck','Join from behind your last teammate’s back foot, stay on your feet, and hold on to a teammate as you push.'],
 opts:[
 ['bad','Run straight in from the side','Penalty to White','It’s the shortest route, but coming in from the side puts you offside.','Y.9:59,42 1.6:56,40|D.9:50,40 1.6:46,39',''],
 ['bad','Dive on top of the ball','Penalty to White','You have to stay on your feet. Diving in is dangerous, and it buries the ball.','Y.8:60,60 1.2:51,47','','Y1'],
 ['good','Go around and push from behind','Red ball','You came in from behind your last teammate’s feet, held on to her, and drove White back.','Y.8:62,64 1.3:56,58 1.6:55,52 2.4:54,37|A1.6:50,51 2.4:48,37|D1.6:50,40 2.4:51,27|B1.8:46,60 2.5:49,50 3.6:28,42','50,45.5 2.4:50,45.5 2.6:B']]},

{id:'tackler',top:'ruck',f:'',name:'You made the tackle',ask:'You brought her down. What next?',
 lead:'You’re both on the ground, and she still has the ball.',
 cast:'Y44,48* D52,42* A60,68 B32,66 E64,24 F36,22 R88,48',ball:'D',lines:[[14,'',1],[78,'Halfway']],clip:'release',
 rule:['Tackler’s job','Let go, roll away and get up. Once you’re on your feet, on your own side of the tackle, you can go for the ball.'],
 opts:[
 ['bad','Keep hold so she can’t get up','Penalty to White','The tackle is over once she’s down. You have to let go straight away.','E1.4:56,34|F1.4:48,33|A1.4:58,58',''],
 ['good','Let go, get up, then go for the ball','Turnover','You released her, got to your feet, and took it from your own side before her support arrived.','Y.8:46,54 1.3:51,54 1.8:52,50 2.8:46,62|E1.9:58,34 2.8:54,42|A1.8:58,58|F2.8:46,36','D 1.9:D 2.2:Y','','Y.7'],
 ['bad','Grab the ball while you’re lying there','Penalty to White','Players on the ground are out of the game. You need to be on your feet to play the ball.','Y.7:48,45|E1.4:56,34|A1.4:58,58','D .8:D 1.1:Y']]},

{id:'jackal',top:'ruck',f:'',name:'First one there',ask:'Your teammate made the tackle. How do you win the ball?',
 lead:'The White player is on the ground with no support yet, and you’re closest.',
 cast:'D50,40* A43,46* Y64,62 B32,66 E74,20 F28,16 R88,46',ball:'D',lines:[[12,'',1],[78,'Halfway']],clip:'jackal',
 rule:['Jackal','Winning the ball with your hands right after a tackle. Come from your own side, stay on your feet, and get there before a ruck forms.'],
 opts:[
 ['good','Get over it from behind, on your feet','Penalty to Red','Your hands were on the ball legally and she wouldn’t let go, so she’s the one penalised.','Y.9:56,56 1.4:52,47|E1.9:58,32|F1.9:44,32|B1.8:38,58',''],
 ['bad','Dive across the ball','Penalty to White','You left your feet and sealed off the ball, so nobody could compete for it.','Y1:51,43|E1.6:58,32','','Y1'],
 ['ok','Leave it and get into the defensive line','White ball','That’s sensible when White’s support is close. Here she was alone, and you could have won it.','Y1.2:64,58|E1.3:54,32|F1.6:47,32 2.8:34,44|B2.6:33,56','D .8:D 1.2:50,34 1.8:F']]},

{id:'hands-in',top:'ruck',f:'',name:'Too late to grab it',ask:'White is winning this ruck. What do you do?',
 lead:'The ruck has formed, and the ball is on White’s side.',
 cast:'E57,45* A50,50 D50,40 Y66,64 B34,62 W51,24 F72,26 X30,26 R90,46',ball:'50,35',lines:[[12,'',1],[80,'Halfway']],mark:[55,'Back foot'],clip:'ruckpen',
 rule:['Hands in the ruck','Once a ruck has formed, you can’t pick the ball up with your hands unless you already had them on it. Push, or get ready to defend.'],
 opts:[
 ['bad','Reach in and grab it','Penalty to White','The ruck had already formed, so hands are off limits.','Y1:55,46',''],
 ['ok','Join in and push anyway','Gap out wide','White already had it won. You’re stuck in the ruck, and there’s nobody defending where you were.','Y.7:58,62 1.1:53,56 1.9:52,50|W1.6:50,29|F2:72,28 3.2:74,62|B2.4:38,60','50,35 1.7:W 2.1:F/3'],
 ['good','Leave it and spread out in the line','Stopped her','You read it early, so you were in place when the ball came out.','Y1.2:70,60 2.2:71,58 2.9:71,51|W1.6:50,29|F2:72,28 2.9:71,46|B1.5:34,58','50,35 1.7:W 2.1:F/3','F3 Y3']]},

/* ---------------- DEFENDING ---------------- */
{id:'tackle-height',top:'defend',f:'',name:'Making the tackle',ask:'She’s running at you. How do you tackle?',
 lead:'You’re the last defender in her way.',
 cast:'Y50,64 A26,66 B76,66 D50,20 E72,14 R12,46',ball:'D',lines:[[84,'Your 22']],clip:'tackle',
 rule:['Tackle height','National Collegiate Rugby’s limit is the base of the breastbone, so aim for the waist. Use both arms, with your head to the side. Learn this one with a coach.'],
 opts:[
 ['bad','High, around the neck and shoulders','High tackle','That’s dangerous, and it’s a penalty at the very least. It can be a yellow or red card.','D1:50,46 1.5:50,47|Y1:50,51',''],
 ['bad','Hit her with your shoulder, no arms','Penalty to White','You have to try to wrap your arms around her. A shoulder charge is foul play.','D1:50,46 1.3:51,42|Y1:50,51 1.3:50,49','','D1.3'],
 ['good','Low, shoulder in, arms wrapped','Good tackle','Low contact is safer for both of you, and she can’t run without her legs.','D1:50,47 1.3:50,49|Y1:50,52 1.3:50,53|A1.6:40,58|B1.6:60,58','','D1.2 Y1.2']]},

{id:'offside-line',top:'defend',f:'',name:'Guarding the ruck',ask:'Where do you stand?',
 lead:'White has the ball at a ruck and is about to pass.',
 cast:'E43,45* A50,50 D50,40 Y74,70 B34,62 W51,24 F70,24 R90,48',ball:'50,35',lines:[[12,'',1],[84,'Halfway']],mark:[55,'Back foot'],clip:'offside',
 rule:['Offside at the ruck','Stay behind the back foot of your last teammate in the ruck until the ball is out. That line runs right across the pitch.'],
 opts:[
 ['bad','Level with the ball, to get a head start','Offside','You were in front of your team’s back foot. White gets a penalty.','Y1.1:66,44|W1.5:50,29','50,35 1.6:W'],
 ['ok','Well back, to be safe','Ground lost','You’re onside, but she ran a long way before anyone reached her.','Y1.1:70,82|W1.5:50,29|F1.9:70,26 3.3:69,72 3.5:69,73|Y1.1:70,82 3.3:69,77','50,35 1.6:W 2:F/3','F3.4 Y3.4'],
 ['good','Just behind your team’s back foot','Stopped her','You were onside and close enough to step up the moment the ball came out.','Y1.1:69,60 1.7:69,59 2.7:69,48|W1.5:50,29|F1.9:70,26 2.7:69,43|B1.7:34,58','50,35 1.6:W 2:F/3','F2.8 Y2.8']]},

{id:'in-the-air',top:'defend',f:'',name:'She’s in the air',ask:'When do you hit her?',
 lead:'Your team kicked it high and you’re chasing. She’s jumping to catch it.',
 cast:'Y60,82 A28,84 D50,30 E74,22 R12,40',ball:'46,80',lines:[[46,'White’s 22']],clip:'high',
 rule:['Players in the air','You can’t tackle, push or pull someone whose feet are off the ground. Wait for her to land, or jump for the ball yourself.'],
 opts:[
 ['good','Wait for her feet to land, then tackle','Good tackle','You arrived on time, held back for a beat, and hit her the moment it was legal.','Y1.6:52,42 1.9:52,41 2.2:51,36|D2.2:50,31|A2:36,56|E2.2:62,26','46,80 1.7:D/k18','Y2.2 D2.2'],
 ['bad','Hit her as she catches it','Dangerous play','She can’t protect herself up there. This is often a yellow or red card.','Y1.6:51,36|A2:36,56','46,80 1.7:D/k18','D1.7'],
 ['ok','Stop and let her have it','Ground lost','No danger and no penalty, but she got a free run at your team.','Y1:58,62 3:46,62|D1.7:50,30 3:38,54|A2:34,64','46,80 1.7:D/k18']]},

{id:'one-on-two',top:'defend',f:'',name:'Two against you',ask:'Two attackers, just you. What do you do?',
 lead:'The left one has the ball, and the sideline is on your right.',
 cast:'Y48,62 A18,52 D44,22 E64,14 R12,30',ball:'D',lines:[[84,'Your try line']],touchR:92,high:1,clip:'draw',
 rule:['Drift defence','When they outnumber you, buy time. Stay between them, push them towards the sideline, and tackle once the pass is made.'],
 opts:[
 ['ok','Charge the player with the ball','White try','That’s exactly what she wanted. She passed as you arrived, and nobody was left.','Y1:47,46|D1:45,36 1.4:45,39|E.9:66,28 1.3:67,32 3:72,88|A2.8:46,66','D .9:D 1.3:E/3','E3'],
 ['good','Stay between them and push them wide','Stopped her','You made her pass, then used the sideline as your extra defender.','Y1:54,54 1.7:66,58 2.6:80,62|D1:46,34 1.5:48,40|E1.4:70,28 1.8:72,34 2.6:82,57|A2.6:56,60','D 1.4:D 1.8:E/3','E2.7 Y2.7'],
 ['ok','Go early for the player without the ball','White try','You left the ball carrier alone, so she just kept it and ran.','Y1:62,46 2:58,60|D1:44,38 2.8:42,88|E1:65,28 2.4:68,56|A2.6:34,74','','D2.8']]},

/* ---------------- SET PIECES ---------------- */
{id:'lineout',top:'set',f:'',name:'Your lineout throw',ask:'You’re throwing in. Where do you aim?',
 lead:'You’re near your own try line, and you just need to win the ball safely.',
 cast:'Y7,50 A20,54 B32,54 C44,54 G62,72 D20,45 E32,45 F44,45 W60,28 R56,50',ball:'Y',lines:[[82,'Your try line']],touchL:10,clip:'lineout',
 rule:['Lineout','How play restarts when the ball goes out over the sideline. Both teams line up, and the throw goes straight down the middle.'],
 opts:[
 ['bad','A little towards your own team','Not straight','White jumped for it and the throw wasn’t down the middle. They choose a scrum or their own lineout.','B1.6:32,60|E1.6:32,50|D1.4:20,48','Y .8:Y 1.6:B/6'],
 ['ok','Long, to the back','Lost ball','It’s great for attacking when it works. But it hangs in the air, and White had time to get there.','F2:56,46 3:52,66|C2:54,54|G3:58,74','Y .8:Y 2:F/11'],
 ['good','Straight to the front','Red ball','It’s the shortest and quickest throw, so it’s the hardest one to steal.','A1.4:20,51 2.1:21,58|D1.4:20,47|G2.6:58,70 3.4:62,64','Y .8:Y 1.4:A/6 2.1:A 2.6:G/3']]},

{id:'quick-throw',top:'set',f:'',name:'Quick throw',ask:'White isn’t ready. Can you go now?',
 lead:'White just kicked it out near you. There’s no lineout yet, and nobody else has touched the ball.',
 cast:'Y16,60 A34,68 B52,74 D52,20 E68,24 F34,12 R64,50',ball:'4,50',lines:[[84,'Your 22']],touchL:10,clip:'quick',
 rule:['Quick throw','You can throw it in before the lineout forms, if it’s the same ball and only you have touched it. It has to go straight or back, and travel at least 5 metres.'],
 opts:[
 ['good','Grab that ball and throw it in','Caught them out','White was still walking back, so your teammate had all that space.','Y.8:6,54|A1.6:32,66 3.2:44,32|D2.2:50,28 3.2:46,28|E3.2:58,30|B3.2:60,46','4,50 .8:Y 1.1:Y 1.6:A/4'],
 ['ok','Wait for the lineout','Chance gone','That’s fine if you’re tired or alone. But White gets time to set up.','Y1.4:7,54|A2:22,58|B2.2:34,58|D2.2:34,49|E2.2:46,49|F2:22,49','4,50 1.4:Y'],
 ['bad','Get a new ball from the sideline and throw','Not allowed','It has to be the ball that went out. The ref brings you back for a normal lineout.','Y.8:6,62|A1.6:32,68|D2:46,34','4,62 .8:Y 1.1:Y 1.6:A/4']]},

{id:'scrum',top:'set',f:'15',name:'Ball in the scrum',ask:'Your team is winning it. What do you do?',
 lead:'You’re the scrum-half. The ball is moving back through your players’ feet.',
 cast:'A44,50 B50,50 C56,50 G47,56 H53,56 D44,42 E50,42 F56,42 X47,36 Z53,36 Y64,54 T76,76 W38,38 R16,46',ball:'50,50',lines:[[14,'',1],[84,'Halfway']],clip:'scrum',
 rule:['Scrum','Restarts play after small mistakes like a knock-on. Eight players each side push in 15s, and three in sevens. No hands on the ball until it’s out.'],
 opts:[
 ['bad','Reach in and pull it out','Penalty to White','Nobody can use their hands in the scrum. Wait until it’s at the back.','Y.8:59,53','50,50 .7:50,54'],
 ['good','Wait until it’s at the back, then pass','Red ball','White’s forwards were still tied up in the scrum, so your backs had room to run.','Y.8:56,64 1.2:51,65|T1.8:76,74 3.1:80,46|W2.8:52,34','50,50 1:50,61 1.4:Y 1.8:T/3'],
 ['ok','Leave it there and keep pushing','“Use it!”','A stronger pack can win ground this way. But once it stops moving, the ref makes you play it.','A2:44,46|B2:50,46|C2:56,46|G2:47,52|H2:53,52|D2:44,38|E2:50,38|F2:56,38|X2:47,32|Z2:53,32|Y1:55,62','50,50 1:50,59 2:50,57']]},

{id:'maul',top:'set',f:'15',name:'The maul is moving',ask:'How do you help?',
 lead:'Your teammate has the ball. She’s held up on her feet, with players from both teams bound around her.',
 cast:'A50,46 B45,50 C55,50 D50,38 E44,39 F56,39 Y72,62 G30,66 R88,40',ball:'A',lines:[[14,'Try line']],posts:14,clip:'maul',
 rule:['Maul','Like a ruck, but standing up, with the ball off the ground. Join from the back, stay bound, and never pull it down.'],
 opts:[
 ['ok','Take the ball and run off with it','Tackled','You left all that power behind and ran into a defender alone.','Y.9:60,56 1.2:59,54 2:68,42|F1.2:56,39 2:67,38','A .9:A 1.3:Y','Y2.1 F2.1'],
 ['good','Bind on at the back and push','Rolling forward','More weight behind the ball means it’s very hard to stop legally.','Y.9:58,62 1.4:51,57 3:51,36|A1.4:50,46 3:50,25|B1.4:45,50 3:45,29|C1.4:55,50 3:55,29|D1.4:50,38 3:50,17|E1.4:44,39 3:43,19|F1.4:56,39 3:57,19',''],
 ['bad','Get in front of her and block','Penalty to White','You can’t shield the ball carrier from in front. That’s obstruction.','Y.9:66,44 1.4:58,43','']]},

/* ---------------- SEVENS ---------------- */
{id:'s-kickoff',top:'sevens',f:'7',name:'You just scored',ask:'You scored. What happens next?',
 lead:'This is sevens, and the conversion is done.',
 cast:'Y50,66 A28,70 B72,70 D28,20 E50,14 F72,20 R10,46',ball:'Y',lines:[[50,'Halfway'],[34,'10 metres',1]],clip:'s7',
 rule:['Restarts in sevens','The team that just scored kicks off, with a drop kick, within 30 seconds. In 15s it’s the other way round: the team that was scored on kicks off.'],
 opts:[
 ['bad','Drop back and get ready to catch','That’s 15s','In 15s you’d be right. In sevens, the team that scored kicks off.','Y1.6:50,82|A1.6:26,84|B1.6:74,84',''],
 ['good','Line up to kick off','Red kicks off','If you keep scoring, you keep kicking. That’s why winning your own kick-offs matters so much.','Y.9:50,54|A.9:28,56 2.6:54,36|B.9:72,56 2.6:70,28|F2.4:68,24','Y 1:Y 2.5:68,24/k14'],
 ['bad','Take your time and celebrate','Free kick to White','The restart has to be taken within 30 seconds. The clock is only 7 minutes a half.','A1.2:44,68|B1.2:56,68','']]},

{id:'s-restart',top:'sevens',f:'7',name:'Your kick-off',ask:'Where do you kick it?',
 lead:'In sevens, getting this ball back is as good as a turnover.',
 cast:'Y50,64 A22,68 B78,68 D24,24 E50,18 F76,24 R10,58',ball:'Y',lines:[[60,'Halfway'],[40,'10 metres',1]],clip:'restart',
 rule:['The 10-metre line','A kick-off has to reach the 10-metre line and land in play. In sevens, getting that wrong gives the other team a free kick.'],
 opts:[
 ['ok','As deep as you can','White ball','It’s legal, but you handed White the ball with time to run.','E2.3:50,8 3.3:40,24|A3:30,40|B3:70,40','Y .7:Y 2.3:E/k13'],
 ['bad','Short, straight to yourself','Free kick to White','It didn’t reach the 10-metre line.','Y.7:50,64 1.5:52,52|E1.6:52,28','Y .7:Y 1.4:53,48/k4'],
 ['good','High, just past the 10-metre line','Won it back','It hung in the air long enough for your fastest player to get under it.','B.7:78,65 2.5:74,34 3.4:80,16|F2.5:75,27 3.2:74,28','Y .7:Y 2.5:B/k18']]},

{id:'s-back',top:'sevens',f:'7',name:'No way through',ask:'There’s a wall in front. What now?',
 lead:'Three defenders are lined up across from you, but the far side is open.',
 cast:'Y46,56 A28,62 B66,64 C86,68 D46,38 E30,38 F62,38 W50,8 R10,26',ball:'Y',lines:[[18,'',1],[78,'Halfway']],clip:'s7try',
 rule:['Space over contact','A sevens pitch is full size with less than half the players. Going back a few metres to find space is a good trade.'],
 opts:[
 ['good','Pass back and swing it wide','Clean break','You lost a few metres and gained half the pitch. White couldn’t slide across in time.','Y.5:46,54|B1:66,68 1.4:66,66|C1.9:86,73 3.5:90,22|F1.4:64,46 2.6:78,48|D1.6:52,46|W3.4:78,16','Y .5:Y 1:B/3 1.4:B 1.9:C/3'],
 ['ok','Run hard into contact','Turnover','That can work in 15s, with support right behind you. In sevens you were alone, and they took it.','Y1:46,46|D1:46,42|F1.4:52,43 2.2:52,46 3.2:62,72|E1.4:41,42','Y 1.7:Y 2.1:F','Y1.1 D1.1'],
 ['ok','Kick it downfield','White ball','Possession matters most in sevens. White’s sweeper was waiting, and now you have to win it back.','Y.5:46,55|W2:50,11 3.2:44,26','Y .5:Y 2:W/k12']]},

{id:'s-ruck',top:'sevens',f:'7',name:'How many at the ruck?',ask:'Your teammate is tackled. Who goes in?',
 lead:'You’re the closest player.',
 cast:'A50,48* Y60,62 B38,64 C82,68 D50,40 E32,34 F68,32 R10,50',ball:'A',lines:[[14,'',1],[80,'Halfway']],clip:'ruck',
 rule:['Rucks in sevens','Every player in the ruck is one fewer out wide. Send in as few as you can to win the ball, usually just one or two.'],
 opts:[
 ['ok','Everyone','Nobody left','You won the ball, but there’s no one to pass it to.','Y1:54,54|B1:46,54|C1.4:59,56|E1.6:38,40|F1.6:64,40','A .5:50,55'],
 ['ok','Nobody. Stay spread out','Turnover','She had no protection, so the defender just picked it up and ran.','Y1:62,58|D.8:50,43 1.3:50,46 2.7:42,80|B2.6:42,74','A .8:A 1.4:D'],
 ['good','Just you. The rest stay wide','Red ball','You cleared the defender, one teammate passed, and your winger was still out in space.','Y.9:52,53 1.6:52,38|D.9:50,40 1.6:51,31|B1.8:48,60|C2.7:82,66 3.9:86,28|F2.7:72,42|E2.7:42,40','A .5:49,56 1.8:B 2.2:B 2.7:C/4']]},

{id:'s-sweeper',top:'sevens',f:'7',name:'You’re the sweeper',ask:'Where should you be?',
 lead:'Your teammates are in a line up front. You’re the only one behind them.',
 cast:'Y46,72 A24,46 B44,46 C64,46 D44,22 E66,16 F24,16 R88,34',ball:'D',lines:[[84,'Your try line']],high:1,clip:'sweeper',
 rule:['Sweeper','Most sevens teams keep one player behind the line. She covers kicks, stops breaks, and tells everyone else where to stand.'],
 opts:[
 ['ok','Step up and make the line stronger','White try','She saw nobody behind you and kicked over the top.','Y1:54,48 2.6:52,68|D1:45,33 2.6:50,74 3.2:52,88|B1:44,42','D 1:D 2.1:49,68/k8 2.5:50,76/2 2.6:D','D3.2'],
 ['good','Stay behind them and follow the ball','Covered','She kicked, and you were already underneath it. Now your team attacks.','Y1:45,70 2.1:52,70 3.1:62,58|D1:45,33 2.1:48,46|B1:44,42|C2.8:72,60','D 1:D 2.1:Y/k9'],
 ['ok','Wait on your own try line','White try','You were too deep. By the time you reached her, she was over the line.','Y1:50,83 1.6:52,83 3:70,83|D1:45,33|E1:66,24 1.4:68,26 3:80,88|C1.4:62,42 2.4:72,58','D 1:D 1.4:E/3','E3']]},

{id:'s-chip',top:'sevens',f:'7',name:'Nobody at the back',ask:'Is this a good time to kick?',
 lead:'White’s sweeper has come up into the line, and you’re quick.',
 cast:'Y46,66 A70,72 D26,48 E46,48 F66,48 R10,30',ball:'Y',lines:[[16,'Try line'],[56,'White’s 22']],posts:16,touchR:94,clip:'chip',
 rule:['Kicking in sevens','Keep the ball most of the time. Kick when nobody is behind them and your chaser can win the race.'],
 opts:[
 ['ok','No. Run straight at them','Tackled','They were set for that. All the space was behind them.','Y1:46,56|E1:46,52|D1.3:40,54|F1.3:52,54','','Y1.1 E1.1'],
 ['good','Yes. Chip it over and chase','Try!','They had to stop and turn around. You were already at full speed.','Y.7:46,62 1.2:52,54 2.3:68,28 3.1:72,9|E1:46,54 2.6:58,38|F.9:66,53 2.6:68,38|A3:76,34','Y .7:Y 1.8:68,32/k9 2.2:69,24/2 2.3:Y','Y3.1'],
 ['ok','Yes. Kick it out for a lineout','White ball','In sevens you’d never choose that here. White gets the throw, and you’ve lost the ball.','Y.7:46,64|E1:46,54|F1.4:70,50','Y .7:Y 2:102,30/k9']]},

{id:'s-conversion',top:'sevens',f:'7',name:'Two more points',ask:'You scored under the posts. How do you take the kick?',
 lead:'This is sevens, and you’re still two points behind.',
 cast:'Y50,64 A28,74 B72,74 D26,10 E74,10 R88,30',ball:'Y',lines:[[18,'Try line'],[50,'',1]],posts:18,score:['17','19','7s'],clip:'s7kick',
 rule:['Conversions in sevens','They have to be drop kicks, taken within 30 seconds of the try. In 15s you can use a tee, and you get longer.'],
 opts:[
 ['bad','Set it up on a tee','No tee in sevens','That’s how it works in 15s. In sevens it has to be a drop kick.','Y.9:50,58','50,52'],
 ['good','Drop kick it straight away','Level at 19','Drop the ball, let it touch the ground, and kick it as it comes up. Two points.','Y.9:50,58','Y 1:Y 2.3:50,6/k9','','',['19','19','7s']],
 ['ok','Skip it and get back for the restart','Still behind','You’re allowed to, but those were two easy points and you needed both.','Y2:50,84|A2:28,86|B2:72,86','']]},

{id:'s-six',top:'sevens',f:'7',name:'White is down to six',ask:'How do you use it?',
 lead:'A White player got a yellow card. In sevens, that’s two minutes off.',
 cast:'Y34,58 A54,64 B76,70 D32,38 E52,38 F62,12 R10,30',ball:'Y',lines:[[16,'Try line']],posts:16,clip:'s7',
 rule:['Yellow card','The player goes off for 2 minutes in sevens, or 10 minutes in 15s. Her team plays one short until she’s back.'],
 opts:[
 ['ok','Keep it tight and careful','Time wasted','You ran right where they still have players, and those two minutes go fast.','Y1:33,46|D1:33,42|E1.4:39,44|A1.4:46,58','','Y1.1 D1.1'],
 ['good','Spread out and move it fast','Try!','Six players can’t cover the whole width. The gap was always going to be out wide.','Y.5:34,54|A.9:55,59 1.3:55,56|B1.7:78,64 3.4:84,9|D1.2:40,46|E1.3:56,48 3.2:74,30|F3.3:74,14','Y .5:Y .9:A/2 1.3:A 1.7:B/2','B3.3'],
 ['ok','Kick it deep and wait','White ball','You had an extra player and gave them the ball. They’ll happily run down the clock.','Y.5:34,56|F2:58,12 3.2:52,22|D1:33,48','Y .5:Y 2:F/k11']]}
];

/* ---------------- GUIDES ---------------- */
const VERSUS=[
['Players','15','7'],['Each half','40 min','7 min'],['Scrum','8 a side','3 a side'],
['After a score','Other team kicks off','Scoring team kicks off'],
['Conversion','Tee allowed','Drop kick, 30 sec'],['Bad kick-off','Retake, scrum or lineout','Free kick'],['Yellow card','10 min off','2 min off'],
['Kicking','Often, for ground','Rarely, keep the ball'],['Rucks','Lots, more players in','Few, one or two in'],
['Defence','Line plus back three','Line plus a sweeper'],['Going backwards','Usually a problem','Fine, if it finds space']];
const ZONES=[
['Near their try line','Soft kicks only: a grubber along the ground or a chip, when nobody’s behind them. If you have the numbers, pass.','grubber'],
['Around halfway','Stuck and going nowhere? Kick high for a chaser. Outnumber them? Don’t kick.','high-kick'],
['Your own half','Look for an empty back corner. In 15s, a 50:22 gets you the lineout throw. Make it bounce first.','fifty-22'],
['Inside your 22','Under pressure, kick it off the pitch. It doesn’t need to bounce from here.','own-22']];
