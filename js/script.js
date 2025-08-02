// 페이지 로드 이후 에니메이션용 클래스 부여
window.addEventListener('load', () => {
  // phonemockup.png 이미지에 .phone-mockup-image 클래스가 붙어있다고 가정
  document.querySelectorAll('.service-cards, .main-dog-bottom')
          .forEach(el => el.classList.add('entry-zoom'));
});

