/* Hero slideshow: photos slide in from the right every few seconds; pause button + dots; pauses in hidden tabs. */
(function () {
	'use strict';
	document.querySelectorAll('[data-auc-hero]').forEach(function (hero) {
		var box = hero.querySelector('[data-auc-hero-slides]');
		if (!box) { return; }
		var slides = Array.prototype.slice.call(box.querySelectorAll('img'));
		if (slides.length < 2) { return; }
		var controls = hero.querySelector('[data-auc-hero-controls]');
		var pauseBtn = hero.querySelector('[data-auc-hero-pause]');
		var dots = Array.prototype.slice.call(hero.querySelectorAll('[data-auc-hero-dot]'));
		var interval = parseInt(hero.getAttribute('data-interval'), 10) || 6500;
		var current = 0;
		var timer = null;
		var userPaused = false;

		/* dir 1 = next photo enters from the right, -1 = from the left */
		var show = function (i, dir) {
			var target = (i + slides.length) % slides.length;
			if (target !== current) {
				var incoming = slides[target];
				var outgoing = slides[current];
				dir = dir || (target > current ? 1 : -1);
				if (incoming.loading === 'lazy') { incoming.loading = 'eager'; }
				/* park the incoming photo on the correct side without animating, then slide both */
				incoming.style.transition = 'none';
				incoming.style.transform = 'translateX(' + (dir * 100) + '%)';
				void incoming.offsetWidth;
				incoming.style.transition = '';
				incoming.style.transform = '';
				outgoing.style.transform = 'translateX(' + (-dir * 100) + '%)';
				outgoing.classList.remove('is-active');
				incoming.classList.add('is-active');
			}
			current = target;
			slides.forEach(function (img, n) {
				if (n === current) { img.removeAttribute('aria-hidden'); } else { img.setAttribute('aria-hidden', 'true'); }
			});
			dots.forEach(function (d, n) {
				if (n === current) { d.setAttribute('aria-current', 'true'); } else { d.removeAttribute('aria-current'); }
			});
			/* warm up the next photo so the slide never shows a blank frame */
			var nextImg = slides[(current + 1) % slides.length];
			if (nextImg && nextImg.loading === 'lazy') { nextImg.loading = 'eager'; }
		};
		var stop = function () { if (timer) { clearInterval(timer); timer = null; } };
		var sync = function () {
			stop();
			if (!userPaused && !document.hidden) {
				timer = setInterval(function () { show(current + 1, 1); }, interval);
			}
		};
		var setPaused = function (p) {
			userPaused = p;
			hero.classList.toggle('is-paused', p); /* also pauses the moving words */
			if (pauseBtn) {
				var label = pauseBtn.querySelector('.auc-visually-hidden');
				if (label) {
					label.textContent = p ? pauseBtn.getAttribute('data-label-play') : pauseBtn.getAttribute('data-label-pause');
				}
			}
			sync();
		};

		if (controls) { controls.hidden = false; controls.classList.remove('is-hidden'); }
		if (pauseBtn) { pauseBtn.addEventListener('click', function () { setPaused(!userPaused); }); }
		dots.forEach(function (d) {
			d.addEventListener('click', function () { show(parseInt(d.getAttribute('data-auc-hero-dot'), 10)); sync(); });
		});
		document.addEventListener('visibilitychange', sync);
		/* Visitors who asked for less motion get a still photo until they press a dot */
		var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		show(0);
		setPaused(!!still);
	});
})();
