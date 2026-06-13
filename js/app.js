/* Santorini Travel Landing Page - Custom JS Script */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. NAVBAR SCROLL TRANSITION ---
  const navbar = document.getElementById('mainNavbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  // Initial check on load
  handleScroll();


  // --- 2. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once animated, no need to track it anymore
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px' // triggers slightly before entering viewport
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  // --- 3. PHOTO GALLERY FILTERING ---
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active classes on buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.dataset.filter;

      galleryItems.forEach(item => {
        const itemCategory = item.dataset.category;
        
        // Dynamic animation transition for gallery filter
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          // Small timeout to allow transition to trigger
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 400); // matches the transition duration
        }
      });
    });
  });


  // --- 4. GALLERY LIGHTBOX MODAL ---
  const lightboxModalEl = document.getElementById('lightboxModal');
  const lightboxModal = new bootstrap.Modal(lightboxModalEl);
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxTag = document.getElementById('lightboxTag');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.gallery-item-img');
      const title = item.querySelector('.gallery-item-title').textContent;
      const tag = item.querySelector('.gallery-item-tag').textContent;

      // Prefill Lightbox Elements
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTitle.textContent = title;
      lightboxTag.textContent = tag;

      // Open Modal
      lightboxModal.show();
    });
  });


  // --- 5. BOOKING MODAL PRE-FILL FROM PACKAGE BUTTONS ---
  const bookingModalEl = document.getElementById('bookingModal');
  const bookingModal = new bootstrap.Modal(bookingModalEl);
  const bookingPackageSelect = document.getElementById('bookingPackage');

  const bookBtns = document.querySelectorAll('.book-package-btn');
  bookBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const pkgCode = btn.dataset.package;
      if (pkgCode) {
        bookingPackageSelect.value = pkgCode;
        // Trigger calculation update
        updateEstimator();
      }
    });
  });


  // --- 6. LIVE BOOKING PRICE ESTIMATOR ---
  const guestsInput = document.getElementById('bookingGuests');
  const btnDecrement = document.getElementById('btnDecrement');
  const btnIncrement = document.getElementById('btnIncrement');
  
  const addonCruise = document.getElementById('addonCruise');
  const addonWine = document.getElementById('addonWine');
  const addonTransfer = document.getElementById('addonTransfer');

  const calcPackageName = document.getElementById('calcPackageName');
  const calcPackageTotal = document.getElementById('calcPackageTotal');
  const calcAddonsTotal = document.getElementById('calcAddonsTotal');
  const calcEstimatedTotal = document.getElementById('calcEstimatedTotal');

  // Increment & Decrement Guests
  btnDecrement.addEventListener('click', () => {
    let val = parseInt(guestsInput.value) || 2;
    if (val > 1) {
      guestsInput.value = val - 1;
      updateEstimator();
    }
  });

  btnIncrement.addEventListener('click', () => {
    let val = parseInt(guestsInput.value) || 2;
    if (val < 12) {
      guestsInput.value = val + 1;
      updateEstimator();
    }
  });

  guestsInput.addEventListener('input', () => {
    let val = parseInt(guestsInput.value);
    if (isNaN(val) || val < 1) guestsInput.value = 1;
    if (val > 12) guestsInput.value = 12;
    updateEstimator();
  });

  // Event Listeners for changes in pricing inputs
  bookingPackageSelect.addEventListener('change', updateEstimator);
  addonCruise.addEventListener('change', updateEstimator);
  addonWine.addEventListener('change', updateEstimator);
  addonTransfer.addEventListener('change', updateEstimator);

  function updateEstimator() {
    const selectedOption = bookingPackageSelect.options[bookingPackageSelect.selectedIndex];
    const guests = parseInt(guestsInput.value) || 1;
    
    let basePrice = 0;
    let packageName = 'No Package Selected';

    if (selectedOption && selectedOption.value) {
      basePrice = parseFloat(selectedOption.dataset.basePrice) || 0;
      packageName = selectedOption.text.split(' ($')[0]; // get plain package name
    }

    const packageTotal = basePrice * guests;
    
    // Addon calculation formulas:
    // Cruise: $150 per person
    // Wine: $90 per person
    // Transfer: $50 flat fee per trip
    let addonsTotal = 0;
    if (addonCruise.checked) addonsTotal += 150 * guests;
    if (addonWine.checked) addonsTotal += 90 * guests;
    if (addonTransfer.checked) addonsTotal += 50;

    const estimatedTotal = packageTotal + addonsTotal;

    // Format to Currency
    const formatCurrency = (val) => {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
    };

    // Update fields in Box
    calcPackageName.textContent = `${packageName} (x${guests} guests)`;
    calcPackageTotal.textContent = formatCurrency(packageTotal);
    calcAddonsTotal.textContent = formatCurrency(addonsTotal);
    calcEstimatedTotal.textContent = formatCurrency(estimatedTotal);
  }

  // Set default estimator values on page load
  updateEstimator();


  // --- 7. FORM VALIDATION & SUCCESS TOAST FEEDBACK ---
  const contactForm = document.getElementById('contactForm');
  const bookingForm = document.getElementById('bookingForm');
  const newsletterForm = document.getElementById('newsletterForm');

  const contactToast = new bootstrap.Toast(document.getElementById('contactSuccessToast'));
  const bookingToast = new bootstrap.Toast(document.getElementById('bookingSuccessToast'));

  // Setup Datepicker limit to prevent selecting past dates
  const bookingDateInput = document.getElementById('bookingDate');
  if (bookingDateInput) {
    const today = new Date().toISOString().split('T')[0];
    bookingDateInput.setAttribute('min', today);
  }

  // Generic Validator function
  const validateForm = (form, successToast, onComplete) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      
      if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add('was-validated');
      } else {
        // Success flow
        form.classList.remove('was-validated');
        successToast.show();
        form.reset();
        
        if (onComplete) {
          onComplete();
        }
      }
    }, false);
  };

  // Bind Contact form
  validateForm(contactForm, contactToast);

  // Bind Booking Form
  validateForm(bookingForm, bookingToast, () => {
    // Hide modal on successful booking validation
    bookingModal.hide();
    // Reset pricing calculator to defaults
    updateEstimator();
  });

  // Newsletter Form Success Handler (simple alert/feedback)
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (newsletterForm.checkValidity()) {
      alert('Thank you for subscribing to our Santorini travel newsletters!');
      newsletterForm.reset();
    }
  });

});
