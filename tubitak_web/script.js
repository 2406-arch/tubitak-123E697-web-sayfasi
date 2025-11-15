document.addEventListener('DOMContentLoaded', function() {
  // Active link functionality
  var links = document.querySelectorAll('.nav-menu a');
  if (!links.length) return;

  var pathname = window.location.pathname;
  var current = pathname.split('/').filter(Boolean).pop() || 'index.html';
  current = current.split('?')[0].split('#')[0];

  links.forEach(function(link) {
    var href = link.getAttribute('href') || '';
    var file = href.split('/').pop().split('?')[0].split('#')[0];
    if (file === current) {
      link.classList.add('active');
    }
  });

  // Sticky nav-menu functionality
  var navMenu = document.querySelector('.nav-menu');
  var heroSection = document.querySelector('.hero');
  
  if (navMenu && heroSection) {
    var navMenuRect = navMenu.getBoundingClientRect();
    var navMenuTop = navMenu.offsetTop;
    var navMenuHeight = navMenu.offsetHeight;
    
    function handleScroll() {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (scrollTop > navMenuTop) {
        navMenu.classList.add('sticky');
        // Add padding to body to prevent content jump
        document.body.style.paddingTop = navMenuHeight + 'px';
      } else {
        navMenu.classList.remove('sticky');
        document.body.style.paddingTop = '0';
      }
    }
    
    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
  }
});

