
document.addEventListener('DOMContentLoaded',()=>{
  const year=document.querySelectorAll('[data-year]');
  year.forEach(el=>el.textContent=new Date().getFullYear());
  const form=document.querySelector('#contactForm');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const name=form.querySelector('[name="name"]').value.trim();
      alert(`Thank you${name ? ', '+name : ''}! Your message has been prepared. This demo website does not send or store submissions.`);
      form.reset();
    });
  }
});
