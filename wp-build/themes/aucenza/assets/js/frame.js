/* AUCENZA site frame: header hairline on scroll; close the mobile menu before jumping to a #section on this page. */
(function () {
	'use strict';
	var header = document.querySelector('.wp-site-blocks > header.wp-block-template-part');
	if (header) {
		var onScroll = function () {
			header.classList.toggle('is-scrolled', window.scrollY > 8);
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
	}

	/* A same-page #anchor tapped inside the open overlay: close it, wait for the scroll lock to lift, then scroll. */
	document.addEventListener('click', function (event) {
		var link = event.target.closest('.wp-block-navigation__responsive-container.is-menu-open a[href*="#"]');
		if (!link) { return; }
		var url = new URL(link.href, window.location.href);
		if (url.pathname !== window.location.pathname || !url.hash) { return; }
		event.preventDefault();
		var container = link.closest('.wp-block-navigation__responsive-container');
		var close = container && container.querySelector('.wp-block-navigation__responsive-container-close, .wp-block-navigation-overlay-close');
		if (close) { close.click(); }
		var hash = url.hash;
		var tries = 0;
		(function waitForUnlock() {
			if (document.documentElement.classList.contains('has-modal-open') && tries++ < 60) {
				window.requestAnimationFrame(waitForUnlock);
				return;
			}
			var target = document.getElementById(decodeURIComponent(hash.slice(1)));
			if (target) {
				target.scrollIntoView({ behavior: 'smooth', block: 'start' });
				if (history.pushState) { history.pushState(null, '', hash); }
			} else {
				window.location.hash = hash;
			}
		})();
	});
})();
