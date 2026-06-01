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

/* ═══════════════════════════════════════════
   DEMO FORM SUBMISSION (With Skeleton Loader)
═══════════════════════════════════════════ */
document.getElementById('demo-form').addEventListener('submit', e => {
  e.preventDefault(); 
  
  const body = document.getElementById('fbody');
  const skel = document.getElementById('fskeleton');
  const suc  = document.getElementById('fsuccess');

  body.style.opacity = '0';
  
  setTimeout(() => {
    body.style.display = 'none';
    skel.style.display = 'block';
    requestAnimationFrame(() => { skel.style.opacity = '1'; });

    // FAKE API DELAY
    setTimeout(() => {
      skel.style.opacity = '0';
      setTimeout(() => {
        skel.style.display = 'none';
        suc.style.display = 'block';
        requestAnimationFrame(() => { suc.style.opacity = '1'; });
      }, 150); 
    }, 2000); 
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