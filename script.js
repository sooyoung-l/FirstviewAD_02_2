// 롤링 애니메이션은 CSS @keyframes로 처리

const scrollViewport = document.querySelector('.main-scroll-viewport');
const adBanner       = document.getElementById('smartChannelAd');

function resetRollerAnimation() {
  const list  = adBanner.querySelector('.sca-list');
  const items = adBanner.querySelectorAll('.sca-item');
  const targets = [list, ...items];

  // animation 제거 → reflow → 재적용으로 처음부터 재생
  targets.forEach(el => { el.style.animation = 'none'; });
  adBanner.offsetHeight; // reflow
  targets.forEach(el => { el.style.animation = ''; });
}

function onScroll() {
  if (scrollViewport.scrollTop > 0) {
    adBanner.classList.add('is-expanded');
  } else {
    adBanner.classList.remove('is-expanded');
    resetRollerAnimation();
  }
}

scrollViewport.addEventListener('scroll', onScroll, { passive: true });
