// IMAGE VIEWER (used on posters.html, logos.html, photography.html)
// Click any .ph image to see it big. Click anywhere or press Esc to close.
const box = document.getElementById('lb');
const bigImg = box ? box.querySelector('img') : null;
function closeBox() { box.hidden = true; bigImg.src = ''; }

if (box) document.querySelectorAll('.ph').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const small = btn.querySelector('img');
    bigImg.src = small.src;
    bigImg.alt = small.alt;
    box.hidden = false;
  });
});
if (box) box.addEventListener('click', closeBox);
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeBox(); });
