document.addEventListener('DOMContentLoaded',()=>{
// year
document.getElementById('year').textContent = new Date().getFullYear();

// mobile nav
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click',()=>{
const isVisible = nav.style.display === 'flex';
nav.style.display = isVisible ? 'none' : 'flex';
});

// Buy Now opens contact section
document.getElementById('buyNow').addEventListener('click',(e)=>{
e.preventDefault();
document.getElementById('contact').scrollIntoView({behavior:'smooth'});
});

// Add to cart (simulated)
document.querySelectorAll('.add-cart').forEach(btn=>{
btn.addEventListener('click',(e)=>{
const plan = e.currentTarget.dataset.plan;
alert(plan + ' plan selected. Hum aapse jald contact karenge for booking.');
});
});

// contact form
const form = document.getElementById('contactForm');
form.addEventListener('submit',(e)=>{
e.preventDefault();
const data = new FormData(form);
const name = data.get('name');
const phone = data.get('phone');
if(!/^\d{10}$/.test(phone)){
alert('Please enter valid 10 digit phone number.');
return;
}
// Simulate sending
alert('Thank you, ' + name + '. Hum aapse jaldi contact karenge.');
form.reset();
});
});
