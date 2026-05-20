/**
 * 浪漫表白爱心界面 - JavaScript交互逻辑
 * 功能：爱心脉动动画、文字渐显、点击交互、背景音乐播放、粒子效果
 */

document.addEventListener('DOMContentLoaded', function() {
    initBackgroundDecorations();
    initHeartInteraction();
    initMusicPlayer();
    initRevealButton();
});

/**
 * 初始化背景装饰
 */
function initBackgroundDecorations() {
    createStars();
    createFloatingHearts();
    createMeteors();
    createParticles();
}

/**
 * 创建星星装饰
 */
function createStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 80;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = (Math.random() * 4 + 2) + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        starsContainer.appendChild(star);
    }
}

/**
 * 创建漂浮爱心装饰
 */
function createFloatingHearts() {
    const heartsContainer = document.getElementById('heartsFloating');
    const heartCount = 20;
    const heartEmojis = ['❤️', '💗', '💖', '💕', '💘', '💝'];
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
        heart.style.animationDelay = Math.random() * 10 + 's';
        heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
        
        heartsContainer.appendChild(heart);
    }
}

/**
 * 创建流星效果
 */
function createMeteors() {
    const meteorsContainer = document.getElementById('meteors');
    
    function createMeteor() {
        const meteor = document.createElement('div');
        meteor.className = 'meteor';
        
        meteor.style.left = (Math.random() * 60 + 20) + '%';
        meteor.style.animationDelay = Math.random() * 0.5 + 's';
        meteor.style.animationDuration = (Math.random() * 2 + 3) + 's';
        
        meteorsContainer.appendChild(meteor);
        
        setTimeout(() => {
            meteor.remove();
        }, 5000);
    }
    
    createMeteor();
    setInterval(() => {
        if (Math.random() > 0.7) {
            createMeteor();
        }
    }, 3000);
}

/**
 * 创建粒子效果
 */
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 6 + 4) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

/**
 * 初始化爱心交互
 */
function initHeartInteraction() {
    const heartWrapper = document.getElementById('heartWrapper');
    const heart = document.getElementById('heart');
    
    heartWrapper.addEventListener('click', function(e) {
        createRipple(e, heartWrapper);
        
        heart.style.transform = 'scale(1.3)';
        setTimeout(() => {
            heart.style.transform = 'scale(1)';
        }, 300);
        
        revealSurprise();
    });
    
    heartWrapper.addEventListener('mouseenter', function() {
        heart.style.animation = 'pulse 0.4s ease-in-out infinite';
    });
    
    heartWrapper.addEventListener('mouseleave', function() {
        heart.style.animation = 'pulse 1.2s ease-in-out infinite';
    });
}

/**
 * 创建点击涟漪效果
 */
function createRipple(e, container) {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    container.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

/**
 * 显示惊喜信息
 */
function revealSurprise() {
    const surpriseContainer = document.getElementById('surpriseContainer');
    const isActive = surpriseContainer.classList.contains('active');
    
    if (!isActive) {
        surpriseContainer.classList.add('active');
        createCelebrationHearts();
    }
}

/**
 * 创建庆祝爱心效果
 */
function createCelebrationHearts() {
    const container = document.querySelector('.container');
    const celebrationCount = 30;
    const heartEmojis = ['❤️', '💗', '💖', '💕', '💘', '💝', '💞'];
    
    for (let i = 0; i < celebrationCount; i++) {
        const heart = document.createElement('div');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.position = 'fixed';
        heart.style.fontSize = (Math.random() * 35 + 15) + 'px';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '-50px';
        heart.style.zIndex = '100';
        heart.style.pointerEvents = 'none';
        heart.style.animation = `fall ${Math.random() * 3 + 2}s ease-in forwards`;
        
        heart.style.setProperty('--fall-x', (Math.random() - 0.5) * 300 + 'px');
        heart.style.setProperty('--fall-rotate', (Math.random() * 720 - 360) + 'deg');
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}

/**
 * 添加下落动画样式
 */
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes fall {
        0% {
            transform: translateY(0) translateX(0) rotate(0deg) scale(0.5);
            opacity: 0;
        }
        20% {
            opacity: 1;
            transform: translateY(20vh) translateX(var(--fall-x, 0px)) rotate(var(--fall-rotate, 90deg)) scale(1);
        }
        100% {
            transform: translateY(100vh) translateX(calc(var(--fall-x, 0px) * 2)) rotate(var(--fall-rotate, 360deg)) scale(0.3);
            opacity: 0;
        }
    }
`;
document.head.appendChild(styleSheet);

/**
 * 初始化音乐播放器
 */
function initMusicPlayer() {
    const musicBtn = document.getElementById('musicBtn');
    const audio = document.getElementById('backgroundMusic');
    let isPlaying = false;
    
    musicBtn.addEventListener('click', function() {
        if (!isPlaying) {
            audio.play().then(() => {
                isPlaying = true;
                musicBtn.textContent = '⏸️ 暂停音乐';
                musicBtn.classList.add('playing');
            }).catch(error => {
                console.log('音乐播放失败:', error);
                alert('请先点击页面任意位置以启用音频播放');
            });
        } else {
            audio.pause();
            isPlaying = false;
            musicBtn.textContent = '🎵 播放音乐';
            musicBtn.classList.remove('playing');
        }
    });
    
    document.body.addEventListener('click', function firstClickHandler() {
        if (!isPlaying) {
            audio.play().then(() => {
                isPlaying = true;
                musicBtn.textContent = '⏸️ 暂停音乐';
                musicBtn.classList.add('playing');
            }).catch(error => {
                console.log('自动播放失败，等待用户手动点击');
            });
        }
        document.body.removeEventListener('click', firstClickHandler);
    }, { once: true });
    
    audio.addEventListener('ended', function() {
        audio.currentTime = 0;
        audio.play();
    });
}

/**
 * 初始化揭示按钮
 */
function initRevealButton() {
    const revealBtn = document.getElementById('revealBtn');
    
    revealBtn.addEventListener('click', function() {
        revealSurprise();
        
        revealBtn.textContent = '💗 爱意已传达';
        revealBtn.style.background = 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)';
        revealBtn.disabled = true;
        
        setTimeout(() => {
            revealBtn.textContent = '💖 点击爱心查看惊喜';
            revealBtn.style.background = 'linear-gradient(135deg, #ff4757 0%, #ff6b9d 100%)';
            revealBtn.disabled = false;
        }, 3000);
    });
}

/**
 * 页面加载完成后的欢迎效果
 */
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});