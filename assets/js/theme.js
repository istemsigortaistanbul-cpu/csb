var _typeof =
	typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol'
		? function (obj) {
				return typeof obj;
		  }
		: function (obj) {
				return obj && typeof Symbol === 'function' && obj.constructor === Symbol && obj !== Symbol.prototype
					? 'symbol'
					: typeof obj;
		  };

var _createClass = (function () {
	function defineProperties(target, props) {
		for (var i = 0; i < props.length; i++) {
			var descriptor = props[i];
			descriptor.enumerable = descriptor.enumerable || false;
			descriptor.configurable = true;
			if ('value' in descriptor) descriptor.writable = true;
			Object.defineProperty(target, descriptor.key, descriptor);
		}
	}
	return function (Constructor, protoProps, staticProps) {
		if (protoProps) defineProperties(Constructor.prototype, protoProps);
		if (staticProps) defineProperties(Constructor, staticProps);
		return Constructor;
	};
})();

function _classCallCheck(instance, Constructor) {
	if (!(instance instanceof Constructor)) {
		throw new TypeError('Cannot call a class as a function');
	}
}

toastr.options = {
	closeButton: true,
	debug: false,
	newestOnTop: false,
	progressBar: false,
	positionClass: 'toast-bottom-right',
	preventDuplicates: false,
	onclick: null,
	extendedTImeout: 0,
	setTimeout: 0,
	// showDuration: "300",
	// hideDuration: "1000",
	// timeOut: "5000",
	// extendedTimeOut: "1000",
	showEasing: 'swing',
	// hideEasing: "linear",
	showMethod: 'fadeIn',
	hideMethod: 'fadeOut',
};

(function ($) {
	'use strict';
	var AllSlider = (function () {
		function AllSlider() {
			_classCallCheck(this, AllSlider);
			// left and right buttons
			this.sliderLeft = $('#left-slide');
			this.sliderRight = $('#right-slide');
			this.getDataDot;
			this.circleCurrentSlide = [];
		}

		_createClass(AllSlider, [
			{
				key: 'settings',
				value: function settings(getDataDot, itemLength) {
					this.slickOptionsMap = {
						oneWithDots: {
							dots: true,
							slidesToShow: 1,
							prevArrow: false,
							nextArrow: false,
							autoplay: true,
							infinite: false,
							speed: 800,
							adaptiveHeight: true,
							focusOnSelect: true,
							centerMode: false,
							centerPadding: '0',
							swipeToSlide: 1,
							lazyLoad: 'ondemand',	
							responsive: [
								{
									breakpoint: 576,
									settings: {
										focusOnSelect: false,
										centerMode: false,
										centerPadding: '0',
									},
								},
							],
						},
						one: {
							dots: false,
							slidesToShow: 1,
							prevArrow: false,
							nextArrow: false,
							autoplay: true,
							infinite: false,
							speed: 1000,
							cssEase: 'linear',
							autoplaySpeed: 3000,
							adaptiveHeight: true,
							focusOnSelect: true,
							centerMode: false,
							centerPadding: '0',
							swipeToSlide: 1,
							lazyLoad: 'ondemand',	

							responsive: [
								{
									breakpoint: 576,
									settings: {
										focusOnSelect: false,
										centerMode: false,
										centerPadding: '0',
									},
								},
							],
						},
						related: {
							dots: false,
							prevArrow: false,
							nextArrow: false,
							arrows: false,
							infinite: false,
							speed: 800,
							adaptiveHeight: false,
							focusOnSelect: true,
							centerMode: true,
							centerPadding: '50px',
							swipeToSlide: 1,
							slidesToShow: 4,
							slidesToScroll: 1,
							lazyLoad: 'ondemand',
							responsive: [
								{
									breakpoint: 1230,
									settings: {
										slidesToShow: 3,
									},
								},
								{
									breakpoint: 576,
									settings: {
										focusOnSelect: false,
										centerMode: false,
										centerPadding: '0',
										slidesToShow: 1,
										slidesToScroll: 1,
									},
								},
								{
									breakpoint: 900,
									settings: {
										focusOnSelect: false,
										centerMode: false,
										centerPadding: '0',
										slidesToShow: 2,
										slidesToScroll: 1,
									},
								},
							],
						},
						four: {
							dots: false,
							prevArrow: false,
							nextArrow: false,
							arrows: false,
							infinite: false,
							speed: 800,
							adaptiveHeight: false,
							focusOnSelect: true,
							centerMode: false,
							centerPadding: '0',
							swipeToSlide: 1,
							slidesToShow: 4,
							slidesToScroll: 1,
							lazyLoad: 'ondemand',
							responsive: [
								{
									breakpoint: 1230,
									settings: {
										slidesToShow: 2,
									},
								},
								{
									breakpoint: 1024,
									settings: {
										slidesToShow: 2,
									},
								},
								{
									breakpoint: 768,
									settings: {
										slidesToShow: 1,
									},
								},
								{
									breakpoint: 480,
									settings: {
										slidesToShow: 1,
									},
								},
								{
									breakpoint: 320,
									settings: {
										slidesToShow: 1,
									},
								},
							],
						},
						three: {
							slidesToShow: 3,
							slidesToScroll: 1,
							swipeToSlide: true,
							infinite: false,
							accessibility: false,
							autoplay: false,
							autoplaySpeed: 3000,
							centerMode: false,
							centerPadding: '150px',
							arrows: false,
							dots: false,
							draggable: true,
							speed: 400,
							cssEase: 'ease-in-out',
							pauseOnHover: true,
							lazyLoad: 'ondemand',
							responsive: [
								{
									breakpoint: 1230,
									settings: {
										slidesToShow: 2,
									},
								},
								{
									breakpoint: 1024,
									settings: {
										slidesToShow: 2,
									},
								},
								{
									breakpoint: 768,
									settings: {
										slidesToShow: 1,
									},
								},
								{
									breakpoint: 480,
									settings: {
										slidesToShow: 1,
									},
								},
								{
									breakpoint: 320,
									settings: {
										slidesToShow: 1,
									},
								},
							],
						},
						threes: {
							slidesToShow: 3,
							slidesToScroll: 1,
							swipeToSlide: true,
							infinite: true,
							accessibility: false,
							autoplay: true,
							autoplaySpeed: 3000,
							centerMode: false,
							centerPadding: '0',
							arrows: false,
							dots: false,
							draggable: true,
							pauseOnHover: true,
							lazyLoad: 'ondemand',
							responsive: [
								{
									breakpoint: 1024,
									settings: {
										slidesToShow: 2,
									},
								},
								{
									breakpoint: 768,
									settings: {
										slidesToShow: 1,
									},
								},
								{
									breakpoint: 480,
									settings: {
										slidesToShow: 1,
									},
								},
								{
									breakpoint: 320,
									settings: {
										slidesToShow: 1,
									},
								},
							],
						},
						twos: {
							slidesToShow: 2,
							slidesToScroll: 1,
							swipeToSlide: true,
							infinite: false,
							accessibility: false,
							autoplay: true,
							autoplaySpeed: 3000,
							centerMode: false,
							centerPadding: '0',
							variableWidth: false,
							arrows: false,
							dots: false,
							draggable: true,
							pauseOnHover: true,
							lazyLoad: 'ondemand',
							responsive: [
								{
									breakpoint: 1230,
									settings: {
										slidesToShow: 1,
									},
								},
								{
									breakpoint: 700,
									settings: {
										slidesToShow: 1,
									},
								},
							],
						},
						'slider-with-dots-for': {
							dots: true,
							slidesToShow: 1,
							slidesToScroll: 1,
							arrows: false,
							fade: true,
							asNavFor: '.slider-nav-to-dots',
							infinite: false,
							//dots: getDataDot ? true : false,
						},
						'slider-for': {
							slidesToShow: 1,
							slidesToScroll: 1,
							arrows: false,
							fade: true,
							asNavFor: '.slider-nav',
							infinite: false,
							dots: getDataDot ? true : false,
						},
						'slider-nav-vertical': {
							prevArrow: false,
							nextArrow: false,
							infinite: false,
							slidesToShow: 4,
							slidesToScroll: 1,
							asNavFor: '.slider-for',
							//draggable: true,
							//touchMove: true,
							vertical: true,
							verticalSwiping: false,
							focusOnSelect: true,
							centerMode: false,
							centerPadding: '0',
							adaptiveHeight: true,
						},
						'slider-nav-to-dots': {
							adaptiveHeight: true,
							prevArrow: false,
							cssEase: 'cubic-bezier(0.645, 0.045, 0.355, 1.000)',
							nextArrow: false,
							infinite: false,
							draggable: true,
							touchMove: true,
							slidesToShow: itemLength ? itemLength + 1 : 4,
							//slidesToShow:1,
							slidesToScroll: 1,
							asNavFor: '.slider-with-dots-for',
							vertical: true,
							verticalSwiping: true,
							focusOnSelect: true,
							centerMode: false,
							centerPadding: '0',
						},
						'slider-nav': {
							prevArrow: false,
							nextArrow: false,
							infinite: false,
							slidesToShow: itemLength ? itemLength + 1 : 7,
							//slidesToShow: 3,
							slidesToScroll: 1,
							swipeToSlide: false,
							asNavFor: '.slider-for',
							vertical: true,
							verticalSwiping: false,
							focusOnSelect: true,
							centerMode: false,
							centerPadding: '0',
							adaptiveHeight: true,
						},
						'slider-for-horizantal': {
							slidesToShow: 1,
							slidesToScroll: 1,
							arrows: false,
							fade: true,
							asNavFor: '.slider-nav-horizantal',
							infinite: false,
							dots: getDataDot ? true : false,
						},
						'slider-nav-horizantal': {
							prevArrow: false,
							nextArrow: false,
							infinite: false,
							slidesToShow: 4,
							slidesToScroll: 1,
							asNavFor: '.slider-for-horizantal',
							focusOnSelect: true,
							centerMode: false,
							centerPadding: '150px',
						},
						default: {
							dots: false,
							prevArrow: false,
							nextArrow: false,
							infinite: false,
							speed: 800,
							adaptiveHeight: true,
							focusOnSelect: true,
							centerMode: false,
							swipeToSlide: 1,
							slidesToShow: 4,
							slidesToScroll: 1,
							responsive: [
								{
									breakpoint: 576,
									settings: {
										focusOnSelect: false,
										centerMode: false,
										centerPadding: '0',
										slidesToShow: 1,
									},
								},
								{
									breakpoint: 1024.99,
									settings: {
										focusOnSelect: false,
										centerMode: false,
										centerPadding: '0',
										slidesToShow: 2,
									},
								},
							],
						},
					};
				},
			},
			{
				key: 'slickSlider',
				value: function slickSlider() {
					var _self = this;

					$(document)
						.find('.photo-area:not(.rendered)')
						.addClass('rendered')
						.each(function () {
							var $this = $(this),
								carousel = $this.find('.slick'),
								getItem = $this.find('.photo-item').length,
								scrollbar = $this.find('.scrollbarTest').addClass('test');
							
							// Eğer .slick elementi yoksa, bu photo-area'yı atla
							if (!carousel.length || !carousel[0]) {
								return;
							}
							
							var getDataType = carousel[0].dataset.type,
								getDataDot = carousel[0].dataset.not,
								btnPrev = $this.closest('.with-slider-button').find('.cont-prev'),
								btnNext = $this.closest('.with-slider-button').find('.cont-next'),
								currentCounter = $this.find('.counter .currentSlide'),
								totalSlideCounter = $this.find('.counter .totalSlide'),
								slickOption;

							_self.settings(getDataDot, getItem);

							btnPrev.on('click', function () {
								carousel.slick('slickPrev');
							});
							btnNext.on('click', function () {
								console.log(carousel);
								carousel.slick('slickNext');
							});

							if (getDataType === 'slider-for-horizantal') {
								setTimeout(() => {
									mainInit.circleSlider(carousel);
								}, 2000);
							}


							carousel.on('init afterChange', function (event, slick, currentSlide, nextSlide) {
								if (currentCounter) {
									let currentSlideFormatted = (slick.currentSlide + 1).toLocaleString('en-US', {
										minimumIntegerDigits: 2,
										useGrouping: false,
									});
									currentCounter.text(currentSlideFormatted);
								}
								if (totalSlideCounter) {
									let totalSlides = slick.slideCount;
									let totalSlideFormatted =
										totalSlides < 10
											? totalSlides.toLocaleString('en-US', {
													minimumIntegerDigits: 2,
													useGrouping: false,
											  })
											: totalSlides;
									totalSlideCounter.text('/' + totalSlideFormatted);
								}

								if (slick.currentSlide === 0) {
									btnPrev.addClass('disabled');
								} else {
									btnPrev.removeClass('disabled');
								}
								if (slick.currentSlide + 1 === slick.slideCount) {
									btnNext.addClass('disabled');
								} else {
									btnNext.removeClass('disabled');
								}
							});

							slickOption = _self.slickOptionsMap[getDataType] || _self.slickOptionsMap.default;

							carousel.slick(slickOption);
							
							// Refresh slider after lazy loaded images are loaded (especially for slider-nav)
							if (getDataType === 'slider-nav' || getDataType === 'slider-for') {
								var lazyImages = carousel.find('img.lazyload, img.lazyloading');
								var loadedCount = 0;
								var totalImages = lazyImages.length;
								
								if (totalImages > 0) {
									// Listen for lazyloaded event
									lazyImages.on('lazyloaded', function() {
										loadedCount++;
										// Refresh slider after first few images are loaded
										if (loadedCount === 1 || loadedCount === Math.min(4, totalImages)) {
											setTimeout(function() {
												carousel.slick('setPosition');
											}, 100);
										}
										// Final refresh when all images are loaded
										if (loadedCount === totalImages) {
											setTimeout(function() {
												carousel.slick('setPosition');
											}, 200);
										}
									});
									
									// Fallback: refresh after timeout
									setTimeout(function() {
										carousel.slick('setPosition');
									}, 1500);
								}
							}
						});
				},
			},
			{
				key: 'scrollBarUpdate',
				value: function scrollBarUpdate(scrollbar, slider, thumb, isDragging, slidesToShow, currentSlide = 0) {
					const sliderHeight = slider.find('.slick-list').height();
					const totalSlides = slider.find('.slick-slide').length;
					//const slidesToShow = slider.slick( 'slidesToShow');
					//const currentSlide = slider.slick('slickCurrentSlide');
					const visibleRatio = slidesToShow / totalSlides;

					const thumbHeight = Math.max(sliderHeight * visibleRatio, 30); // Minimum yükseklik 30px
					console.log('there is the thumbHeiight', thumbHeight);
					const thumbTop = (currentSlide / (totalSlides - slidesToShow)) * (scrollbar.height() - thumbHeight);

					thumb.height(thumbHeight).css('top', thumbTop + 'px');
				},
			},
			{
				key: 'resetTimeout',
				value: function resetTimeout() {
					$('.home-slides').trigger('stop.owl.autoplay');
					$('.home-slides').trigger('play.owl.autoplay');
				},
			},
			{
				key: 'fillProgressBar',
				value: function fillProgressBar(currentIndex) {
					var _self = this;
					$('.owl-dot .slide-progress').each(function (index) {
						_self.resetTimeout();
						if (index < currentIndex) {
							$(this).css({
								width: '100%',
								transition: 'none',
							});
						} else {
							$(this).css({
								width: 0,
								transition: 'width 0ms',
							});
						}
					});
				},
			},
			{
				key: 'startProgressBar',
				value: function startProgressBar(currentIndex) {
					// Update active class on dots
					$('.owl-dot').removeClass('active');
					$('.owl-dot').eq(currentIndex).addClass('active');
					
					// Start progress animation on active dot
					$('.owl-dot').eq(currentIndex).find('.slide-progress').css({
						width: '100%',
						transition: 'width 10000ms',
					});
				},
			},
			{
				key: 'resetProgressBar',
				value: function resetProgressBar() {
					// Reset all progress bars to 0
					$('.owl-dot .slide-progress').css({
						width: 0,
						transition: 'width 0ms',
					});
				},
			},
			{
				key: 'homeSliderInit',
				value: function homeSliderInit() {
					const _self = this;
					
					// Video Manager - Optimized with preloaded videos
					const VideoManager = {
						loadedVideos: new Set(),
						currentVideo: null,
						preloadTimer: null,
						stopLoadTimer: null,
						videoElements: new Map(),
						
						// Cancel ongoing operations
						cancelAll: function() {
							if (this.preloadTimer) {
								clearTimeout(this.preloadTimer);
								this.preloadTimer = null;
							}
							if (this.stopLoadTimer) {
								clearTimeout(this.stopLoadTimer);
								this.stopLoadTimer = null;
							}
						},
						
						// Stop video download by changing src
						stopVideoLoad: function(video) {
							if (!video || video.paused) return;
							
							// Get current time before interrupting
							const currentTime = video.currentTime;
							const currentSrc = video.src;
							
							// Only stop if video is still loading (not fully loaded)
							if (video.readyState < 4) {
								// Pause and remove src to stop download
								video.pause();
								const tempSrc = video.src;
								video.removeAttribute('src');
								video.load(); // This stops the download
								
								// Restore src and position
								video.src = tempSrc;
								video.currentTime = currentTime;
								video.play();
								
								console.log('Stopped downloading video at readyState:', video.readyState);
							}
						},
						
						// Get or set video src (browser will cache)
						ensureVideoSrc: function(video, forcePreload = false) {
							if (!video) return false;
							
							const videoSrc = video.getAttribute('data-video-src');
							const slideIndex = video.getAttribute('data-slide-index');
							
							// Check if this video was already processed
							if (this.loadedVideos.has(parseInt(slideIndex))) {
								return false; // Already loaded
							}
							
							if (videoSrc && !video.src) {
								video.src = videoSrc;
								
								// For preload, use metadata only (don't download full video)
								if (forcePreload) {
									video.preload = 'metadata';
								}
								
								return true; // Src was set
							}
							return false; // Src already set or not available
						},
						
					// Schedule preload for next video
					schedulePreload: function(currentIndex, totalSlides) {
						const self = this;
						
						// Cancel any existing operations
						this.cancelAll();
						
						
						// After 2 seconds, preload next video's metadata only
						this.preloadTimer = setTimeout(() => {
							const nextIndex = (currentIndex + 1) % totalSlides;
							
							// Find next video (not clones, just original)
							const nextVideos = document.querySelectorAll('.banner-video[data-slide-index="' + nextIndex + '"]');
							
							
							if (nextVideos.length > 0 && !self.loadedVideos.has(nextIndex)) {
								nextVideos.forEach(video => {
									// Set src with metadata preload only
									if (self.ensureVideoSrc(video, true)) {
									}
								});
							}
						}, 2000);
						
						// After 12 seconds, stop downloading current video (if still loading)
						// Slider changes at 10s, so at 12s we don't need more data
						this.stopLoadTimer = setTimeout(() => {
							if (self.currentVideo) {
								console.log('🛑 12s passed - attempting to stop current video download');
								self.stopVideoLoad(self.currentVideo);
							}
						}, 12000);
					},
						
					// Play video with optimized loading
					play: function(video, index, totalSlides) {
						if (!video) return;
						
						const self = this;
						const slideIndex = parseInt(video.getAttribute('data-slide-index'));
						
						
						// Cancel any ongoing operations
						this.cancelAll();
						
						// Stop current video
						if (this.currentVideo && this.currentVideo !== video) {
							this.currentVideo.pause();
							this.currentVideo.currentTime = 0;
						}
						
						// Lazy load poster if not already set
						const dataPoster = video.getAttribute('data-poster');
						if (dataPoster && !video.poster) {
							video.poster = dataPoster;
							video.removeAttribute('data-poster');
						}
						
						// Ensure video src is set
						const videoSrc = video.getAttribute('data-video-src');
						if (!video.src && videoSrc) {
							video.src = videoSrc;
							// Use auto preload for current video
							video.preload = 'auto';
						}
						
						// Set all clones' src and poster too (for Owl Carousel loop)
						const allClones = document.querySelectorAll('.banner-video[data-slide-index="' + slideIndex + '"]');
						
						allClones.forEach(clone => {
							if (clone !== video) {
								// Set poster if needed
								const clonePoster = clone.getAttribute('data-poster');
								if (clonePoster && !clone.poster) {
									clone.poster = clonePoster;
									clone.removeAttribute('data-poster');
								}
								
								// Set video src if needed
								if (!clone.src) {
									const cloneSrc = clone.getAttribute('data-video-src');
									if (cloneSrc) {
										clone.src = cloneSrc;
										clone.preload = 'auto';
									}
								}
							}
						});
						
						// Play video
						const playPromise = video.play();
						if (playPromise !== undefined) {
							playPromise.then(() => {
								this.currentVideo = video;
								this.loadedVideos.add(slideIndex);
								
								
								// Update UI icons
								const controlButtons = document.querySelectorAll('.owl-dot');
								if (controlButtons[index]) {
									const pauseIcon = controlButtons[index].querySelector('.pauseIcon');
									const playIcon = controlButtons[index].querySelector('.playIcon');
									if (pauseIcon) pauseIcon.classList.remove('d-none');
									if (playIcon) playIcon.classList.add('d-none');
								}
								
								// Schedule next video preload + stop current video load after 12s
								self.schedulePreload(index, totalSlides);
								
							}).catch((error) => {
								if (error.name !== 'AbortError') {
								}
							});
						}
					},
						
						// Stop all videos
						stopAll: function() {
							const allVideos = document.querySelectorAll('.home-slides .banner-video');
							allVideos.forEach(video => {
								if (video && !video.paused) {
									video.pause();
								}
							});
						}
					};
					
					// Home Slides
					if ($('.home-slides').length) {
						$('.home-slides').on('initialized.owl.carousel changed.owl.carousel', function (e) {
							if (!e.namespace) return;
							
							var carousel = e.relatedTarget;
							var currentIndex = carousel.relative(carousel.current()) + 1;
							var totalItems = carousel.items().length;

							var formattedCurrent = currentIndex < 10 ? '0' + currentIndex : currentIndex;
							var formattedTotal = totalItems < 10 ? '0' + totalItems : totalItems;

							$('.slider-counter').text(formattedCurrent + '/' + formattedTotal);
						});

						$('.home-slides').owlCarousel({
							loop: true,
							nav: false,
							dots: true,
							dotsData: false,
							video: true,
							lazyLoad: true,
							dotsContainer: '.owl-dots',
							autoplayHoverPause: false,
							onInitialized: function (e) {
								_self.totalSlides = e.item.count;
								var realIndex = e.relatedTarget.relative(e.item.index);
								_self.startProgressBar(realIndex);
								
								// First two videos are already preloaded via <link rel="preload">
								// Just set src for all clones
								const firstVideos = document.querySelectorAll('.banner-video[data-slide-index="0"]');
								const secondVideos = document.querySelectorAll('.banner-video[data-slide-index="1"]');
								
								firstVideos.forEach(v => {
									const src = v.getAttribute('data-video-src');
									if (src && !v.src) {
										v.src = src;
										v.preload = 'auto'; // Already preloaded by browser
									}
								});
								secondVideos.forEach(v => {
									const src = v.getAttribute('data-video-src');
									if (src && !v.src) {
										v.src = src;
										v.preload = 'metadata'; // Already preloaded by browser
									}
								});
								
								// Mark first two as loaded (preloaded via <link>)
								VideoManager.loadedVideos.add(0);
								VideoManager.loadedVideos.add(1);
								
								// Play first video immediately (should be instant - already preloaded)
								const activeSlide = document.querySelector('.home-slides .owl-item.active .banner-video');
								if (activeSlide) {
									setTimeout(() => {
										VideoManager.play(activeSlide, 0, _self.totalSlides);
									}, 50);
								}
							},
							onTranslate: function (e) {
								// User is changing slides - cancel all operations
								VideoManager.cancelAll();
								
								var realIndex = e.relatedTarget.relative(e.item.index);
								_self.slideCount = realIndex;
								_self.fillProgressBar(realIndex);
							},
							onTranslated: function (e) {
								var realIndex = e.relatedTarget.relative(e.item.index);
								_self.slideCount = realIndex;
								_self.startProgressBar(realIndex);
								
								// Stop all videos
								VideoManager.stopAll();
								
								// Play current video
								setTimeout(() => {
									const activeSlide = document.querySelector('.home-slides .owl-item.active .main-banner');
									if (!activeSlide) return;
									
									const currentVideo = activeSlide.querySelector('.banner-video');
									if (!currentVideo) return;
									
									// Play video (preloaded videos will start instantly)
									VideoManager.play(currentVideo, realIndex, _self.totalSlides);
								}, 150);
							},
							stagePadding: 0,
							margin: 0,
							autoplay: true,
							duration: 4000,
							autoplayTimeout: 10000,
							items: 1,
						});
						
						$('.home_slider-next').click(function () {
							$('.home-slides').trigger('next.owl.carousel');
						});
						$('.home_slider-prev').click(function () {
							$('.home-slides').trigger('prev.owl.carousel');
						});
						
						// Dot click handler
						$('.owl-dots').on('click', '.owl-dot', function () {
							var index = $(this).index();
							$('.home-slides').trigger('to.owl.carousel', [index, 300]);
						});
						
						// Cleanup on page unload
						window.addEventListener('beforeunload', function() {
							VideoManager.cancelAll();
						});
					}
				},
			},
		]);

		return AllSlider;
	})();
    $.fn.slickSlider = function() {
        var a = new AllSlider();
        a.slickSlider();
    }
	window.addEventListener('DOMContentLoaded', event => {
		var a = new AllSlider();
		a.homeSliderInit();
		// Slick slider'ı DOMContentLoaded'da başlat (load yerine)
		// Bu sayede resimler yüklenmeden önce slider görünür olur
		var b = new AllSlider();
		b.slickSlider();
	});
})(jQuery);

(function ($) {
	var MySelect = (function () {
		function MySelect() {
			_classCallCheck(this, MySelect);
			var self = this;

			this.currentSelect;
			this.getAllSelect = document.getElementsByTagName('select');
			this.newItem = [];
			this.selectItem = [];
			this.dropdownEffect = 'above';
			this.getForm = $('#main-filter');
			this.setTrue = true;

			// get select variable
			for (var i = 0; i < this.getAllSelect.length; i++) {
				this.selectItem.push('#' + this.getAllSelect[i].id);
			}

			// check form init for dropdownEffect
			if (!this.getForm.length) {
				this.setTrue = false;
			}
			// added init function
			Array.prototype.forEach.call(this.selectItem, function (element) {
				if (!element.includes('slider-')) {
					if (element.includes('map_')) {
						self.init(element, true);
					} else {
						self.init(element, self.setTrue);
					}
				}
			});
		}
		_createClass(MySelect, [
			{
				key: 'init',
				value: function init(selector, checkEffect) {
					var self = this;

					// checkEffect dropdown settings for selectable element
					// if it is false, dropdown opening to below
					// but otherwise, dropdown openning to above
					if (!checkEffect) {
						self.dropdownEffect = 'below';
					} else {
						if (device.mobile() || device.tablet()) {
							if (selector === '#map_konum') {
								self.dropdownEffect = 'above';
							} else {
								self.dropdownEffect = 'below';
							}
						}
					}
					if ($(selector).length && typeof $.fn.select2 !== 'undefined') {
						self.currentSelect = $(selector);
						var lang = $(selector).attr('data-lang');
						var contextView;
						var getMultiple = $(selector).attr('multiple');
						var setMultiple = true;
						if (lang == 'tr') {
							contextView = 'seçenek seçildi.';
						} else {
							contextView = 'options selected.';
						}

						if (getMultiple == 'multiple') {
							setMultiple = false;
						}

						// Placeholder değerini güvenli bir şekilde al
						var placeholderText = $(selector).attr('placeholder') || $(selector).find('option[value=""]').text() || 'Seçiniz';

						// Elementin DOM'da olduğundan ve jQuery'nin hazır olduğundan emin ol
						var $selectElement = $(selector);
						if ($selectElement.length && $selectElement.is(':visible')) {
							$selectElement
								.select2({
									width: 'resolve',
									// val: "0",
									dropdownPosition: self.dropdownEffect,
									// dir: $("body").hasClass("rtl") ? "rtl" : "ltr",
									placeholder: placeholderText,
									allowClear: true,
									// multiple: true,
									selectionCssClass: 'select2Select',
									dropdownCssClass: 'select2Dropdown',
									containerClass: 'error',
									minimumResultsForSearch: -1,
									closeOnSelect: setMultiple,

									// placeholder: {
									//     id: " ", // the value of the option
									//     text: "text",
									// },
								})
								.on('select2:select', function (evt) {
									// var element = evt.params.data.element;
									// var $element = $(element);
									// $element.detach();
									// $(this).append($element);
									$(this).parent().addClass('current_active');
									$(window).trigger('openSection', $(this).val());
								})
								.on('select2:clear', function (evt) {
									$(this).parent().removeClass('current_active');
								})
								.on('select2:unselect', function (evt) {
									$(this).parent().removeClass('current_active');
								});
						}

						// check if multiple selection - Select2 başlatıldıktan sonra kontrol et
						if (
							$selectElement.length &&
							$selectElement.data('select2') &&
							$selectElement.data('select2').options &&
							$selectElement.data('select2').options.options &&
							$selectElement.data('select2').options.options.multiple
						) {
							$(selector).on('select2:closing', function (evt) {
								let select = $(this);
								ul = select.next('span.select2').find('ul');
								ul.find('.select2-selection__choice').remove();
								let count = select.select2('data').length;
								// ul.append("<li class='select2-selection__choice'>" + count + " </li>")
								if (count !== 0) {
									$('.select2-mContainer .select2-search--inline .select2-search__field').addClass('d-none');
									ul.append(`<li class='select2-selection__choice'>${count}  ${contextView}</li>`);
								} else {
									$('.select2-mContainer .select2-search--inline .select2-search__field').removeClass('d-none');
								}
								// ul.append(function() {
								//     let count = select.select2('data').length
								//     return "<li class='select2-selection__choice'>" + count + " options selected</li>"
								// });
							});
						}
					}
				},
			},
			{
				key: 'update',
				value: function update($newids) {
					// there is the update for new addres added
					var $select = this;
					for (var i = 0; i < $newids.length; i++) {
						$select.newItem.push('#' + $newids[i]);
					}
					Array.prototype.forEach.call($select.newItem, function (element) {
						$select.init(element);
					});
				},
			},
		]);
		return MySelect;
	})();

	// document ready init
	window.addEventListener('load', event => {
		setTimeout(() => {
			new MySelect();
		}, 1000);
	});
})(jQuery);

var mainInit = {
	shareButton: function () {
		const shareButton = document.querySelectorAll('.share-button');
		shareButton.forEach(element => {
			$(element).on('click', function (e) {
				e.preventDefault();

				const shareTools = $(this).closest('.yayinlar-card-image-wrapper').find('.share-tools');
				shareTools.addClass('active');

				// Body'ye tıklama olayı ekle
				$('body').on('click', function (event) {
					if (!$(event.target).closest('.share-tools').length && !$(event.target).closest('.share-button').length) {
						shareTools.removeClass('active');
						$('body').off('click');
					}
				});
			});
		});
	},
	handleOrientation: function () {
		// Check if device is mobile or tablet (not desktop)
		var isMobileOrTablet = ('ontouchstart' in window || navigator.maxTouchPoints > 0) && 
		                        (window.innerWidth <= 1024 || window.innerHeight <= 1024);
		
		if (!isMobileOrTablet) {
			return; // Exit if desktop device
		}
		
		var ipadScreenWidth = window.innerWidth;
		var ipadScreenHeight = window.innerHeight;
		if ($('.splashScreenHorizontal').length) {
			if (ipadScreenWidth <= 768 && ipadScreenHeight <= 1024) {
				switch (window.orientation) {
					case 0:
						//$(".splashScreenHorizontal").css("display", "flex");
						$('.splashScreenHorizontal').addClass('show');
						break;
					case -90:
						//$(".splashScreenHorizontal").css("display", "none");
						$('.splashScreenHorizontal').removeClass('show');
						break;
					case 90:
						//$(".splashScreenHorizontal").css("display", "none");
						$('.splashScreenHorizontal').removeClass('show');
						break;
					case 180:
						//$(".splashScreenHorizontal").css("display", "none");
						$('.splashScreenHorizontal').removeClass('show');
						break;
					case -180:
						//$(".splashScreenHorizontal").css("display", "none");
						$('.splashScreenHorizontal').removeClass('show');
						break;
					default:
				}
			} else {
				//$(".splashScreenHorizontal").css("display", "none");
			}
		}
	},

	leftMenuOpen: function () {
		const menuOpen = document.querySelectorAll('.etikMenuOpen');
		menuOpen.forEach(item => {
			item.addEventListener('click', function (e) {
				e.preventDefault();
				$('.hizli-erisim-box-wrapper').addClass('show');
				$('body').addClass('show');
			});
		});

		$('.gundem-close').on('click', function (e) {
			e.preventDefault();
			$('.gundem-box-wrapper').removeClass('show');
			$('body').removeClass('show modal-open');
		});
		$('.hizli-erisim-close').on('click', function (e) {
			e.preventDefault();
			$('.hizli-erisim-box-wrapper').removeClass('show');
			$('body').removeClass('show');
		});
		$('.mErisim').on('click', function (e) {
			e.preventDefault();
			$('.hizli-erisim-box-wrapper').addClass('show');
			setTimeout(() => {
				$('body').addClass('show');
			}, 100);
			$('body').on('click', event => {
				if (!$(event.target).closest('.hizli-erisim-box-wrapper').length && !$(event.target).closest('.mErisim').length) {
					$('.hizli-erisim-box-wrapper').removeClass('show');
					$('body').removeClass('show');
					$('body').off('click');
				}
			});
		});

		$('.mGundem').on('click', function (e) {
			e.preventDefault();
			$('.gundem-box-wrapper').addClass('show');
			$('body').addClass('show');

			// Body'ye tıklama olayı ekle
			$('body').on('click', event => {
				if (!$(event.target).closest('.gundem-box-wrapper').length && !$(event.target).closest('.mGundem').length) {
					$('.gundem-box-wrapper').removeClass('show');
					$('body').removeClass('show');
					$('body').off('click');
				}
			});
		});
	},
	dataTableInit: function () {
		// Tüm .tablo class'ına sahip elementleri bul ve DataTable uygula
		$('.tablo').each(function (index) {
			$(this).DataTable({
				responsive: {
					details: {
						type: 'column',
						target: 'tr',
					},
				},
				columnDefs: [
					{
						className: 'dtr-control',
						orderable: false,
						targets: 0,
					},
				],
				dom: 'Bfrtip', // Export butonlarını ekler
				buttons: [
					{
						extend: 'excelHtml5',
						text: 'Excel',
						className: 'btn btn-success',
					},
					{
						extend: 'pdfHtml5',
						text: 'PDF',
						className: 'btn btn-danger',
					},
					{
						extend: 'print',
						text: 'Yazdır',
						className: 'btn btn-info',
					},
				],
				language: {
					decimal: ',',
					thousands: '.',
					search: 'Ara:',
					lengthMenu: 'Sayfada _MENU_ kayıt göster',
					info: '_TOTAL_ kayıttan _START_ - _END_ arası gösteriliyor',
					infoEmpty: 'Kayıt yok',
					infoFiltered: '(_MAX_ kayıt içinde filtrelendi)',
					loadingRecords: 'Yükleniyor...',
					zeroRecords: 'Eşleşen kayıt bulunamadı',
					emptyTable: 'Tabloda veri yok',
					paginate: {
						first: 'İlk',
						previous: 'Önceki',
						next: 'Sonraki',
						last: 'Son',
					},
					buttons: {
						print: 'Yazdır',
						copyTitle: 'Panoya kopyala',
						copySuccess: {
							_: '%d satır panoya kopyalandı',
							1: '1 satır panoya kopyalandı',
						},
					},
				},
			});
		});

		if ($('#example').length) {
			$('#example').DataTable({
				responsive: true,
				dom: 'Bfrtip', // Export butonlarını ekler
				buttons: [
					{
						extend: 'excelHtml5',
						text: 'Excel',
						className: 'btn btn-success',
					},
					{
						extend: 'pdfHtml5',
						text: 'PDF',
						className: 'btn btn-danger',
					},
					{
						extend: 'print',
						text: 'Yazdır',
						className: 'btn btn-info',
					},
				],
				language: {
					decimal: ',',
					thousands: '.',
					search: 'Ara:',
					lengthMenu: 'Sayfada _MENU_ kayıt göster',
					info: '_TOTAL_ kayıttan _START_ - _END_ arası gösteriliyor',
					infoEmpty: 'Kayıt yok',
					infoFiltered: '(_MAX_ kayıt içinde filtrelendi)',
					loadingRecords: 'Yükleniyor...',
					zeroRecords: 'Eşleşen kayıt bulunamadı',
					emptyTable: 'Tabloda veri yok',
					paginate: {
						first: 'İlk',
						previous: 'Önceki',
						next: 'Sonraki',
						last: 'Son',
					},
					buttons: {
						print: 'Yazdır',
						copyTitle: 'Panoya kopyala',
						copySuccess: {
							_: '%d satır panoya kopyalandı',
							1: '1 satır panoya kopyalandı',
						},
					},
				},
			});
		}
	},
	searchButton: function () {
		const search = $('.search-menu-wrapper');
		$('.openSearch').on('click', e => {
			e.preventDefault();
			!search.hasClass('show') ? search.addClass('show') : '';
			//$('.main-wrapper').addClass('setBlur');
		});
		$('.closeSearchButton').on('click', e => {
			e.preventDefault();
			search.hasClass('show') ? search.removeClass('show') : '';
			//$('.main-wrapper').removeClass('setBlur');
		});
	},
	changeColor: function () {
		// Get system color scheme preference and stored theme
		const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
		const storedTheme = localStorage.getItem('theme');

		// Initialize theme based on stored preference or system default
		const shouldUseDarkMode = storedTheme === 'dark' || (storedTheme === null && systemPrefersDark);
		if (shouldUseDarkMode) {
			$('body').addClass('dark-mode');
			$('.toggle-container').find('.light-mode').addClass('active');
		} else {
			$('.toggle-container').find('.dark-mode').addClass('active');
		}

		// Handle theme toggle clicks
		$('.toggle-container').click(function () {
			const isDarkMode = $('body').hasClass('dark-mode');

			// Toggle body class and icon states
			$('body').toggleClass('dark-mode');
			$(this).find('.light-mode').toggleClass('active', !isDarkMode);
			$(this).find('.dark-mode').toggleClass('active', isDarkMode);

			// Save theme preference
			localStorage.setItem('theme', isDarkMode ? 'light' : 'dark');
		});
	},
	setTextOpenClose: function () {
		$('.setOpen').on('click', function (e) {
			e.preventDefault();
			$(this).siblings('p').toggleClass('open');
			$(this).toggleClass('nowOpen');
		});
	},
	playButtonBgVideo: function () {
		const videos = document.querySelectorAll('video');
		const controlButtons = document.querySelectorAll('.controlVideo');
		controlButtons.forEach((button, index) => {
			const video = videos[index];
			if (video) {
				// Play/Pause butonu için
				button.addEventListener('click', function (e) {
					e.preventDefault();

					if (video.paused) {
						video.play();
						$(this).find('.pauseIcon').removeClass('d-none');
						$(this).find('.playIcon').addClass('d-none');
					} else {
						video.pause();
						$(this).find('.playIcon').removeClass('d-none');
						$(this).find('.pauseIcon').addClass('d-none');
					}
				});

				const soundWrapper = document.querySelectorAll('.sound-wrapper')[index];
				if (soundWrapper) {
					soundWrapper.addEventListener('click', function (e) {
						e.preventDefault();

						if (video.muted) {
							// Sesi aç
							video.muted = false;
							$(this).children('.sound-on').addClass('d-none');
							$(this).children('.sound-off').removeClass('d-none');
						} else {
							// Sesi kapat
							video.muted = true;
							$(this).children('.sound-on').removeClass('d-none');
							$(this).children('.sound-off').addClass('d-none');
						}
					});
				} else {
					//console.warn('Sound wrapper bulunamadı - Index:', index);
				}
			} else {
				//console.warn('Bu düğme için video bulunamadı:', button);
			}
		});

	},
	textHelperInit: function () {
		if ($('.circularText').length > 0) {
			$('.circularText').each(function () {
				const container = $(this);
				const text = container.text().trim(); // span içindeki metni al
				container.html(''); // Eski düz metni temizle
				const radius = 52; // Metin yarıçapı
				const startAngle = -90; // Başlangıç açısı
				const spacingFactor = 1.9; // Harfler arasındaki boşluk ayarı

				for (let i = 0; i < text.length; i++) {
					const char = $('<span></span>');
					char.text(text[i]);
					const angle = startAngle + i * (180 / text.length) * spacingFactor;
					const x = radius * Math.cos(angle * (Math.PI / 180));
					const y = radius * Math.sin(angle * (Math.PI / 180));

					// Harfleri çember şeklinde yerleştirme
					char.css({
						position: 'absolute',
						transform: `translate(${x}px, ${y}px) rotate(${angle}deg)`,
					});

					container.append(char);
				}

				container.css({
					position: 'relative',
					display: 'inline-block',
				});
			});
		}
	},
	mapTest: function () {
		if ($('.closeBox').length > 0) {
			$('.map-box-wrapper .closeBox').each(function () {
				console.log('close buttonlari', this);
				$(this).on('click', function (e) {
					e.preventDefault();
					$(this).closest('.map-box-wrapper').removeClass('show');
				});
			});
		}

		const svg = document.getElementById('turkiye');
		console.log(svg);
		const paths = svg.querySelectorAll('path');
		paths.forEach(path => {
			const pathName = path.getAttribute('name');
			const pathId = path.getAttribute('id');
			const bbox = path.getBBox();
			const centerX = bbox.x + bbox.width / 2;
			const centerY = bbox.y + bbox.height / 2;

			// Create SVG elements
			// Create a group element first
			const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
			group.setAttribute('id', pathId);

			// Create other elements
			const mPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
			const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
			const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');

			// Set attributes for path
			//mPath.setAttribute('d', `M ${centerX} ${centerY} L ${centerX + 50} ${centerY + 50}`);

			// Set attributes for text and circle
			text.setAttribute('x', centerX);
			text.setAttribute('y', centerY - 10);
			text.textContent = pathName;

			circle.setAttribute('cx', centerX);
			circle.setAttribute('cy', centerY);
			circle.setAttribute('r', 5);

			// Add everything to the group
			svg.appendChild(circle);
			svg.appendChild(text);

			// Add the group to the SVG

			path.addEventListener('click', () => {
				document.querySelectorAll('.map-box-wrapper').forEach(box => {
					box.classList.remove('show');
				});

				const mapBoxClass = document.querySelector('.map-wrapper').classList.contains('tarih') ? 'tarih' : 'altyapi';
				const mapBox = document.querySelector(`.map-box-wrapper[data-id="${pathId}"][data-category="${mapBoxClass}"]`);
				if (mapBox) {
					mapBox.classList.add('show');
				}
			});
		});
	},
	mapChange: function () {
		document.querySelectorAll('.clickable').forEach(item => {
			item.addEventListener('click', function () {
				const mapWrapper = document.querySelector('.map-wrapper');
				const newClass = this.getAttribute('data-to');
				// Active class'ı kaldır
				document.querySelectorAll('.clickable.active').forEach(activeItem => {
					activeItem.classList.remove('active');
				});
				// Tıklanan elemana active class'ı ekle
				this.classList.add('active');
				// Eklenen sınıfları kaldır
				mapWrapper.classList.forEach(className => {
					if (className !== 'map-wrapper') {
						mapWrapper.classList.remove(className);
					}
				});

				// Yeni sınıfı ekle
				mapWrapper.classList.add(newClass);
			});
		});
	},
	circleSlider: function (currentSlide) {
		var $dots = $(currentSlide).find('.slick-dots li');

		var radius = 15 * 16;

		var densityFactor = 1.5;

		$dots.each(function (index) {
			var totalDots = $dots.length;

			var angle = (index / (totalDots * densityFactor)) * 2 * Math.PI;
			var x = radius * Math.cos(angle);
			var y = radius * Math.sin(angle);
			var rotationAngle = (index - currentSlide) * (360 / totalDots); // Calculate rotation based on current slide

			// Calculate rotation angle
			$(this).css({
				position: 'absolute',
				left: 50 + (x / radius) * 50 + '%',
				top: 50 + (y / radius) * 50 + '%',
				transform: 'translate(-50%, -50%)',
				width: '1rem',
				height: '1rem',
				'border-radius': '50%',
			});
		});
	},
	mobileAtikMenuOpen: function () {
		$('.closePanel').on('click', e => {
			e.preventDefault();
			$('.atik-panel-wrapper').hasClass('show') ? $('.atik-panel-wrapper').removeClass('show') : '';
		});

		$('.mobileAtikMenuButton').on('click', e => {
			e.preventDefault();
			$('.atik-panel-wrapper').hasClass('show')
				? $('.atik-panel-wrapper').removeClass('show')
				: $('.atik-panel-wrapper').addClass('show');
		});
	},

	mobileMenuOpen: function () {
		$('.mobileMenuButton').on('click', e => {
			Array.from(document.querySelectorAll('.nav-tabs.menusElement li')).forEach(function (li) {
				return li.classList.remove('active');
			});
			Array.from(document.querySelectorAll('.mobile-detay')).forEach(function (li) {
				li.classList.remove('goToLeftTranslate');
				return li.classList.remove('show');
			});

			e.preventDefault();

			if ($('.mobile-menu').hasClass('show')) {
				$('.mobile-menu').removeClass('show');
				$('.mobileMenuButton').removeClass('clicked');
				$('.mobileMenuButton .menuOpenIcon').removeClass('d-none');
				$('.mobileMenuButton .menuCloseIcon').addClass('d-none');
				if ($(window).scrollTop() > 40) {
					$('.general:not(.withSticky)').addClass('bkWhite bxShadow');
				} else {
					$('.general:not(.withSticky)').removeClass('bkWhite bxShadow');
				}
			} else {
				$('.mobile-menu').addClass('show');
				$('.mobileMenuButton').addClass('clicked');
				$('.mobileMenuButton .menuOpenIcon').addClass('d-none');
				$('.mobileMenuButton .menuCloseIcon').removeClass('d-none');
				if ($(window).scrollTop() < 40) {
					$('.general:not(.withSticky)').addClass('bkWhite bxShadow');
				}
			}
		});
	},
	footerYearInit: function () {
		if ($('#yearInit').length) {
			const year = new Date().getFullYear();
			document.getElementById('yearInit').innerHTML = year;
			const text = document.querySelector('.spinnerText p');
			text.innerHTML = text.innerText
				.split('')
				.map((char, i) => `<span style="transform:rotate(${i * 12.8}deg)">${char}</span>`)
				.join('');
		}
	},
	rangeSection: function () {
		var slider = $('#slider');
		var sliderValue = $('#slider-value');
		var inputValue = $('#input-value');

		// Slider value değiştiğinde
		slider.on('input', function () {
			var value = $(this).val();
			sliderValue.text(value + ' Kg');
			inputValue.val(value);
		});

		// Manual input değiştiğinde
		inputValue.on('input', function () {
			var value = $(this).val();
			slider.val(value);
			sliderValue.text(value + ' Kg');
		});
	},
	socialFixed: function () {
		if ($('#footer').length) {
			var scrollTop = $(window).scrollTop();
			var footerTop = $('#footer').offset().top;
			var windowHeight = $(window).height();
			var fixedElement = $('.leftSocial');

			if ($('#homeSlider').length) {
				var headerBottom = document.getElementById('homeSlider').offsetHeight.valueOf(0);
				if (scrollTop + windowHeight > footerTop) {
					fixedElement.addClass('beWhite');
				} else if (scrollTop < headerBottom / 2) {
					fixedElement.addClass('beWhite');
				} else {
					fixedElement.removeClass('beWhite');
				}
			} else {
				if (scrollTop + windowHeight > footerTop) {
					fixedElement.addClass('beWhite');
				} else {
					fixedElement.removeClass('beWhite');
				}
			}
		}
	},
	tabInit: function () {
		var tabEl = document.querySelectorAll('button[data-bs-toggle="tab"]');
		tabEl.forEach(element => {
			element.addEventListener('shown.bs.tab', function (event) {
				const selectedTabId = event.target.getAttribute('aria-controls');
				const slickElement = document.getElementById(selectedTabId);
				const slickChild = slickElement.querySelectorAll('.slick');
				$(slickChild).slick('refresh');
			});
		});
	},
	wowInit: function () {
		if (typeof WOW !== 'undefined') {
			var wow = new WOW({
				boxClass: 'wow',
				animateClass: 'animated',
				offset: 0, // Eşik değeri
				mobile: true, // Mobil cihazlarda çalıştır
				live: true, // Yeni eklenen öğeleri de kontrol et
			});
			wow.init();
		}
	},
	goToUp: function () {
		$('#gotoTop').click(function () {
			$('html, body').animate({ scrollTop: 0 }, 100);
		});
	},
	scroll: function () {
		if (!$('.mobile-menu').hasClass('show')) {
			if ($(window).scrollTop() > 40 && !$('.mobile-menu').hasClass('show')) {
				//$(".general:not(.withSticky)").addClass("bkWhite bxShadow");
				$('.general:not(.now)').addClass('bkWhite bxShadow');
			} else {
				//$(".general:not(.withSticky)").removeClass("bkWhite bxShadow");
				$('.general:not(.now)').removeClass('bkWhite bxShadow');
			}
		}
	},
	scrollMenu: function () {
		var anchor = $('.mdropdown');
		if (anchor.length) {
			anchor.children('a').bind('click', function (event) {
				event.preventDefault();
				if ($(window).scrollTop() > 10) {
					var headerH = '50';
				} else {
					var headerH = '250';
				}
				$('.mobile-menu').hasClass('show') ? $('.mobile-menu').removeClass('show') : '';
				var target = $(this);
				$('html, body')
					.stop()
					.animate(
						{
							scrollTop: $(target.attr('href')).offset().top - headerH + 'px',
						},
						300,
					);
				//event.preventDefault();
			});
		}
	},
};
window.mainInit = mainInit;

window.addEventListener('scroll', event => {
	mainInit.scroll();
});

document.addEventListener('DOMContentLoaded', function () {
	mainInit.searchButton();
	mainInit.dataTableInit();

	$('.openCard').on('click', function (e) {
		e.preventDefault();
		$('.showCard').toggleClass('show');
		$;
	});

	$('[data-toggle="tooltip"]').tooltip();

	$('.content-sidebar .sidebar-open').on('click', function (e) {
		e.preventDefault();
		$('.content-sidebar').toggleClass('closed');
	});

	$('.content-sidebar .sidebar-close').on('click', function (e) {
		e.preventDefault();
		$('.content-sidebar').toggleClass('closed');
	});

	mainInit.mapChange();
	mainInit.scroll();
	mainInit.goToUp();
	mainInit.setTextOpenClose();
	//header click to section
	//mainInit.scrollMenu();
	mainInit.tabInit();
	mainInit.mobileMenuOpen();
	mainInit.leftMenuOpen();
	mainInit.mobileAtikMenuOpen();
	mainInit.rangeSection();
	mainInit.footerYearInit();

	//$.fancybox.defaults.hash = false;

	//Fancybox.defaults.Hash = false;
});

window.addEventListener(
	'orientationchange',
	function () {
		// Check if device is mobile or tablet (not desktop)
		var isMobileOrTablet = ('ontouchstart' in window || navigator.maxTouchPoints > 0) && 
		                        (window.innerWidth <= 1024 || window.innerHeight <= 1024);
		
		if (!isMobileOrTablet) {
			return; // Exit if desktop device
		}
		
		// Döndürme sonrası yeni boyutların oturması için kısa bir gecikme
		setTimeout(function () {
			// Ekran yönüne göre özel düzenlemeler
			if (window.orientation === 90 || window.orientation === -90) {
				// Yatay mod (landscape)
				//$('.splashScreenHorizontal').css('display', 'none')
				$('.splashScreenHorizontal').removeClass('show');
			} else {
				// Dikey mod (portrait)
				//$('.splashScreenHorizontal').css('display', 'flex')
				$('.splashScreenHorizontal').addClass('show');
			}

			// vh değerini güncelle
			let vh = window.innerHeight * 0.01;
			document.documentElement.style.setProperty('--vh', `${vh}px`);
		}, 150);
	},
	false,
);

$(document).ready(function () {
	mainInit.handleOrientation();
	mainInit.shareButton();
	mainInit.socialFixed();

	$('.mdropdown').hover(
		function () {
			// Fare öğenin üzerine geldiğinde çalışır
			!$('.general').hasClass('bkWhite') ? $('.general').addClass('bkWhite now') : '';
		},
		function () {
			// Fare öğeden çıktığında çalışır
			$('.general').hasClass('now') ? $('.general').removeClass('bkWhite now') : '';
		},
	);

	// Mobile menu dropdown click handler
	// Bootstrap tab event'ini dinle - tüm tab event'lerini yakala
	$(document).on('shown.bs.tab', 'li.dropdown[data-bs-toggle="tab"]', function (e) {
		var $target = $(e.target);
		// Sadece mobil menü içindeki dropdown'lar için
		if ($target.closest('.mobile-menu, .mobile-menu-list, .unified-menu-list.mobile-menu-list, .unified-menu-list').length > 0) {
			$('.mobile-detay').addClass('show goToLeftTranslate');
		}
	});
	
	// Fallback: Click event'i için - tüm olası selector'ları kapsar
	$(document).on('click', 'li.dropdown[data-bs-toggle="tab"]', function (e) {
		var $this = $(this);
		// Sadece mobil menü içindeki dropdown'lar için
		if ($this.closest('.mobile-menu, .mobile-menu-list, .unified-menu-list.mobile-menu-list, .unified-menu-list').length > 0) {
			// Bootstrap tab event'inin çalışmasını bekle
			var self = this;
			setTimeout(function() {
				$('.mobile-detay').addClass('show goToLeftTranslate');
			}, 100);
		}
	});
	$('.back-button').click(function (e) {
		e.preventDefault();
		$('.mobile-menu').removeClass('goToLeftTranslate');
		$('.mobile-detay').removeClass('show goToLeftTranslate');
		Array.from(document.querySelectorAll('.mobileMenuList li')).forEach(function (li) {
			return li.classList.remove('active');
		});
		Array.from(document.querySelectorAll('.mobile-menu-wrapper.tab-content div')).forEach(function (li) {
			li.classList.remove('active');
			return li.classList.remove('show');
		});
	});
	AOS.init({
		duration: 1000, // Geçerli: animasyon süresi
		easing: 'ease-in-linear', // Geçerli: animasyon için easing fonksiyonu
		once: true, // Geçerli: animasyon yalnızca bir kez mi oynasın
		mirror: true, // Geçerli: öğeler aşağı yukarı kaydırıldığında animasyon tekrar eder mi
		delay: 0, // Geçerli: animasyonun gecikmesi
		offset: 0,
	});

	mainInit.textHelperInit();

	if ($('.text').length > 0) {
		const cwa = document.querySelector('.text p');
		cwa.innerHTML = text.innerText
			.split('')
			.map((char, i) => `<span style="transform:rotate(${i * 5.8}deg)">${char}</span>`)
			.join('');
	}

	$(window).on('scroll', function () {
		mainInit.socialFixed();

		$('.timeline-item').each(function () {
			var itemTop = $(this).offset().top;
			var windowTop = $(window).scrollTop();
			var windowHeight = $(window).height();

			// Eğer öğe görünümdeyse
			if (windowTop + windowHeight >= itemTop + 100) {
				$(this).find('.timeline-dot').addClass('active'); // Noktayı renklendir
			} else {
				$(this).find('.timeline-dot').removeClass('active'); // Renklendirmeyi kaldır
			}
		});
	});

	setTimeout(() => {
		$('#reklamPopup').modal('show');
	}, 500);

	mainInit.playButtonBgVideo();
});

let vh = window.innerHeight * 0.01;
document.documentElement.style.setProperty('--vh', `${vh}px`);
window.addEventListener('resize', () => {
	let vh = window.innerHeight * 0.01;
	document.documentElement.style.setProperty('--vh', `${vh}px`);
});

function initPagination() {
	const paginationLinks = document.querySelectorAll('.pagination-link');

	paginationLinks.forEach(link => {
		link.addEventListener('click', function (e) {
			if (this.parentNode.classList.contains('disabled')) {
				e.preventDefault();
				return;
			}
		});
	});
}

// Initialize pagination when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
	initPagination();

});
