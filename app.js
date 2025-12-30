// Get DOM elements
let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');
let carouselDom = document.querySelector('.carousel');
let SliderDom = carouselDom.querySelector('.carousel .list');
let thumbnailBorderDom = document.querySelector('.carousel .thumbnail');
let thumbnailItemsDom = thumbnailBorderDom.querySelectorAll('.item');
let timeDom = document.querySelector('.carousel .time');

let timeRunning = 3000;
let runTimeOut;
let autoRunTimeout;

thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);

nextDom.onclick = function(){
    showSlider('next');    
    clearInterval(autoRunTimeout);
    autoRun();
}

prevDom.onclick = function(){
    showSlider('prev');    
    clearInterval(autoRunTimeout);
    autoRun();
}

function showSlider(type) {
    let SliderItemsDom = SliderDom.querySelectorAll('.carousel .list .item');
    let thumbnailItemsDom = document.querySelectorAll('.carousel .thumbnail .item');
    
    if(type === 'next'){
        SliderDom.appendChild(SliderItemsDom[0]);
        thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
        carouselDom.classList.add('next');
    } else {
        SliderDom.prepend(SliderItemsDom[SliderItemsDom.length - 1]);
        thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
        carouselDom.classList.add('prev');
    }

    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning);

    // Reset time animation
    timeDom.style.animation = 'none';
    setTimeout(() => {
        timeDom.style.animation = '';
        timeDom.style.animation = 'timeline 6s linear forwards';
    }, 50);
}

function autoRun() {
    autoRunTimeout = setInterval(() => {
        timeDom.style.animation = 'timeline 6s linear forwards';
        showSlider('next');
    }, 6000);
}

function initThumbnailEvents() {
    const thumbnails = document.querySelectorAll('.thumbnail .item');
    
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', () => {
            let SliderItemsDom = SliderDom.querySelectorAll('.carousel .list .item');
            let currentItem = SliderItemsDom[0];
            let currentIndex = Array.from(SliderItemsDom).indexOf(currentItem);
            let targetIndex = index;

            let moveSteps = targetIndex - currentIndex;
            if (moveSteps > 0) {
                for (let i = 0; i < moveSteps; i++) {
                    showSlider('next');
                }
            } else if (moveSteps < 0) {
                for (let i = 0; i < Math.abs(moveSteps); i++) {
                    showSlider('prev');
                }
            }
            clearInterval(autoRunTimeout);
            autoRun();
        });
    });
}

initThumbnailEvents();
autoRun();

carouselDom.addEventListener('mouseenter', () => {
    clearInterval(autoRunTimeout);
});

carouselDom.addEventListener('mouseleave', () => {
    autoRun();
});