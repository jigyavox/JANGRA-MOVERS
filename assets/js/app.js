const services=[
['home-shifting','⌂','Home Shifting','Thoughtful planning for household moves, furniture, appliances and personal belongings.'],
['office-shifting','▦','Office Relocation','Relocation enquiries for office furniture, equipment, documents and workplace assets.'],
['car-transport','◇','Car Transportation','Discuss vehicle transportation requirements, pickup points and destination routes.'],
['bike-transport','◈','Bike Transportation','Enquire about moving motorcycles and two-wheelers with suitable arrangements.'],
['packing','▤','Packing & Unpacking','Packing support enquiries to help organise belongings before and after a move.'],
['loading','⇧','Loading & Unloading','Handling and loading enquiries for household and commercial goods.'],
['local-shifting','⌖','Local Shifting','Discuss local relocation requirements around your preferred area.'],
['goods-transport','⇢','Goods Transportation','Transportation enquiries for household and commercial goods.'],
['unpacking','✧','Unpacking & Setup','Ask about unpacking support and organising items at your new location.']
];

const $=(s,root=document)=>root.querySelector(s);

const serviceCards=()=>services.map(([id,icon,name,desc])=>`<article class="service-card reveal"><div class="service-icon">${icon}</div><h3>${name}</h3><p>${desc}</p><a class="text-link" href="${id}.html">EXPLORE SERVICE <span>↗</span></a></article>`).join('');

const pageHero=(title,desc)=>`<section class="page-hero"><div class="wrap"><div class="crumb"><a href="index.html">HOME</a> / ${title.toUpperCase()}</div><h1>${title}</h1><p>${desc}</p></div></section>`;

const enquiryForm=()=>`<section class="section"><div class="wrap"><div class="section-head reveal"><div class="eyebrow">START A CONVERSATION</div><h2>Let's plan your <em>next move.</em></h2><p>Share your moving details. The form will prepare a WhatsApp enquiry for you to review and send.</p></div><div class="form-panel reveal" style="max-width:850px;margin:auto"><h2>Moving Enquiry</h2><form id="quoteForm" class="form-grid"><div class="field"><label>FULL NAME *</label><input name="name" required placeholder="Your name"></div><div class="field"><label>PHONE NUMBER *</label><input name="phone" required type="tel" pattern="[0-9 +()-]{8,16}" placeholder="Your phone number"></div><div class="field"><label>PICKUP LOCATION *</label><input name="from" required placeholder="Moving from"></div><div class="field"><label>DESTINATION *</label><input name="to" required placeholder="Moving to"></div><div class="field"><label>SERVICE</label><select name="service">${services.map(s=>`<option>${s[2]}</option>`).join('')}</select></div><div class="field"><label>PREFERRED DATE</label><input name="date" type="date"></div><div class="field full"><label>MORE DETAILS</label><textarea name="details" placeholder="Tell us about your requirements..."></textarea></div><div class="field full"><button class="btn" type="submit">PREPARE WHATSAPP ENQUIRY ↗</button></div></form></div></div></section>`;

function home(){return `<section class="hero"><div class="hero-ring"><i class="ring-core"></i><i class="ring-orbit"></i></div><div class="wrap"><div class="hero-content"><div class="eyebrow">MOVING • TRANSPORT • CARE</div><h1>Move with<br><span>quiet confidence.</span></h1><p class="hero-copy">A considered approach to every relocation. Explore packing, moving and transportation services with Jangra Movers, based in Hisar, Haryana.</p><div class="hero-buttons"><a class="btn" href="quote.html">REQUEST A QUOTE ↗</a><a class="btn btn-ghost" href="services.html">EXPLORE SERVICES</a></div><div class="hero-foot"><i class="pulse-dot"></i> HISAR, HARYANA · INDIA</div></div></div></section>
<section class="section"><div class="wrap"><div class="section-head reveal"><div class="eyebrow">WHAT WE DO</div><h2>One destination.<br><em>Many ways to move.</em></h2><p>Explore our service categories and contact our team to confirm availability for your route and requirements.</p></div><div class="service-grid">${serviceCards()}</div></div></section>
<section class="section section-alt"><div class="wrap split"><div class="image-panel reveal-left"><div class="image-caption"><strong>JM.</strong><small>JANGRA MOVERS · HISAR</small></div></div><div class="reveal-right"><div class="eyebrow">THE JANGRA APPROACH</div><h2>Moving is a detail.<br><em>Care is the difference.</em></h2><p>Every move comes with its own priorities. We aim to make the enquiry and planning process easier through clear communication and organised arrangements.</p><ul class="checks"><li>Multiple moving service options</li><li>Direct contact with our team</li><li>Personalised quotation enquiries</li><li>Based in Hisar, Haryana</li></ul><a class="btn btn-ghost" href="about.html">DISCOVER OUR APPROACH ↗</a></div></div></section>
<section class="section"><div class="wrap"><div class="section-head reveal"><div class="eyebrow">A CLEAR PROCESS</div><h2>Four steps to a <em>fresh start.</em></h2><p>Begin with a conversation. Share the details and discuss the right arrangement with our team.</p></div><div class="process-grid">${[['01','Connect','Reach out with your moving requirements.'],['02','Share details','Tell us your pickup, destination and service needs.'],['03','Discuss a quote','Confirm availability and pricing with our team.'],['04','Plan ahead','Agree on the arrangements for your move.']].map(x=>`<article class="process-card reveal"><b>${x[0]}</b><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join('')}</div></div></section>
<section class="section section-alt"><div class="wrap"><div class="cta reveal"><div><h2>Your next chapter starts somewhere.</h2><p>Tell us where you're moving and what you need.</p></div><a class="btn" href="quote.html">LET'S TALK ↗</a></div></div></section>`}

function about(){return `${pageHero('About Jangra Movers','A moving and transportation enquiry brand based in Hisar, Haryana.')}<section class="section"><div class="wrap split"><div class="image-panel reveal-left"></div><div class="reveal-right"><div class="eyebrow">OUR APPROACH</div><h2>Every move deserves <em>attention.</em></h2><p>Jangra Movers helps customers explore moving, packing and transportation services from Hisar, Haryana.</p><p>Whether you are planning a household relocation, office move or vehicle transportation, contact our team to discuss your requirements and service availability.</p><a class="btn" href="contact.html">CONNECT WITH US ↗</a></div></div></section>`}

function contact(){return `${pageHero('Contact Us','Have a moving requirement? Contact Jangra Movers in Hisar, Haryana.')}<section class="section"><div class="wrap contact-grid"><div class="contact-panel reveal-left"><div class="eyebrow">LET'S CONNECT</div><h2>Talk to our team.</h2><div class="contact-row"><small>PHONE NUMBER 01</small><a href="tel:9845927984">9845927984 ↗</a></div><div class="contact-row"><small>PHONE NUMBER 02</small><a href="tel:7090497105">7090497105 ↗</a></div><div class="contact-row"><small>WHATSAPP</small><a href="https://wa.me/919845927984" target="_blank" rel="noopener">Start a conversation ↗</a></div><div class="contact-row"><small>LOCATION</small><strong>Hisar, Haryana, India</strong></div></div><div class="form-panel reveal-right"><h2>How can we help?</h2><p class="muted">Share your relocation requirements and request a quotation.</p><a class="btn" href="quote.html">OPEN ENQUIRY FORM ↗</a></div></div></section>`}

function faq(){let items=[['How can I contact Jangra Movers?','Call 9845927984 or 7090497105, or start a WhatsApp conversation.'],['Where is Jangra Movers based?','Jangra Movers is based in Hisar, Haryana, India.'],['How do I request a quotation?','Complete the enquiry form and send the prepared details through WhatsApp.'],['Can I enquire about home shifting?','Yes. Select Home Shifting in the enquiry form and share your moving details.'],['Can I ask about car or bike transportation?','Yes. Select the relevant service and provide your route details.'],['How is the moving cost calculated?','Pricing depends on requirements, route, goods and other factors. Contact the team for a quotation.']];return `${pageHero('Frequently Asked Questions','Helpful information about contacting Jangra Movers and requesting moving services.')}<section class="section"><div class="wrap"><div class="faq-list">${items.map(x=>`<article class="faq"><button type="button">${x[0]} <span>＋</span></button><div class="faq-answer"><div><p>${x[1]}</p></div></div></article>`).join('')}</div></div></section>`}

const [id,icon,name,desc]=services.find(s=>s[0]===document.body.dataset.service)||[];

function servicePage(){return `${pageHero(name,desc)}<section class="section"><div class="wrap detail"><div class="service-icon">${icon}</div><h2>${name} with Jangra Movers</h2><p>${desc} Share your pickup location, destination, preferred date and other details with our team so that availability and suitable arrangements can be discussed.</p><h2>Let's discuss your requirements.</h2><p>Every move is different. Contact us for route-specific information and a quotation based on your needs.</p><a class="btn" href="quote.html">REQUEST A QUOTE ↗</a> <a class="btn btn-ghost" href="contact.html">CONTACT US</a></div></section>`}

const type=document.body.dataset.page||'home';
let content=type==='home'?home():type==='about'?about():type==='services'?`${pageHero('Our Services','Explore moving and transportation services.')}<section class="section"><div class="wrap"><div class="service-grid">${serviceCards()}</div></div></section>`:type==='contact'?contact():type==='faq'?faq():type==='quote'?enquiryForm():type==='service'?servicePage():home();

$('#app').innerHTML=content;

document.title=({home:'Jangra Movers | Platinum Moving Experience',about:'About | Jangra Movers',services:'Services | Jangra Movers',contact:'Contact | Jangra Movers',faq:'FAQs | Jangra Movers',quote:'Request a Quote | Jangra Movers'})[type]||(name+' | Jangra Movers');

const navPage=type==='service'?'services':type;
document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===navPage)a.classList.add('active')});

$('#menuToggle').addEventListener('click',()=>$('#navLinks').classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click',()=>$('#navLinks').classList.remove('open')));

document.querySelectorAll('.faq button').forEach(b=>b.addEventListener('click',()=>{const f=b.closest('.faq');f.classList.toggle('open');b.querySelector('span').textContent=f.classList.contains('open')?'−':'＋'}));

const form=$('#quoteForm');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=['Hello Jangra Movers, I need a moving quotation.','Name: '+d.get('name'),'Phone: '+d.get('phone'),'From: '+d.get('from'),'To: '+d.get('to'),'Service: '+d.get('service'),'Date: '+(d.get('date')||'Not specified'),'Details: '+(d.get('details')||'Not specified')].join('\n');window.open('https://wa.me/919845927984?text='+encodeURIComponent(msg),'_blank','noopener')});

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>observer.observe(el));

window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;$('#progress').style.width=(max>0?scrollY/max*100:0)+'%';$('.header').classList.toggle('scrolled',scrollY>25)},{passive:true});

if(matchMedia('(pointer:fine)').matches){const dot=$('.cursor'),ring=$('.cursor-ring');let x=0,y=0,rx=0,ry=0;window.addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;dot.style.left=x+'px';dot.style.top=y+'px'});(function follow(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(follow)})()}

const canvas=$('#particles'),ctx=canvas.getContext('2d');let w,h,points=[];
function resize(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);points=Array.from({length:Math.min(65,Math.floor(w/18))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.4+.3}))}
resize();window.addEventListener('resize',resize);
function animate(){ctx.clearRect(0,0,w,h);points.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.fillStyle='#c7e3f055';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();for(let j=i+1;j<points.length;j++){let q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<105){ctx.strokeStyle=`rgba(190,220,238,${.045*(1-d/105)})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}});if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(animate)}
animate();

if(matchMedia('(pointer:fine)').matches)document.querySelectorAll('.service-card').forEach(c=>{c.addEventListener('mousemove',e=>{let r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(850px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-4px)`});c.addEventListener('mouseleave',()=>c.style.transform='')});

window.addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('done'),500));
setTimeout(()=>$('#loader').classList.add('done'),3000);
