const items=[
['Classic Black Abaya','casual','Everyday essential in a graceful, relaxed silhouette.','#171717'],
['Beige Elegance','casual','Soft neutral tone for effortless styling.','#b9a58b'],
['Minimalist Brown','casual','A warm, understated wardrobe staple.','#594235'],
['Elegant Navy','casual','A polished classic for day-to-evening wear.','#172b4a'],
['Olive Grace','casual','A calm earthy shade with modern appeal.','#596044'],
['Soft Pink Abaya','casual','A gentle pastel for a refined everyday look.','#b98791'],
['Modern Grey','casual','Contemporary minimalism in a versatile shade.','#696765'],
['Contrast Abaya','casual','Ivory and black detailing with clean lines.','#d6c9b6'],
['Velvet Evening','party','Rich texture for celebrations and special nights.','#4a1528'],
['Gold Embroidery','party','Elegant gold-inspired detailing for occasions.','#171717'],
['Emerald Luxe','party','A jewel-tone statement with a graceful finish.','#16483e'],
['Champagne Occasion','party','Soft champagne elegance for formal gatherings.','#b7a18a'],
['Pearl Embellished','party','Subtle sparkle and delicate occasion details.','#282624'],
['Satin Night','party','A fluid, luminous look for evening events.','#182a49'],
['Burgundy Festive','party','A deep festive shade with refined presence.','#55223a'],
['Statement Black','party','Classic black elevated with gold accents.','#171717'],
['Sage Celebration','party','Muted sage for modern occasion dressing.','#89917b'],
['Bridal-inspired','party','A graceful light-toned look for special moments.','#d9c8b1']
];
const grid=document.querySelector('#products');
function render(filter='all'){grid.innerHTML='';items.filter(x=>filter==='all'||x[1]===filter).forEach((x,i)=>{const card=document.createElement('article');card.className='product';const categoryIndex=items.filter(y=>y[1]===x[1]).indexOf(x)+1;const imagePath=`images/products/${x[1]}-${String(categoryIndex).padStart(2,'0')}.jpg`;card.innerHTML=`<div class="product-art"><img src="${imagePath}" alt="${x[0]}" loading="lazy"></div><div class="product-info"><small>${x[1]==='casual'?'Casual & everyday':'Party & occasion'}</small><h3>${x[0]}</h3><p>${x[2]}</p><button type="button" data-name="${x[0]}">Ask about this style ↗</button></div>`;grid.append(card);});}
render();
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');render(b.dataset.filter)}));
grid.addEventListener('click',e=>{const b=e.target.closest('button[data-name]');if(b){document.querySelector('#interest').value=b.dataset.name.includes('')?'General inquiry':'General inquiry';document.querySelector('#message').value=`I would like to know more about the ${b.dataset.name} design.`;document.querySelector('#contact').scrollIntoView({behavior:'smooth'});}});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#contact-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);const subject=encodeURIComponent('Abaya inquiry from '+f.get('name'));const body=encodeURIComponent(`Name: ${f.get('name')}\nEmail: ${f.get('email')}\nInterest: ${f.get('interest')}\n\n${f.get('message')}`);document.querySelector('#form-note').textContent='Your email app should open with the inquiry prepared. Add the boutique email address in the mail link to enable direct addressing.';window.location.href=`mailto:?subject=${subject}&body=${body}`;});
