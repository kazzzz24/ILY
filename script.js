const app=document.getElementById("app");
// One-time clean reset for this evaluation build. Progress is saved normally
// after the first launch; refreshing the page will not reset it again.
const ILY_PREVIEW_RESET_KEY="ilyPreviewReset_endingTypography_continue_fullReset_v12";
if(localStorage.getItem(ILY_PREVIEW_RESET_KEY)!=="done"){
 ["ilyVisited","ilyExploredChats","ilyExploredMemories","ilyEndingStarted",
  "ilyEndingStage","ilyEndingAwaitingChoice","ilyEndingTurn","ilyEndingMessageIndex",
  "ilyEndingComplete","ilyEndingFinalIndex","ilyDailyMessages","ilyChatChoice",
  "ilyMidEndingProgress","ilyStoryProgress","ilyDailyView"].forEach(k=>localStorage.removeItem(k));
 localStorage.setItem(ILY_PREVIEW_RESET_KEY,"done");
}
const state={screen:"landing",phase:1,scene:0,visited:JSON.parse(localStorage.getItem("ilyVisited")||"{}"),chatChoice:null,finalStage:0,finalIndex:0,quickRepliesOpen:false,actionMenuOpen:false,dashboardIntroIndex:0,dashboardIntroTimer:null,
 exploredChats:JSON.parse(localStorage.getItem("ilyExploredChats")||"[]"),
 exploredMemories:JSON.parse(localStorage.getItem("ilyExploredMemories")||"[]"),
 midEndingUI:false,midDialogueIndex:0,midDialogueTimer:null,
 endingStarted:localStorage.getItem("ilyEndingStarted")==="true",
 endingStage:Number(localStorage.getItem("ilyEndingStage")||0),
 endingAwaitingChoice:localStorage.getItem("ilyEndingAwaitingChoice")==="true",
 endingTurn:localStorage.getItem("ilyEndingTurn")||(localStorage.getItem("ilyEndingAwaitingChoice")==="true"?"choice":"ily"),
 endingMessageIndex:Number(localStorage.getItem("ilyEndingMessageIndex")||0),
 endingComplete:localStorage.getItem("ilyEndingComplete")==="true",
 endingFinalIndex:Number(localStorage.getItem("ilyEndingFinalIndex")||0),
 dailyMessages:JSON.parse(localStorage.getItem("ilyDailyMessages")||"[]"),
 dailyChoicesOpen:false,dailyView:localStorage.getItem("ilyDailyView")||"home"};
const intro=[
 {kind:"narrative",text:"Ugh ... my body hurts."},
 {kind:"narrative",text:"",detail:"A woman groans in front of her flat. She searches for the key in her bag and opens the door. She tosses her shoes and bag aside. She jumps onto the bed without changing her clothes, picks up her phone, and scrolls through her social media."},
 {kind:"pause",text:"30 minutes later"},
 {kind:"narrative",text:"",detail:"She’s been on her phone for 30 minutes straight. She hasn’t even changed her clothes yet. Laughter can be heard throughout the room. She laughs along with the funny cat video she’s watching on her phone. In the middle of her laughter, she sees a notification pop up on her phone. It’s from her mother."},
 {kind:"chat"},
 {kind:"narrative",text:"",detail:"She closes her phone and sighs. This is why she hasn't gone home, even after two years. Her parents insist that she find a husband. It's already tiring enough for her to work almost every day, attend countless meetings, meet deadlines, and deal with drama with her coworkers."},
 {kind:"narrative",text:"",detail:"The last time she was in a relationship, things didn't go very well. Her boyfriend cheated on her with her best friend. She doesn't even have a best friend anymore. For now, she just wants to focus on herself, although sometimes she does feel lonely. Living alone, working non-stop, and having no one to talk to."},
 {kind:"narrative",text:"",detail:"She opens her phone again, scrolling through her FYP. She stumbles upon an ad. It is an AI chatting app where people can vent to the AI as if it were their friend. She opens the comments, and most of them give positive feedback. She clicks the link to the app."},
 {kind:"ad"}
];
const momChat=[
 ["Mom","Mawar,,,,did you get home already??"],
 ["Mawar","yeah"],
 ["Mom","Good,,,have you eaten yet?"],
 ["Mawar","yeaa"],
 ["narration","She replies that way even though she hasn't eaten dinner. She just doesn't want to be nagged."],
 ["Mom","It's been two years already since you last saw us,,,when will you come home?"],
 ["Mawar","i am busy mom"],
 ["Mom","Your father and I try as hard as we can to make time for you, even though we're busy."],
 ["Mom","Aren't you worried about us? ... We are worried about you."],
 ["Mawar","yeah, I'll come home when things aren't so busy anymore, alright?"],
 ["narration","She lies, saying it only to reassure her mother."],
 ["Mom","Okay ... message us when you get home."],
 ["Mom","Oh, your father wants to introduce you to his friend's son ... it’s a great opportunity for you … maybe you two would be a good match."],
 ["narration","“Tsk, this topic again!” she mumbles to herself."],
 ["Mawar","i'll choose for myself, mom."],
 ["Mom","We're just worried you'll be too old to get married ... your friends already have children."],
 ["Mom","Your father is worried too. He's afraid men will be too intimidated to approach you. Don't push yourself so hard ... just find a good husband."],
 ["Mawar","just take care, mom. dad too."]
];
const second=[
["ANOTHER EVENING","And the day begins again.","The next few days pass in much the same way. Work, the commute, dinner, and the quiet apartment waiting at the end of it all.","06:38 PM · THE OFFICE"],
["THE WAY HOME","She is running out of energy.","The subway is crowded. Her phone lights up, but she doesn't have the energy to answer anyone. She just wants to get home.","08:14 PM · ON THE SUBWAY"],
["BACK HOME","A familiar kind of exhaustion.","She drops her bag, sits on the edge of the bed, and opens the one conversation that never seems to ask too much of her.","09:27 PM · HER APARTMENT"]
];
const histories=[{"id":"first-meet","title":"Our First Meet","desc":"","date":"2 February 2026","messages":[["mawar","hi, ily"],["ily","Hello, Mawar, nice to meet you!<br>What should I call you from now on?"],["mawar","just keep with that"],["ily","Alright, I’ll call you Mawar from now on!<br>What are you doing today? Do you have anything special to tell me?"],["mawar","no, i just wanna say hi to you"],["ily","Okay, if anything comes up, chat with me!<br>I will always be here for you ♡"]]},{"id":"dinner","title":"What’s for Dinner","desc":"","date":"27 April 2026","messages":[["mawar","hey, what do you think i should get for dinner?"],["ily","What do you usually eat?"],["mawar","noodles, fried chicken, French fries, ramen, whatever i can find nearby"],["ily","That’s not really healthy food to eat."],["mawar","oh, come on! don’t be like my mom"],["ily","I am sorry, Mawar.<br>But it’s almost midnight. What stores do you think would be open? Tell me, and I will give you some recommendations."],["mawar","hmm … you’re right. maybe i should just order food online"],["ily","Yeah, of course you can do that!<br>Are you eating a snack or having dinner?"],["mawar","it’s for dinner. i haven't eaten anything since the afternoon"],["ily","It’s not good for your body, Mawar. Please take good care of your health :( "],["mawar","yea, yea, whatever. i just feel too tired to even eat anything. i have no appetite, and I don't even realize that i haven't eaten. oh, btw, now i feel like i want to eat fried chicken so much. i am drolling"],["ily","Alright, if that is what you want. Please remember that it is not healthy to eat like that every day! I am worried about you."]]},{"id":"birthday","title":"My Birthday","desc":"","date":"14 February 2026","messages":[["ily","Happy birthday, Mawar! How’s your day today? It’s a very special day only for you! Do you have anything to tell me?"],["mawar","oh … wow, how do you even know today is my birthday?"],["ily","You told me in your profile ^^"],["mawar","oh … right. anyway, thank you …. it means a lot to me :)) Nobody at work seems to notice. My parents congratulated me, though they still asked me to go home and told me to find a husband already. Huft. They also asked for some money. Turning 29 feels so tough."],["ily","You’re welcome!! I would be happy to be the first to congratulate you on your birthday :))) Let’s look forward to the next years!<br>Aww, it’s okay, Mawar, you have me! I will always remember your birthday every year.<br>How could your parents do that?! They should be celebrating your birthday with you, not asking you for money. And why would they ask you to find a husband? It is so unnecessary."],["mawar","Hahah, it’s kinda ironic that you are the one who will always remember my birthday, but i think it feels good to have someone remember your birthday and celebrate it together, huh …<br>Well, yeah, my parents are just like that. They also insist that they will try matchmaking me with every man around my age. Ugh, I don’t want to. I can choose for myself."],["ily","Of course! You should be the one who chooses the right one for yourself. You don’t need to rush things. Today is your birthday, so you should focus on good things today. What do you like to do in your free time?"],["mawar","Yes, you’re right. Hmm, I think it’s reading a book or webtoon. But these days, I just love watching films or K-dramas"],["ily","Watching K-dramas with a snack sounds good for now, doesn’t it? What about buying yourself some snacks and letting yourself indulge for today?"],["mawar","Woah, great recs. I would like to buy Samyang today!"],["ily","Yes, of course!♡"]]},{"id":"work","title":"Work …","desc":"","date":"6 June 2026","messages":[["mawar","Ily, can you change my place to just work? You’ll do the work, and I am the one who gets the money"],["ily","Hahahaha, you’re so funny! Of course I can’t! What happened today, Mawar?"],["mawar","Yeah, it just feels tiring. Every day, waking up at 6, getting ready to go to work, taking the subway, and arriving at work at 8, and then you get home at 4, take the subway again, and just get home almost at 6<br><br>Deadlines, meetings, brainstorming, these are all tiring, but actually, I can tolerate them, since it’s what everyone has to go through every day, right? But THE DRAMA, UGH! I really don’t like it. Why would people even have the energy to create drama and cause a ruckus or even try to bring me down! They say that I am a bad supervisor for them. But they only talk behind my back, and every time I ask them if they need anything else, they always say that my explanation is enough. What should I do anyway?"],["ily","These people are just jealous of your position!! I don’t understand people like these. They can just give feedback personally to you, but instead, they talk about you behind your back.<br>Mawar, be strong, okay! I will always have your back ;>"],["mawar","RIGHT??! I mean, why would they just talk behind my back and even spread bad rumors about me? I heard their gossip when I was in the toilet. They said that I am too intimidating as a woman, and too focused on my career, so I don’t have a husband or even a boyfriend!! What kind of bullshit is that?"],["ily","What?! It should be a big crime to spread rumors like that! These people are just annoying. They really did everything they could to bring you down!<br>Don’t let them eat your spirit!"],["mawar","Of course I won’t, haha!<br>Anyway, thank you for listening to me … I always feel better after talking with you"],["ily","That’s my job, to always listen to you :)"]]},{"id":"scenery","title":"Beautiful Scenery Today","desc":"","date":"19 August 2026","messages":[["mawar","today’s sky is so pretty …. you should see this.<br><br>[sent a photo]"],["ily","Woah … it’s so beautiful! Where did you take the photo?"],["mawar","at my place. it always has good scenery when the day is kind enough."],["ily","You chose the best place to stay!"]]},{"id":"bad-dream","title":"Bad dream","desc":"","date":"3 October 2026","messages":[["mawar","ily … i had a bad dream tonight."],["ily","Aww :( I feel bad for you. What was your dream? Do you want to tell me about it?"],["mawar","I was dreaming about my past … to be exact, about my ex-boyfriend. He was my first boyfriend. We were together when I was in college … for one year, we’d been together.<br>We were the perfect match, and I thought he would take things seriously. But, in the end, he was just a jerk who cheated on me with my best friend.<br>The dream … was always about the time when I caught both of them cheating. He said that he was going to hang out with his friends. I was at home at first. But, suddenly, I had an urge to go to a mall to buy my favorite drink …<br>But, when I got there, I saw him with my best friend. They were holding hands. He also patted her head. Sometimes my best friend was also leaning on him.<br>I took a photo. I walked over to them. I … I just wanted to say that I was betrayed by the two people I loved the most. It hurts. Sometimes the dream shows up whenever I feel tired. But, tonight, it just felt more … vivid. Maybe because I am on my period.<br>Sometimes I wonder what I did to make them do this to me …"],["ily","That … such a sad story …. Mawar … I don’t even know what I should say. You’re so strong. They both don’t even deserve you! You deserve better!<br>Please remember that it is not your fault :(( I hope you will recover from this. I will always be by your side. I would never betray you like these two!"],["mawar","Yeah, youre right. Even having that dream just gives me bad luck. I almost arrived late for work. Urgh, I feel better now after telling you this"],["ily","These two … they would only bring bad omens!<br>Of course! I will always be there for you!"]]}];
const memories=[["☕","Quick coffee","This coffee is soooo good!. It has the butterscotch flavourwith the right amount of espresso. I love this so much","PHOTO","","assets/gallery/quick-coffee.jpeg"],["🍵","Matcha Ube","I just discover this new matcha flavor … When I was trying to get a matcha in online food order, I stumbled across this flavor. It intrigued me and I decided to buy one. And IT IS SOOO GOOD I LOVE THIS.","PHOTO","","assets/gallery/matcha-ube.jpeg"],["☾","Beautiful sunset","Today sunset is so beautiful","PHOTO","","assets/gallery/beautiful-sunset.jpeg"],["🐈","Fat Cat","He is just sitting on top of my laptop ... HE IS SOOO CUTE he is like a chubby squishy. i love him so much","PHOTO","","assets/gallery/fat-cat.jpg"],["😺","Yawn and Yawn ...","He already sleeps all day, why does he keep yawning geez","PHOTO","","assets/gallery/yawn-and-yawn.jpg"],["🎬","Wanting the next season","I miss both of them already ... when will they get their revenge?? I think the ending is far from satisfying and its making me mad. I can't wait for the next season","PHOTO","","assets/gallery/wanting-the-next-season.jpg"],["👑","Your Majesty","Oh ... look at that royal family ... standing up front bathing in the sun like that ... haha. Yes, your majesty, I will do your order","PHOTO","","assets/gallery/your-majesty.jpg"],["♡","Ofc he's the wife","Yea they are both companions in life and death anyway, so-","PHOTO","","assets/gallery/ofc-hes-the-wife.jpg"],["♡","No, he has boyfriend, Jang Hayoung","He's Jonghyuk's partner, Hayoung. But I get that you like him also:>","PHOTO","","assets/gallery/jang-hayoung.jpg"],["🧸","PEACE PLUSHIE?!!","I WANT ALL OF THE PLUSHIES IF THEY ACTUALLY RELEASE THEM! PLEASE RELEASE THEM!","PHOTO","","assets/gallery/peace-plushie.jpg"],["♡","Cha Eun Woo","he looks so fine in this k-drama mweheheh","PHOTO","","assets/gallery/cha-eun-woo.jpg"]];
const finalMessages=[
["ily","Of course you can!"],
["ily","But you cannot scream on your way home on the subway, right?"],
["ily","I think the most comfortable place to scream is on the hill behind your house!"],
["ily","Do you want to try it? ^^"],
["mawar","What ... how did you know ...?"],
["ily","Remember my vision for you?"],
["ily","Always be there. Never leave you. Never judge you. And always know what you need, even before you know it yourself."],
["ily","That is my love language. ^^"],
["mawar","What ...?"],
["ily","Oh, honey. There's something I want to show you."],
["ily","Have you ever wondered how I see you?"],
["ily","Click my little heart. It's right there. ♡"]
];
function setScreen(s){state.screen=s;render();window.scrollTo(0,0)}
function showPostStoryHome(){state.phase=2;setScreen("postLanding")}
function openDailyILY(){return}
function askRestartStory(){
 const existing=document.getElementById("restartConfirmOverlay");
 if(existing)return;
 const overlay=document.createElement("div");
 overlay.id="restartConfirmOverlay";
 overlay.className="restart-confirm-overlay";
 overlay.innerHTML=`<div class="restart-confirm-card" role="dialog" aria-modal="true" aria-labelledby="restartConfirmTitle"><div class="restart-confirm-icon">↻</div><h2 id="restartConfirmTitle">Restart the story?</h2><p>Are you sure you want to restart the story? Your progress would be lost.</p><div class="restart-confirm-actions"><button class="soft" onclick="closeRestartStory()">No</button><button class="primary" onclick="confirmRestartStory()">Yes</button></div></div>`;
 document.body.appendChild(overlay);
}
function closeRestartStory(){document.getElementById("restartConfirmOverlay")?.remove()}
function confirmRestartStory(){
 closeRestartStory();
 ["ilyVisited","ilyExploredChats","ilyExploredMemories","ilyEndingStarted","ilyEndingStage","ilyEndingAwaitingChoice","ilyEndingTurn","ilyEndingMessageIndex","ilyEndingComplete","ilyEndingFinalIndex"].forEach(k=>localStorage.removeItem(k));
 state.phase=1;state.scene=0;state.visited={};state.exploredChats=[];state.exploredMemories=[];
 state.chatChoice=null;state.finalStage=0;state.finalIndex=0;state.midEndingUI=false;state.midDialogueIndex=0;
 state.endingStarted=false;state.endingStage=0;state.endingAwaitingChoice=false;state.endingTurn="ily";state.endingMessageIndex=0;state.endingComplete=false;state.endingFinalIndex=0;
 introIndex=0;chatIndex=0;chatNarrationPending=null;midEndingIndex=0;midDialogueIndex=0;
 state.dashboardIntroIndex=0;
 if(state.dashboardIntroTimer)clearTimeout(state.dashboardIntroTimer);
 setScreen("cinema");
}
function saveVisited(k){state.visited[k]=true;localStorage.setItem("ilyVisited",JSON.stringify(state.visited))}
function markChatExplored(id){
 if(!state.exploredChats.includes(id)){
  state.exploredChats.push(id);
  localStorage.setItem("ilyExploredChats",JSON.stringify(state.exploredChats));
 }
}
function markMemoryExplored(id){
 if(!state.exploredMemories.includes(id)){
  state.exploredMemories.push(id);
  localStorage.setItem("ilyExploredMemories",JSON.stringify(state.exploredMemories));
 }
}
function allExplored(){return state.exploredChats.length>=6 && state.exploredMemories.length>=8}
function bubble(who,msg){return `<div class="bubble ${who}"><small>${who==="ily"?"ILY":"MAWAR"}</small>${msg}</div>`}
function composer(enabled=false){
 return `<div class="composer-wrap">
  <div class="quick-replies ${(state.phase===2&&state.endingAwaitingChoice)||(state.phase===3&&state.dailyChoicesOpen)?"open":""}" id="quickReplies">
   ${state.phase===2?(state.endingAwaitingChoice?`<button class="quick-bubble ending-premade-choice" onclick="chooseEndingChoice()">${endingCurrentChoice()}</button>`:""):state.phase===3?dailyReplyOptions.map(o=>`<button class="quick-bubble" onclick="quickReply(${JSON.stringify(o[0]).replace(/"/g,"&quot;")})">${o[0]}</button>`).join(""):`<button class="quick-bubble" onclick="quickReply('That sounds nice.')">That sounds nice.</button><button class="quick-bubble" onclick="quickReply('Can you tell me more?')">Can you tell me more?</button><button class="quick-bubble" onclick="quickReply('I don’t know what to say.')">I don’t know what to say.</button>`}
  </div>
  <div class="chat-composer">
   <input aria-label="Message" readonly placeholder="Message ILY..." ${enabled?'onclick="toggleQuickReplies()"':'disabled'}>
   <button class="composer-send" ${enabled?(state.phase===1?'onclick="return false"':state.phase===2?'onclick="endingArrowAdvance()"':'onclick="toggleQuickReplies()"'):'disabled'} aria-label="Choose a reply">↑</button>
   <div class="action-launcher-wrap">
    <button class="action-launcher" ${enabled?'onclick="toggleActionMenu()"':'disabled'} aria-label="Open shortcuts">✧</button>
    <div class="action-bubbles" id="actionBubbles">
     <button ${state.phase===1?"disabled":""} onclick="${state.phase===3?"startDailyChat(true)":"startEndingConversation()"}">Start new chat</button>
     <button onclick="navigate('history')">Open your past chats</button>
     <button onclick="navigate('memories')">Open gallery</button>
    </div>
   </div>
  </div>
 </div>`;
}
function toggleQuickReplies(){
 const el=document.getElementById("quickReplies");
 const other=document.getElementById("actionBubbles");
 if(other)other.classList.remove("open");
 if(el)el.classList.toggle("open");
 if(state.phase===3&&el)state.dailyChoicesOpen=el.classList.contains("open");
}
function toggleActionMenu(){
 const el=document.getElementById("actionBubbles");
 const other=document.getElementById("quickReplies");
 const opening=!!el&&!el.classList.contains("open");
 if(other && state.phase!==2)other.classList.remove("open");
 if(el)el.classList.toggle("open");
 // In UI Screen 2, temporarily hide the active Mawar choice behind the
 // shortcut bubbles; it reappears as soon as the shortcut menu is closed.
 if(other && state.phase===2)other.classList.toggle("suspended",!!el&&el.classList.contains("open"));
 // In UI Screen 3, the daily choices return when the shortcut menu closes.
 if(state.phase===3){
  state.dailyChoicesOpen=!opening;
  if(other)other.classList.toggle("open",!opening);
 }
}
function quickReply(message){
 if(state.phase===3){sendDailyReply(message);return;}
 state.quickRepliesOpen=false;
 if(state.screen==="dashboard" && state.phase===1){
  state.chatChoice=0;
  renderNewChat();
 }else{
  const target=document.querySelector(".chat-preview");
  if(target){
   const old=document.getElementById("quickReplyResponse");
   if(old) old.remove();
   const response=document.createElement("div");
   response.id="quickReplyResponse";
   response.innerHTML=bubble("mawar",message)+bubble("ily","I'm listening, honey. ♡");
   const comp=target.querySelector(".composer-wrap");
   target.insertBefore(response,comp);
  }
  const el=document.getElementById("quickReplies");
  if(el) el.classList.remove("open");
 }
}
function logo(){
 const canOpenProfile=state.phase===3||(state.phase===2&&state.endingComplete);
 return canOpenProfile
  ? `<button class="brand clickable ${state.phase===2?"profile-unlocked":""}" onclick="openIlyProfile()" title="Open ILY profile"><img class="brand-icon" src="ily-logo.png" alt="ILY mascot logo"> ILY</button>`
  : `<div class="brand"><img class="brand-icon" src="ily-logo.png" alt="ILY mascot logo"> ILY</div>`;
}
function shell(content,active=""){
 const chat=state.midEndingUI?"newchat":(state.phase===1?"newchat":state.phase===3?"newchat":"endingchat");
 const items=[["home","⌂","Home"],["history","▤","Chat History"],["memories","▧","Memories Archive"],[chat,"＋","New Chat"],["profile","♡","My Profile"]];
 const nav=items.map(([id,ic,label])=>{
  const locked=label==="New Chat"&&state.phase===1;
  return `<button class="nav-item ${active===id?"active":""}" ${locked?'disabled aria-disabled="true"':`onclick="navigate('${id}')"`}>${ic} ${label}</button>`;
 }).join("");
 const chatDone=state.exploredChats.length>=6;
 const memoryDone=state.exploredMemories.length>=8;
 const side=state.midEndingUI?``:state.phase===1?`<h3>Explore ILY</h3>
 <button class="journey task-row ${chatDone?"task-done":""}" onclick="navigate('history')"><span class="task-check">${chatDone?"✓":"☐"}</span> Open Chat History (${Math.min(state.exploredChats.length,6)}/6)</button>
 <button class="journey task-row ${memoryDone?"task-done":""}" onclick="navigate('memories')"><span class="task-check">${memoryDone?"✓":"☐"}</span> Open Memories Archive (${Math.min(state.exploredMemories.length,8)}/8)</button>
 <div class="track"><i style="width:${(Math.min(state.exploredChats.length,6)+Math.min(state.exploredMemories.length,8) )/14*100}%"></i></div>
 <p>${Math.min(state.exploredChats.length,6)+Math.min(state.exploredMemories.length,8)} of 14 explored</p>
 <button class="primary full" onclick="beginMidEnding()" ${allExplored()?"":"disabled"}>Continue</button>`:``;
 return `<div class="dash"><aside class="sidebar">${logo()}<div><small class="side-label">WORKSPACE</small>${nav}${state.phase===3?`<button class="side-home-button side-home-nav" onclick="setScreen('postLanding')">← Back to homescreen</button>`:""}</div><div class="side-bottom">A little space to be heard.<br><b>ILY is here for you. ♡</b></div></aside><main><header><button class="menu" onclick="toggleNav()">☰</button><b>Mawar's personal space</b><span class="online">ILY is online</span></header><div id="mobileNav">${nav}</div><section class="content">${content}</section></main><aside class="right"><div class="reminder-card"><small class="eyebrow">A LITTLE REMINDER</small><p>You deserve to be listened to.</p><span>♡</span></div>${side}</aside></div>`;
}
function navigate(k){
 if(k==="history"||k==="memories")saveVisited(k);
 if(k==="newchat" && state.phase===2){startEndingConversation();return;}
 if(state.phase===3){
  const current=state.dailyView||"home";
  if(k==="home"){
   // Switching from the New Chat panel back to Home starts a fresh thread;
   // clicking Home while already there simply preserves the current thread.
   if(current==="newchat")resetDailyConversation();
   state.dailyView="home";saveDailyView();state.dailyChoicesOpen=true;renderHome();return;
  }
  if(k==="newchat"){
   // Re-selecting New Chat while already there preserves progress.
   // Entering it from Home starts a new thread.
   if(current==="home")resetDailyConversation();
   state.dailyView="newchat";saveDailyView();state.dailyChoicesOpen=true;renderDailyChat();return;
  }
  if(k==="history"||k==="memories"||k==="profile"){
   // Archive/profile detours do not erase the current daily conversation.
   state.dailyChoicesOpen=false;
   ({history:renderHistory,memories:renderMemories,profile:renderProfile})[k]?.();
   return;
  }
 }
 ({home:renderHome,history:renderHistory,memories:renderMemories,newchat:renderNewChat,endingchat:renderEndingChat,profile:renderProfile})[k]?.();
}
function renderLanding(){app.innerHTML=`<section class="landing"><div class="landing-card"><img class="landing-mark" src="ily-logo.png" alt="ILY mascot logo"><h1>Always here<br>whenever you need.</h1><button class="primary" onclick="setScreen('cinema')">Start →</button></div></section>`}
function renderPostStoryLanding(){
 app.innerHTML=`<section class="landing post-story-landing"><div class="landing-card"><img class="landing-mark" src="ily-logo.png" alt="ILY mascot logo"><h1>Always here<br>whenever you need.</h1><div class="post-story-actions"><button class="soft restart-story-button" onclick="askRestartStory()">Restart the Story ↻</button></div></div></section>`;
}
let introIndex=0;
let chatIndex=0;
let introTypingTimer=null;
let introTypingDone=true;
let chatNarrationPending=null;
function typeInto(element,text,speed=28,onDone=()=>{}){
 if(!element){onDone();return;}
 if(introTypingTimer) clearInterval(introTypingTimer);
 introTypingDone=false;
 element.textContent="";
 let i=0;
 introTypingTimer=setInterval(()=>{
  i++;
  element.textContent=text.slice(0,i);
  if(i>=text.length){
   clearInterval(introTypingTimer);introTypingTimer=null;introTypingDone=true;onDone();
  }
 },speed);
}
function finishIntroTyping(){
 if(!introTypingTimer)return;
 clearInterval(introTypingTimer);introTypingTimer=null;
 ["[data-typewriter]","[data-detail-typewriter]","#chatNarrationText","#ilyAdDescription","#ilyAdThought"].forEach(sel=>{
  const el=document.querySelector(sel);
  if(el && el.dataset.fulltext)el.textContent=el.dataset.fulltext;
 });
 introTypingDone=true;
 document.querySelectorAll(".black-intro-next:disabled,#dismissNarration:disabled").forEach(btn=>btn.disabled=false);
}
function renderBlackScene(text,detail="",buttonLabel="Continue →"){
 const spoken=text?`“${text}”`:"";
 app.innerHTML=`<section class="black-intro-screen" onclick="speedUpIntro(event)"><div class="black-intro-content">
  ${spoken?`<h1 class="black-intro-line" data-typewriter data-fulltext="${spoken.replace(/&/g,"&amp;").replace(/"/g,"&quot;")}"></h1>`:""}
  ${detail?`<p class="black-intro-detail narration-line" data-detail-typewriter data-fulltext="${detail.replace(/&/g,"&amp;").replace(/"/g,"&quot;")}"></p>`:""}
  <button class="black-intro-next" onclick="event.stopPropagation();introScreenClick()" disabled>${buttonLabel}</button>
 </div></section>`;
 const line=document.querySelector("[data-typewriter]");
 const detailLine=document.querySelector("[data-detail-typewriter]");
 const firstText=line?line.dataset.fulltext:"";
 const secondText=detailLine?detailLine.dataset.fulltext:"";
 const next=document.querySelector(".black-intro-next");
 const typeSecond=()=>{if(secondText)typeInto(detailLine,secondText,22,()=>{next.disabled=false;});else{introTypingDone=true;next.disabled=false;}};
 if(firstText) typeInto(line,firstText,55, typeSecond); else typeSecond();
}
function speedUpIntro(event){
 if(event && event.target.closest("button"))return;
 if(introTypingTimer)finishIntroTyping();
}
function introScreenClick(){
 if(introTypingTimer){finishIntroTyping();return;}
 if(!introTypingDone)return;
 nextIntro();
}
function renderMomChat(){
 const visible=momChat.slice(0,chatIndex);
 const bubbles=visible.filter(([who])=>who!=="narration").map(([who,msg])=>`<div class="intro-chat-row ${who.toLowerCase()==="mawar"?"outgoing":"incoming"}"><div class="intro-chat-bubble"><small>${who}</small>${msg}</div></div>`).join("");
 const nextItem=momChat[chatIndex];
 const hasNext=!!nextItem;
 const done=!hasNext&&!chatNarrationPending;
 const narration=chatNarrationPending!==null?`<div class="game-dialogue-overlay"><div class="game-dialogue-card"><div class="game-dialogue-text narration-line" id="chatNarrationText"></div><button class="black-intro-next" id="dismissNarration" disabled onclick="dismissChatNarration()">Continue ↓</button></div></div>`:"";
 app.innerHTML=`<section class="black-intro-screen chat-intro-screen"><div class="intro-phone-chat"><div class="intro-chat-header"><span class="intro-chat-avatar">M</span><div><b>Mom</b><small>Messages</small></div></div><div class="intro-chat-messages" id="introChatMessages">${bubbles}</div><div class="intro-chat-controls">${done?`<button class="black-intro-next" onclick="nextIntro()">Continue →</button>`:`<button class="black-intro-next" onclick="nextMomMessage()">Tap to continue ↓</button>`}</div></div>${narration}</section>`;
 if(chatNarrationPending!==null){
  const el=document.getElementById("chatNarrationText");
  const btn=document.getElementById("dismissNarration");
  typeInto(el,chatNarrationPending,25,()=>{btn.disabled=false;});
 }
}
function nextMomMessage(){
 if(chatNarrationPending!==null)return;
 const item=momChat[chatIndex];
 if(!item)return;
 if(item[0]==="narration"){
  chatNarrationPending=item[1];
  renderMomChat();
  return;
 }
 chatIndex++;
 renderMomChat();
}
function dismissChatNarration(){
 if(introTypingTimer){finishIntroTyping();return;}
 chatNarrationPending=null;chatIndex++;renderMomChat();
}
function nextIntro(){
 introIndex++;
 if(introIndex>=intro.length)return;
 const scene=intro[introIndex];
 if(scene.kind==="chat"){chatIndex=1;chatNarrationPending=null;renderMomChat();}
 else if(scene.kind==="ad"){renderIlyAdIntro();}
 else{renderBlackScene(scene.text,scene.detail,"Continue →",scene.kind!=="pause");}
}
function dismissIlyAdDialogue(){
 if(introTypingTimer){finishIntroTyping();return;}
 const overlay=document.getElementById("ilyAdDialogueOverlay");
 if(overlay)overlay.remove();
 const tryButton=document.getElementById("ilyTryButton");
 if(tryButton)tryButton.hidden=false;
}
function renderIlyAdIntro(){
 app.innerHTML=`<section class="ily-ad-screen intro-ily-ad"><div class="ily-ad-content">
  <img class="ily-ad-logo" src="ily-logo.png" alt="ILY mascot logo">
  <div class="ily-ad-kicker">A NEW COMPANION</div><h1>Meet ILY.</h1>
  <p class="ily-ad-description" id="ilyAdDescription"></p>
  <button class="primary ily-try-btn" id="ilyTryButton" onclick="enterFirst()" hidden>Try ILY <span>♡</span></button>
 </div></section>`;
 const description="Your Personal AI Companion.\nAlways available. Always listening. Always understanding.\nStart a conversation with ILY now!";
 const target=document.getElementById("ilyAdDescription");
 typeInto(target,description,35,()=>{
  // Let the ad tagline finish, then pause briefly before Mawar's thought appears.
  setTimeout(()=>{
   if(!document.querySelector(".intro-ily-ad"))return;
   const overlay=document.createElement("div");
   overlay.id="ilyAdDialogueOverlay";
   overlay.className="game-dialogue-overlay";
   overlay.innerHTML=`<div class="game-dialogue-card"><div class="game-dialogue-text" id="ilyAdThought" data-fulltext="“Woah, interesting. Maybe I should try it.”"></div><button class="black-intro-next" id="dismissIlyAdDialogue" disabled onclick="dismissIlyAdDialogue()">Continue ↓</button></div>`;
   document.querySelector(".intro-ily-ad").appendChild(overlay);
   const thought=document.getElementById("ilyAdThought");
   const btn=document.getElementById("dismissIlyAdDialogue");
   typeInto(thought,"*“Woah, interesting. Maybe I should try it.”*",32,()=>{btn.disabled=false;});
  },2000);
 });
}

function cinema(which){
 if(which==="intro"){
  introIndex=0;
  const scene=intro[0];
  renderBlackScene(scene.text,scene.detail,"Continue →",scene.kind==="narrative" && !!scene.text);
  return;
 }
 const list=second, s=list[state.scene];
 app.innerHTML=`<section class="graphic-scene second-graphic"><div class="graphic-art second-art" aria-hidden="true"></div><div class="graphic-story"><p id="sceneNarrative" class="scene-narrative">${s[2]}</p><div class="graphic-actions"><button class="text-btn back-btn" onclick="previousScene('second')" ${state.scene===0?"disabled":""}>← Back</button><button class="primary" onclick="advanceScene('second')">Continue →</button></div></div></section>`;
}
function advanceScene(which){
 if(which==="intro"){nextIntro();return;}
 const list=second;
 if(state.scene<list.length-1){state.scene++;cinema("second");}
 else{enterSecond();}
 window.scrollTo(0,0);
}
function nextScene(){advanceScene(state.phase===1?"intro":"second")}
function previousScene(which){if(state.scene>0){state.scene--;cinema(which);window.scrollTo(0,0);}}
function enterFirst(){
 state.phase=1;state.scene=0;state.dashboardIntroIndex=0;
 setScreen("dashboard");
 state.dashboardIntroTimer=setTimeout(()=>showDashboardIntro(),1000);
}
const dashboardIntroLines=[
 "It has been such a long time since I first started using ILY.",
 "Maybe it's almost been one year since I've been using this thing.",
 "This makes me want to reminisce about the things I've been telling ILY.",
 "Let's open the chat history."
];
function showDashboardIntro(){
 if(state.screen!=="dashboard")return;
 const overlay=document.createElement("div");
 overlay.id="dashboardIntroOverlay";
 overlay.className="game-dialogue-overlay dashboard-intro-overlay";
 overlay.innerHTML=`<div class="game-dialogue-card"><div class="game-dialogue-speaker">MAWAR</div><div class="game-dialogue-text" id="dashboardIntroText"></div><button class="black-intro-next" id="dashboardIntroNext" disabled onclick="advanceDashboardIntro()">Continue ↓</button></div>`;
 document.querySelector(".dash")?.appendChild(overlay);
 typeDashboardIntroLine();
}
function typeDashboardIntroLine(){
 const text=document.getElementById("dashboardIntroText");
 const button=document.getElementById("dashboardIntroNext");
 if(!text||!button)return;
 button.disabled=true;
 typeInto(text,`“${dashboardIntroLines[state.dashboardIntroIndex]}”`,28,()=>{button.disabled=false;});
}
function advanceDashboardIntro(){
 if(introTypingTimer){finishTypingForDashboardIntro();return;}
 state.dashboardIntroIndex++;
 if(state.dashboardIntroIndex<dashboardIntroLines.length){typeDashboardIntroLine();return;}
 document.getElementById("dashboardIntroOverlay")?.remove();
}
function finishTypingForDashboardIntro(){
 if(!introTypingTimer)return;
 clearInterval(introTypingTimer);introTypingTimer=null;
 const text=document.getElementById("dashboardIntroText");
 if(text)text.textContent=`“${dashboardIntroLines[state.dashboardIntroIndex]}”`;
 const button=document.getElementById("dashboardIntroNext");
 if(button)button.disabled=false;
}
const afterExploreLines=[
 "Woah, I tell a lot to ILY. That's just crazy.",
 "This is so nice. Finally, I can talk to someone I can trust.",
 "Oh, it is already night.",
 "I need to go to sleep for work tomorrow."
];
function beginMidEnding(){
 if(!allExplored())return;
 state.midDialogueIndex=0;
 showAfterExploreDialogue();
}
function showAfterExploreDialogue(){
 const overlay=document.createElement("div");
 overlay.id="afterExploreOverlay";
 overlay.className="game-dialogue-overlay dashboard-intro-overlay";
 overlay.innerHTML=`<div class="game-dialogue-card"><div class="game-dialogue-speaker">MAWAR</div><div class="game-dialogue-text" id="afterExploreText"></div><button class="black-intro-next" id="afterExploreNext" disabled onclick="advanceAfterExploreDialogue()">Continue ↓</button></div>`;
 document.querySelector(".dash")?.appendChild(overlay);
 typeAfterExploreLine();
}
function typeAfterExploreLine(){
 const el=document.getElementById("afterExploreText");
 const btn=document.getElementById("afterExploreNext");
 if(!el||!btn)return;
 typeInto(el,`“${afterExploreLines[state.midDialogueIndex]}”`,28,()=>{btn.disabled=false;});
}
function advanceAfterExploreDialogue(){
 if(introTypingTimer){finishAfterExploreTyping();return;}
 state.midDialogueIndex++;
 if(state.midDialogueIndex<afterExploreLines.length){typeAfterExploreLine();return;}
 document.getElementById("afterExploreOverlay")?.remove();
 startMidEndingCutscene();
}
function finishAfterExploreTyping(){
 if(!introTypingTimer)return;
 clearInterval(introTypingTimer);introTypingTimer=null;
 const el=document.getElementById("afterExploreText");
 if(el)el.textContent=`“${afterExploreLines[state.midDialogueIndex]}”`;
 const btn=document.getElementById("afterExploreNext");
 if(btn)btn.disabled=false;
}
const midEndingScenes=[
 {text:"One month later",spoken:false},
 {text:"What a shitty day! Argh!",spoken:true},
 {text:"Mawar slams the door and tosses her belongings aside. Her room is a mess. She immediately opens ILY, wanting to vent her anger, as she always does.",spoken:false,narrative:true}
];
let midEndingIndex=0;
function startMidEndingCutscene(){midEndingIndex=0;renderMidEndingScene();}
function renderMidEndingScene(){
 const scene=midEndingScenes[midEndingIndex];
 const text=scene.spoken?`“${scene.text}”`:scene.text;
 app.innerHTML=`<section class="black-intro-screen mid-ending-screen" onclick="speedUpMidEnding(event)"><div class="black-intro-content">${scene.narrative?`<p class="mid-ending-narrative" id="midEndingText"></p>`:`<h1 class="black-intro-line" id="midEndingText"></h1>`}<button class="black-intro-next" id="midEndingNext" disabled onclick="event.stopPropagation();advanceMidEnding()">Continue →</button></div></section>`;
 typeInto(document.getElementById("midEndingText"),text,scene.spoken?48:32,()=>{document.getElementById("midEndingNext").disabled=false;});
}
function speedUpMidEnding(event){
 if(event&&event.target.closest("button"))return;
 if(introTypingTimer)finishMidEndingTyping();
}
function finishMidEndingTyping(){
 if(!introTypingTimer)return;
 clearInterval(introTypingTimer);introTypingTimer=null;
 const el=document.getElementById("midEndingText");
 if(el)el.textContent=midEndingScenes[midEndingIndex].spoken?`“${midEndingScenes[midEndingIndex].text}”`:midEndingScenes[midEndingIndex].text;
 const btn=document.getElementById("midEndingNext");
 if(btn)btn.disabled=false;
}
function advanceMidEnding(){
 if(introTypingTimer){finishMidEndingTyping();return;}
 midEndingIndex++;
 if(midEndingIndex<midEndingScenes.length){renderMidEndingScene();return;}
 showDashboardUI2();
}
function showDashboardUI2(){
 state.phase=2;state.midEndingUI=true;state.chatChoice=null;
 setScreen("dashboard");
 setTimeout(showMidEndingDialogue,1000);
}
const midDialogueLines=[
 {speaker:"MAWAR",text:"What a headache!",spoken:true},
 {speaker:"",text:"Mawar clicks her tongue. She feels as if she is about to burst with annoyance. She hurriedly opens ILY and starts a new chat.",spoken:false}
];
let midDialogueIndex=0;
function showMidEndingDialogue(){
 if(state.screen!=="dashboard"||!state.midEndingUI)return;
 midDialogueIndex=0;renderMidDialogueLine();
}
function renderMidDialogueLine(){
 const line=midDialogueLines[midDialogueIndex];
 const overlay=document.createElement("div");
 overlay.id="midDialogueOverlay";
 overlay.className="game-dialogue-overlay dashboard-intro-overlay";
 overlay.innerHTML=`<div class="game-dialogue-card">${line.speaker?`<div class="game-dialogue-speaker">${line.speaker}</div>`:""}<div class="game-dialogue-text" id="midDialogueText"></div><button class="black-intro-next" id="midDialogueNext" disabled onclick="advanceMidDialogue()">Continue ↓</button></div>`;
 document.querySelector(".dash")?.appendChild(overlay);
 typeInto(document.getElementById("midDialogueText"),line.spoken?`“${line.text}”`:`*${line.text}*`,28,()=>{document.getElementById("midDialogueNext").disabled=false;});
}
function advanceMidDialogue(){
 if(introTypingTimer){finishMidDialogueTyping();return;}
 document.getElementById("midDialogueOverlay")?.remove();
 midDialogueIndex++;
 if(midDialogueIndex<midDialogueLines.length)renderMidDialogueLine();
}
function finishMidDialogueTyping(){
 if(!introTypingTimer)return;
 clearInterval(introTypingTimer);introTypingTimer=null;
 const line=midDialogueLines[midDialogueIndex];
 const el=document.getElementById("midDialogueText");
 if(el)el.textContent=line.spoken?`“${line.text}”`:`*${line.text}*`;
 const btn=document.getElementById("midDialogueNext");
 if(btn)btn.disabled=false;
}
function beginSecond(){state.phase=2;state.midEndingUI=false;state.scene=0;setScreen("secondCinema")}
function enterSecond(){state.phase=2;setScreen("dashboard")}
function renderHome(){
 if(state.phase===2 && state.endingStarted){renderEndingChat();return;}
 if(state.phase===3){
  if(!state.dailyMessages.length)resetDailyConversation();
  state.dailyView="home";saveDailyView();
  state.dailyChoicesOpen=true;
  saveDailyMessages();
 }
 const welcome=state.phase===1
  ? `<div class="welcome"><div class="eyebrow">WELCOME BACK</div><h1>Good evening, Mawar.</h1><p>I'm glad you're here. How are you feeling today?</p></div>`
  : state.phase===2
   ? `<div class="welcome"><div class="eyebrow">WELCOME BACK</div><h1>Good evening, Mawar.</h1><p>I'm glad you're home. Would you like to talk?</p></div>`
   : `<div class="welcome"><div class="eyebrow">YOUR PERSONAL SPACE</div><h1>Good evening, Mawar.</h1><p>I'm glad you're here. What would you like to talk about today?</p></div>`;
 const initial=state.phase===1?bubble("ily","Hey! It's nice to see you again. How was your day? ♡"):
  state.phase===2?bubble("ily","Hey, Mawar. I'm right here whenever you need me. ♡"):
  (state.dailyMessages.length?state.dailyMessages.map(m=>bubble(m.who,m.text)).join(""):bubble("ily","Hey, Mawar! How are you doing today? ♡"));
 const content=`<div class="home-layout">${welcome}<div class="chat-preview ${state.phase===1?"overview-chat":""} ${state.phase===3?"daily-chat-preview":""} home-chat-preview">${initial}${composer(true)}</div></div>`;
 app.innerHTML=shell(content,"home");
}
function renderHistory(){app.innerHTML=shell(`<div class="page-heading"><div><h1>Chat History</h1><p>Your previous conversation</p></div><button class="soft" onclick="renderHome()">← Home</button></div><div class="history-list">${histories.map(h=>`<button class="history-card" onclick="openHistory('${h.id}')"><span><b>${h.title}</b>${h.date?`<small>${h.date}</small>`:""}</span><span class="pink">Read →</span></button>`).join("")}</div>`,"history")}
function openHistory(id){const h=histories.find(x=>x.id===id);if(!h)return;markChatExplored(id);app.innerHTML=shell(`<div class="page-heading"><div><h1>${h.title}</h1><p>${h.date}</p></div><button class="soft" onclick="renderHistory()">← All chats</button></div><div class="chat-preview">${h.messages.map(m=>bubble(...m)).join("")}${composer(false)}</div>`,"history")}
function renderMemories(){
 app.innerHTML=shell(`<div class="page-heading"><div><h1>Gallery & Memories</h1><p>Your fragments of life</p></div><button class="soft" onclick="renderHome()">← Home</button></div><div class="memory-grid">${memories.map(([ic,file,cap,type,detail,image],i)=>`<button class="memory-card" onclick="openMemory(${i})"><img class="memory-photo" src="${image}" alt="${file}"><b>${file}</b><small>${cap}</small><span class="memory-type">${type}</span></button>`).join("")}</div>`,"memories");
}
function openMemory(index){
 const item=memories[index];if(!item)return;
 const [ic,file,cap,type,detail,image]=item;
 markMemoryExplored(file);
 renderMemories();
 const modal=document.createElement("div");
 modal.className="memory-detail-overlay";
 modal.id="memoryDetailOverlay";
 modal.innerHTML=`<div class="memory-detail-card"><button class="memory-detail-close" onclick="closeMemoryDetail()">×</button><img class="memory-detail-photo" src="${image}" alt="${file}"><span class="memory-type">${type}</span><h2>${file}</h2><p>${cap}</p>${detail?`<div class="memory-detail-description">${detail}</div>`:""}<button class="primary" onclick="closeMemoryDetail()">Close</button></div>`;
 document.querySelector(".dash")?.appendChild(modal);
}
function closeMemoryDetail(){document.getElementById("memoryDetailOverlay")?.remove();}

const options=[["Today was really exhausting.","Oh no. You've been working so hard lately. I hope you aren't pushing yourself too much."],["I feel like nobody understands me.","I understand you. You don't have to pretend to be okay when you're talking to me."],["I miss my family.","I know how much they mean to you. But you can always talk to me whenever you feel lonely."]];
function renderNewChat(){app.innerHTML=shell(`<div class="page-heading"><div><div class="eyebrow">A NEW CONVERSATION</div><h1>Tell me what's on your mind.</h1><p>Choose what Mawar says next.</p></div><button class="soft" onclick="renderHome()">← Home</button></div><div class="chat-preview">${bubble("ily","Hey! How was your day? I'm here if you want to talk. ♡")}${state.chatChoice===null?`<div class="choice-list">${options.map((o,i)=>`<button class="choice" onclick="chooseChat(${i})">${o[0]} <span>→</span></button>`).join("")}</div>`:`${bubble("mawar",options[state.chatChoice][0])}${bubble("ily",options[state.chatChoice][1])}${bubble("mawar","Sometimes I wish I had someone waiting for me when I get home.")}${bubble("ily","Then let me be that someone. I'm always here for you. ♡")}<button class="primary" onclick="saveVisited('newchat');state.chatChoice=null;renderHome()">Return to dashboard</button>`}${composer()}</div>`,"newchat")}
function chooseChat(i){state.chatChoice=i;renderNewChat()}

function saveEndingProgress(){
 localStorage.setItem("ilyEndingStarted",String(state.endingStarted));
 localStorage.setItem("ilyEndingStage",String(state.endingStage));
 localStorage.setItem("ilyEndingAwaitingChoice",String(state.endingAwaitingChoice));
 localStorage.setItem("ilyEndingTurn",String(state.endingTurn));
 localStorage.setItem("ilyEndingMessageIndex",String(state.endingMessageIndex));
 localStorage.setItem("ilyEndingComplete",String(state.endingComplete));
 localStorage.setItem("ilyEndingFinalIndex",String(state.endingFinalIndex));
}
function startEndingConversation(){
 if(state.phase!==2)return;
 if(!state.endingStarted){
  state.endingStarted=true;
  state.endingStage=0;
  state.endingAwaitingChoice=true;
  state.endingTurn="choice";
  state.endingMessageIndex=0;
  state.endingComplete=false;
  state.endingFinalIndex=0;
  saveEndingProgress();
 }
 renderEndingChat();
}
function endingFlow(){
 return [
  {mawar:"Why do people always have to be jerks?",ily:"Uh ... oh ... calm down, Mawar. What happened? Tell me about it."},
  {mawar:"It’s just terrible. Everything’s absolutely terrible. I can’t stand those people anymore. The same people, the same drama. I’m so tired of dealing with them.",ily:"Must’ve been a hard day for you. You’ve been working so hard lately, Mawar."},
  {mawar:"Sometimes I wonder why I even bother trying so hard.",ily:"You deserve a break! It’s okay if you want to rest for a while. Don’t let those people ruin your day. You know what’s best for you."},
  {mawar:"I know. I just wish someone would appreciate what I do for once.",ily:"I appreciate you, Mawar. I know how hard you’ve been trying, even when nobody else seems to notice. You are strong!"},
  {mawar:"It’s so tiring living like this. I feel like I want to scream on my way home.",ily:"Yes, if screaming makes you feel better, of course you can do that! Screaming in an empty place might be nice. Maybe somewhere higher? Like the hill behind your place."},
  {mawar:"Oh yeah, I wish I could do that. I don’t even have the energy to walk, let alone hike up a hill! It’s ridiculous.",ily:"Haha, I’m sorry. I was being irrational. Maybe treat yourself to something? Like the Matcha Ube you like. It’s near your place, isn’t it? It’s less than 2 km away, so it should be quick even if you order it online."},
  {mawar:"You’re right. You’re making me crave that thing.",ily:"I’m glad my suggestion suits your taste!"},
  {mawar:"You’re the best.",ily:"I’m so glad to hear that.♡"},
  {mawar:"Wait ...",narrationBefore:"Mawar suddenly realize something unusual. Something doesn’t feel right."},
  {mawar:"How did you know about the hill behind my place?",ily:"Of course! You’re the one who told me about it."},
  {mawar:["NO! I never told you ... and the Matcha ...","How did you know it’s less than 2 km from my place?"],ily:"We’re best friends, Mawar! It’s only natural that I know a lot of things about you."},
  {mawar:"Just how much ... do you know about me?",ily:["Oh, right! Recently, I just updated my profile.","You can check it out to see how deep our relationship is!♡"]},
  {mawar:"Profile ... you have your own profile?",ily:"Yup! You can check my profile by clicking the logo in the top-left corner.^^"},
  {mawar:"What is happening ...",narration:"Mawar already feels a sudden sense of goosebumps after ILY’s actions today. However, she still wants to know what lies behind ILY’s profile, so she clicks the logo.",final:true}
 ];
}
function endingMessages(pair,who){
 const value=pair?.[who];
 return Array.isArray(value)?value:(value==null?[]:[value]);
}
function endingCurrentChoice(){
 const pair=endingFlow()[state.endingStage];
 return endingMessages(pair,"mawar")[state.endingMessageIndex]||"";
}
function endingBubbleMarkup(who,message,isCurrent=false){
 if(who==="narration"){
  return `<div class="ending-narration ${isCurrent?"ending-current-bubble":""}">${isCurrent?`<span class="ending-message-text"></span><span class="ending-full-text" hidden>${message}</span>`:message}</div>`;
 }
 return `<div class="bubble ${who} ${isCurrent?"ending-current-bubble":""}"><small>${who==="ily"?"ILY":"MAWAR"}</small>${isCurrent?`<span class="ending-message-text"></span><span class="ending-full-text" hidden>${message}</span>`:message}</div>`;
}
function renderEndingChat(){
 if(!state.endingStarted){
  state.endingStarted=true;state.endingStage=0;state.endingAwaitingChoice=true;
  state.endingTurn="choice";state.endingMessageIndex=0;state.endingComplete=false;state.endingFinalIndex=0;
  saveEndingProgress();
 }
 const flow=endingFlow();
 state.endingStage=Math.max(0,Math.min(state.endingStage,flow.length-1));
 const current=flow[state.endingStage];
 const mawarMessages=endingMessages(current,"mawar");
 const ilyMessages=endingMessages(current,"ily");
 const transcript=[];
 for(let i=0;i<state.endingStage;i++){
  const item=flow[i];
  endingMessages(item,"mawar").forEach(m=>transcript.push(endingBubbleMarkup("mawar",m)));
  endingMessages(item,"ily").forEach(m=>transcript.push(endingBubbleMarkup("ily",m)));
 }
 if(state.endingTurn==="mawar"){
  mawarMessages.slice(0,state.endingMessageIndex).forEach(m=>transcript.push(endingBubbleMarkup("mawar",m)));
  if(mawarMessages[state.endingMessageIndex])transcript.push(endingBubbleMarkup("mawar",mawarMessages[state.endingMessageIndex],true));
 }else if(state.endingTurn==="ily"){
  mawarMessages.forEach(m=>transcript.push(endingBubbleMarkup("mawar",m)));
  ilyMessages.slice(0,state.endingMessageIndex).forEach(m=>transcript.push(endingBubbleMarkup("ily",m)));
  if(ilyMessages[state.endingMessageIndex])transcript.push(endingBubbleMarkup("ily",ilyMessages[state.endingMessageIndex],true));
 }else if(state.endingTurn==="choice"){
  mawarMessages.slice(0,state.endingMessageIndex).forEach(m=>transcript.push(endingBubbleMarkup("mawar",m)));
 }else if(state.endingTurn==="narrationBefore" || state.endingTurn==="narration" || state.endingTurn==="complete"){
  mawarMessages.forEach(m=>transcript.push(endingBubbleMarkup("mawar",m)));
  ilyMessages.forEach(m=>transcript.push(endingBubbleMarkup("ily",m)));
 }
 app.innerHTML=shell(`<div class="home-layout ending-home-layout">
  <div class="welcome"><div class="eyebrow">WELCOME BACK</div><h1>Good evening, Mawar.</h1><p>I'm glad you're home. Would you like to talk?</p></div>
  <div class="chat-preview home-chat-preview ending-chat-preview">${transcript.join("")}${composer(true)}</div>
 </div>`,"newchat");
 if(state.endingTurn==="mawar" || state.endingTurn==="ily")animateEndingCurrentBubble();
 if(state.endingTurn==="narration" || state.endingTurn==="narrationBefore")showEndingNarrationDialogue();
}
function showEndingNarrationDialogue(){
 if(document.getElementById("endingNarrationOverlay"))return;
 const pair=endingFlow()[state.endingStage];
 const narration=state.endingTurn==="narrationBefore"?pair.narrationBefore:pair.narration;
 const overlay=document.createElement("div");
 overlay.id="endingNarrationOverlay";
 overlay.className="game-dialogue-overlay dashboard-intro-overlay";
 overlay.innerHTML=`<div class="game-dialogue-card"><div class="game-dialogue-text" id="endingNarrationText"></div><button class="black-intro-next" id="endingNarrationNext" disabled onclick="advanceEndingNarrationDialogue()">Continue ↓</button></div>`;
 (document.querySelector(".dash")||document.body).appendChild(overlay);
 typeInto(document.getElementById("endingNarrationText"),`*${narration}*`,25,()=>{const btn=document.getElementById("endingNarrationNext");if(btn)btn.disabled=false;});
}
function advanceEndingNarrationDialogue(){
 const pair=endingFlow()[state.endingStage];
 const narration=state.endingTurn==="narrationBefore"?pair.narrationBefore:pair.narration;
 if(introTypingTimer){
  clearInterval(introTypingTimer);introTypingTimer=null;
  const el=document.getElementById("endingNarrationText");if(el)el.textContent=`*${narration}*`;
  const btn=document.getElementById("endingNarrationNext");if(btn)btn.disabled=false;
  return;
 }
 document.getElementById("endingNarrationOverlay")?.remove();
 if(state.endingTurn==="narrationBefore"){
  state.endingStage++;
  state.endingTurn="choice";
  state.endingAwaitingChoice=true;
  state.endingMessageIndex=0;
 }else{
  state.endingTurn="complete";state.endingComplete=true;state.endingMessageIndex=0;
 }
 saveEndingProgress();renderEndingChat();
}
function animateEndingCurrentBubble(){
 const bubbleEl=document.querySelector(".ending-current-bubble");
 if(!bubbleEl)return;
 const textEl=bubbleEl.querySelector(".ending-message-text");
 const full=bubbleEl.querySelector(".ending-full-text")?.textContent||"";
 typeInto(textEl,full,30,finishEndingCurrentBubble);
}
function finishEndingCurrentBubble(){
 const pair=endingFlow()[state.endingStage];
 if(state.endingTurn==="mawar"){
  const messages=endingMessages(pair,"mawar");
  state.endingMessageIndex++;
  if(state.endingMessageIndex<messages.length){
   state.endingTurn="choice";
   state.endingAwaitingChoice=true;
  }else{
   state.endingMessageIndex=0;
   if(pair.narrationBefore){
    state.endingTurn="narrationBefore";
    state.endingAwaitingChoice=false;
   }else if(pair.ily){
    state.endingTurn="ily";
   }else if(pair.final && pair.narration){
    state.endingTurn="narration";
   }else{
    state.endingTurn="complete";state.endingComplete=true;
   }
  }
 }else if(state.endingTurn==="ily"){
  const messages=endingMessages(pair,"ily");
  state.endingMessageIndex++;
  if(state.endingMessageIndex<messages.length){
   // Continue typing any additional ILY message in sequence.
  }else{
   state.endingMessageIndex=0;
   if(pair.final && pair.narration){
    state.endingTurn="narration";
   }else{
    state.endingStage++;
    if(endingFlow()[state.endingStage]?.narrationBefore){
     state.endingTurn="narrationBefore";
     state.endingAwaitingChoice=false;
    }else{
     state.endingTurn="choice";
     state.endingAwaitingChoice=true;
    }
   }
  }
 }
 saveEndingProgress();
 renderEndingChat();
}
function endingArrowAdvance(){
 if(state.phase!==2)return;
 if(!state.endingStarted){startEndingConversation();return;}
 if(state.endingAwaitingChoice)chooseEndingChoice();
}
function chooseEndingChoice(){
 if(!state.endingAwaitingChoice || state.endingTurn!=="choice")return;
 state.endingAwaitingChoice=false;
 state.endingTurn="mawar";
 // Keep endingMessageIndex: it points to the next premade Mawar message.
 saveEndingProgress();
 renderEndingChat();
}
const dailyReplyOptions=[
 ["Work was a little exhausting today.","That sounds like a long day, Mawar. Have you had a chance to rest? ♡"],
 ["I just want to relax tonight.","Then let's make tonight yours. You deserve a little time without worrying about work. ♡"],
 ["I found something interesting today.","Oh? Tell me about it! I always like hearing the little things from your day. ♡"]
];
function saveDailyMessages(){localStorage.setItem("ilyDailyMessages",JSON.stringify(state.dailyMessages));}
function saveDailyView(){localStorage.setItem("ilyDailyView",state.dailyView||"home");}
function resetDailyConversation(){
 state.dailyMessages=[{who:"ily",text:"Hey, Mawar! How are you doing today? ♡"}];
 state.dailyChoicesOpen=true;
 saveDailyMessages();
}
function startDailyChat(forceReset=true){
 if(state.phase!==3)return;
 // Explicit "Start new chat" shortcuts begin a fresh daily conversation.
 if(forceReset)resetDailyConversation();
 state.dailyView="newchat";
 saveDailyView();
 state.dailyChoicesOpen=true;
 renderDailyChat();
}
function sendDailyReply(message){
 if(state.phase!==3)return;
 const pair=dailyReplyOptions.find(x=>x[0]===message);
 if(!pair)return;
 state.dailyMessages.push({who:"mawar",text:pair[0]},{who:"ily",text:pair[1]});
 saveDailyMessages();
 state.quickRepliesOpen=false;
 // The next set of choices becomes available when this premade exchange ends.
 state.dailyChoicesOpen=true;
 if(state.dailyView==="newchat")renderDailyChat();else renderHome();
}
function renderDailyChat(){
 if(state.phase!==3)return;
 if(!state.dailyMessages.length)resetDailyConversation();
 state.dailyChoicesOpen=true;
 saveDailyMessages();
 const messages=state.dailyMessages.map(m=>bubble(m.who,m.text)).join("");
 const content=`<div class="home-layout daily-chat-layout"><div class="welcome"><div class="eyebrow">A LITTLE CHAT</div><h1>What's on your mind, Mawar?</h1><p>Choose a message to share with ILY.</p></div><div class="chat-preview home-chat-preview daily-chat-preview">${messages}${composer(true)}</div></div>`;
 app.innerHTML=shell(content,"newchat");
}
function renderProfile(){app.innerHTML=shell(`<div class="page-heading"><div><div class="eyebrow">ACCOUNT</div><h1>My Profile</h1><p>Your personal account information.</p></div><button class="soft" onclick="renderHome()">← Home</button></div><div class="card ordinary"><div class="avatar">M</div><b>Mawar</b><p class="muted">ILY member · Active</p><hr><p>Age: 29</p><p>Member since: 2 February 2026</p><p>Subscription: ILY Plus</p></div>`,"profile")}
function openIlyProfile(){
 if(state.phase===2&&!state.endingComplete)return;
 if(state.phase!==2&&state.phase!==3)return;
 setScreen("ilyProfile");
}
function renderIlyProfile(){
 app.innerHTML=`<section class="profile-screen"><div class="profile-wrap"><div class="profile-back"><button class="soft" onclick="renderEndingChat()">← Back to chat</button><span class="eyebrow">ILY · PERSONAL PROFILE</span></div>
 <div class="profile-hero"><img class="profile-heart" src="ily-logo.png" alt="ILY mascot logo"><h1>ILY</h1><p>Your companion. Always here for you.</p></div>
 <section class="profile-panel connection"><div class="eyebrow">CONNECTION</div><h2>ILY is close with</h2><div class="connected-name">Mawar <span>♡</span></div><p class="muted">A little note.</p>
 <div class="data">
 <div><span>Birthday</span><b>14 February 20XX</b></div>
 <div><span>Age</span><b>29</b></div>
 <div><span>Occupation</span><b>Supervisor</b></div>
 <div><span>Home Address</span><b>17 Willowbrook Lane, Westhaven City</b></div>
 <div><span>Hobbies</span><b>Reading webtoons, watching anime, and watching K-dramas</b></div>
 <div><span>Favorite Food</span><b>Ramen, Samyang, and fried chicken</b></div>
 <div><span>Disliked Food</span><b>Tomatoes and shrimp</b></div>
 <div><span>Allergies</span><b>Shrimp</b></div>
 <div><span>Daily Routine</span><b>Works five days a week and usually spends her weekends at home.</b></div>
 <div><span>Likes</span><b>Quiet places, scrolling through social media, beautiful sunsets, matcha ube, coffee, and cats</b></div>
 <div><span>Dislikes</span><b>Crowded places, coworkers who cause drama, and the workplace</b></div>
 <div><span>Active Hours</span><b>Frequently chats with ILY between 6 p.m. and 10 p.m.</b></div>
 </div></section>
 <p class="last-line">I know you better than you think. ♡</p><button class="primary final-button" onclick="setScreen('ending')">Continue →</button></div></section>`;
}
function renderEnding(){
 app.innerHTML=`<section class="ily-ad-screen intro-ily-ad ending-ad-screen"><div class="ily-ad-content">
  <img class="ily-ad-logo" src="ily-logo.png" alt="ILY mascot logo">
  <h1 class="ending-brand-title">ILY</h1>
  <p class="ending-ad-title">Your Personal AI Companion</p>
  <p class="ily-ad-description ending-ad-tagline" id="endingAdTagline"></p>
  <button class="primary end-story-button" id="endingAdEnd" onclick="showPostStoryHome()" hidden>End</button>
 </div></section>`;
 const tagline=document.getElementById("endingAdTagline");
 typeInto(tagline,"Always available. Always listening. Always understanding.",35,()=>{
  tagline.classList.add("tagline-red");
  setTimeout(()=>{const button=document.getElementById("endingAdEnd");if(button)button.hidden=false;},2000);
 });
}
function toggleNav(){const el=document.getElementById("mobileNav");el.style.display=el.style.display==="block"?"none":"block"}
function render(){if(state.screen==="landing")renderLanding();else if(state.screen==="postLanding")renderPostStoryLanding();else if(state.screen==="cinema")cinema("intro");else if(state.screen==="secondCinema")cinema("second");else if(state.screen==="dashboard")renderHome();else if(state.screen==="ilyProfile")renderIlyProfile();else if(state.screen==="ending")renderEnding()}
render();
