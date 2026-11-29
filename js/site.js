/* Features dropdown (desktop) and expandable list (mobile menu). */
(function(){
  var dd=document.querySelector('.has-dd');
  if(dd){
    var btn=dd.querySelector('.dd-btn');
    var close=function(){dd.classList.remove('open');btn.setAttribute('aria-expanded','false');};
    btn.addEventListener('click',function(e){
      e.preventDefault();
      var open=!dd.classList.contains('open');
      dd.classList.toggle('open',open);dd.classList.remove('closed');
      btn.setAttribute('aria-expanded',open?'true':'false');
      if(open){var f=dd.querySelector('.dd a');if(f)f.focus();}
    });
    dd.addEventListener('mouseenter',function(){dd.classList.remove('closed');btn.setAttribute('aria-expanded','true');});
    dd.addEventListener('mouseleave',function(){if(!dd.classList.contains('open'))btn.setAttribute('aria-expanded','false');});
    dd.addEventListener('keydown',function(e){
      if(e.key==='Escape'){close();dd.classList.add('closed');btn.focus();}
      var items=[].slice.call(dd.querySelectorAll('.dd a'));var i=items.indexOf(document.activeElement);
      if(e.key==='ArrowDown'){e.preventDefault();(items[i+1]||items[0]).focus();}
      if(e.key==='ArrowUp'){e.preventDefault();(items[i-1]||items[items.length-1]).focus();}
    });
    dd.addEventListener('focusout',function(){setTimeout(function(){if(!dd.contains(document.activeElement)){close();dd.classList.remove('closed');}},0);});
    document.addEventListener('click',function(e){if(!dd.contains(e.target))close();});
  }
  var mx=document.querySelector('.m-exp');
  if(mx){
    var sub=document.getElementById(mx.getAttribute('aria-controls'));
    mx.addEventListener('click',function(){
      var open=mx.getAttribute('aria-expanded')!=='true';
      mx.setAttribute('aria-expanded',open?'true':'false');
      sub.hidden=!open;
    });
  }
})();

/* GA4 helpers, demo form, sticky CTA, click events. */
(function(){
  window.dataLayer = window.dataLayer || [];
  if(typeof window.gtag!=='function'){
    window.gtag=function(){dataLayer.push(arguments);};
  }

  function loadGA(){
    if(document.querySelector('script[src*="gtag/js?id=G-87TYPWRP4N"]')) return;
    var s=document.createElement('script');
    s.src='https://www.googletagmanager.com/gtag/js?id=G-87TYPWRP4N';
    s.async=true;
    document.head.appendChild(s);
  }
  if('requestIdleCallback' in window) requestIdleCallback(loadGA,{timeout:3500});
  else window.addEventListener('load', loadGA);

  function track(name, params){
    var payload=params||{};
    payload.page_path=location.pathname;
    payload.page_title=document.title;
    if(typeof gtag==='function') gtag('event', name, payload);
  }

  var FORMSPREE='https://formspree.io/f/xojkdkve';
  var POPUP_HTML='<div class="overlay" id="trialOverlay">'+
    '<div class="popup" role="dialog" aria-labelledby="demoTitle" aria-modal="true">'+
    '<button type="button" class="popup-close" data-close-demo aria-label="Close">&times;</button>'+
    '<div class="ptag" style="display:inline-block;margin-bottom:1rem;">Free demo</div>'+
    '<p class="popup-title" id="demoTitle">Book a free demo</p>'+
    '<p class="popup-sub">Four short fields. We will be in touch within one working day to set a time.</p>'+
    '<p class="next-steps-label">What happens next</p>'+
    '<ol class="next-steps" aria-label="What happens next">'+
    '<li><span class="ns-n">1</span><span class="ns-t">Send four short fields.</span></li>'+
    '<li><span class="ns-n">2</span><span class="ns-t">We get back to you within one working day.</span></li>'+
    '<li><span class="ns-n">3</span><span class="ns-t">We walk you through OSHE for your kind of work, with no obligation to sign up.</span></li>'+
    '</ol>'+
    '<form id="trialForm" action="https://formspree.io/f/xojkdkve" method="POST">'+
    '<input type="hidden" name="_subject" value="New Free Demo Request">'+
    '<input type="hidden" name="_next" value="https://oshe.co.nz/thank-you.html">'+
    '<div class="form-field"><label for="name">Name</label><input type="text" id="name" name="Name" placeholder="Jane Smith" autocomplete="name" required><span class="field-required">Required</span></div>'+
    '<div class="form-field"><label for="email">Email</label><input type="email" id="email" name="email" placeholder="jane@yourcompany.co.nz" autocomplete="email" required><span class="field-required">Required</span></div>'+
    '<div class="form-field"><label for="phone">Phone</label><input type="tel" id="phone" name="Phone" placeholder="021 000 0000" autocomplete="tel" required><span class="field-required">Required</span></div>'+
    '<div class="form-field"><label for="company">Company</label><input type="text" id="company" name="Company" placeholder="Your company" autocomplete="organization" required><span class="field-required">Required</span></div>'+
    '<button type="submit" class="popup-submit">Send my request</button>'+
    '</form>'+
    '<div class="success-msg" id="successMsg">'+
    '<p class="popup-success">Thanks, we have your request.</p>'+
    '<p>Vanessa or someone from the team will be in touch within one working day to set up a time. You can close this window.</p>'+
    '</div></div></div>';

  function isHarmPage(){
    var c=document.body?document.body.className:'';
    if(/\bt-harm\b|\bt-svc-harm\b/.test(c)) return true;
    var p=location.pathname||'';
    return /harm-services|one-to-one-with-vanessa|prequalification-support|hs-audits-and-reviews|policy-and-procedure-writing|general-hs-support/.test(p);
  }

  function ensurePopup(){
    if(!document.getElementById('trialOverlay')){
      document.body.insertAdjacentHTML('beforeend', POPUP_HTML);
    }
    return document.getElementById('trialOverlay');
  }

  function openTrialPopup(source){
    var overlay=ensurePopup();
    var form=document.getElementById('trialForm');
    var success=document.getElementById('successMsg');
    var isTrial=(source||'').indexOf('sign_up')>=0 || (source||'').indexOf('trial')>=0;
    if(form){form.style.display=''; form.setAttribute('data-source', source||'demo_popup');}
    if(success){success.style.display='none'; success.classList.remove('open');}
    var title=document.getElementById('demoTitle') || (overlay&&overlay.querySelector('.popup-title'));
    var sub=overlay&&overlay.querySelector('.popup-sub');
    var tag=overlay&&overlay.querySelector('.ptag, .popup-tag');
    if(isTrial){
      if(title) title.textContent='Start a free trial';
      if(sub) sub.textContent='Four short fields. We will send you what you need within one working day.';
      if(tag) tag.textContent='Free trial';
    }else{
      if(title) title.textContent='Book a free demo';
      if(sub) sub.textContent='Four short fields. We will be in touch within one working day to set a time.';
      if(tag) tag.textContent='Free demo';
    }
    var btn=form&&form.querySelector('.popup-submit');
    if(btn){btn.textContent='Send my request'; btn.disabled=false;}
    overlay.classList.add('open');
    document.body.classList.add('popup-open');
    document.body.style.overflow='hidden';
    var first=overlay.querySelector('#name, #email, input:not([type=hidden])');
    if(first) setTimeout(function(){first.focus();}, 50);
  }
  function closeTrialPopup(){
    var overlay=document.getElementById('trialOverlay');
    if(overlay) overlay.classList.remove('open');
    document.body.classList.remove('popup-open');
    document.body.style.overflow='';
  }
  window.openTrialPopup=openTrialPopup;
  window.closeTrialPopup=closeTrialPopup;

  function bindForm(){
    var form=document.getElementById('trialForm');
    if(!form || form.getAttribute('data-bound')==='1') return;
    form.setAttribute('data-bound','1');
    if(form.getAttribute('action')!==FORMSPREE){
      form.setAttribute('action', FORMSPREE);
    }
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var btn=form.querySelector('.popup-submit');
      if(btn){btn.textContent='Sending...'; btn.disabled=true;}
      var source=form.getAttribute('data-source')||'demo_form';
      fetch(form.action, {
        method:'POST',
        body:new FormData(form),
        headers:{'Accept':'application/json'}
      }).then(function(res){
        if(res.ok){
          form.style.display='none';
          var success=document.getElementById('successMsg');
          if(success){success.style.display='block'; success.classList.add('open');}
          track('generate_lead',{form_id:'trialForm', form_name:source, lead_type: source.indexOf('trial')>=0?'sign_up':'book_demo'});
        }else{
          if(btn){btn.textContent='Something went wrong. Try again.'; btn.disabled=false;}
        }
      }).catch(function(){
        if(btn){btn.textContent='Something went wrong. Try again.'; btn.disabled=false;}
      });
    });
  }

  function injectSticky(){
    if(document.getElementById('stickyCta')) return;
    if(/thank-you/.test(location.pathname)) return;
    var harm=isHarmPage();
    var bar=document.createElement('div');
    bar.className='sticky-cta';
    bar.id='stickyCta';
    if(harm){
      bar.innerHTML='<a href="https://calendly.com/oshenz" target="_blank" rel="noopener" class="btn btn-harm js-book-harm" data-cta="book_harm" data-cta-place="sticky">Book a 1:1 with Vanessa</a>';
    }else{
      bar.innerHTML='<a href="#" class="btn btn-teal js-open-demo" data-cta="book_demo" data-cta-place="sticky">Book a free demo</a>';
    }
    document.body.appendChild(bar);
    function updateSticky(){
      var show=window.scrollY > 80;
      var heroCta=document.querySelector('.hero-actions .btn.js-open-demo, .hero-acts .btn-harm, .hero-acts .btn-teal, .page .primary-card .js-open-demo, .cta-box .btn.js-open-demo');
      if(heroCta && !bar.contains(heroCta)){
        var r=heroCta.getBoundingClientRect();
        // Hide only while the first-screen button is fully on screen. Show as soon as it starts to leave.
        if(r.top >= 40 && r.bottom <= window.innerHeight - 40) show=false;
      }
      bar.classList.toggle('is-visible', show);
      document.body.classList.toggle('has-sticky-cta', show);
    }
    window.addEventListener('scroll', updateSticky, {passive:true});
    window.addEventListener('resize', updateSticky);
    updateSticky();
  }

  function classifyCta(el){
    if(!el) return null;
    var href=(el.getAttribute('href')||'');
    var text=(el.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
    var cta=el.getAttribute('data-cta');
    if(cta) return cta;
    if(el.classList.contains('js-open-demo')||el.id==='trialBannerLink'||el.id==='ctaTrialBtn') return 'book_demo';
    if(el.classList.contains('js-book-harm')||/calendly\.com\/oshenz/.test(href) || /1:1|book with vanessa|talk to vanessa/.test(text)) return 'book_harm';
    if(el.classList.contains('trial-btn')||/start a free trial|start free trial/.test(text)) return 'sign_up';
    if(/book a free demo|book free demo|book a demo|request my free demo|send my request/.test(text)) return 'book_demo';
    return null;
  }

  document.addEventListener('click', function(e){
    var el=e.target.closest && e.target.closest('a,button');
    if(!el) return;
    if(el.hasAttribute('data-close-demo')||el.classList.contains('popup-close')){
      e.preventDefault();
      closeTrialPopup();
      return;
    }
    var overlay=document.getElementById('trialOverlay');
    if(overlay && e.target===overlay){ closeTrialPopup(); return; }

    var isDemo=el.classList.contains('js-open-demo')||el.id==='trialBannerLink'||el.id==='ctaTrialBtn';
    var isTrial=el.classList.contains('trial-btn')||/start a free trial|start free trial/i.test(el.textContent||'');
    var href=el.getAttribute('href')||'';
    var eventName=classifyCta(el);
    var place=el.getAttribute('data-cta-place')|| (el.closest('.hero,.page-hero,.hero-actions,.acts,.hero-acts,.cta-box,.sticky-cta')?'hero_or_cta_block':'page');
    var opensForm=isDemo || (isTrial && (href==='' || href==='#'));
    if(opensForm){
      e.preventDefault();
      var ev=eventName || (isTrial ? 'sign_up' : 'book_demo');
      track(ev, {cta_place:place, cta_text:(el.textContent||'').replace(/\s+/g,' ').trim()});
      openTrialPopup((ev==='sign_up' || isTrial) ? 'sign_up_form' : 'demo_form');
      bindForm();
      return;
    }
    if(eventName){
      track(eventName, {cta_place:place, cta_text:(el.textContent||'').replace(/\s+/g,' ').trim(), cta_href:el.getAttribute('href')||''});
    }
  });

  document.addEventListener('keydown', function(e){
    if(e.key==='Escape') closeTrialPopup();
  });

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded', function(){ ensurePopup(); bindForm(); injectSticky(); });
  }else{
    ensurePopup(); bindForm(); injectSticky();
  }
})();
