let scroll = document.querySelector('.scroll');
let body = document.querySelector('body');
let progressScroll = document.querySelector('.progressScroll');
let centerCircle = document.querySelector('.centerMain');
let centerValue = document.querySelector('.centerValue');
let circleLength = centerCircle.getTotalLength();

centerCircle.style.strokeDasharray = circleLength;
centerCircle.style.strokeDashoffset = circleLength;

window.addEventListener('scroll', function() {
  let totalHeight = body.clientHeight - window.innerHeight;
  let scrollTop = window.scrollY;
  let result = Math.round((scrollTop / totalHeight) * 100);

  // top bar update
  progressScroll.style.width = result + '%';

  // scroll button show/hide
  if (scrollTop > 200) {
    scroll.classList.add('scroll-active');
  } else {
    scroll.classList.remove('scroll-active');
  }

  // circular progress update
  let offset = circleLength - (result / 100) * circleLength;
  centerCircle.style.strokeDashoffset = offset;
  centerValue.textContent = result + '%';
});
