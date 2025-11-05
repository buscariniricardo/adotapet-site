// scripts.js - masks and small helpers
document.addEventListener('DOMContentLoaded', function(){
  const onlyDigits = s => s.replace(/\D/g,'');
  // Mask function
  function applyMask(el, fn){ el.addEventListener('input', function(){ this.value = fn(this.value); }); }

  // CPF
  document.querySelectorAll('input[data-mask="cpf"]').forEach(inp=>{
    applyMask(inp, v=>{
      v = onlyDigits(v).slice(0,11);
      v = v.replace(/(\d{3})(\d)/,'$1.$2');
      v = v.replace(/(\d{3})(\d)/,'$1.$2');
      v = v.replace(/(\d{3})(\d{1,2})$/,'$1-$2');
      return v;
    })
  });

  // Phone
  document.querySelectorAll('input[data-mask="phone"]').forEach(inp=>{
    applyMask(inp, v=>{
      v = onlyDigits(v).slice(0,11);
      v = v.replace(/^(\d{2})(\d)/,'($1) $2');
      v = v.replace(/(\d{5})(\d)/,'$1-$2');
      return v;
    })
  });

  // CEP
  document.querySelectorAll('input[data-mask="cep"]').forEach(inp=>{
    applyMask(inp, v=>{
      v = onlyDigits(v).slice(0,8);
      v = v.replace(/(\d{5})(\d)/,'$1-$2');
      return v;
    })
  });

  // Form submission - optional Formspree support: if form[data-formspree] attribute exists, form will POST to provided action.
  document.querySelectorAll('form').forEach(form=>{
    form.addEventListener('submit', function(e){
      if(!this.checkValidity()){
        e.preventDefault();
        this.reportValidity();
        return;
      }
      // If action is '#' or empty, prevent reload and show a simple thank you message
      if(!this.action || this.action.endsWith('#')){
        e.preventDefault();
        const btn = this.querySelector('button[type="submit"]');
        if(btn) btn.disabled = true;
        const msg = document.createElement('div');
        msg.style.marginTop = '12px';
        msg.style.padding = '12px';
        msg.style.borderRadius = '10px';
        msg.style.background = 'linear-gradient(90deg, rgba(45,143,90,0.08), rgba(247,178,103,0.06))';
        msg.innerHTML = '<strong>Obrigado!</strong> Seu cadastro foi recebido (simulação). Em produção, configure um endpoint.';
        this.appendChild(msg);
      }
    })
  })
});