const C=(q,o,why)=>({t:'c',q,o,why}), O=(q,o,why)=>({t:'o',q,o,why}), E=(q,tabs,a,hint,why)=>({t:'e',q,tabs,a,hint,why});
const G={
'sleigh-run':[
 {t:'l',q:'Load the sleigh to exactly 42 units. An average castle is 10, a toddler castle 7 and a huge water slide 15.',o:[['Princess castle',10],['Pirate castle',10],['Jungle castle',10],['Toddler snowman',7],['Toddler reindeer',7],['Giant ice slide',15]],n:42,why:'Units are relative to each other and help estimate what fits in each vehicle.'},
 O('Elf Jingle is new to Route Planner. Tap the steps in order.',['Enter the base location','Set up a vehicle','Assign a driver to it','Assign jobs','Save the page and lock it'],'Check the country settings before entering the base location.'),
 C('A village hall booking has a fixed start time.',['Mark it as time critical','Tell the hirer to turn it down','Leave it out of the route'],'Time critical lets awkward bookings fit between the flexible ones.'),
 C('The driver wants a mince pie break on the route.',['Add a custom job','Make a fake booking','Ask them to skip it'],'Custom jobs cover breaks, spare castles and more.'),
 C('“My way works!” says the Grinch.',['“You don’t have to change, but this model can double your deliveries.”','“Route Planner won’t work unless you do it our way.”','“OK, never mind then.”'],'Show the benefit without forcing it.'),
 C('“All my bookings will be at once. I can’t be in five places!”',['“You have all morning to deliver and all evening to collect.”','“Buy four more vans.”','“Only take one booking a day.”'],'The planner starts from the last job of the day and works backwards.'),
 C('Which setup is ideal for Route Planner?',['Five hour maximum hire with by/from times','Exact delivery times','One hour slots all day'],'Flexible times make routes much easier to plan.')],
'cocoa-hot-tubs':[
 C('“I collect on Monday or Thursday morning, clean, and send the tub out again that evening.” Which setup?',['Improved hot tubs','Original hot tubs','Ordinary one day hire'],'Improved suits same day collection and delivery.'),
 O('Switch on Original hot tubs for Mrs Claus. Tap the steps in order.',['Set maximum hire days to 8','Tick Per Product Per Day Prices','Set ThursToMonHotTubs to 1 in Web.Config and save','Test the second stage of the booking form','Ask the customer to set product prices'],'Never duplicate a key in Web.Config.'),
 C('Improved hot tubs needs which extra key?',['ImprovedHotTubs','BetterHotTubs','ThursToMonHotTubs, added a second time'],'It goes just underneath ThursToMonHotTubs.'),
 C('Monday bookings of 4 or 8 days, Thursday bookings of 5 or 8. Which HotTubs_AllowedDays is right?',['{1:[4,8],4:[5,8]}','{2:[4,8],5:[5,8]}','{1[4,8],4[5,8]}','{1:[4,7],4:[5,7]}'],'Sunday is 0, and every day number needs a colon.'),
 C('A 5 day booking starts on Thursday. When is collection?',['Monday','Tuesday','Sunday'],'Delivery and collection days both count.'),
 C('How many days is Monday to the following Monday?',['8','7','6'],'Both Mondays count.'),
 C('You changed HotTubs_AllowedDays. What next?',['Click out to save, clear the cache, test the booking form','Close the tab and hope','Restart your computer'],'If it errors, check that maximum hire days covers the largest number.')],
'elf-detective':[
 C('Ring ring! What do you ask for first?',['The business name','Their password','Their card number'],'Then open the account, take their name and check they match.'),
 E('“My customer can’t book a castle and a slot together. It says reduce the quantity!”',{'Products':'Both items are Bookable and in stock.','Time Slots':'The castle is in the Party slot. The slide is in no slot.','Delivery Areas':'All towns are listed.','Emails':'Test email is green.'},'Time Slots','Which page controls what can be booked together?','Every product booked together must be in the same timeslot.'),
 E('“I need to swap a picture on my homepage.” This is an older template.',{'Products':'Product photos look as expected.','Galleries':'Featured 01 to Featured 04, each with an image and link.','Categories':'No featured tick boxes here.','Email Templates':'Nothing about the homepage.'},'Galleries','Older sites often use featured galleries.','Newer sites may use featured categories instead.'),
 E('“Bookings come in but no emails go out. My inbox itself works.”',{'Email Templates':'Templates look fine.','Settings > Emails':'Custom provider. Test email is red: wrong password.','Text Messages':'BulkSMS is connected.','Driver Management':'One active driver.'},'Settings > Emails','Where can you send a test email?','Confirm the password first, then SMTP settings, then consider Fastmail.'),
 E('“My driver can’t sign in to the app with my website login.”',{'Users':'The owner’s website login works.','Driver Management':'No driver has been added.','Route Planner':'No vehicles yet.','Payments':'Up to date.'},'Driver Management','Drivers have their own login.','Add a driver, who is then emailed a temporary password.'),
 C('You’ve found a problem you need to pass on. What do you tell the caller?',['“I’ve sent this to the team who can help. We’ll be in touch when we have a solution.”','“Someone will call you back in ten minutes.”','“Not my department.”'],'No promised call backs. Log notes and add the ticket number.')]};

const box=document.getElementById('game'), steps=G[document.body.dataset.game];
let i=0, score=0, canes=3, miss;
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const add=(tag,text,parent=box,cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;parent.append(e);return e};
const btn=(text,fn,parent,cls)=>{const b=add('button',text,parent,cls);b.onclick=()=>fn(b);return b};
function done(why){
 if(!miss)score++;
 box.querySelectorAll('button').forEach(b=>b.disabled=true);
 add('p',(miss?'Got there! ':'Ho ho, spot on! ')+why,box,'note');
 btn(i<steps.length-1?'Next':'See my score',()=>{i++;show()}).focus();
}
function show(){
 box.textContent='';miss=false;
 const s=steps[i];
 if(!s){add('h2',`🎄 ${score} out of ${steps.length}`);if(document.body.dataset.game==='elf-detective')add('p','Candy canes left: '+'🍬'.repeat(canes));btn('Play again',()=>{i=score=0;canes=3;show()});return}
 add('small',`Stop ${i+1} of ${steps.length} ${'🎁'.repeat(score)}`);add('p',s.q);
 const msg=add('p','',box);
 const wrong=(b,t)=>{miss=true;if(b)b.classList.add('no');msg.textContent=t||'Bah humbug, try again.';box.append(msg)};
 if(s.t==='c')mix(s.o).forEach(x=>btn(x,b=>{if(x===s.o[0]){b.classList.add('yes');done(s.why)}else wrong(b)}));
 if(s.t==='o'){let n=0;mix(s.o).forEach(x=>btn(x,b=>{if(x!==s.o[n])return wrong(null,'Not that one yet.');b.textContent=`${++n}. ${x}`;b.className='yes';b.disabled=true;msg.textContent='';if(n===s.o.length)done(s.why)}))}
 if(s.t==='l'){let sum=0;const total=add('p','Loaded: 0 units');
  s.o.forEach(([name,u])=>btn(`${name} (${u})`,b=>{sum+=b.classList.toggle('on')?u:-u;total.textContent=`Loaded: ${sum} units`}));
  btn('Set off',()=>sum===s.n?done(s.why):wrong(null,sum>s.n?'Too heavy for the reindeer!':'There’s still room in the sleigh.'))}
 if(s.t==='e'){const bar=add('div','',box,'tabs'),view=add('p','Open a page to investigate.',box,'note');let open;
  Object.keys(s.tabs).forEach(k=>btn(k,b=>{open=k;view.textContent=s.tabs[k];bar.querySelectorAll('button').forEach(x=>x.className=x===b?'on':'')},bar));
  btn('The problem is on this page',()=>open===s.a?done(s.why):wrong(null,open?'Keep digging.':'Open a page first.'));
  btn(`Ask a colleague (${canes} 🍬 left)`,b=>{if(!canes)return;canes--;b.disabled=true;wrong(null,'Hint: '+s.hint)})}
}
show();
