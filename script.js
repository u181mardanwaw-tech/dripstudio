// =============================
// MENU MOBILNE
// =============================
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('open');
}

// Zamknij menu po kliknięciu linku
document.querySelectorAll('.nav-links a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

// =============================
// FILTROWANIE PRODUKTÓW
// =============================
function filterProducts(kategoria, przycisk) {
  // Zaktualizuj aktywny przycisk
  document.querySelectorAll('.filtr-btn').forEach(function(btn) {
    btn.classList.remove('active');
  });
  przycisk.classList.add('active');

  // Pokaż/ukryj produkty
  document.querySelectorAll('.produkt-karta').forEach(function(karta) {
    if (kategoria === 'all' || karta.dataset.kat === kategoria) {
      karta.classList.remove('hidden');
    } else {
      karta.classList.add('hidden');
    }
  });
}

// =============================
// DODAJ DO KOSZYKA
// =============================
function dodajDoKoszyka(przycisk) {
  // Animacja przycisku
  przycisk.textContent = '✓ Dodano!';
  przycisk.style.background = '#3AB26B';
  przycisk.style.borderColor = '#3AB26B';
  przycisk.style.color = '#F5F2ED';

  // Reset po 2 sekundach
  setTimeout(function() {
    przycisk.textContent = '+ Dodaj';
    przycisk.style.background = '';
    przycisk.style.borderColor = '';
    przycisk.style.color = '';
  }, 2000);

  // Pokaż toast
  pokazToast();
}

function pokazToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');

  setTimeout(function() {
    toast.classList.remove('show');
  }, 2500);
}

// =============================
// FORMULARZ KONTAKTOWY
// =============================
function wyslijFormularz() {
  const imie = document.getElementById('imie').value.trim();
  const email = document.getElementById('email').value.trim();
  const wiadomosc = document.getElementById('wiadomosc').value.trim();
  const status = document.getElementById('form-status');

  // Walidacja
  if (!imie || !email || !wiadomosc) {
    status.textContent = '⚠ Wypełnij wszystkie pola.';
    status.style.color = '#E84040';
    return;
  }

  if (!email.includes('@')) {
    status.textContent = '⚠ Podaj poprawny adres e-mail.';
    status.style.color = '#E84040';
    return;
  }

  // Sukces
  status.textContent = '✓ Wiadomość wysłana! Odpiszemy w ciągu 24h.';
  status.style.color = '#3AB26B';

  // Wyczyść pola
  document.getElementById('imie').value = '';
  document.getElementById('email').value = '';
  document.getElementById('wiadomosc').value = '';

  // Ukryj komunikat po 4 sekundach
  setTimeout(function() {
    status.textContent = '';
  }, 4000);
}

// =============================
// ANIMACJE FADE-IN PRZY SCROLLU
// =============================
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      // Opóźnienie dla każdego elementu z rzędu
      const kartki = entry.target.parentElement.querySelectorAll('.fade-in');
      let indeks = Array.from(kartki).indexOf(entry.target);
      if (indeks === -1) indeks = 0;

      setTimeout(function() {
        entry.target.classList.add('visible');
      }, indeks * 100);

      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll('.fade-in').forEach(function(el) {
  observer.observe(el);
});
