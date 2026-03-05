// Paws & Progress – Pet training services (Admin, Trainer, Pet Owner)

(function () {
  'use strict';

  var STORAGE_KEYS = {
    users: 'paws_users',
    currentUserId: 'paws_current_user_id',
    trainers: 'paws_trainers',
    bookings: 'paws_bookings',
    reviews: 'paws_reviews'
  };

  var trainingSessions = [
    { id: 'puppy-basics', name: 'Puppy Basics', duration: '6 weeks', price: '$180', priceNum: 180, priceNote: 'includes materials',
      description: 'Perfect for new pups. Covers sit, stay, leash walking, and house-training foundations.' },
    { id: 'obedience', name: 'Obedience & Manners', duration: '4 weeks', price: '$140', priceNum: 140, priceNote: 'group class',
      description: 'Strengthen recall, loose-leash walking, and polite greetings.' },
    { id: 'agility', name: 'Agility Intro', duration: '6 weeks', price: '$200', priceNum: 200, priceNote: 'equipment included',
      description: 'Introduction to jumps, tunnels, and weave poles. Builds confidence and focus.' },
    { id: 'behavior', name: 'Behavior Consultation', duration: '1 session', price: '$95', priceNum: 95, priceNote: '90 min',
      description: 'One-on-one support for barking, jumping, anxiety, or other specific issues.' },
    { id: 'tricks', name: 'Fun & Tricks', duration: '4 weeks', price: '$120', priceNum: 120, priceNote: 'group class',
      description: 'Shake, roll over, spin, and more. Great for bonding and mental stimulation.' }
  ];

  function escapeHtml(text) {
    if (text == null) return '';
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function getTrainers() {
    try {
      var raw = localStorage.getItem(STORAGE_KEYS.trainers);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function ensureDemoTrainer() {
    var trainers = getTrainers();
    var today = new Date();
    var d = today.getDate();
    var m = today.getMonth() + 1;
    var y = today.getFullYear();
    var dateStr = y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    var tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    var d2 = tomorrow.getDate();
    var m2 = tomorrow.getMonth() + 1;
    var y2 = tomorrow.getFullYear();
    var dateStr2 = y2 + '-' + String(m2).padStart(2, '0') + '-' + String(d2).padStart(2, '0');

    function addRandomDemoClasses(demoClasses, startId, startIndex) {
      var classNames = ['Puppy Social Hour', 'Obedience Foundations', 'Leash Manners', 'Recall & Focus', 'Agility Intro', 'Tricks for Fun', 'Senior Dog Fitness', 'Reactive Rover', 'Crate & House Training', 'Puppy Kindergarten', 'Canine Good Citizen Prep', 'Nosework Basics', 'Loose-Leash Walking', 'Jumping & Greeting', 'Separation Anxiety Workshop', 'Bite Inhibition', 'Off-Leash Control', 'Therapy Dog Prep', 'Confidence Building', 'Multi-Dog Household', 'First Aid for Dogs', 'Grooming & Handling', 'Structured Play', 'Calm Greetings', 'Focus & Engagement', 'Puppy Bite Stoppers', 'Manners in Public', 'Stay & Wait', 'Drop It & Leave It', 'Impulse Control'];
      var descriptions = ['Build skills in a supportive group setting.', 'One-on-one attention for your dog\'s specific needs.', 'Perfect for first-time owners.', 'Great for dogs who need extra social exposure.', 'Covers core commands and real-world practice.', 'Fun, low-pressure introduction to training.', 'Designed for dogs with previous class experience.', 'Small groups for maximum practice time.'];
      var allBreeds = ['Labrador', 'Golden Retriever', 'German Shepherd', 'Beagle', 'Poodle', 'Bulldog', 'Yorkshire Terrier', 'Boxer', 'Dachshund', 'Mixed'];
      var times = ['08:00', '09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '15:00', '16:00', '17:00'];
      var durations = [30, 45, 60, 90];
      for (var i = 0; i < 30; i++) {
        var dayOffset = Math.floor(i / 4) + 1;
        var future = new Date(today);
        future.setDate(future.getDate() + dayOffset);
        var fd = future.getDate();
        var fm = future.getMonth() + 1;
        var fy = future.getFullYear();
        var dateStrRand = fy + '-' + String(fm).padStart(2, '0') + '-' + String(fd).padStart(2, '0');
        var numBreeds = Math.random() < 0.4 ? 0 : (Math.floor(Math.random() * 3) + 1);
        var breeds = [];
        while (breeds.length < numBreeds) {
          var br = allBreeds[Math.floor(Math.random() * allBreeds.length)];
          if (breeds.indexOf(br) === -1) breeds.push(br);
        }
        var priceNum = [35, 40, 45, 50, 55, 60, 65, 75, 85, 95, 110, 120][Math.floor(Math.random() * 12)];
        demoClasses.push({
          id: startId + (i + startIndex),
          name: classNames[i],
          description: descriptions[Math.floor(Math.random() * descriptions.length)],
          classSize: [1, 2, 3, 4, 5, 6, 8][Math.floor(Math.random() * 7)],
          date: dateStrRand,
          time: times[Math.floor(Math.random() * times.length)],
          duration: durations[Math.floor(Math.random() * durations.length)],
          breeds: breeds,
          price: '$' + priceNum,
          priceNum: priceNum
        });
      }
    }

    var demoClasses = [
      { id: 'demo-class-1', name: 'Puppy Basics Intro', description: 'First steps for new pups: sit, stay, and leash walking.', classSize: 4, date: dateStr, time: '09:00', duration: 60, breeds: ['Labrador', 'Golden Retriever'], price: '$45', priceNum: 45 },
      { id: 'demo-class-2', name: 'One-on-One Behavior', description: 'Private session for specific behavior issues.', classSize: 1, date: dateStr2, time: '14:00', duration: 90, breeds: [], price: '$95', priceNum: 95 }
    ];
    addRandomDemoClasses(demoClasses, 'demo-class-', 3);

    var demo = trainers.find(function (t) { return t.id === 'demo-trainer'; });
    if (demo) {
      demo.name = 'Demo Trainer';
      demo.bio = 'Available for demo bookings.';
      demo.specialties = ['Puppy basics', 'Obedience'];
      demo.classes = demoClasses;
    } else {
      trainers.push({
        id: 'demo-trainer',
        name: 'Demo Trainer',
        bio: 'Available for demo bookings.',
        specialties: ['Puppy basics', 'Obedience'],
        classes: demoClasses
      });
    }
    saveTrainers(trainers);
  }

  function getBookings() {
    try {
      var raw = localStorage.getItem(STORAGE_KEYS.bookings);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveBookings(bookings) {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch (e) {}
  }

  function getReviews() {
    try {
      var raw = localStorage.getItem(STORAGE_KEYS.reviews);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveReviews(reviews) {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch (e) {}
  }

  function saveTrainers(trainers) {
    try {
      localStorage.setItem(STORAGE_KEYS.trainers, JSON.stringify(trainers));
    } catch (e) {}
  }

  function getUsers() {
    try {
      var raw = localStorage.getItem(STORAGE_KEYS.users);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveUsers(users) {
    try {
      localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
    } catch (e) {}
  }

  function getCurrentUserId() {
    return localStorage.getItem(STORAGE_KEYS.currentUserId) || '';
  }

  function setCurrentUserId(id) {
    if (id) localStorage.setItem(STORAGE_KEYS.currentUserId, id);
    else localStorage.removeItem(STORAGE_KEYS.currentUserId);
  }

  function getCurrentUser() {
    var id = getCurrentUserId();
    if (!id) return null;
    return getUsers().find(function (u) { return u.id === id; }) || null;
  }

  function getCurrentUserPets() {
    var user = getCurrentUser();
    if (!user || !Array.isArray(user.pets)) return [];
    return user.pets;
  }

  function getCurrentTrainerId() {
    var user = getCurrentUser();
    if (!user || (user.role !== 'trainer' && user.role !== 'admin')) return '';
    return user.trainerId || '';
  }

  function ensureDemoUser() {
    var users = getUsers();
    if (users.some(function (u) { return u.role === 'admin'; })) return;
    users.push({
      id: generateId(),
      name: 'Admin',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
      trainerId: 'demo-trainer'
    });
    saveUsers(users);
  }

  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  function getAvailableSlots(trainer, bookings) {
    return [];
  }

  function getAllClasses() {
    var trainers = getTrainers();
    var list = [];
    trainers.forEach(function (t) {
      (t.classes || []).forEach(function (c) {
        list.push({
          id: c.id,
          name: c.name,
          description: c.description || '',
          classSize: c.classSize || 1,
          date: c.date,
          time: c.time,
          duration: c.duration,
          breeds: Array.isArray(c.breeds) ? c.breeds : [],
          price: c.price,
          priceNum: c.priceNum != null ? Number(c.priceNum) : 0,
          packageId: c.packageId,
          packageIndex: c.packageIndex,
          packageCount: c.packageCount,
          trainerId: t.id,
          trainerName: t.name
        });
      });
    });
    return list;
  }

  function getBookingsForClass(classId) {
    return getBookings().filter(function (b) { return b.classId === classId; });
  }

  function getClassesWithOpenSpots() {
    return getAllClasses().filter(function (c) {
      var count = getBookingsForClass(c.id).length;
      return count < (c.classSize || 1);
    });
  }

  function setMinDate(inputId) {
    var input = document.getElementById(inputId);
    if (!input) return;
    var today = new Date();
    var y = today.getFullYear();
    var m = String(today.getMonth() + 1).padStart(2, '0');
    var d = String(today.getDate()).padStart(2, '0');
    input.setAttribute('min', y + '-' + m + '-' + d);
  }

  function getReviewsForClass(classId) {
    return getReviews().filter(function (r) { return r.classId === classId; });
  }

  function getReviewSummaryForClass(classId) {
    var reviews = getReviewsForClass(classId);
    if (!reviews.length) return { count: 0, average: 0 };
    var sum = reviews.reduce(function (acc, r) { return acc + (r.rating || 0); }, 0);
    return {
      count: reviews.length,
      average: sum / reviews.length
    };
  }

  var selectedSession = null;
  var selectedClass = null;
  var selectedReviewClass = null;
  var selectedDetailClass = null;

  function showScreen(screenId) {
    ['screen-home', 'screen-class-detail', 'screen-owner-profile', 'screen-create-class', 'screen-reports'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.toggle('active', id === screenId);
    });
    if (screenId === 'screen-home') renderClassOfferings();
    if (screenId === 'screen-owner-profile') renderOwnerProfile();
    if (screenId === 'screen-create-class') renderCreateClassScreen();
    if (screenId === 'screen-reports') { renderBookingsTable(); var ro = document.getElementById('report-output'); if (ro) ro.innerHTML = ''; }
  }

  function renderHeader() {
    var user = getCurrentUser();
    var loginBtn = document.getElementById('nav-login');
    var signupBtn = document.getElementById('nav-signup');
    var whenLoggedIn = document.getElementById('nav-when-logged-in');
    var bookBtn = document.getElementById('nav-book');
    var ownerProfileBtn = document.getElementById('nav-owner-profile');
    var createClassBtn = document.getElementById('nav-create-class');
    var reportsBtn = document.getElementById('nav-reports');
    var userNameSpan = document.getElementById('nav-user-name');
    if (!user) {
      if (loginBtn) loginBtn.style.display = '';
      if (signupBtn) signupBtn.style.display = '';
      if (whenLoggedIn) whenLoggedIn.style.display = 'none';
    } else {
      if (loginBtn) loginBtn.style.display = 'none';
      if (signupBtn) signupBtn.style.display = 'none';
      if (whenLoggedIn) whenLoggedIn.style.display = 'flex';
      if (userNameSpan) userNameSpan.textContent = user.name;
      if (ownerProfileBtn) ownerProfileBtn.style.display = '';
      if (createClassBtn) createClassBtn.style.display = (user.role === 'trainer' || user.role === 'admin') ? '' : 'none';
      if (reportsBtn) reportsBtn.style.display = user.role === 'admin' ? '' : 'none';
    }
  }

  function openLoginModal() {
    document.getElementById('login-modal').classList.add('is-open');
    document.getElementById('login-modal').setAttribute('aria-hidden', 'false');
  }

  function closeLoginModal() {
    document.getElementById('login-modal').classList.remove('is-open');
    document.getElementById('login-modal').setAttribute('aria-hidden', 'true');
  }

  function openSignupModal() {
    document.getElementById('signup-modal').classList.add('is-open');
    document.getElementById('signup-modal').setAttribute('aria-hidden', 'false');
  }

  function closeSignupModal() {
    document.getElementById('signup-modal').classList.remove('is-open');
    document.getElementById('signup-modal').setAttribute('aria-hidden', 'true');
  }

  function renderClassOfferings() {
    var grid = document.getElementById('sessions-grid');
    var filterBreedSelect = document.getElementById('filter-breed');
    if (!grid) return;

    var allWithSpots = getClassesWithOpenSpots();

    if (filterBreedSelect) {
      var breedSet = {};
      getAllClasses().forEach(function (c) {
        (c.breeds || []).forEach(function (b) { breedSet[b] = true; });
      });
      var opts = ['<option value="">Any breed</option>'];
      Object.keys(breedSet).sort().forEach(function (b) { opts.push('<option value="' + escapeHtml(b) + '">' + escapeHtml(b) + '</option>'); });
      filterBreedSelect.innerHTML = opts.join('');
    }

    var classes = applySessionFilters(allWithSpots);

    grid.innerHTML = classes.map(function (c) {
      var spotsText = (c.classSize === 1) ? 'One on one' : (c.classSize - getBookingsForClass(c.id).length) + ' of ' + c.classSize + ' spots left';
      var durationStr = c.duration ? ' · ' + c.duration + ' min' : '';
      var breedsStr = (c.breeds && c.breeds.length) ? ' · Breeds: ' + c.breeds.join(', ') : '';
      var packageStr = (c.packageId && c.packageCount > 1) ? ' · Package ' + (c.packageIndex || 1) + ' of ' + c.packageCount : '';
      var reviewSummary = getReviewSummaryForClass(c.id);
      var ratingStr = reviewSummary.count
        ? ('<span>Rating ' + reviewSummary.average.toFixed(1) + ' / 5 (' + reviewSummary.count + ')</span>')
        : '<span style="color:var(--color-text-muted);">No reviews yet</span>';
      var priceStr = (c.priceNum != null && c.priceNum > 0) ? '<div class="session-price">' + escapeHtml(formatPrice(c.priceNum)) + '</div>' : '';
      return (
        '<article class="session-card" data-class-id="' + escapeHtml(c.id) + '">' +
          '<h3>' + escapeHtml(c.name) + '</h3>' +
          '<div class="session-meta">' + escapeHtml(c.trainerName) + ' · ' + escapeHtml(spotsText) + '</div>' +
          '<p>' + escapeHtml(c.description || '') + '</p>' +
          '<div class="session-meta">' + escapeHtml(c.date) + ' at ' + escapeHtml(formatTimeForDisplay(c.time)) + durationStr + breedsStr + packageStr + '</div>' +
          '<div class="session-meta">' + ratingStr + '</div>' +
          priceStr +
          '<button type="button" class="btn btn-primary" data-book-class="' + escapeHtml(c.id) + '">Book this class</button>' +
        '</article>'
      );
    }).join('');

    if (classes.length === 0) {
      grid.innerHTML = '<p style="color:var(--color-text-muted);grid-column:1/-1;">No classes match the filters. Try clearing filters or create a class.</p>';
    } else {
      grid.querySelectorAll('[data-book-class]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var id = btn.getAttribute('data-book-class');
          var cls = getAllClasses().find(function (c) { return c.id === id; });
          if (cls) openBookingModalForClass(cls);
        });
      });
      grid.querySelectorAll('.session-card[data-class-id]').forEach(function (card) {
        card.addEventListener('click', function () {
          var id = card.getAttribute('data-class-id');
          var cls = getAllClasses().find(function (c) { return c.id === id; });
          if (cls) openClassDetail(cls);
        });
      });
    }
  }

  function getSessionFilterValues() {
    return {
      dateFrom: (document.getElementById('filter-date-from') && document.getElementById('filter-date-from').value) || '',
      dateTo: (document.getElementById('filter-date-to') && document.getElementById('filter-date-to').value) || '',
      timeFrom: (document.getElementById('filter-time-from') && document.getElementById('filter-time-from').value) || '',
      timeTo: (document.getElementById('filter-time-to') && document.getElementById('filter-time-to').value) || '',
      durationMin: parseInt(document.getElementById('filter-duration-min') && document.getElementById('filter-duration-min').value, 10),
      durationMax: parseInt(document.getElementById('filter-duration-max') && document.getElementById('filter-duration-max').value, 10),
      sizeMin: parseInt(document.getElementById('filter-size-min') && document.getElementById('filter-size-min').value, 10),
      sizeMax: parseInt(document.getElementById('filter-size-max') && document.getElementById('filter-size-max').value, 10),
      breed: (document.getElementById('filter-breed') && document.getElementById('filter-breed').value) || ''
    };
  }

  function applySessionFilters(classes) {
    var f = getSessionFilterValues();
    return classes.filter(function (c) {
      if (f.dateFrom && c.date < f.dateFrom) return false;
      if (f.dateTo && c.date > f.dateTo) return false;
      var t = (c.time || '').replace(/^\s+|\s+$/g, '');
      if (f.timeFrom && t !== '' && t < f.timeFrom) return false;
      if (f.timeTo && t !== '' && t > f.timeTo) return false;
      var dur = c.duration != null ? Number(c.duration) : 0;
      if (!isNaN(f.durationMin) && f.durationMin > 0 && dur < f.durationMin) return false;
      if (!isNaN(f.durationMax) && f.durationMax > 0 && dur > f.durationMax) return false;
      var sz = c.classSize != null ? Number(c.classSize) : 0;
      if (!isNaN(f.sizeMin) && f.sizeMin > 0 && sz < f.sizeMin) return false;
      if (!isNaN(f.sizeMax) && f.sizeMax > 0 && sz > f.sizeMax) return false;
      if (f.breed && (!c.breeds || !c.breeds.length || c.breeds.indexOf(f.breed) === -1)) return false;
      return true;
    });
  }

  function openBookingModalForClass(cls) {
    var user = getCurrentUser();
    if (!user) {
      showConfirmation('Please log in to book a session.');
      openLoginModal();
      return;
    }
    selectedClass = cls;
    selectedSession = null;
    var summary = document.getElementById('booking-summary');
    var sessionPicker = document.getElementById('booking-session-picker');
    var classPicker = document.getElementById('booking-class-picker');
    var trainerRow = document.getElementById('booking-trainer-row');
    var slotRow = document.getElementById('booking-slot-row');
    if (sessionPicker) sessionPicker.style.display = 'none';
    if (classPicker) classPicker.style.display = 'none';
    if (trainerRow) trainerRow.style.display = 'none';
    if (slotRow) slotRow.style.display = 'none';
    if (summary) {
      summary.style.display = 'block';
      summary.innerHTML = 'Booking <strong>' + escapeHtml(cls.name) + '</strong> with ' + escapeHtml(cls.trainerName) + ' — ' + escapeHtml(cls.date) + ' at ' + escapeHtml(formatTimeForDisplay(cls.time)) + (cls.priceNum != null && cls.priceNum > 0 ? ' — ' + formatPrice(cls.priceNum) : '') +
        (cls.packageId && cls.packageCount > 1 ? ' (package of ' + cls.packageCount + ' sessions)' : '');
    }
    var packageRow = document.getElementById('booking-package-row');
    var packageCheckbox = document.getElementById('booking-package-all');
    if (packageRow && packageCheckbox) {
      if (cls.packageId && cls.packageCount > 1) {
        packageRow.style.display = 'block';
        packageCheckbox.checked = true;
      } else {
        packageRow.style.display = 'none';
        packageCheckbox.checked = false;
      }
    }
    var user = getCurrentUser();
    var nameInput = document.getElementById('client-name');
    if (nameInput && user) nameInput.value = user.name || '';
    var form = document.getElementById('booking-form');
    if (form) form.reset();
    var modal = document.getElementById('booking-modal');
    if (modal) {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }
  }

  function openBookingModalFromHero() {
    var user = getCurrentUser();
    if (!user) {
      showConfirmation('Please log in to book a session.');
      openLoginModal();
      return;
    }
    selectedClass = null;
    selectedSession = null;
    var classes = getClassesWithOpenSpots();
    var summary = document.getElementById('booking-summary');
    var sessionPicker = document.getElementById('booking-session-picker');
    var classPicker = document.getElementById('booking-class-picker');
    var classSelect = document.getElementById('booking-class-select');
    var trainerRow = document.getElementById('booking-trainer-row');
    var slotRow = document.getElementById('booking-slot-row');
    if (sessionPicker) sessionPicker.style.display = 'none';
    if (trainerRow) trainerRow.style.display = 'none';
    if (slotRow) slotRow.style.display = 'none';
    if (summary) summary.style.display = 'none';
    if (classPicker) classPicker.style.display = 'block';
    if (classSelect) {
      classSelect.innerHTML = '<option value="">Select a class</option>' + classes.map(function (c) {
        var p = (c.priceNum != null && c.priceNum > 0) ? ' · ' + formatPrice(c.priceNum) : '';
        return '<option value="' + escapeHtml(c.id) + '">' + escapeHtml(c.name) + ' — ' + escapeHtml(c.trainerName) + ' · ' + escapeHtml(c.date) + ' ' + escapeHtml(formatTimeForDisplay(c.time)) + p + '</option>';
      }).join('');
    }
    var form = document.getElementById('booking-form');
    if (form) form.reset();
    var user = getCurrentUser();
    var nameInput = document.getElementById('client-name');
    if (nameInput && user) nameInput.value = user.name || '';
    var modal = document.getElementById('booking-modal');
    if (modal) {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }
  }

  function renderReviewListForClass(cls) {
    var listEl = document.getElementById('review-list');
    var emptyEl = document.getElementById('review-list-empty');
    if (!listEl || !emptyEl) return;
    var reviews = getReviewsForClass(cls.id).sort(function (a, b) {
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
    if (!reviews.length) {
      listEl.innerHTML = '';
      emptyEl.style.display = 'block';
      return;
    }
    emptyEl.style.display = 'none';
    listEl.innerHTML = reviews.map(function (r) {
      var who = r.clientName || 'Customer';
      var stars = (r.rating || 0) + ' / 5';
      var comment = r.comment || '';
      return '<li><span><strong>' + escapeHtml(who) + '</strong> — ' + escapeHtml(stars) + '</span>' +
        (comment ? '<span style="font-size:0.9rem;color:var(--color-text-muted);margin-left:0.5rem;">' + escapeHtml(comment) + '</span>' : '') +
        '</li>';
    }).join('');
  }

  function openReviewModalForClass(cls) {
    selectedReviewClass = cls;
    var summaryText = document.getElementById('review-summary-text');
    var summary = getReviewSummaryForClass(cls.id);
    if (summaryText) {
      var ratingPart = summary.count
        ? ('Average ' + summary.average.toFixed(1) + ' / 5 from ' + summary.count + ' review' + (summary.count === 1 ? '' : 's'))
        : 'No reviews yet';
      summaryText.textContent = cls.name + ' with ' + cls.trainerName + ' — ' + ratingPart;
    }
    renderReviewListForClass(cls);

    var user = getCurrentUser();
    var formWrap = document.getElementById('review-form-wrap');
    var loginNote = document.getElementById('review-login-note');
    if (user) {
      if (formWrap) formWrap.style.display = 'block';
      if (loginNote) loginNote.style.display = 'none';
    } else {
      if (formWrap) formWrap.style.display = 'none';
      if (loginNote) loginNote.style.display = 'block';
    }

    var ratingInput = document.getElementById('review-rating');
    var commentInput = document.getElementById('review-comment');
    if (ratingInput) ratingInput.value = '';
    if (commentInput) commentInput.value = '';

    var modal = document.getElementById('review-modal');
    if (modal) {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }
  }

  function closeReviewModal() {
    selectedReviewClass = null;
    var modal = document.getElementById('review-modal');
    if (modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  function renderClassDetail() {
    var cls = selectedDetailClass;
    if (!cls) {
      showScreen('screen-home');
      return;
    }
    var nameEl = document.getElementById('class-detail-name');
    var metaEl = document.getElementById('class-detail-meta');
    var descEl = document.getElementById('class-detail-description');
    var extraEl = document.getElementById('class-detail-extra');
    if (nameEl) nameEl.textContent = cls.name;
    var spotsText = (cls.classSize === 1) ? 'One on one' : (cls.classSize - getBookingsForClass(cls.id).length) + ' of ' + cls.classSize + ' spots left';
    var durationText = cls.duration ? (cls.duration + ' min') : '';
    var metaParts = [
      cls.trainerName,
      cls.date + ' at ' + formatTimeForDisplay(cls.time),
      durationText,
      spotsText,
      (cls.priceNum != null && cls.priceNum > 0 ? formatPrice(cls.priceNum) : '')
    ].filter(Boolean);
    if (metaEl) metaEl.textContent = metaParts.join(' · ');
    if (descEl) descEl.textContent = cls.description || 'No description provided.';
    var extraParts = [];
    if (cls.breeds && cls.breeds.length) extraParts.push('Recommended breeds: ' + cls.breeds.join(', '));
    if (cls.packageId && cls.packageCount > 1) extraParts.push('This is part of a package of ' + cls.packageCount + ' weekly sessions.');
    if (extraEl) extraEl.textContent = extraParts.join(' · ');

    // Reviews section
    var summaryEl = document.getElementById('class-detail-review-summary');
    var emptyEl = document.getElementById('class-detail-review-empty');
    var listEl = document.getElementById('class-detail-review-list');
    var reviewSummary = getReviewSummaryForClass(cls.id);
    if (summaryEl) {
      var ratingPart = reviewSummary.count
        ? ('Average ' + reviewSummary.average.toFixed(1) + ' / 5 from ' + reviewSummary.count + ' review' + (reviewSummary.count === 1 ? '' : 's'))
        : 'No reviews yet';
      summaryEl.textContent = ratingPart;
    }
    if (listEl && emptyEl) {
      var reviews = getReviewsForClass(cls.id).sort(function (a, b) {
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
      if (!reviews.length) {
        listEl.innerHTML = '';
        emptyEl.style.display = 'block';
      } else {
        emptyEl.style.display = 'none';
        listEl.innerHTML = reviews.map(function (r) {
          var who = r.clientName || 'Customer';
          var stars = (r.rating || 0) + ' / 5';
          var comment = r.comment || '';
          return '<li><span><strong>' + escapeHtml(who) + '</strong> — ' + escapeHtml(stars) + '</span>' +
            (comment ? '<span style="font-size:0.9rem;color:var(--color-text-muted);margin-left:0.5rem;">' + escapeHtml(comment) + '</span>' : '') +
            '</li>';
        }).join('');
      }
    }

    var user = getCurrentUser();
    var formWrap = document.getElementById('class-detail-review-form-wrap');
    var loginNote = document.getElementById('class-detail-review-login-note');
    if (user) {
      if (formWrap) formWrap.style.display = 'block';
      if (loginNote) loginNote.style.display = 'none';
    } else {
      if (formWrap) formWrap.style.display = 'none';
      if (loginNote) loginNote.style.display = 'block';
    }
  }

  function openClassDetail(cls) {
    selectedDetailClass = cls;
    showScreen('screen-class-detail');
    renderClassDetail();
  }

  function onBookingClassSelected() {
    var classSelect = document.getElementById('booking-class-select');
    var id = classSelect && classSelect.value;
    if (!id) return;
    var cls = getAllClasses().find(function (c) { return c.id === id; });
    if (!cls) return;
    selectedClass = cls;
    var summary = document.getElementById('booking-summary');
    var classPicker = document.getElementById('booking-class-picker');
    if (classPicker) classPicker.style.display = 'none';
    if (summary) {
      summary.style.display = 'block';
      summary.innerHTML = 'Booking <strong>' + escapeHtml(cls.name) + '</strong> with ' + escapeHtml(cls.trainerName) + ' — ' + escapeHtml(cls.date) + ' at ' + escapeHtml(formatTimeForDisplay(cls.time)) + (cls.priceNum != null && cls.priceNum > 0 ? ' — ' + formatPrice(cls.priceNum) : '') +
        (cls.packageId && cls.packageCount > 1 ? ' (package of ' + cls.packageCount + ' sessions)' : '');
    }
    var packageRow = document.getElementById('booking-package-row');
    var packageCheckbox = document.getElementById('booking-package-all');
    if (packageRow && packageCheckbox) {
      if (cls.packageId && cls.packageCount > 1) {
        packageRow.style.display = 'block';
        packageCheckbox.checked = true;
      } else {
        packageRow.style.display = 'none';
        packageCheckbox.checked = false;
      }
    }
  }

  function openBookingModal(session) {
    openBookingModalFromHero();
  }

  function getBookingModalClass() {
    if (selectedClass) return selectedClass;
    var classSelect = document.getElementById('booking-class-select');
    var id = classSelect && classSelect.value;
    if (!id) return null;
    return getAllClasses().find(function (c) { return c.id === id; });
  }

  function closeBookingModal() {
    selectedSession = null;
    selectedClass = null;
    var sessionPicker = document.getElementById('booking-session-picker');
    var classPicker = document.getElementById('booking-class-picker');
    var summary = document.getElementById('booking-summary');
    var trainerRow = document.getElementById('booking-trainer-row');
    var slotRow = document.getElementById('booking-slot-row');
    if (sessionPicker) sessionPicker.style.display = 'none';
    if (classPicker) classPicker.style.display = 'none';
    if (summary) summary.style.display = 'block';
    if (trainerRow) trainerRow.style.display = '';
    if (slotRow) slotRow.style.display = '';
    var modal = document.getElementById('booking-modal');
    if (modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  function showConfirmation(msg) {
    var banner = document.getElementById('confirmation-banner');
    if (!banner) return;
    banner.textContent = msg;
    banner.classList.add('is-visible');
    setTimeout(function () { banner.classList.remove('is-visible'); }, 6000);
  }

  function renderCreateClassScreen() {
    setMinDate('class-date');
    var currentId = getCurrentTrainerId();
    var trainers = getTrainers();
    var trainer = trainers.find(function (t) { return t.id === currentId; });
    var nameDash = document.getElementById('trainer-name-dash');
    var bioDash = document.getElementById('trainer-bio-dash');
    var specDash = document.getElementById('trainer-specialties-dash');
    if (trainer) {
      if (nameDash) nameDash.value = trainer.name || '';
      if (bioDash) bioDash.value = trainer.bio || '';
      if (specDash) specDash.value = (trainer.specialties && trainer.specialties.join) ? trainer.specialties.join(', ') : (trainer.specialties || '');
    } else {
      if (nameDash) nameDash.value = '';
      if (bioDash) bioDash.value = '';
      if (specDash) specDash.value = '';
    }
    renderTrainerClasses();
    renderTrainerBookings();
  }

  function renderTrainerView() {
    renderCreateClassScreen();
  }

  function formatClassSize(n) {
    return (n === 1) ? 'One on one' : String(n);
  }

  function formatPrice(priceNum) {
    if (priceNum == null || isNaN(priceNum)) return '';
    return '$' + Number(priceNum).toFixed(2).replace(/\.?0+$/, '');
  }

  /** Normalize time for display: "09:00" -> "9:00 AM", "14:30" -> "2:30 PM"; pass-through if already like "9:00 AM". */
  function formatTimeForDisplay(timeStr) {
    if (!timeStr) return '';
    var match = String(timeStr).match(/^(\d{1,2}):(\d{2})$/);
    if (!match) return timeStr;
    var h = parseInt(match[1], 10);
    var m = match[2];
    var ampm = h >= 12 ? 'PM' : 'AM';
    var h12 = h % 12;
    if (h12 === 0) h12 = 12;
    return h12 + ':' + m + ' ' + ampm;
  }

  function renderTrainerClasses() {
    var list = document.getElementById('trainer-classes-list');
    if (!list) return;
    var currentId = getCurrentTrainerId();
    var trainers = getTrainers();
    var trainer = trainers.find(function (t) { return t.id === currentId; });
    var classes = (trainer && trainer.classes) ? trainer.classes.slice() : [];
    classes.sort(function (a, b) {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return (a.time || '').localeCompare(b.time || '');
    });

    list.innerHTML = classes.length === 0
      ? '<li style="color:var(--color-text-muted);">No classes yet. Create one above.</li>'
      : classes.map(function (c) {
          var pricePart = (c.priceNum != null && c.priceNum > 0) ? ' · ' + formatPrice(c.priceNum) : '';
          return '<li><span>' + escapeHtml(c.name) + '</span> — ' + formatClassSize(c.classSize || 1) + ' · ' + escapeHtml(c.date) + ' at ' + escapeHtml(formatTimeForDisplay(c.time)) + (c.duration ? ' · ' + (c.duration) + ' min' : '') + pricePart +
            ' <button type="button" class="btn btn-secondary" style="padding:0.25rem 0.5rem;font-size:0.8rem;" data-delete-class="' + escapeHtml(c.id) + '">Delete</button></li>';
        }).join('');

    list.querySelectorAll('[data-delete-class]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var classId = btn.getAttribute('data-delete-class');
        var trainers = getTrainers();
        var currentId = getCurrentTrainerId();
        var t = trainers.find(function (x) { return x.id === currentId; });
        if (!t || !t.classes) return;
        t.classes = t.classes.filter(function (c) { return c.id !== classId; });
        saveTrainers(trainers);
        renderTrainerClasses();
        renderClassOfferings();
        showConfirmation('Class deleted.');
      });
    });
  }

  function renderTrainerBookings() {
    var container = document.getElementById('trainer-bookings-list');
    if (!container) return;
    var currentId = getCurrentTrainerId();
    var bookings = getBookings().filter(function (b) { return b.trainerId === currentId; });
    bookings.sort(function (a, b) {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return (a.time || '').localeCompare(b.time || '');
    });
    if (bookings.length === 0) {
      container.innerHTML = '<p style="color:var(--color-text-muted);">No bookings yet.</p>';
      return;
    }
    container.innerHTML = '<ul class="slot-list">' + bookings.map(function (b) {
      var sessionLabel = b.className || b.sessionName || 'Class';
      var priceStr = (b.sessionPriceNum != null && b.sessionPriceNum > 0) ? ' · ' + formatPrice(b.sessionPriceNum) : (b.sessionPrice ? ' · ' + escapeHtml(b.sessionPrice) : '');
      return '<li>' + escapeHtml(sessionLabel) + ' — ' + escapeHtml(b.clientName) + ' / ' + escapeHtml(b.petName) +
        ' — ' + escapeHtml(b.date) + ' at ' + escapeHtml(formatTimeForDisplay(b.time)) + priceStr + '</li>';
    }).join('') + '</ul>';
  }

  function renderOwnerProfile() {
    var listEl = document.getElementById('owner-pets-list');
    var emptyEl = document.getElementById('owner-pets-empty');
    if (!listEl || !emptyEl) return;
    var user = getCurrentUser();
    if (!user) {
      emptyEl.textContent = 'Please log in to manage your pets.';
      emptyEl.style.display = 'block';
      listEl.innerHTML = '';
      return;
    }
    if (!Array.isArray(user.pets)) user.pets = [];
    var pets = user.pets.slice();
    if (!pets.length) {
      emptyEl.textContent = 'No pets saved yet.';
      emptyEl.style.display = 'block';
      listEl.innerHTML = '';
      return;
    }
    emptyEl.style.display = 'none';
    listEl.innerHTML = pets.map(function (p) {
      var tags = [];
      if (p.breed) tags.push(p.breed);
      if (p.size) tags.push(p.size.charAt(0).toUpperCase() + p.size.slice(1));
      if (p.vaccinated) tags.push('Vaccinations up to date');
      if (p.spayed) tags.push('Spayed / neutered');
      return '<li>' +
        '<span><strong>' + escapeHtml(p.name || '') + '</strong>' +
        (tags.length ? ' — ' + escapeHtml(tags.join(' · ')) : '') +
        '</span>' +
        '<button type="button" class="btn btn-secondary" style="padding:0.25rem 0.5rem;font-size:0.8rem;" data-remove-pet="' + escapeHtml(p.id) + '">Remove</button>' +
        '</li>';
    }).join('');

    listEl.querySelectorAll('[data-remove-pet]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var petId = btn.getAttribute('data-remove-pet');
        var users = getUsers();
        var current = getCurrentUser();
        if (!current) return;
        var u = users.find(function (x) { return x.id === current.id; });
        if (!u) return;
        u.pets = (u.pets || []).filter(function (p) { return p.id !== petId; });
        saveUsers(users);
        renderOwnerProfile();
        showConfirmation('Pet removed from your profile.');
      });
    });
  }

  function renderAdminView() {
    renderBookingsTable();
    var reportOutput = document.getElementById('report-output');
    if (reportOutput) reportOutput.innerHTML = '';
  }

  function renderBookingsTable() {
    var wrap = document.getElementById('bookings-table-wrap');
    if (!wrap) return;
    var bookings = getBookings();
    if (bookings.length === 0) {
      wrap.innerHTML = '<div class="bookings-empty">No bookings yet.</div>';
      return;
    }
    wrap.innerHTML =
      '<table class="bookings-table">' +
      '<thead><tr><th>Client</th><th>Pet</th><th>Class</th><th>Trainer</th><th>Date</th><th>Time</th><th>Price</th><th></th></tr></thead>' +
      '<tbody>' +
      bookings.map(function (b) {
        var className = b.className || b.sessionName || '—';
        var priceDisplay = (b.sessionPriceNum != null && b.sessionPriceNum > 0) ? formatPrice(b.sessionPriceNum) : (b.sessionPrice || '—');
        return '<tr><td>' + escapeHtml(b.clientName) + '</td><td>' + escapeHtml(b.petName) + '</td><td>' +
          escapeHtml(className) + '</td><td>' + escapeHtml(b.trainerName) + '</td><td>' + escapeHtml(b.date) + '</td><td>' + escapeHtml(formatTimeForDisplay(b.time)) + '</td><td>' + escapeHtml(priceDisplay) + '</td>' +
          '<td><button type="button" class="btn btn-secondary" style="padding:0.25rem 0.5rem;font-size:0.8rem;" data-delete-booking="' + escapeHtml(b.id) + '">Delete</button></td></tr>';
      }).join('') +
      '</tbody></table>';
    wrap.querySelectorAll('[data-delete-booking]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bookingId = btn.getAttribute('data-delete-booking');
        var bookings = getBookings().filter(function (b) { return b.id !== bookingId; });
        saveBookings(bookings);
        renderBookingsTable();
        showConfirmation('Booking deleted.');
      });
    });
  }

  function generateReport() {
    var bookings = getBookings();
    var totalRevenue = 0;
    var bySession = {};
    var byTrainer = {};

    // Customer return metrics
    var customerBookings = {};

    bookings.forEach(function (b) {
      var priceNum = b.sessionPriceNum || 0;
      totalRevenue += priceNum;
      var name = b.className || b.sessionName || 'Class';
      bySession[name] = (bySession[name] || 0) + 1;
      byTrainer[b.trainerName] = (byTrainer[b.trainerName] || 0) + 1;

      var customerKey = b.userId || (b.clientName + '|' + b.petName);
      if (customerKey) {
        customerBookings[customerKey] = (customerBookings[customerKey] || 0) + 1;
      }
    });

    var customerIds = Object.keys(customerBookings);
    var totalCustomers = customerIds.length;
    var returningCustomers = customerIds.filter(function (id) { return customerBookings[id] > 1; }).length;
    var returningPct = totalCustomers ? Math.round((returningCustomers / totalCustomers) * 100) : 0;

    // Projected revenue based on available sessions (remaining spots in all classes)
    var remainingRevenue = 0;
    var classes = getAllClasses();
    classes.forEach(function (c) {
      var priceNum = c.priceNum || 0;
      if (!priceNum) return;
      var capacity = c.classSize || 1;
      var bookedCount = getBookingsForClass(c.id).length;
      var remaining = Math.max(0, capacity - bookedCount);
      remainingRevenue += remaining * priceNum;
    });
    var projectedRevenue = totalRevenue + remainingRevenue;

    // Site commission (3%)
    var siteCutActual = totalRevenue * 0.03;
    var siteCutProjected = projectedRevenue * 0.03;

    var lines = [
      'PAWS & PROGRESS — TRAINING BOOKINGS REPORT',
      'Generated: ' + new Date().toLocaleString(),
      '',
      'SUMMARY',
      'Total bookings: ' + bookings.length,
      'Total unique customers: ' + totalCustomers,
      'Returning customers: ' + returningCustomers + ' (' + returningPct + '%)',
      'Total revenue: ' + formatPrice(totalRevenue),
      'Projected revenue (all spots filled): ' + formatPrice(projectedRevenue),
      'Remaining potential revenue: ' + formatPrice(remainingRevenue),
      'Site commission (3%) on actual: ' + formatPrice(siteCutActual),
      'Site commission (3%) on projected: ' + formatPrice(siteCutProjected),
      '',
      'BOOKINGS BY SESSION',
      Object.keys(bySession).sort().map(function (s) { return '  ' + s + ': ' + bySession[s]; }).join('\n') || '  (none)',
      '',
      'BOOKINGS BY TRAINER',
      Object.keys(byTrainer).sort().map(function (t) { return '  ' + t + ': ' + byTrainer[t]; }).join('\n') || '  (none)',
      '',
      'ALL BOOKINGS (Date order)',
      bookings
        .sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); })
        .map(function (b) {
          var name = b.className || b.sessionName || 'Class';
          var p = (b.sessionPriceNum != null && b.sessionPriceNum > 0) ? ' | ' + formatPrice(b.sessionPriceNum) : '';
          return '  ' + b.date + ' ' + b.time + ' | ' + name + ' | ' + b.clientName + ' / ' + b.petName + ' | ' + b.trainerName + p;
        })
        .join('\n') || '  (none)'
    ];

    var reportOutput = document.getElementById('report-output');
    if (reportOutput) {
      reportOutput.innerHTML =
        '<div class="report-box">' +
        '<h3>Summary</h3>' +
        '<div class="report-stats">' +
        '<div class="report-stat"><span class="value">' + bookings.length + '</span><br><span class="label">Total bookings</span></div>' +
        '<div class="report-stat"><span class="value">' + (totalCustomers || 0) + '</span><br><span class="label">Customers</span></div>' +
        '<div class="report-stat"><span class="value">' + returningCustomers + '</span><br><span class="label">Returning</span></div>' +
        '<div class="report-stat"><span class="value">' + formatPrice(totalRevenue) + '</span><br><span class="label">Revenue</span></div>' +
        '<div class="report-stat"><span class="value">' + formatPrice(projectedRevenue) + '</span><br><span class="label">Projected</span></div>' +
        '<div class="report-stat"><span class="value">' + formatPrice(siteCutActual) + '</span><br><span class="label">Site 3% (actual)</span></div>' +
        '</div>' +
        '</div>' +
        '<div class="report-box">' +
        '<h3>Full report</h3>' +
        '<pre>' + escapeHtml(lines.join('\n')) + '</pre>' +
        '</div>';
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    ensureDemoTrainer();
    ensureDemoUser();
    renderHeader();
    showScreen('screen-home');

    document.getElementById('nav-home').addEventListener('click', function (e) { e.preventDefault(); showScreen('screen-home'); });
    document.getElementById('nav-login').addEventListener('click', openLoginModal);
    document.getElementById('nav-signup').addEventListener('click', openSignupModal);
    document.getElementById('nav-book').addEventListener('click', function () { openBookingModal(null); });
    document.getElementById('nav-owner-profile').addEventListener('click', function () { showScreen('screen-owner-profile'); });
    document.getElementById('nav-create-class').addEventListener('click', function () { showScreen('screen-create-class'); });
    document.getElementById('nav-reports').addEventListener('click', function () { showScreen('screen-reports'); });
    document.getElementById('nav-logout').addEventListener('click', function () {
      setCurrentUserId(null);
      showConfirmation('Logged out.');
      renderHeader();
      showScreen('screen-home');
    });

    var classDetailBack = document.getElementById('class-detail-back');
    if (classDetailBack) {
      classDetailBack.addEventListener('click', function () {
        showScreen('screen-home');
      });
    }
    var classDetailBook = document.getElementById('class-detail-book');
    if (classDetailBook) {
      classDetailBook.addEventListener('click', function () {
        if (!selectedDetailClass) {
          showScreen('screen-home');
          return;
        }
        openBookingModalForClass(selectedDetailClass);
      });
    }

    document.getElementById('login-modal-close').addEventListener('click', closeLoginModal);
    document.getElementById('login-modal').addEventListener('click', function (e) { if (e.target.id === 'login-modal') closeLoginModal(); });
    document.getElementById('signup-modal-close').addEventListener('click', closeSignupModal);
    document.getElementById('signup-modal').addEventListener('click', function (e) { if (e.target.id === 'signup-modal') closeSignupModal(); });

    document.getElementById('login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (document.getElementById('login-email').value || '').trim();
      var password = document.getElementById('login-password').value;
      var users = getUsers();
      var user = users.find(function (u) { return u.email === email && u.password === password; });
      if (!user) {
        showConfirmation('Invalid email or password.');
        return;
      }
      setCurrentUserId(user.id);
      closeLoginModal();
      document.getElementById('login-form').reset();
      renderHeader();
      showConfirmation('Logged in as ' + user.name + '.');
    });

    document.getElementById('signup-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('signup-name').value || '').trim();
      var email = (document.getElementById('signup-email').value || '').trim();
      var password = document.getElementById('signup-password').value;
      var role = document.getElementById('signup-role').value;
      var users = getUsers();
      if (users.some(function (u) { return u.email === email; })) {
        showConfirmation('An account with this email already exists.');
        return;
      }
      var userId = generateId();
      var trainerId = '';
      if (role === 'trainer' || role === 'admin') {
        var trainers = getTrainers();
        trainerId = generateId();
        trainers.push({
          id: trainerId,
          name: name,
          bio: '',
          specialties: [],
          classes: []
        });
        saveTrainers(trainers);
      }
      users.push({ id: userId, name: name, email: email, password: password, role: role, trainerId: trainerId || undefined, pets: [] });
      saveUsers(users);
      setCurrentUserId(userId);
      closeSignupModal();
      document.getElementById('signup-form').reset();
      renderHeader();
      showConfirmation('Account created. You are logged in.');
    });

    var heroBookBtn = document.getElementById('hero-book-btn');
    if (heroBookBtn) heroBookBtn.addEventListener('click', function () { openBookingModal(null); });

    document.getElementById('modal-close').addEventListener('click', closeBookingModal);
    document.getElementById('booking-modal').addEventListener('click', function (e) {
      if (e.target.id === 'booking-modal') closeBookingModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeBookingModal();
    });

    document.getElementById('booking-form').addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var cls = getBookingModalClass();
      if (!cls) {
        var classSelect = document.getElementById('booking-class-select');
        if (classSelect && classSelect.value) {
          onBookingClassSelected();
          cls = getBookingModalClass();
        }
        if (!cls) {
          showConfirmation('Please select a class first.');
          return false;
        }
      }
      var clientName = (document.getElementById('client-name').value || '').trim();
      var petName = (document.getElementById('pet-name').value || '').trim();
      if (!clientName || !petName) {
        showConfirmation('Please enter your name and your pet\'s name.');
        return false;
      }

      var classesToBook = [cls];
      var packageCheckbox = document.getElementById('booking-package-all');
      if (packageCheckbox && packageCheckbox.checked && cls.packageId && cls.packageCount > 1) {
        classesToBook = getAllClasses().filter(function (c) { return c.packageId === cls.packageId; })
          .sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });
      }

      var bookings = getBookings();
      var bookedCount = 0;
      classesToBook.forEach(function (oneClass) {
        var currentBookingsForClass = getBookingsForClass(oneClass.id);
        var capacityForClass = oneClass.classSize || 1;
        if (currentBookingsForClass.length >= capacityForClass) return;
        bookings.push({
          id: generateId(),
          userId: getCurrentUserId(),
          classId: oneClass.id,
          className: oneClass.name,
          trainerId: oneClass.trainerId,
          trainerName: oneClass.trainerName,
          sessionName: oneClass.name,
          clientName: clientName,
          petName: petName,
          date: oneClass.date,
          time: oneClass.time,
          sessionPrice: oneClass.price || formatPrice(oneClass.priceNum != null ? oneClass.priceNum : 0),
          sessionPriceNum: oneClass.priceNum != null ? Number(oneClass.priceNum) : 0
        });
        bookedCount += 1;
      });

      if (bookedCount === 0) {
        showConfirmation('All selected sessions are full. Please choose another class.');
        renderClassOfferings();
        return false;
      }

      saveBookings(bookings);
      closeBookingModal();
      if (bookedCount === 1) {
        showConfirmation('Booking confirmed! ' + clientName + ', ' + cls.name + ' with ' + cls.trainerName + '.');
      } else {
        showConfirmation('Booking confirmed for ' + bookedCount + ' sessions in this package for ' + clientName + '.');
      }
      renderClassOfferings();
      return false;
    });

    var detailReviewForm = document.getElementById('class-detail-review-form');
    if (detailReviewForm) {
      detailReviewForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!selectedDetailClass) return;
        var user = getCurrentUser();
        if (!user) {
          showConfirmation('Please log in to leave a review.');
          return;
        }
        var ratingSelect = document.getElementById('class-detail-review-rating');
        var commentInput = document.getElementById('class-detail-review-comment');
        var rating = ratingSelect ? parseInt(ratingSelect.value, 10) || 0 : 0;
        var comment = (commentInput && commentInput.value || '').trim();
        if (!rating || rating < 1 || rating > 5) {
          showConfirmation('Please choose a rating between 1 and 5.');
          return;
        }
        var reviews = getReviews();
        reviews.push({
          id: generateId(),
          userId: getCurrentUserId(),
          classId: selectedDetailClass.id,
          trainerId: selectedDetailClass.trainerId,
          clientName: user.name,
          rating: rating,
          comment: comment,
          createdAt: Date.now()
        });
        saveReviews(reviews);
        renderClassDetail();
        if (ratingSelect) ratingSelect.value = '';
        if (commentInput) commentInput.value = '';
        showConfirmation('Thanks for your review!');
        renderClassOfferings();
      });
    }

    var ownerPetForm = document.getElementById('owner-pet-form');
    if (ownerPetForm) {
      ownerPetForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var user = getCurrentUser();
        if (!user) {
          showConfirmation('Please log in to save your pets.');
          return;
        }
        var nameInput = document.getElementById('owner-pet-name');
        var breedInput = document.getElementById('owner-pet-breed');
        var sizeSelect = document.getElementById('owner-pet-size');
        var vaccinatedInput = document.getElementById('owner-pet-vaccinated');
        var spayedInput = document.getElementById('owner-pet-spayed');
        var petName = (nameInput && nameInput.value || '').trim();
        var breed = (breedInput && breedInput.value || '').trim();
        if (!petName || !breed) {
          showConfirmation('Please enter your pet\'s name and breed.');
          return;
        }
        var users = getUsers();
        var u = users.find(function (x) { return x.id === user.id; });
        if (!u) return;
        if (!Array.isArray(u.pets)) u.pets = [];
        u.pets.push({
          id: generateId(),
          name: petName,
          breed: breed,
          size: sizeSelect ? sizeSelect.value : '',
          vaccinated: !!(vaccinatedInput && vaccinatedInput.checked),
          spayed: !!(spayedInput && spayedInput.checked)
        });
        saveUsers(users);
        if (nameInput) nameInput.value = '';
        if (breedInput) breedInput.value = '';
        if (sizeSelect) sizeSelect.value = '';
        if (vaccinatedInput) vaccinatedInput.checked = false;
        if (spayedInput) spayedInput.checked = false;
        renderOwnerProfile();
        showConfirmation('Pet saved to your profile.');
      });
    }

    document.getElementById('trainer-profile-form-dashboard').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('trainer-name-dash').value || '').trim();
      var bio = (document.getElementById('trainer-bio-dash').value || '').trim();
      var specText = (document.getElementById('trainer-specialties-dash').value || '').trim();
      var specialties = specText ? specText.split(',').map(function (s) { return s.trim(); }).filter(Boolean) : [];
      var currentId = getCurrentTrainerId();
      var trainers = getTrainers();
      var t = trainers.find(function (x) { return x.id === currentId; });
      if (!t) return;
      t.name = name;
      t.bio = bio;
      t.specialties = specialties;
      saveTrainers(trainers);
      showConfirmation('Profile saved.');
      renderTrainerClasses();
    });

    document.getElementById('booking-class-select').addEventListener('change', onBookingClassSelected);

    (function () {
      var breedInput = document.getElementById('class-breed-input');
      var addBreedBtn = document.getElementById('class-add-breed');
      var breedsList = document.getElementById('class-breeds-list');
      if (addBreedBtn && breedInput && breedsList) {
        addBreedBtn.addEventListener('click', function () {
          var val = (breedInput.value || '').trim();
          if (!val) return;
          var li = document.createElement('li');
          li.setAttribute('data-breed', val);
          li.style.display = 'inline-flex';
          li.style.alignItems = 'center';
          li.style.marginRight = '0.5rem';
          li.style.marginBottom = '0.25rem';
          li.innerHTML = '<span style="margin-right:0.25rem;">' + escapeHtml(val) + '</span><button type="button" class="btn btn-secondary" style="padding:0.1rem 0.35rem;font-size:0.75rem;">×</button>';
          li.querySelector('button').addEventListener('click', function () { li.remove(); });
          breedsList.appendChild(li);
          breedInput.value = '';
        });
      }
      var filterApply = document.getElementById('filter-apply');
      var filterClear = document.getElementById('filter-clear');
      if (filterApply) filterApply.addEventListener('click', function () { renderClassOfferings(); });
      if (filterClear) {
        filterClear.addEventListener('click', function () {
          ['filter-date-from', 'filter-date-to', 'filter-time-from', 'filter-time-to', 'filter-duration-min', 'filter-duration-max', 'filter-size-min', 'filter-size-max', 'filter-breed'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.value = '';
          });
          renderClassOfferings();
        });
      }
      var filterToggle = document.getElementById('filter-toggle-btn');
      var filterPanel = document.getElementById('sessions-filters');
      if (filterToggle && filterPanel) {
        filterToggle.addEventListener('click', function () {
          var isHidden = filterPanel.style.display === 'none';
          filterPanel.style.display = isHidden ? 'block' : 'none';
          filterToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          filterToggle.textContent = isHidden ? 'Hide filters' : 'Show filters';
        });
      }
    })();

    document.getElementById('create-class-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('class-name');
      var descInput = document.getElementById('class-description');
      var sizeInput = document.getElementById('class-size');
      var dateInput = document.getElementById('class-date');
      var timeInput = document.getElementById('class-time');
      var durationInput = document.getElementById('class-duration');
      var breedsList = document.getElementById('class-breeds-list');
      var name = (nameInput && nameInput.value || '').trim();
      var description = (descInput && descInput.value || '').trim();
      var classSize = sizeInput ? Math.max(1, parseInt(sizeInput.value, 10) || 1) : 1;
      var date = dateInput && dateInput.value;
      var time = timeInput && timeInput.value;
      var duration = durationInput ? (parseInt(durationInput.value, 10) || 0) : 0;
      var breeds = [];
      if (breedsList) {
        breedsList.querySelectorAll('[data-breed]').forEach(function (el) { breeds.push(el.getAttribute('data-breed')); });
      }
      var priceInput = document.getElementById('class-price');
      var priceNum = priceInput ? (parseFloat(priceInput.value, 10) || 0) : 0;
      var priceDisplay = priceNum > 0 ? formatPrice(priceNum) : '';
      var isPackage = !!(document.getElementById('class-is-package') && document.getElementById('class-is-package').checked);
      var packageCountInput = document.getElementById('class-package-count');
      var packageCount = isPackage ? (packageCountInput ? parseInt(packageCountInput.value, 10) || 0 : 0) : 1;
      if (!name || !date || !time) {
        showConfirmation('Please fill in class name, date, and time.');
        return;
      }
      if (priceNum < 30) {
        showConfirmation('Price must be at least $30.');
        return;
      }
      if (isPackage && packageCount < 2) {
        showConfirmation('Package sessions must be at least 2 when creating a package.');
        return;
      }
      var currentId = getCurrentTrainerId();
      var trainers = getTrainers();
      var t = trainers.find(function (x) { return x.id === currentId; });
      if (!t) {
        showConfirmation('Save your profile first, then create a class.');
        return;
      }
      if (!t.classes) t.classes = [];
      var baseDate = date ? new Date(date + 'T00:00:00') : null;
      var sessionsToCreate = isPackage ? packageCount : 1;
      var packageId = isPackage ? generateId() : null;
      for (var i = 0; i < sessionsToCreate; i++) {
        var dateForSession = date;
        if (isPackage && baseDate) {
          var dCopy = new Date(baseDate.getTime());
          dCopy.setDate(dCopy.getDate() + (7 * i));
          var yy = dCopy.getFullYear();
          var mm = String(dCopy.getMonth() + 1).padStart(2, '0');
          var dd = String(dCopy.getDate()).padStart(2, '0');
          dateForSession = yy + '-' + mm + '-' + dd;
        }
        var clsObj = {
          id: generateId(),
          name: name,
          description: description,
          classSize: classSize,
          date: dateForSession,
          time: time,
          duration: duration > 0 ? duration : undefined,
          breeds: breeds.length ? breeds : undefined,
          price: priceDisplay,
          priceNum: priceNum > 0 ? priceNum : undefined
        };
        if (isPackage) {
          clsObj.packageId = packageId;
          clsObj.packageIndex = i + 1;
          clsObj.packageCount = sessionsToCreate;
        }
        t.classes.push(clsObj);
      }
      saveTrainers(trainers);
      if (nameInput) nameInput.value = '';
      if (descInput) descInput.value = '';
      if (dateInput) dateInput.value = '';
      if (timeInput) timeInput.value = '';
      if (durationInput) durationInput.value = '';
      if (priceInput) priceInput.value = '';
      if (packageCountInput) packageCountInput.value = '';
      var packageCheckbox = document.getElementById('class-is-package');
      if (packageCheckbox) packageCheckbox.checked = false;
      if (breedsList) breedsList.innerHTML = '';
      renderTrainerClasses();
      renderClassOfferings();
      showConfirmation('Class created. Pet owners can now book it.');
    });

    document.querySelectorAll('.admin-tabs [data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tab = btn.getAttribute('data-tab');
        document.querySelectorAll('.admin-tabs .btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        document.getElementById('admin-bookings').style.display = tab === 'bookings' ? 'block' : 'none';
        document.getElementById('admin-reports').style.display = tab === 'reports' ? 'block' : 'none';
        if (tab === 'reports') generateReport();
      });
    });
  });
})();
