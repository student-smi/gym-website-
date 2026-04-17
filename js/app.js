// =============================================
//  GYM WEBSITE — Main Application JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // ============ NAVBAR ============
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const allNavLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNavLink();
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.addEventListener('click', () => navLinks.classList.remove('open'));

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    sections.forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        allNavLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${sec.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }

  // ============ SCHEDULE ============
  const scheduleGrid = document.getElementById('scheduleGrid');
  const tabBtns = document.querySelectorAll('.tab-btn');
  let currentLevel = 'beginner';

  function renderSchedule(level) {
    const days = GYM_DATA.schedules[level];
    scheduleGrid.innerHTML = '';
    days.forEach((day, idx) => {
      const card = document.createElement('div');
      card.className = `day-card${day.rest ? ' rest' : ''}`;
      card.style.animationDelay = `${idx * 0.07}s`;
      card.innerHTML = `
        <div class="day-emoji">${day.emoji}</div>
        <div class="day-name">${day.day}</div>
        <div class="day-focus">${day.focus}</div>
        <div class="day-exercises-list">
          ${day.exercises.map(e => `• ${e}`).join('<br>')}
        </div>
      `;
      scheduleGrid.appendChild(card);
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentLevel = btn.dataset.level;
      scheduleGrid.style.opacity = '0';
      setTimeout(() => {
        renderSchedule(currentLevel);
        scheduleGrid.style.opacity = '1';
        scheduleGrid.style.transition = 'opacity 0.3s ease';
      }, 200);
    });
  });

  renderSchedule(currentLevel);

  // ============ EXERCISES GRID ============
  const exercisesGrid = document.getElementById('exercisesGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let currentFilter = 'all';

  function getImgSrc(imgKey) {
    return EXERCISE_IMAGES[imgKey] || EXERCISE_IMAGES['chest'];
  }

  function getLevelClass(level) {
    const map = { beginner: 'level-beginner', intermediate: 'level-intermediate', advanced: 'level-advanced' };
    return map[level] || 'level-beginner';
  }

  function renderExercises(filter) {
    exercisesGrid.innerHTML = '';
    const filtered = filter === 'all'
      ? GYM_DATA.exercises
      : GYM_DATA.exercises.filter(e => e.muscle === filter);

    if (filtered.length === 0) {
      exercisesGrid.innerHTML = '<p style="color: var(--text-muted); text-align:center; grid-column: 1/-1; padding: 40px;">No exercises found.</p>';
      return;
    }

    filtered.forEach((ex, idx) => {
      const card = document.createElement('div');
      card.className = 'exercise-card';
      card.style.animationDelay = `${idx * 0.05}s`;
      card.dataset.id = ex.id;
      card.innerHTML = `
        <div class="card-img-wrap">
          <img src="${getImgSrc(ex.img)}" alt="${ex.name}" loading="lazy" />
          <span class="card-muscle-badge">${capitalize(ex.muscle)}</span>
          <span class="card-level-badge ${getLevelClass(ex.level)}">${capitalize(ex.level)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${ex.name}</h3>
          <div class="card-info">
            <span>🔁 ${ex.sets} Sets</span>
            <span>📊 ${ex.reps} Reps</span>
            <span>⏱ ${ex.rest}</span>
          </div>
          <p class="card-desc">${ex.shortDesc}</p>
          <button class="card-view-btn" data-id="${ex.id}">View Full Guide →</button>
        </div>
      `;
      exercisesGrid.appendChild(card);
    });

    // Add click events to all view buttons
    document.querySelectorAll('.card-view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openModal(parseInt(btn.dataset.id));
      });
    });

    // Also clicking the card opens the modal
    document.querySelectorAll('.exercise-card').forEach(card => {
      card.addEventListener('click', () => {
        openModal(parseInt(card.dataset.id));
      });
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.muscle;
      renderExercises(currentFilter);
    });
  });

  renderExercises(currentFilter);

  // ============ WORKOUT PLAN ============
  const planGrid = document.getElementById('planGrid');

  function renderPlan() {
    planGrid.innerHTML = '';
    GYM_DATA.workoutPlan.forEach((plan, idx) => {
      const card = document.createElement('div');
      card.className = 'plan-card';
      card.style.animationDelay = `${idx * 0.08}s`;
      card.innerHTML = `
        <div class="plan-header">
          <span class="plan-emoji">${plan.emoji}</span>
          <div>
            <div class="plan-title">${plan.title}</div>
            <div class="plan-subtitle">${plan.subtitle}</div>
          </div>
        </div>
        <div class="plan-body">
          ${plan.exercises.map(ex => `
            <div class="exercise-row">
              <span class="ex-name">${ex.name}</span>
              <span class="ex-sets">${ex.sets}</span>
            </div>
          `).join('')}
        </div>
      `;
      planGrid.appendChild(card);
    });
  }

  renderPlan();

  // ============ MODAL ============
  const modalOverlay = document.getElementById('modalOverlay');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');

  function openModal(id) {
    const ex = GYM_DATA.exercises.find(e => e.id === id);
    if (!ex) return;

    const videoSection = ex.videoId ? `
      <div class="modal-section-title">🎬 Tutorial Video</div>
      <div class="video-wrapper" id="videoWrapper-${ex.id}">
        <button class="video-play-btn" id="videoPlayBtn-${ex.id}" onclick="loadVideo('${ex.videoId}', ${ex.id})">
          <div class="video-thumbnail">
            <img src="https://img.youtube.com/vi/${ex.videoId}/hqdefault.jpg" alt="${ex.name} tutorial" onerror="this.src='images/chest.png'" />
            <div class="video-play-overlay">
              <div class="play-circle">
                <span class="play-icon">▶</span>
              </div>
              <p class="video-play-label">Watch Tutorial</p>
            </div>
          </div>
        </button>
        <div class="video-frame-wrap" id="videoFrame-${ex.id}" style="display:none">
          <button class="video-close-btn" onclick="closeVideo(${ex.id})">✕ Close Video</button>
          <iframe
            id="iframe-${ex.id}"
            width="100%" height="100%"
            src=""
            title="${ex.name} tutorial"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen>
          </iframe>
        </div>
      </div>
    ` : '';

    modalContent.innerHTML = `
      <img src="${getImgSrc(ex.img)}" alt="${ex.name}" class="modal-img" />
      <h2 class="modal-title">${ex.name.toUpperCase()}</h2>
      <div class="modal-tags">
        <span class="modal-tag">💪 ${capitalize(ex.muscle)}</span>
        <span class="modal-tag">📈 ${capitalize(ex.level)}</span>
        <span class="modal-tag">🏋️ ${ex.equipment}</span>
      </div>

      <div class="modal-sets-grid">
        <div class="set-box"><div class="set-label">Sets</div><div class="set-value">${ex.sets}</div></div>
        <div class="set-box"><div class="set-label">Reps</div><div class="set-value">${ex.reps}</div></div>
        <div class="set-box"><div class="set-label">Rest</div><div class="set-value">${ex.rest}</div></div>
      </div>

      ${videoSection}

      <div class="modal-section-title">📖 About this Exercise</div>
      <p class="modal-desc">${ex.desc}</p>

      <div class="modal-section-title">✅ How to Do It – Step by Step</div>
      <ol class="modal-steps">
        ${ex.steps.map(s => `<li>${s}</li>`).join('')}
      </ol>

      <div class="modal-section-title">💡 Pro Tip</div>
      <p class="modal-desc" style="padding: 14px; background: rgba(255,106,0,0.08); border-left: 3px solid var(--primary); border-radius: 8px; margin-top: 8px;">
        🔥 ${ex.tips}
      </p>
    `;

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
    // Stop any playing YouTube video
    document.querySelectorAll('.video-frame-wrap iframe').forEach(iframe => {
      iframe.src = '';
    });
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ============ SCROLL ANIMATIONS ============
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeUp 0.6s ease forwards';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.tip-card, .plan-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });

  // ============ SMOOTH SCROLL ============
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const navH = navbar.offsetHeight;
        window.scrollTo({ top: target.offsetTop - navH, behavior: 'smooth' });
      }
    });
  });

  // ============ UTILITY ============
  function capitalize(str) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
  }

  console.log('%c💪 PowerFit Gym Website Loaded!', 'color: #ff6a00; font-size: 1.2rem; font-weight: bold;');
  console.log(`%c${GYM_DATA.exercises.length} exercises loaded | ${Object.keys(GYM_DATA.schedules).length} schedule levels`, 'color: #ffb347;');
});

// ============ GLOBAL VIDEO FUNCTIONS (outside DOMContentLoaded) ============
function loadVideo(videoId, exId) {
  const btn = document.getElementById(`videoPlayBtn-${exId}`);
  const frame = document.getElementById(`videoFrame-${exId}`);
  const iframe = document.getElementById(`iframe-${exId}`);
  if (!btn || !frame || !iframe) return;

  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
  btn.style.display = 'none';
  frame.style.display = 'block';
  // Smooth scroll to video
  frame.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function closeVideo(exId) {
  const btn = document.getElementById(`videoPlayBtn-${exId}`);
  const frame = document.getElementById(`videoFrame-${exId}`);
  const iframe = document.getElementById(`iframe-${exId}`);
  if (!btn || !frame || !iframe) return;

  iframe.src = '';
  frame.style.display = 'none';
  btn.style.display = 'block';
}
