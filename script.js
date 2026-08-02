// Music player functionality
const bgMusic = document.getElementById('bgMusic');
const muteBtn = document.getElementById('muteBtn');

// Try to autoplay music when page loads
document.addEventListener('DOMContentLoaded', () => {
    bgMusic.volume = 0.3;
    bgMusic.play().catch(e => {
        console.log('Autoplay prevented:', e);
    });
    
    // 禁用滚动导航
    document.body.style.overflow = 'hidden';
    
    // 导航菜单点击事件
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            document.getElementById(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

// Mute button functionality
muteBtn.addEventListener('click', () => {
    bgMusic.muted = !bgMusic.muted;
    muteBtn.classList.toggle('muted');
});

// Cherry blossom animation
function createCherryBlossom() {
    const blossom = document.createElement('div');
    blossom.classList.add('cherry-blossom');
    blossom.innerHTML = '❀';
    blossom.style.left = Math.random() * 100 + 'vw';
    blossom.style.setProperty('--random-x', Math.random() * 0.4 - 0.2);
    blossom.style.animationDuration = Math.random() * 5 + 5 + 's';
    document.body.appendChild(blossom);

    setTimeout(() => {
        blossom.remove();
    }, 10000);
}

setInterval(createCherryBlossom, 300);

// Music player functionality
const musicPlayer = document.querySelector('.music-player');
const playBtn = document.querySelector('.play-btn');
const progressBar = document.querySelector('.progress-bar');
const progress = document.querySelector('.progress');
const currentTimeEl = document.querySelector('.current-time');
const durationEl = document.querySelector('.duration');

const music = new Audio('天狗食兔 - 新宝岛 (44秒Live片段).ogg');
music.preload = 'none'; // 仅在用户点击播放时才加载音频，避免首屏预拉取

// Play/pause toggle
playBtn.addEventListener('click', () => {
    if(music.paused) {
        music.play();
        playBtn.textContent = '⏸';
    } else {
        music.pause();
        playBtn.textContent = '⏵';
    }
});

// Update progress bar
music.addEventListener('timeupdate', () => {
    const { currentTime, duration } = music;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    
    // Update time display
    currentTimeEl.textContent = formatTime(currentTime);
    if(duration) {
        durationEl.textContent = formatTime(duration);
    }
});

// Click on progress bar to seek
progressBar.addEventListener('click', (e) => {
    const width = progressBar.clientWidth;
    const clickX = e.offsetX;
    const duration = music.duration;
    music.currentTime = (clickX / width) * duration;
});

// Format time
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Gallery functionality
// 创建画廊项并计算所需克隆次数
const galleryContainer = document.querySelector('.gallery-rows');
const galleryItems = [
    '20220324212123_66c37.jpg',
    '20220522082016_95645.jpg',
    '825FC0C995F7688501E98537E10E2292.jpg',
    'B9F4A28CC25356572B24D568C4EFF406.jpg',
    'IMG_0835_1.jpg',
    'R-C.jpg',
    'v2-2ecfd881de325b26e861790b7ebe3216_r.jpg',
    '微信图片_20241020204314.jpg',
    '微信图片_20241020204322.jpg',
    '微信图片_20241020204332.jpg',
    '微信图片_20241020204503.jpg',
    '微信图片_20250319175225.jpg'
];

// 创建画廊项：复制两组相同的图片，配合 keyframes 平移 -50% 实现无缝循环流动
function createGalleryItems() {
    for (let group = 0; group < 2; group++) {
        galleryItems.forEach(item => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';

            const img = document.createElement('img');
            img.src = item;
            img.alt = 'Gallery image';
            img.decoding = 'async'; // 不阻塞渲染线程解码；循环流动需所有图片就位，故不懒加载

            galleryItem.appendChild(img);
            galleryContainer.appendChild(galleryItem);
        });
    }
}

createGalleryItems();