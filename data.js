// Dates, sample content and the two prompts. Everything here is visible to anyone who opens the page: sample data only.
const LINK=location.origin+location.pathname;
const p2=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const dt=k=>new Date(k+'T12:00:00');
const add=(k,n)=>{const d=dt(k);d.setDate(d.getDate()+n);return iso(d)};
const mon=k=>add(k,-((dt(k).getDay()+6)%7));
const today=()=>iso(new Date());
const fmt=(k,o)=>dt(k).toLocaleDateString('en-GB',o);
const dm=k=>fmt(k,{day:'numeric',month:'short'}), dM=k=>fmt(k,{day:'numeric',month:'long'});
const diff=(a,b)=>Math.round((dt(b)-dt(a))/864e5);
const MOODS=['','Hard','So-so','Steady','Good','Great'];
const SEASONS=['Winter','Spring','Summer','Autumn'];
const CATS=['Style inspiration','Tops','Bottoms','Dresses','Outerwear','Shoes','Accessories'];
const LOOKS=['White','Sky','Blue','Night'];
const STAGES=['Idea','Pitched','Agreed','Done'];
const BLANK_AREAS=[['Health','Health & Energy'],['Creative','Creative Work'],['Money','Money'],['Growth','Personal Growth'],['Love','Love & Family'],['Home','Home'],['Joy','Joy & Travel'],['Community','Community']];
const CYCLES={
 'c-1':{t:'Set up the year',start:'2027-01-04',m:['Choose the three things that matter','Build the weekly rhythm','Look back and adjust']},
 'c-2':{t:'Test and learn',start:'2027-04-05',m:['Try the first version','Ask for feedback','Keep what works']},
 'c-3':{t:'Grow what works',start:'2027-07-05',m:['Do more of the best thing','Rest properly','Check the numbers']},
 'c-4':{t:'Finish and celebrate',start:'2027-10-04',m:['Close the open loops','Finish the big three','Look how far you came']}};
const AI=[['Weekly content brief','Here is my topic, my audience, my point of view and one real example. Turn it into a video outline with a hook, three main beats and one next step. Keep my vocabulary. Flag every claim I should check.'],
 ['Instagram & Threads','Use this approved outline. Give me three Instagram concepts and three standalone Threads posts. Reuse my examples and keep my voice. Mark anything that needs a new photo.'],
 ['Speaking pitch','Use this approved topic and the event description. Draft a title, a three-sentence pitch and three practical takeaways for the audience. Leave names and dates for me to fill in.']];
const THEMES=[['Growth','Take the work I care about further.'],['Health','Move more and have energy left in the evening.'],['Joy','Friends, exhibitions and evenings I look forward to.']];
function blank(){return {meta:{motto:'A year of growth, health and joy.',themes:THEMES,areas:BLANK_AREAS,topics:['My work','My story','My opinion','Life outside work'],look:'',blank:true},...structuredClone(CYCLES),
 'a-1':{ch:'Instagram',handle:'your.name',week:2,at:'12:00',mix:[25,25,25,25],ord:1},'h-1':{t:'Water',target:8,unit:'glasses',per:'day',lite:'4 glasses count',ord:1},'h-2':{t:'Movement',target:1,per:'day',lite:'10 minute walk',ord:2}}}
function sample(T){
 const s=blank(),w=mon(T);delete s['h-2'];
 Object.assign(s.meta,{look:'',blank:false,sample:true});
 const G=(id,ord,o)=>s['g-'+id]={ord,wish:true,...o};
 G('client',1,{t:'Win my first client abroad',moment:'The call ends and I do a small dance in the kitchen.',next:'Write to one person I already know',done:4,target:10,unit:'conversations',season:0,area:1,big:1,gl:'✺',scene:'globe',steps:[{t:'List 5 people I could ask',m:10,ok:add(T,-3)},{t:'Write one short message',m:10},{t:'Rewrite my profile headline',m:15}]});
 G('swim',2,{t:'Swim every week',moment:'Cold air, warm towel, the whole day ahead.',next:'Look up the pool timetable',done:17,target:52,unit:'swims',season:1,area:0,big:2,gl:'✦',scene:'pool',steps:[{t:'Pack the swim bag',m:5,ok:add(T,-1)},{t:'Book Thursday morning',m:5},{t:'Buy new goggles',m:10}]});
 G('joy',3,{t:'Keep a joy journal',moment:'I open a page from March and laugh out loud.',next:'Write down one good thing from today',target:52,unit:'moments',auto:'joy',season:0,area:6,big:3,gl:'◆',scene:'journal',steps:[{t:'Put a notebook by the bed',m:2,ok:add(T,-5)},{t:'Write one line tonight',m:3},{t:'Print one photo',m:10}]});
 G('sea',4,{t:'Two weeks by the sea',moment:'Salt on my skin and nowhere to be.',next:'Choose the month',done:3,target:14,unit:'days',season:2,area:6,scene:'sea',steps:[{t:'Ask for the dates off',m:5},{t:'Save 3 places to stay',m:15},{t:'Set a price alert',m:5}]});
 G('talk',5,{t:'Speak at three events',moment:'The room goes quiet and I start.',next:'Write the talk title',target:3,unit:'talks',auto:'talks',season:1,area:3,scene:'stage',steps:[{t:'Pick one topic',m:10,ok:add(T,-8)},{t:'List 3 events',m:15},{t:'Record a 2 minute demo',m:15}]});
 G('home',6,{t:'A desk I love working at',moment:'Morning light, one lamp, a clear table.',next:'Measure the corner',done:1,target:3,unit:'upgrades',season:3,area:5,scene:'desk',steps:[{t:'Measure the corner',m:5},{t:'Clear the old shelf',m:15},{t:'Choose a lamp',m:10}]});
 s['h-2']={t:'Swim',target:2,per:'week',lite:'Stretch instead',ord:2};s['h-3']={t:'Morning stretch',target:1,per:'day',lite:'2 minutes in bed',ord:3};s['h-4']={t:'An hour for myself',target:1,per:'day',lite:'15 quiet minutes',ord:4};
 for(let i=0;i<84;i++){const k=add(T,-i),r=(i*i+i*3+(i>>2)+3)%10;s['d-'+k]={hab:{'h-1':i?4+r%5:5,'h-2':i%4==1?1:0,'h-3':r>2?1:0,'h-4':r>3&&i?1:0},...(i<35?{mood:[4,3,4,5,2,4,3,5,4,3][r]}:{})}}
 s['d-'+T].focus='Send the message I keep rewriting';s['d-'+T].note='Slept well. Coffee on the balcony.';s['d-'+add(T,-3)].note='Long meeting, then a walk that fixed the day.';
 const M=T.slice(0,7);s['m-'+M]={top:[{t:'Send 5 messages',ok:1},{t:'Swim 4 times',ok:1},{t:'Finish the talk outline'},{t:'One full day offline'},{t:'Dinner with old friends'}]};
 [[0,'Reply to the event organiser'],[0,'Book the pool for Thursday',1],[0,'Call mum'],[-1,'Send the invoice',1],[-2,'Outline the talk',1],[1,'Swim, 8:00'],[2,'Coffee with Maya'],[3,'Exhibition downtown'],[5,'Plan next week']].forEach(([n,t,ok],i)=>s['t-s'+i]={date:add(T,n),t,ok:ok?add(T,n):0,ord:i});
 s['r-'+add(T,-90)]={now:[4,5,3,6,8,6,5,4],want:[8,9,8,9,9,8,8,7]};s['r-'+T]={now:[6,6,4,7,9,8,6,5],want:[8,9,8,9,9,8,8,7]};
 [['The stranger who held the train door',1],['Pancakes at 9 pm',4],['Found my old camera',9],['First swim outdoors',15],['A letter from my aunt',22]].forEach(([t,n],i)=>s['j-s'+i]={t,date:add(T,-n)});
 Object.assign(s,{'a-1':{ch:'Threads',handle:'your.name',week:7,at:'08:00',mix:[40,30,20,10],ord:1},'a-2':{ch:'LinkedIn',handle:'Your Name',week:3,at:'10:00',mix:[60,25,15,0],ord:2},'a-3':{ch:'Instagram',handle:'your.name',week:3,at:'18:00',mix:[20,30,10,40],ord:3},'a-4':{ch:'YouTube',handle:'Your Name',week:1,at:'12:00',mix:[60,40,0,0],ord:4}});
 const P=[['a-1','08:00',['The advice I ignored for years','What I do before a hard call','My smallest win this week','I was wrong about deadlines','One question I ask in every meeting','A book that changed my mornings','What I am leaving in this year'],[0,1,1,2,0,3,1]],['a-2','10:00',['How I plan a week in 20 minutes',,'What a good brief looks like',,'Three lessons from a project that failed'],[0,0,0,0,1]],['a-3','18:00',[,'My desk at 9 am and 9 pm',,'A walk after the last call',,'Sunday, no plan'],[0,0,0,3,0,3]],['a-4','12:00',[,,,'How I prepare a talk in one evening'],[0,0,0,0]]];
 let n=0;P.forEach(([a,at,ts,tp])=>ts.forEach((t,i)=>{if(t){const date=add(w,i);s['p-s'+n++]={acc:a,at,date,t,topic:tp[i],out:date<T?1:0}}}));
 ['The email I never sent','What my first job taught me','A tool I would pay double for','Why I say no on Mondays','The view from my window','Three things I stopped doing','How I ask for feedback','My worst presentation'].forEach((t,i)=>s['i-s'+i]={t,topic:i%4,ord:i});
 s['k-s1']={t:'Planning without panic',where:'Local business meetup',stage:'Agreed',date:''};s['k-s2']={t:'What a career change really takes',where:'Online community call',stage:'Pitched',date:''};
 s.reach={unit:'followers',now:1200,goal:5000,months:[]};s['w-'+w]={prep:40};
 return s}
const PROMPT_OWN=()=>`Create a beautiful, interactive planner app for 2027, made for my goals, my life and my taste.

Work in stages. Do not build anything until we have agreed on the plan, the sections and the design.

1. INTERVIEW ME. Start with one open question: how do I want my 2027 to look? Let me talk freely. Then ask about my schedule, resources, limits, and what stopped me from following plans before. One question at a time, about 30 minutes in total.

2. WHEEL OF LIFE. Sort my goals into 8 areas of life and show me the areas I forgot. Help me choose three words that set the direction of my year, for example Growth, Health and Joy. They are themes, not SMART goals: the goals under them can change during the year, the direction stays. Pick one leading goal for each word. Show me your conclusions and wait for my yes.

3. THE 12 WEEK YEAR. Break my goals into realistic 12-week cycles, monthly milestones, weekly actions and daily tasks. Every goal gets a number I can count and a first step of 15 minutes. Add a lighter version for low-energy days. Agree the plan with me.

4. SECTIONS. Use this planner as the example: ${LINK}
If you cannot open it, ask me for screenshots. It has: Overview (hero, stats, wheel of life, current cycle, big three, life areas, 12 weeks of rhythm), Today (day progress, priority, three small steps, mood, tasks, habits, top 5), Month (calendar, top 5, tasks by date), My goals (counters, by area, by season), Vision board (photo cards, tiny steps, star constellation), Content (week grid, day, profiles, idea bank, accounts and topic mix, 48-hour check, talks), Reflect (mood, ratings over time, what lifts me, joy journal) and Wardrobe (style inspiration, outfit of the day). Ask me what to keep, remove, change or add. Use my goals and habits, never the sample ones.

5. DESIGN. Ask if I like the example's look. Offer to take my own references, or show me four different visual directions side by side. Agree colours, fonts and style with me.

6. BUILD IT once I confirm. In Claude, make an interactive Artifact. In ChatGPT, use the tool for building websites and apps. Otherwise give me one HTML file I can open in a browser.

Connect goals, tasks, habits and progress. Every field is editable, every checkbox and tracker works. Pick a widget that fits each goal: a savings bar, a workout counter, a language level. Fill it with my approved plan. It must work well on a phone. Save my data between visits, sync it between my devices if you can, and let me export a backup. Tell me where my data is kept. Do not use photos of real people from the example: use illustrations and let me add my own photos.

Before you hand it over, test the buttons, navigation, editing, saving and the phone view.

Start with the first interview question.`;
const PROMPT_COPY=()=>`Recreate this planner for me as an interactive web app: ${LINK}
If you cannot open the link, build it from the description below. In Claude, make it an interactive Artifact. In ChatGPT, use the tool for building websites and apps. Otherwise give me one HTML file.

LOOK
Light blue and airy. Background: soft gradient from #DDEEFC to #F3F8FD with a #AFD6F8 glow in the top right. Text #14273C, secondary text #56708A, dark buttons #1D436B, progress bars from #3F86C6 to #92C6F0. Cards are translucent white with a thin blue-grey border and 18px corners. Headings in EB Garamond, regular weight, very large, with italic subtitles. Interface text in Inter. Small spaced-out capital labels. Pill buttons. Sticky top bar with tabs and a Night mode in deep navy.

SECTIONS
1. Overview: a huge "My 2027" title with a one-line motto, an arched window with a sunrise over the sea, 4 stats, wheel of life (8 areas, solid line now, dashed line where I want to be), current 12-week cycle with next action and week progress, three words for the year on arched cards (mine: Growth, Health, Joy), each with one line about what it means and its leading goal, life areas with ratings, a line chart of 12 weeks of habits with an 85% target.
2. Today: weekday title, a stack of four pebbles that shows how much of the day is done, week strip with progress rings, priority of the day, three small steps for the big three, mood in one tap with a note, tasks, daily and weekly habits, top 5 of the month, posts due today, and a low-energy switch that swaps habits for lighter versions.
3. Month: calendar with tasks, posts and mood dots, top 5 of the month, tasks for the selected day.
4. My goals: cards with a counter shown as dots, bar or gauge, plus and minus buttons, filters by area and by season, an edit form (goal, the moment in first person, 15-minute first step, done, target, unit, season, area, 3 tiny steps).
5. Vision board: a pale sky, a fan of tall cards with one picture per goal, 3 tiny steps, a constellation where each finished step lights a star, recent wins, streak. Use simple illustrations in the same blues and let me replace them with my photos.
6. Content: a different, bold look in Helvetica with 4 styles to choose from. Week grid by time, day view, profiles, idea bank, "Build my week" that fills empty slots from my accounts and topic mix, a weekly prep timer with a 60-minute goal, a "48 hours later: did it land?" check, talks pipeline, monthly progress to one big number.
7. Reflect: mood for the last 35 days, ratings over time, what lifts me (mood with and without each habit), joy journal, notes.
8. Wardrobe: style inspiration and clothes photos by category, tap to build the outfit of the day.

RULES
Everything is editable and connected. It works on a phone. Data is saved between visits, synced between my devices if possible, with a backup I can export and restore. Fill it with sample content first, then ask me for my three words of the year, a one-line motto, 8 life areas, up to 10 goals with numbers, my daily and weekly habits and my social accounts, and replace the samples with mine. Do not use photos of real people.

Test the buttons, navigation, editing, saving and phone view before you hand it over.`;
