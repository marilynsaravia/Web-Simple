tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        script: ['"Petit Formal Script"', 'cursive'],
        code: ['"Google Sans Code"', 'monospace'],
      },
      colors: {
        'sand': '#E5E0D8',
        'stone': '#4A4A4A',
        'deep-blue': '#2C3E50',
        'warn-white': '#FAFAFA',
        'taupe-accent': '#B8A99A',
      }
    }
  }
}

window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  const textElements = header.querySelectorAll('a:not(.hamburger-line), span:not(.hamburger-line)');
  const hamburgerLines = header.querySelectorAll('.hamburger-line');

  if (window.scrollY > 50) {
    header.classList.add('bg-white', 'shadow-sm');
    header.classList.remove('bg-transparent');
        
    textElements.forEach(el => {
      el.classList.add('text-deep-blue');
      el.classList.remove('text-white');
    });
        
    hamburgerLines.forEach(line => {
      line.classList.add('bg-deep-blue');
      line.classList.remove('bg-white');
    });
        
  } else {
    header.classList.add('bg-transparent');
    header.classList.remove('bg-white', 'shadow-sm');
        
    textElements.forEach(el => {
      el.classList.add('text-white');
      el.classList.remove('text-deep-blue');
    });
        
    hamburgerLines.forEach(line => {
      line.classList.add('bg-white');
      line.classList.remove('bg-deep-blue');
    });
  }
});

function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  const hamburger = document.getElementById('hamburger');
   
  if (menu.classList.contains('hidden')) {
    menu.classList.remove('hidden');
    menu.classList.add('flex');
    setTimeout(() => {
      menu.classList.add('opacity-100');
    }, 10);
  } else {
    menu.classList.remove('opacity-100');
    setTimeout(() => {
      menu.classList.add('hidden');
      menu.classList.remove('flex');
    }, 300); 
  }  
  hamburger.classList.toggle('opacity-0');
document.body.classList.toggle('menu-open');
}

function openModal(src) {
  document.getElementById('modal-img').src = src;
  document.getElementById('image-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('image-modal').classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 1000, 
    once: true,     
    offset: 100,    
    easing: 'ease-in-out' 
  });
});

