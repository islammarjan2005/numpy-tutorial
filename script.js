// Lightweight enhancement: highlight selected surah.
document.querySelectorAll('.surahs li').forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.orb').forEach((orb) => orb.classList.remove('active'));
    item.querySelector('.orb').classList.add('active');
  });
});
