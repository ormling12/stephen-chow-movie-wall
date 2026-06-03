/**
 * 电影推荐墙 - 核心功能脚本
 * 包含电影数据、筛选、搜索、排序、收藏、弹窗、画廊等功能
 */

// 周星驰经典电影数据模块
const moviesData = [
    {
        id: 1,
        title: '功夫',
        titleEn: 'Kung Fu Hustle',
        year: 2004,
        genre: 'action',
        genreLabel: '功夫',
        rating: 8.9,
        director: '周星驰',
        description: '一个小混混立志成为黑道大哥，却意外卷入江湖恩怨，最终成为一代武学宗师。',
        review: '能力越大，责任越大',
        tagline: '天下武功，无坚不摧',
        poster: 'https://picsum.photos/seed/kungfu/400/600',
        popularity: 99
    },
    {
        id: 2,
        title: '大话西游之大圣娶亲',
        titleEn: 'A Chinese Odyssey Part Two: Cinderella',
        year: 1995,
        genre: 'comedy',
        genreLabel: '无厘头',
        rating: 9.2,
        director: '刘镇伟',
        description: '至尊宝为救白晶晶穿越五百年，遇到紫霞仙子，上演一段爱恨交织的经典爱情故事。',
        review: '我的意中人是盖世英雄',
        tagline: '爱你一万年',
        poster: 'https://picsum.photos/seed/odyssey/400/600',
        popularity: 98
    },
    {
        id: 3,
        title: '喜剧之王',
        titleEn: 'King of Comedy',
        year: 1999,
        genre: 'comedy',
        genreLabel: '喜剧',
        rating: 8.8,
        director: '周星驰',
        description: '一个热爱演戏的跑龙套演员尹天仇，在追求梦想的路上经历种种挫折与感动。',
        review: '我养你啊',
        tagline: '努力！奋斗！',
        poster: 'https://picsum.photos/seed/comedyking/400/600',
        popularity: 97
    },
    {
        id: 4,
        title: '唐伯虎点秋香',
        titleEn: 'Flirting Scholar',
        year: 1993,
        genre: 'comedy',
        genreLabel: '喜剧',
        rating: 8.7,
        director: '李力持',
        description: '江南四大才子之首唐伯虎，为追求华府丫鬟秋香，混入华府当仆人。',
        review: '风华绝代，万人敬仰',
        tagline: '别人笑我太疯癫',
        poster: 'https://picsum.photos/seed/scholar/400/600',
        popularity: 96
    },
    {
        id: 5,
        title: '九品芝麻官',
        titleEn: 'Hail the Judge',
        year: 1994,
        genre: 'comedy',
        genreLabel: '喜剧',
        rating: 8.7,
        director: '王晶',
        description: '包龙星从九品芝麻官一路逆袭，为戚秦氏翻案，与贪官污吏斗智斗勇。',
        review: '贪官要奸，清官要更奸',
        tagline: '我全都要',
        poster: 'https://picsum.photos/seed/judge/400/600',
        popularity: 95
    },
    {
        id: 6,
        title: '少林足球',
        titleEn: 'Shaolin Soccer',
        year: 2001,
        genre: 'action',
        genreLabel: '功夫',
        rating: 8.7,
        director: '周星驰',
        description: '少林弟子星将少林功夫融入足球，组建球队参加全国足球大赛。',
        review: '人没有梦想，和咸鱼有什么区别',
        tagline: '黄金右脚',
        poster: 'https://picsum.photos/seed/soccer/400/600',
        popularity: 94
    },
    {
        id: 7,
        title: '食神',
        titleEn: 'The God of Cookery',
        year: 1996,
        genre: 'comedy',
        genreLabel: '喜剧',
        rating: 8.6,
        director: '周星驰',
        description: '食神史蒂芬·周被徒弟陷害后跌落谷底，最终凭借一碗叉烧饭东山再起。',
        review: '只要用心，人人都是食神',
        tagline: '黯然销魂饭',
        poster: 'https://picsum.photos/seed/cookery/400/600',
        popularity: 93
    },
    {
        id: 8,
        title: '国产凌凌漆',
        titleEn: 'From Beijing with Love',
        year: 1994,
        genre: 'comedy',
        genreLabel: '无厘头',
        rating: 8.3,
        director: '周星驰、李力持',
        description: '国产特工凌凌漆奉命调查恐龙骨架被盗案，上演一出出荒诞搞笑的戏码。',
        review: '就算是一条内裤，一张卫生纸都有它的用处',
        tagline: '猪肉王子',
        poster: 'https://picsum.photos/seed/spy/400/600',
        popularity: 92
    }
];

// 全局变量
let currentFilter = 'all';
let currentSort = 'popularity';
let currentSearch = '';
let favorites = [];
let currentMovie = null;
let galleryIndex = 0;

// DOM元素
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sortSelect');
const moviesGrid = document.getElementById('moviesGrid');
const loading = document.getElementById('loading');
const modalOverlay = document.getElementById('modalOverlay');
const modal = document.getElementById('modal');
const closeBtn = document.getElementById('closeBtn');
const modalTitle = document.getElementById('modalTitle');
const modalRating = document.getElementById('modalRating');
const modalYear = document.getElementById('modalYear');
const modalGenre = document.getElementById('modalGenre');
const modalDescription = document.getElementById('modalDescription');
const modalDirector = document.getElementById('modalDirector');
const modalReview = document.getElementById('modalReview');
const modalPoster = document.getElementById('modalPoster');
const addToFavoritesBtn = document.getElementById('addToFavorites');
const shareMovieBtn = document.getElementById('shareMovie');
const galleryOverlay = document.getElementById('galleryOverlay');
const galleryClose = document.getElementById('galleryClose');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');
const galleryImage = document.getElementById('galleryImage');
const toast = document.getElementById('toast');

/**
 * 初始化函数
 */
function init() {
    // 加载收藏数据
    loadFavorites();
    // 绑定事件监听
    bindEvents();
    // 渲染电影列表
    renderMovies();
}

/**
 * 加载收藏数据
 */
function loadFavorites() {
    const saved = localStorage.getItem('movieFavorites');
    if (saved) {
        favorites = JSON.parse(saved);
    }
}

/**
 * 保存收藏数据
 */
function saveFavorites() {
    localStorage.setItem('movieFavorites', JSON.stringify(favorites));
}

/**
 * 绑定事件监听
 */
function bindEvents() {
    // 搜索输入事件
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase();
        renderMovies();
    });

    // 筛选按钮点击事件
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderMovies();
        });
    });

    // 排序选择事件
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderMovies();
    });

    // 弹窗关闭事件
    closeBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // 画廊关闭事件
    galleryClose.addEventListener('click', closeGallery);
    galleryOverlay.addEventListener('click', (e) => {
        if (e.target === galleryOverlay) closeGallery();
    });

    // 画廊导航事件
    galleryPrev.addEventListener('click', showPrevImage);
    galleryNext.addEventListener('click', showNextImage);

    // 键盘事件
    document.addEventListener('keydown', handleKeydown);

    // 收藏按钮事件
    addToFavoritesBtn.addEventListener('click', toggleFavorite);

    // 分享按钮事件
    shareMovieBtn.addEventListener('click', shareMovie);
}

/**
 * 键盘事件处理
 */
function handleKeydown(e) {
    if (e.key === 'Escape') {
        closeModal();
        closeGallery();
    }
    if (galleryOverlay.style.display === 'block') {
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    }
}

/**
 * 筛选和排序电影
 */
function filterAndSortMovies() {
    let filtered = [...moviesData];

    // 搜索筛选
    if (currentSearch) {
        filtered = filtered.filter(movie => 
            movie.title.toLowerCase().includes(currentSearch) ||
            movie.titleEn.toLowerCase().includes(currentSearch)
        );
    }

    // 分类筛选
    if (currentFilter !== 'all') {
        filtered = filtered.filter(movie => movie.genre === currentFilter);
    }

    // 排序
    switch (currentSort) {
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        case 'year':
            filtered.sort((a, b) => b.year - a.year);
            break;
        case 'popularity':
        default:
            filtered.sort((a, b) => b.popularity - a.popularity);
            break;
    }

    return filtered;
}

/**
 * 渲染电影列表
 */
function renderMovies() {
    const filteredMovies = filterAndSortMovies();

    // 显示加载状态
    loading.style.display = 'block';
    moviesGrid.innerHTML = '';

    // 模拟加载延迟
    setTimeout(() => {
        loading.style.display = 'none';

        if (filteredMovies.length === 0) {
            moviesGrid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 4rem; color: var(--text-secondary);">
                    <i class="fas fa-film" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                    <p>暂无匹配的电影</p>
                </div>
            `;
            return;
        }

        // 渲染电影卡片
        filteredMovies.forEach(movie => {
            const isFavorite = favorites.some(fav => fav.id === movie.id);
            const card = createMovieCard(movie, isFavorite);
            moviesGrid.appendChild(card);
        });
    }, 300);
}

/**
 * 创建电影卡片
 */
function createMovieCard(movie, isFavorite) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.dataset.id = movie.id;
    
    card.innerHTML = `
        <div class="movie-poster" data-poster="${movie.poster}">
            <img data-src="${movie.poster}" alt="${movie.title}" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 600' fill='%231a1a1a'%3E%3Crect width='400' height='600' fill='%231a1a1a'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%233d3d3d' font-size='14' font-family='serif'%3E${movie.title}%3C/text%3E%3C/svg%3E">
            <div class="movie-overlay">
                <button class="play-btn" onclick="event.stopPropagation(); openGallery(${movie.id})">
                    <i class="fas fa-search-plus"></i>
                </button>
            </div>
            ${isFavorite ? '<i class="fas fa-heart favorite-icon" style="position: absolute; top: 10px; right: 10px; color: #dc143c; font-size: 1.2rem;"></i>' : ''}
        </div>
        <div class="movie-info">
            <h3 class="movie-title" title="${movie.title}">${movie.title}</h3>
            <p class="movie-tagline">"${movie.review}"</p>
            <div class="movie-meta">
                <span class="movie-rating">
                    <i class="fas fa-star"></i> ${movie.rating}
                </span>
                <span class="movie-year">${movie.year}</span>
            </div>
            <span class="movie-genre">${movie.genreLabel}</span>
        </div>
    `;

    // 点击卡片显示详情
    card.addEventListener('click', () => openModal(movie));

    return card;
}

/**
 * 打开电影详情弹窗
 */
function openModal(movie) {
    currentMovie = movie;
    
    modalTitle.textContent = movie.title;
    modalRating.innerHTML = `<i class="fas fa-star"></i> ${movie.rating}`;
    modalYear.textContent = movie.year;
    modalGenre.textContent = movie.genreLabel;
    modalDirector.textContent = `导演：${movie.director}`;
    modalDescription.textContent = movie.description;
    modalReview.textContent = movie.review || '暂无感受分享';
    modalPoster.src = movie.poster;

    // 更新收藏按钮状态
    const isFavorite = favorites.some(fav => fav.id === movie.id);
    addToFavoritesBtn.innerHTML = isFavorite 
        ? '<i class="fas fa-heart"></i> 取消收藏' 
        : '<i class="far fa-heart"></i> 收藏';
    addToFavoritesBtn.classList.toggle('btn-secondary', isFavorite);
    addToFavoritesBtn.classList.toggle('btn-primary', !isFavorite);

    // 更新点赞数
    likeCount.textContent = likes[movie.id] || 0;
    likeMovie.classList.remove('liked');

    // 显示弹窗
    modalOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

/**
 * 关闭电影详情弹窗
 */
function closeModal() {
    modalOverlay.style.display = 'none';
    document.body.style.overflow = '';
    currentMovie = null;
}

/**
 * 打开画廊预览
 */
function openGallery(movieId) {
    const movies = filterAndSortMovies();
    galleryIndex = movies.findIndex(m => m.id === movieId);
    
    if (galleryIndex !== -1) {
        galleryImage.src = movies[galleryIndex].poster;
        updateGalleryInfo(movies);
        galleryOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

/**
 * 更新画廊信息
 */
function updateGalleryInfo(movies) {
    const galleryTitle = document.getElementById('galleryTitle');
    const galleryIndexEl = document.getElementById('galleryIndex');
    
    if (galleryTitle && galleryIndexEl) {
        galleryTitle.textContent = movies[galleryIndex].title;
        galleryIndexEl.textContent = `${galleryIndex + 1}/${movies.length}`;
    }
}

/**
 * 关闭画廊预览
 */
function closeGallery() {
    galleryOverlay.style.display = 'none';
    document.body.style.overflow = '';
}

/**
 * 显示上一张图片
 */
function showPrevImage() {
    const movies = filterAndSortMovies();
    galleryIndex = (galleryIndex - 1 + movies.length) % movies.length;
    galleryImage.src = movies[galleryIndex].poster;
    updateGalleryInfo(movies);
}

/**
 * 显示下一张图片
 */
function showNextImage() {
    const movies = filterAndSortMovies();
    galleryIndex = (galleryIndex + 1) % movies.length;
    galleryImage.src = movies[galleryIndex].poster;
    updateGalleryInfo(movies);
}

/**
 * 切换收藏状态
 */
function toggleFavorite() {
    if (!currentMovie) return;

    const index = favorites.findIndex(fav => fav.id === currentMovie.id);
    
    if (index === -1) {
        // 添加收藏
        favorites.push(currentMovie);
        showToast('已添加到收藏', 'success');
        addToFavoritesBtn.innerHTML = '<i class="fas fa-heart"></i> 取消收藏';
        addToFavoritesBtn.classList.remove('btn-primary');
        addToFavoritesBtn.classList.add('btn-secondary');
    } else {
        // 移除收藏
        favorites.splice(index, 1);
        showToast('已从收藏移除', 'info');
        addToFavoritesBtn.innerHTML = '<i class="far fa-heart"></i> 收藏';
        addToFavoritesBtn.classList.remove('btn-secondary');
        addToFavoritesBtn.classList.add('btn-primary');
    }

    // 保存到本地存储
    saveFavorites();
    // 更新卡片上的收藏图标
    updateFavoriteIcons();
}

/**
 * 更新卡片上的收藏图标
 */
function updateFavoriteIcons() {
    document.querySelectorAll('.movie-card').forEach(card => {
        const movieId = parseInt(card.dataset.id);
        const isFavorite = favorites.some(fav => fav.id === movieId);
        const favIcon = card.querySelector('.favorite-icon');
        
        if (isFavorite && !favIcon) {
            const icon = document.createElement('i');
            icon.className = 'fas fa-heart favorite-icon';
            icon.style.cssText = 'position: absolute; top: 10px; right: 10px; color: #e50914; font-size: 1.2rem;';
            card.querySelector('.movie-poster').appendChild(icon);
        } else if (!isFavorite && favIcon) {
            favIcon.remove();
        }
    });
}

/**
 * 分享电影
 */
function shareMovie() {
    if (!currentMovie) return;

    const shareUrl = `${window.location.origin}${window.location.pathname}?movie=${currentMovie.id}`;
    const shareText = `推荐电影：${currentMovie.title} (${currentMovie.year}) - 评分 ${currentMovie.rating}`;

    if (navigator.share) {
        // 使用原生分享API
        navigator.share({
            title: currentMovie.title,
            text: shareText,
            url: shareUrl
        }).then(() => {
            showToast('分享成功', 'success');
        }).catch(() => {
            copyToClipboard(shareUrl);
        });
    } else {
        // 回退到复制链接
        copyToClipboard(shareUrl);
    }
}

/**
 * 复制到剪贴板
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('链接已复制到剪贴板', 'success');
    }).catch(() => {
        // 降级方案
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('链接已复制到剪贴板', 'success');
    });
}

/**
 * 显示Toast通知
 */
function showToast(message, type = 'info') {
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

/**
 * 处理URL参数
 */
function handleUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const movieId = params.get('movie');
    
    if (movieId) {
        const movie = moviesData.find(m => m.id === parseInt(movieId));
        if (movie) {
            setTimeout(() => openModal(movie), 500);
        }
    }
}

// 留言数据
let comments = [];

// 点赞数据
let likes = {};

// DOM元素扩展
const backToTop = document.getElementById('backToTop');
const progressBar = document.getElementById('progressBar');
const commentName = document.getElementById('commentName');
const commentContent = document.getElementById('commentContent');
const submitComment = document.getElementById('submitComment');
const commentsList = document.getElementById('commentsList');
const likeMovie = document.getElementById('likeMovie');
const likeCount = document.getElementById('likeCount');

/**
 * 初始化留言板
 */
function initComments() {
    // 从localStorage加载留言
    const savedComments = localStorage.getItem('movieComments');
    if (savedComments) {
        comments = JSON.parse(savedComments);
    } else {
        // 初始化一些示例留言
        comments = [
            {
                id: 1,
                name: '星爷粉丝',
                content: '星爷的电影百看不厌，每次看都有新感悟！',
                time: '2024-01-15 10:30',
                likes: 5
            },
            {
                id: 2,
                name: '喜剧爱好者',
                content: '《喜剧之王》真的是笑中带泪，尹天仇的坚持让人感动。',
                time: '2024-01-14 15:45',
                likes: 12
            },
            {
                id: 3,
                name: '影迷小王',
                content: '大话西游永远的神！那句"爱你一万年"太经典了！',
                time: '2024-01-13 09:20',
                likes: 28
            }
        ];
        localStorage.setItem('movieComments', JSON.stringify(comments));
    }
    renderComments();
}

/**
 * 渲染留言列表
 */
function renderComments() {
    if (comments.length === 0) {
        commentsList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">暂无留言，快来发表你的看法吧！</p>';
        return;
    }

    commentsList.innerHTML = comments.map(comment => `
        <div class="comment-item" data-id="${comment.id}">
            <div class="comment-header">
                <span class="comment-name">${comment.name}</span>
                <span class="comment-time">${comment.time}</span>
            </div>
            <p class="comment-content">${comment.content}</p>
            <div class="comment-actions">
                <button onclick="likeComment(${comment.id})">
                    <i class="fas fa-thumbs-up"></i> ${comment.likes}
                </button>
            </div>
        </div>
    `).join('');
}

/**
 * 发表留言
 */
function submitCommentHandler() {
    const name = commentName.value.trim();
    const content = commentContent.value.trim();

    if (!name || !content) {
        showToast('请填写昵称和留言内容', 'error');
        return;
    }

    const newComment = {
        id: Date.now(),
        name,
        content,
        time: new Date().toLocaleString('zh-CN'),
        likes: 0
    };

    comments.unshift(newComment);
    localStorage.setItem('movieComments', JSON.stringify(comments));
    renderComments();

    // 清空表单
    commentName.value = '';
    commentContent.value = '';

    showToast('留言发表成功', 'success');
}

/**
 * 点赞留言
 */
function likeComment(commentId) {
    const comment = comments.find(c => c.id === commentId);
    if (comment) {
        comment.likes++;
        localStorage.setItem('movieComments', JSON.stringify(comments));
        renderComments();
    }
}

/**
 * 初始化点赞数据
 */
function initLikes() {
    const savedLikes = localStorage.getItem('movieLikes');
    if (savedLikes) {
        likes = JSON.parse(savedLikes);
    } else {
        // 初始化电影点赞数
        moviesData.forEach(movie => {
            likes[movie.id] = Math.floor(Math.random() * 100) + 50;
        });
        localStorage.setItem('movieLikes', JSON.stringify(likes));
    }
}

/**
 * 电影点赞
 */
function handleLikeMovie() {
    if (!currentMovie) return;

    if (!likes[currentMovie.id]) {
        likes[currentMovie.id] = 0;
    }
    likes[currentMovie.id]++;
    localStorage.setItem('movieLikes', JSON.stringify(likes));
    
    likeCount.textContent = likes[currentMovie.id];
    likeMovie.classList.add('liked');
    
    showToast('点赞成功！', 'success');
}

/**
 * 图片懒加载
 */
function initLazyLoad() {
    const lazyImages = document.querySelectorAll('.movie-poster img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    lazyImages.forEach(img => {
        if (img.dataset.src) {
            imageObserver.observe(img);
        } else {
            img.classList.add('loaded');
        }
    });
}

/**
 * 返回顶部
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/**
 * 页面滚动处理
 */
function handleScroll() {
    // 显示/隐藏返回顶部按钮
    if (window.scrollY > 300) {
        backToTop.style.display = 'flex';
    } else {
        backToTop.style.display = 'none';
    }

    // 更新进度条
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${scrollPercent}%`;
}

/**
 * 初始化事件监听
 */
function initEvents() {
    // 留言提交
    submitComment.addEventListener('click', submitCommentHandler);

    // 点赞按钮
    likeMovie.addEventListener('click', handleLikeMovie);

    // 返回顶部
    backToTop.addEventListener('click', scrollToTop);

    // 页面滚动
    window.addEventListener('scroll', handleScroll);
}

/**
 * 更新弹窗点赞数
 */
function updateModalLikes() {
    if (currentMovie) {
        likeCount.textContent = likes[currentMovie.id] || 0;
        likeMovie.classList.remove('liked');
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    init();
    handleUrlParams();
    initComments();
    initLikes();
    initLazyLoad();
    initEvents();
});

// 导出函数供HTML调用
window.likeComment = likeComment;