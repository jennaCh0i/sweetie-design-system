/* Sweetie final prototype · one component per week.
   setup runs inside the prototype (app/index.html?embed, 1210 × 834).
   The crop is the box around every element matching focus, grown by pad (default 16),
   or, with w / h, a fixed box centred on focus. dx / dy nudge it. */
window.sweetieRegion=function(doc,c){
  const els=[...doc.querySelectorAll(c.focus)].filter(e=>e.getClientRects().length);
  let L=1e9,T=1e9,R=-1e9,B=-1e9;
  els.forEach(e=>{const b=e.getBoundingClientRect();L=Math.min(L,b.left);T=Math.min(T,b.top);R=Math.max(R,b.right);B=Math.max(B,b.bottom);});
  if(!els.length){L=0;T=0;R=1210;B=834;}
  let w,h,x,y;
  if(c.w){w=c.w;h=c.h;x=(L+R)/2-w/2;y=(T+B)/2-h/2;}
  else{const p=c.pad??16;x=L-p;y=T-p;w=R-L+2*p;h=B-T+2*p;}
  x+=c.dx||0;y+=c.dy||0;
  w=Math.min(w,1210);h=Math.min(h,834);
  x=Math.min(Math.max(x,0),1210-w);y=Math.min(Math.max(y,0),834-h);
  return {x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(h)};
};
window.SWEETIE_COMPONENTS = [
 {week:1, label:'Loaders', title:'Pool loader', tone:'Serene',
  desc:'Finding your bowl. One shape breathes from a small circle into the rounded Sweetie hexagon, twice, then rests on “Bowl ready”.',
  interaction:'Watch', where:'Start → Next',
  setup:"runPool($('#s-start'))", wait:1400, focus:'#s-start .pool', w:420, h:420, replay:true},
 {week:2, label:'Badges & tooltips', title:'Store tooltip', tone:'Serene',
  desc:'The location pill tells you how far the store is and when it closes. Tooltips rise slowly and fade, never pop.',
  interaction:'Hover', where:'Nav · every screen',
  setup:"go('orders');$('#s-orders').style.visibility='hidden';$('#loc-host').classList.add('show')", wait:1400, focus:'#loc-host, #loc-tip', pad:22},
 {week:3, label:'Selectors', title:'Notification switches', tone:'Serene',
  desc:'Switches in the profile sheet. The Sweetie gradient fades into the track and the knob glides across, slow and calm.',
  interaction:'Tap', where:'Profile sheet',
  setup:"openProfile()", wait:1200, focus:'#sheet-in .scard:nth-of-type(3)', pad:14},
 {week:4, label:'Sliders', title:'Ingredient sliders', tone:'Serene',
  desc:'Every ingredient bar is a slider. Slide across it and it names your portion: None, Less, Good, More, A lot. None takes it out of the bowl. The fill sticks to your finger and glides onto the nearest portion when you let go.',
  interaction:'Drag', where:'Bowl builder',
  setup:"buildBowl('Refreshing');go('builder')", wait:1600, focus:'#builder-r section.grp:nth-of-type(2)', pad:14},
 {week:5, label:'Lists', title:'What’s in this bowl', tone:'Serene',
  desc:'One list row structure for every sheet: a leading dot, the ingredient, and its portion on the right. Rows expand and navigate.',
  interaction:'Tap · Scroll', where:'Order history → order details',
  setup:"go('orders');openOrder(ORDERS[0]);setTimeout(()=>{const c=[...document.querySelectorAll('#sheet-in .scard')].find(e=>e.querySelectorAll('.li').length>4);c&&c.scrollIntoView({block:'start'})},700)", wait:2000, focus:'#sheet-in .scard:has(.li ~ .li ~ .li ~ .li)', pad:14},
 {week:6, label:'Menus', title:'Account menu', tone:'Serene',
  desc:'Sections, badges, shortcuts and submenus behind the profile icon. Rows warm to sage on hover and sink into green when pressed.',
  interaction:'Tap · Hover', where:'Profile icon',
  setup:"openAccount()", wait:1000, focus:'.menu.open', pad:18},
 {week:7, label:'Toolbars', title:'Canvas filter toolbar', tone:'Serene',
  desc:'A sage pill that floats over the ingredients. Each filter frames its ingredients on the canvas; Highlights brings back your bowl.',
  interaction:'Tap', where:'Chat with ingredients',
  setup:"go('chat')", wait:2600, focus:'#cv-filter', w:620, h:300, dy:-110},
 {week:8, label:'Buttons', title:'Kiosk checkout buttons', tone:'Serene',
  desc:'Three levels of emphasis, every one a full pill with a 44 pt tap area. For here · To go is a single-choice group; To go turns on utensils.',
  interaction:'Tap · Press', where:'Bag · in-store kiosk',
  setup:"seedBag();go('bag')", wait:1800, focus:'#co .k-sec:first-of-type', pad:16},
 {week:9, label:'Navigation', title:'Nav bar & back', tone:'Serene',
  desc:'A soft glossy cream bar with back, store, bag and account. It hides on Start and drops in at the builder. Back walks your own path.',
  interaction:'Tap', where:'Every screen',
  setup:"buildBowl('Refreshing');go('builder')", wait:1400, focus:'header.nav', pad:0, wide:true},
 {week:10, label:'Text input', title:'What are you craving?', tone:'Serene',
  desc:'One word starts the order. A big glass bowl breathes in and out while the question types itself in, then swaps to an example. Swipe left or right to change the word in the middle, or type your own, then tap the bowl. Leave it alone and the question comes back.',
  interaction:'Swipe', where:'Start',
  setup:"", wait:1300, focus:'#s-start .glass, #kw-prev, #kw-next', pad:14},
 {week:'Final', label:'One word, six bowls', title:'Bowl ring', tone:'Serene',
  desc:'After pre-final feedback, Start and Discover became one place. Pick a word and six bowls open around it.',
  interaction:'Tap', where:'Start → tap the bowl',
  setup:"pickWord('Balanced');startNext()", wait:3200, focus:'#s-start', pad:0},
];
