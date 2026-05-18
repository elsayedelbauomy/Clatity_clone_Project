// prevent bubbling 
const prevent = document.getElementById("prevent");
const dropdownMenu2 = document.querySelector('.dropdown-menue2');

prevent.addEventListener('click', function (e) {
  e.stopPropagation();
  prevent.nextElementSibling.classList.toggle('act')
  dropdownMenu2.classList.toggle('top');
});

// active class for navbar

const links = document.querySelectorAll('.collapse > .navbar-nav > li > a');

links.forEach((link) => {
  link.addEventListener('click', function (e) {
    links.forEach((li) => {
      li.classList.remove('active');
    });
    e.target.classList.add('active')
  })
});
// toggler function 
const toggler = document.getElementById('toggler');
const navbarSupportedContent = document.getElementById('navbarSupportedContent');

toggler.addEventListener('click', function () {
  navbarSupportedContent.classList.toggle('show')
});

// counter interval function 
const counter = document.querySelectorAll('.counter .count');

function getCount(el) {
  let goal = el.dataset.count;
  let count = setInterval(() => {
    el.textContent++
    if (el.textContent == goal) {
      clearInterval(count)
    }
  }, 2000 / goal);
};

counter.forEach((count) => {
  getCount(count)
})

// filter list function 
const filterList = document.querySelectorAll('.fillter-list li');
const portfolio = document.querySelectorAll('.portfolio  .row > div ');

filterList.forEach((li) => {
  li.addEventListener('click', filter)
});

function filter(e) {
  filterList.forEach((li) => {
    li.classList.remove('active');
  });
  e.target.classList.add('active');
  let dataName = e.target.dataset.filter;
  portfolio.forEach((card) => {
    if (!card.classList.contains(dataName)) {
      card.style.opacity = '0'; 
      setTimeout(() => {
        card.style.display = 'none';
      },400)
    } else {
      card.style.display = 'block';
      setTimeout(() => {
        card.style.opacity = '1'; 
      },400)
    }
  })
}

// slide gallery function 
const arrayGallery = ['./img/portfolio/portfolio-7.webp',
  './img/portfolio/portfolio-8.webp',
  './img/portfolio/portfolio-9.webp',
  './img/portfolio/portfolio-10.webp',
  './img/portfolio/portfolio-11.webp',
  './img/portfolio/portfolio-12.webp',
]
const overlay = document.querySelector('.overlay')
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('eye')) {
    scrollTo({
      top: 2890,
      behavior: 'smooth'
    });
    createSlide(e.target);
    overlay.style.display = 'block';
    const imgslide = document.querySelector('.imgslide');
    let counterSlide = arrayGallery.indexOf(imgslide.dataset.img);
    if (counterSlide == 0) {
      document.querySelector('.arrLeft').style.opacity = .5;
    }
    if (counterSlide == arrayGallery.length - 1) {
      document.querySelector('.arrRight').style.opacity = .5;
    }
    
  }
  if (e.target.classList.contains('close')) {
    e.target.parentElement.remove();
    overlay.style.display = 'none';
  }
  if (e.target.classList.contains('arrRight')) { 
    clickRight(e.target);
  }
  if (e.target.classList.contains('arrLeft')) {
    clickLeft(e.target)
  }
});

function createSlide(info) {
  // box 
  const box = document.createElement('div');
  box.classList.add('box', 'd-flex', 'align-items-center','position-absolute');
  // arrow left
  const arrowLeft = document.createElement('i');
  arrowLeft.classList.add('fa-solid', 'fa-angle-left','arrLeft');
  // arrow right
  const arrowRight = document.createElement('i');
  arrowRight.classList.add('fa-solid', 'fa-angle-right','arrRight');
  // img 
  const img = document.createElement('img');
  img.src = info.dataset.image;
  img.classList.add('imgslide')
  img.setAttribute('data-img',info.dataset.image)
  // close 
  const close = document.createElement('i');
  close.classList.add("fa-solid", "fa-xmark",'position-absolute','close');
  box.appendChild(arrowLeft);
  box.appendChild(img);
  box.appendChild(arrowRight);
  box.appendChild(close);
  document.querySelector('.portfolio').appendChild(box);
};

function clickRight(e) {
      const imgslide = document.querySelector('.imgslide');
    let counterSlide = arrayGallery.indexOf(imgslide.dataset.img) ;
    if (counterSlide < arrayGallery.length - 1) {
      counterSlide++;
      imgslide.src = arrayGallery[counterSlide];
      imgslide.dataset.img = arrayGallery[counterSlide];
      document.querySelector('.arrLeft').style.opacity = 1;
    } else {
      e.style.opacity = .5;
    }
}

function clickLeft(e) {
  const imgslide = document.querySelector('.imgslide');
  let counterSlide = arrayGallery.indexOf(imgslide.dataset.img);
  if (counterSlide > 0) {
    counterSlide--;
    imgslide.src = arrayGallery[counterSlide];
    imgslide.dataset.img = arrayGallery[counterSlide];
    e.style.opacity = 1;
    document.querySelector('.arrRight').style.opacity = 1;
  } else {
    e.style.opacity = .5
  }
}
// swiper function
  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }
window.addEventListener("load", initSwiper);
// create goup events
const goUp = document.getElementById('goUp');
window.addEventListener('scroll', () => {
  if (this.scrollY >= 250) {
    goUp.style.opacity = 1;
  } else {
    goUp.style.opacity = 0;
  }
});
goUp.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
  behavior: 'smooth' //
  })
})