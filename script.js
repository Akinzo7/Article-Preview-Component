 const shareBtn = document.querySelector('.share button');
  const share = document.querySelector('.share');

  shareBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent the document click below from firing immediately
    share.classList.toggle('active');
  });

  // Optional but recommended: close the popup when clicking anywhere else
  document.addEventListener('click', (e) => {
    if (!share.contains(e.target)) {
      share.classList.remove('active');
    }
  });