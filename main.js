/* ═══════════════════════════════════════════
   HEADER — scroll state
═══════════════════════════════════════════ */
const hdr = document.getElementById('hdr');
const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > 48);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ═══════════════════════════════════════════
   HAMBURGER MENU
═══════════════════════════════════════════ */
const hbg   = document.getElementById('hbg');
const mnav  = document.getElementById('mnav');
const mclose= document.getElementById('mnav-close');

const openMenu  = () => { mnav.classList.add('open');  hbg.classList.add('open');  hbg.setAttribute('aria-expanded','true');  document.body.style.overflow='hidden'; };
const closeMenu = () => { mnav.classList.remove('open');hbg.classList.remove('open');hbg.setAttribute('aria-expanded','false');document.body.style.overflow=''; };

hbg.addEventListener('click', openMenu);
mclose.addEventListener('click', closeMenu);
document.querySelectorAll('.mlink, #mnav .btn').forEach(l => l.addEventListener('click', closeMenu));

/* ═══════════════════════════════════════════
   SERVICES — DESKTOP TABS & MOBILE ACCORDION
═══════════════════════════════════════════ */
const tabs   = document.querySelectorAll('.tab-item');
const panels = document.querySelectorAll('.panel');

function activateTab(idx) {
  tabs.forEach((t, i) => {
    const on = i === idx;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', on ? 'true' : 'false');
    t.tabIndex = on ? 0 : -1;
  });
  panels.forEach((p, i) => p.classList.toggle('active', i === idx));
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => activateTab(i));
  tab.addEventListener('keydown', e => {
    const max = tabs.length - 1;
    if (e.key === 'Enter' || e.key === ' ')       { e.preventDefault(); activateTab(i); }
    if (e.key === 'ArrowDown')  { e.preventDefault(); const n = i < max ? i+1 : 0; activateTab(n); tabs[n].focus(); }
    if (e.key === 'ArrowUp')    { e.preventDefault(); const n = i > 0 ? i-1 : max; activateTab(n); tabs[n].focus(); }
  });
});

document.querySelectorAll('.acc-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.closest('.acc');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.acc').forEach(a => {
      a.classList.remove('open');
      a.querySelector('.acc-btn').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ═══════════════════════════════════════════
   CONTACT — DYNAMIC INDUSTRY PILLS
═══════════════════════════════════════════ */
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    const grp = pill.closest('.pills');
    grp.querySelectorAll('.pill').forEach(p => {
      p.classList.remove('sel');
      p.setAttribute('aria-pressed', 'false');
    });
    pill.classList.add('sel');
    pill.setAttribute('aria-pressed', 'true');

    const industry = pill.textContent.trim();
    const companyInput = document.querySelector('input[name="company"]');
    
    const formConfig = {
      'Cars': 'Dealership Name',
      'Real Estate': 'Agency Name',
      'Travel': 'Agency Name',
      'Hotels': 'Hotel / Property Name'
    };

    if (companyInput) {
      companyInput.style.opacity = '0';
      setTimeout(() => {
        companyInput.placeholder = formConfig[industry] || 'Company Name';
        companyInput.style.opacity = '1';
      }, 150);
    }
  });
});

/* ═══════════════════════════════════════════
   EMAIL STRIP SUBMISSION
═══════════════════════════════════════════ */
document.getElementById('eform').addEventListener('submit', e => {
  e.preventDefault();
  const val = document.getElementById('e-inp').value.trim();
  if (!val || !val.includes('@')) return;
  const row = document.querySelector('.estrip-row');
  const suc = document.getElementById('e-success');
  row.style.cssText = 'opacity:0;transition:opacity 150ms ease';
  setTimeout(() => {
    row.style.display = 'none';
    suc.style.cssText = 'display:flex;opacity:0;transition:opacity 150ms ease';
    requestAnimationFrame(() => { suc.style.opacity = '1'; });
  }, 150);
});

// /* ═══════════════════════════════════════════
//   DEMO FORM SUBMISSION (Live EmailJS Integration)
// ═══════════════════════════════════════════ */
// document.getElementById('demo-form').addEventListener('submit', function(e) {
//   e.preventDefault(); // Stops the page from refreshing
  
//   const body = document.getElementById('fbody');
//   const skel = document.getElementById('fskeleton');
//   const suc  = document.getElementById('fsuccess');

//   // Step 1: Fade out the form
//   body.style.opacity = '0';
  
//   setTimeout(() => {
//     body.style.display = 'none';
    
//     // Step 2: Fade in the Skeleton Loader
//     skel.style.display = 'block';
//     requestAnimationFrame(() => { skel.style.opacity = '1'; });

//     // Step 3: Trigger EmailJS
//     // IMPORTANT: Replace these with your actual IDs from the EmailJS dashboard
//     emailjs.sendForm('service_drsps9u', 'template_65wk4wf', this)
//       .then(() => {
//           console.log('SUCCESS! Email sent.');
          
//           // Step 4: Fade out the Skeleton
//           skel.style.opacity = '0';
          
//           setTimeout(() => {
//             skel.style.display = 'none';
            
//             // Step 5: Fade in the Success Message
//             suc.style.display = 'block';
//             requestAnimationFrame(() => { suc.style.opacity = '1'; });
            
//           }, 150); // Wait for skeleton to fade out
          
//       }, (error) => {
//           // If the network fails or keys are wrong, handle the error gracefully
//           console.log('FAILED...', error.text);
//           alert("We encountered a network error. Please try again or reach out to us directly via WhatsApp.");
          
//           // Revert the UI back to the form so they can try again
//           skel.style.opacity = '0';
//           setTimeout(() => {
//             skel.style.display = 'none';
//             body.style.display = 'block';
//             requestAnimationFrame(() => { body.style.opacity = '1'; });
//           }, 150);
//       });
      
//   }, 150); // Wait for form to initially fade out
// });

/* ═══════════════════════════════════════════
DEMO FORM SUBMISSION (The Pre-fill Handoff)
═══════════════════════════════════════════ */
document.getElementById('demo-form').addEventListener('submit', function(e) {
  e.preventDefault(); 
  
  const body = document.getElementById('fbody');
  const skel = document.getElementById('fskeleton');
  
  // 1. Gather the data from the custom form
  const name = document.querySelector('input[name="name"]').value.trim();
  const email = document.querySelector('input[name="email"]').value.trim();
  const company = document.querySelector('input[name="company"]').value.trim();
  
  // Find which industry pill is currently selected
  const activePill = document.querySelector('.pill.sel');
  const industry = activePill ? activePill.textContent.trim() : 'General';

  // 2. Fade out form, fade in skeleton
  body.style.opacity = '0';
  setTimeout(() => {
    body.style.display = 'none';
    skel.style.display = 'block';
    requestAnimationFrame(() => { skel.style.opacity = '1'; });

    // 3. Construct the Scheduling URL
    // Replace 'your-username/demo' with your actual Cal.com or Calendly link
    const baseUrl = "https://cal.com/ember-cbwgjf/15min"
    // We append the form data as URL parameters. 
    // Both Cal.com and Calendly will read these and auto-fill their own forms!
    const queryParams = new URLSearchParams({
      name: name,
      email: email,
      // You can pass company/industry as custom questions in Cal.com/Calendly
      notes: `Company: ${company} | Industry: ${industry}` 
    }).toString();

    const redirectUrl = `${baseUrl}?${queryParams}`;

    // 4. Simulate a brief loading state for premium feel, then redirect
    setTimeout(() => {
      // Redirects the user straight to your calendar with their data pre-filled
      window.location.href = redirectUrl;
    }, 1500); 

  }, 150); 
});

/* ═══════════════════════════════════════════
  HERO PARALLAX & SCROLL REVEAL
═══════════════════════════════════════════ */
const parallaxWrap = document.getElementById('hero-parallax');
const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

if (prefersMotion && parallaxWrap) {
  let raf;
  document.addEventListener('mousemove', e => {
    if (window.innerWidth < 768) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const dx = (e.clientX - window.innerWidth  / 2) / (window.innerWidth  / 2);
      const dy = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      parallaxWrap.style.transform = `translate(${dx * 8}px, ${dy * 5}px)`;
    });
  });
}

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rev').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.rev').forEach(el => el.classList.add('in'));
}