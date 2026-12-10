(() => {
    const journey = document.querySelector('.stream-journey');
    const stage = journey.querySelector('.stream-stage');
    const navbar = document.querySelector('.navbar');
    const stops = ['watch', 'listen'].map(id => document.getElementById(id));
    const objects = [...stage.querySelectorAll('[data-stream-view]')];
    const video = journey.querySelector('.stream-video');
    const play = video.querySelector('.stream-video-play');
    const poster = play.querySelector('img');
    const watchLink = journey.querySelector('.stream-youtube-link');
    const choices = [...journey.querySelectorAll('[data-performance]')];
    const tablist = journey.querySelector('.player-tabs');
    const receiverScreen = journey.querySelector('.stream-album-screen');
    const tabs = [...tablist.querySelectorAll('button')];
    const panels = [...journey.querySelectorAll('.focused-panel')];
    const albumURL = journey.querySelector('.stream-platform-links a').href;
    let selected = choices[0];
    let activeTab = 0;
    let currentView;
    let preview;
    let youtubeAPI;
    let spotifyAPI;

    function plainClick(event) {
        return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
    }

    function youtubeFrame(autoplay) {
        const frame = document.createElement('iframe');
        const parameters = new URLSearchParams({ playsinline: '1' });
        if (autoplay) parameters.set('autoplay', '1');
        else {
            parameters.set('enablejsapi', '1');
            parameters.set('controls', '0');
            if (location.origin !== 'null') parameters.set('origin', location.origin);
        }
        frame.src = `https://www.youtube-nocookie.com/embed/${selected.dataset.performance}?${parameters}`;
        frame.title = selected.textContent.trim();
        frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
        frame.allowFullscreen = autoplay;
        return frame;
    }

    function resetVideo() {
        video.querySelector('iframe')?.remove();
        video.querySelector('.stream-video-swirl')?.remove();
        play.hidden = false;
    }

    play.addEventListener('click', event => {
        if (!plainClick(event)) return;
        event.preventDefault();
        const frame = youtubeFrame(true);
        const swirl = document.createElement('span');
        swirl.className = 'stream-video-swirl';
        swirl.setAttribute('aria-hidden', 'true');
        play.hidden = true;
        video.append(frame, swirl);
        frame.focus();
    });

    choices.forEach(link => {
        link.addEventListener('click', event => {
            if (!plainClick(event)) return;
            event.preventDefault();
            if (selected === link) return;
            selected.removeAttribute('aria-current');
            selected = link;
            selected.setAttribute('aria-current', 'true');
            resetVideo();
            poster.hidden = false;
            poster.src = link.querySelector('img').src;
            play.href = watchLink.href = link.href;
            play.setAttribute('aria-label', `Play ${link.textContent.trim()}`);
        });
    });
    function hideFailedPoster() { poster.hidden = true; }
    poster.addEventListener('error', hideFailedPoster);
    if (poster.complete && !poster.naturalWidth) hideFailedPoster();

    function activateTab(index) {
        activeTab = index;
        tabs.forEach((tab, i) => {
            const isSelected = i === index;
            const panel = panels[i];
            const mount = panel.querySelector('.player-mount');
            tab.setAttribute('aria-selected', String(isSelected));
            tab.tabIndex = isSelected ? 0 : -1;
            panel.hidden = !isSelected;
            if (!isSelected || currentView !== 'listen') mount.replaceChildren();
            else if (!mount.firstChild) mount.append(panel.querySelector('template').content.cloneNode(true));
        });
    }

    panels.forEach((panel, index) => {
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tabs[index].id);
    });
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => activateTab(index));
        tab.addEventListener('keydown', event => {
            const next = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
            if (typeof next !== 'number') return;
            event.preventDefault();
            activateTab(next);
            tabs[next].focus();
        });
    });
    tablist.hidden = false;

    function providerScript(url, callbackName, getAPI) {
        return new Promise((resolve, reject) => {
            window[callbackName] = api => resolve(getAPI(api));
            const script = document.createElement('script');
            script.src = url;
            script.async = true;
            script.onerror = () => reject(new Error('Preview provider unavailable'));
            document.head.append(script);
        });
    }

    function endPreviewPlayback(session) {
        clearTimeout(session.timer);
        clearTimeout(session.limit);
        clearTimeout(session.startupLimit);
        const controller = session.controller;
        session.controller = undefined;
        session.ended = true;
        controller?.destroy();
        session.mount.replaceChildren();
        session.overlay.classList.remove('is-playing');
        if (session.view === 'listen') {
            session.overlay.querySelector('.stream-preview-status').textContent = 'Open stereo to listen';
        }
    }

    function resetRecordScene(overlay) {
        clearTimeout(overlay.recordReset);
        overlay.recordAnimations?.forEach(animation => animation.cancel());
        overlay.recordAnimations = [];
        overlay.classList.remove('is-record-loaded');
    }

    function animateRecordScene(overlay) {
        resetRecordScene(overlay);
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            overlay.classList.add('is-record-loaded');
            return;
        }
        const room = overlay.closest('.stream-room');
        const sleeve = room.querySelector('.stream-record-sleeve');
        const style = getComputedStyle(room);
        const anchor = name => style.getPropertyValue(`--record-${name}`).trim();
        const flight = overlay.querySelector('.stream-record-flight');
        const plane = overlay.querySelector('.stream-record-plane');
        const timing = { duration: 1400, fill: 'forwards', easing: 'ease-in-out' };
        const animations = [
            sleeve.animate([
                { transform: 'skewY(-8deg) scaleX(.16)', offset: 0 },
                { transform: 'translate(-30%, -8%) skewY(-8deg) scaleX(.24)', offset: .4 },
                { transform: 'translate(-30%, -8%) skewY(-8deg) scaleX(.24)', offset: 1 }
            ], timing),
            flight.animate([
                { left: anchor('shelf-x'), top: anchor('shelf-y'), opacity: 0, zIndex: 1, offset: 0 },
                { left: anchor('shelf-x'), top: anchor('shelf-y'), opacity: 0, zIndex: 1, offset: .35 },
                { left: anchor('lift-x'), top: anchor('lift-y'), opacity: 1, zIndex: 3, offset: .6 },
                { left: anchor('mid-x'), top: anchor('mid-y'), opacity: 1, zIndex: 3, offset: .8 },
                { left: anchor('player-x'), top: anchor('player-y'), opacity: 1, zIndex: 3, offset: 1 }
            ], timing),
            plane.animate([
                { transform: 'scaleY(1)', offset: 0 },
                { transform: 'scaleY(1)', offset: .6 },
                { transform: `scaleY(${anchor('plane-scale')})`, offset: 1 }
            ], timing)
        ];
        overlay.recordAnimations = animations;
        Promise.all(animations.map(animation => animation.finished)).then(() => {
            if (preview?.overlay === overlay && overlay.recordAnimations === animations) {
                overlay.classList.add('is-record-loaded');
            }
        }).catch(() => { /* Cancellation is expected when leaving or restarting the preview. */ });
    }

    function stopPreview() {
        if (!preview) return;
        const session = preview;
        preview = undefined;
        endPreviewPlayback(session);
        session.overlay.classList.remove('is-previewing', 'is-audio-blocked');
        if (session.view === 'listen') {
            session.overlay.setAttribute('aria-hidden', 'true');
            session.overlay.recordAnimations?.forEach(animation => animation.pause());
            const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220;
            if (delay) {
                const sleeve = session.overlay.closest('.stream-room').querySelector('.stream-record-sleeve');
                const returning = sleeve.animate([
                    { transform: getComputedStyle(sleeve).transform },
                    { transform: 'skewY(-8deg) scaleX(.16)' }
                ], { duration: delay, fill: 'forwards', easing: 'ease-out' });
                session.overlay.recordAnimations?.push(returning);
            }
            session.overlay.recordReset = setTimeout(() => resetRecordScene(session.overlay), delay);
        }
    }

    async function startPlayback(session) {
        const startLimit = () => {
            if (preview !== session || session.ended || session.limit) return;
            if (session.view === 'listen') {
                clearTimeout(session.startupLimit);
                session.overlay.classList.add('is-playing');
                session.overlay.querySelector('.stream-preview-status').textContent = 'Playing preview';
                session.limit = setTimeout(() => endPreviewPlayback(session), 10000);
            } else session.limit = setTimeout(stopPreview, 10000);
        };
        if (session.view === 'watch') {
            youtubeAPI ??= window.YT?.Player ? Promise.resolve(window.YT) :
                providerScript('https://www.youtube.com/iframe_api', 'onYouTubeIframeAPIReady', () => window.YT);
            const api = await youtubeAPI;
            if (preview !== session) return;
            const frame = youtubeFrame(false);
            frame.tabIndex = -1;
            frame.style.visibility = 'hidden';
            session.mount.append(frame);
            session.controller = new api.Player(frame, {
                events: {
                    onReady: ({ target }) => {
                        if (preview !== session) return;
                        target.unMute();
                        target.playVideo();
                    },
                    onAutoplayBlocked: () => {
                        if (preview === session) session.overlay.classList.add('is-audio-blocked');
                    },
                    onStateChange: ({ data, target }) => {
                        if (preview !== session || data !== api.PlayerState.PLAYING) return;
                        target.getIframe().style.visibility = 'visible';
                        startLimit();
                    }
                }
            });
            return;
        }

        spotifyAPI ??= providerScript('https://open.spotify.com/embed/iframe-api/v1', 'onSpotifyIframeApiReady', api => api);
        const api = await spotifyAPI;
        if (preview !== session || session.ended) return;
        const placeholder = document.createElement('div');
        session.mount.append(placeholder);
        api.createController(placeholder, { url: albumURL, width: 300, height: 152 }, controller => {
            if (preview !== session || session.ended) {
                controller.destroy();
                return;
            }
            session.controller = controller;
            session.mount.querySelector('iframe')?.setAttribute('tabindex', '-1');
            controller.addListener('ready', () => {
                if (preview === session && !session.ended) {
                    try { controller.play(); }
                    catch { endPreviewPlayback(session); }
                }
            });
            controller.addListener('playback_started', startLimit);
            controller.addListener('playback_update', event => {
                if (preview !== session || session.ended || !session.limit) return;
                const playing = !event.data.isPaused && !event.data.isBuffering;
                session.overlay.classList.toggle('is-playing', playing);
                session.overlay.querySelector('.stream-preview-status').textContent = playing ? 'Playing preview' : 'Open stereo to listen';
            });
        });
    }

    function showPreview(view) {
        if (preview?.view === view) return;
        stopPreview();
        if (currentView) return;
        const overlay = stage.querySelector(`.stream-preview-${view}`);
        const mount = overlay.querySelector('.stream-preview-mount');
        const session = { view, overlay, mount };
        preview = session;
        if (view === 'watch') mount.style.setProperty('--stream-poster', `url("${poster.src}")`);
        else {
            overlay.setAttribute('aria-hidden', 'false');
            overlay.querySelector('.stream-preview-status').textContent = 'Open stereo to listen';
            // Clean up blocked, stalled, or failed startup attempts without hiding the sleeve.
            session.startupLimit = setTimeout(() => endPreviewPlayback(session), 6000);
        }
        overlay.classList.add('is-previewing');
        if (view === 'listen') animateRecordScene(overlay);
        session.timer = setTimeout(() => {
            startPlayback(session).catch(() => {
                if (preview === session) endPreviewPlayback(session);
            });
        }, 260);
    }

    function showView({ focus = false } = {}) {
        const target = stops.find(stop => `#${stop.id}` === location.hash);
        const previous = currentView;
        currentView = target?.id;
        stopPreview();
        if (previous === 'watch' && currentView !== 'watch') resetVideo();
        stops.forEach(stop => { stop.hidden = stop !== target; });
        stage.inert = Boolean(target);
        if (target) {
            journey.dataset.view = target.id;
            target.scrollTop = 0;
        } else {
            delete journey.dataset.view;
        }
        activateTab(activeTab);
        if (!focus) return;
        if (target) target.focus({ preventScroll: true });
        else if (previous) objects[previous === 'watch' ? 0 : 1].focus({ preventScroll: true });
    }

    function returnToRoom() {
        if (history.state?.streamFromRoom) history.back();
        else {
            history.replaceState(history.state, '', location.pathname + location.search + '#room');
            showView({ focus: true });
        }
    }

    objects.forEach(link => {
        const view = link.dataset.streamView;
        link.addEventListener('pointerenter', event => {
            if (event.pointerType === 'mouse') showPreview(view);
        });
        link.addEventListener('pointerleave', stopPreview);
        if (view === 'listen') {
            link.addEventListener('focus', () => {
                if (link.matches(':focus-visible')) showPreview(view);
            });
            link.addEventListener('blur', stopPreview);
        }
        link.addEventListener('click', event => {
            if (!plainClick(event)) return;
            event.preventDefault();
            history.pushState({ streamFromRoom: true }, '', link.href);
            showView({ focus: true });
        });
    });
    journey.querySelectorAll('.stream-return').forEach(link => {
        link.addEventListener('click', event => {
            if (!plainClick(event)) return;
            event.preventDefault();
            returnToRoom();
        });
    });
    addEventListener('popstate', () => showView({ focus: true }));
    addEventListener('hashchange', () => {
        if (`#${currentView}` !== location.hash && (currentView || stops.some(stop => location.hash === `#${stop.id}`))) {
            showView({ focus: true });
        }
    });
    addEventListener('keydown', event => {
        if (event.key !== 'Escape' || document.fullscreenElement) return;
        if (currentView) returnToRoom();
        else stopPreview();
    });
    addEventListener('blur', stopPreview);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopPreview();
    });
    function measureNav() {
        journey.style.setProperty('--stream-nav-height', `${navbar.offsetHeight}px`);
    }
    function fitReceiverPlayer() {
        const height = receiverScreen.clientHeight;
        if (height) receiverScreen.style.setProperty('--receiver-scale', Math.min(1, height / 152));
    }
    measureNav();
    addEventListener('resize', () => {
        stopPreview();
        resetRecordScene(stage.querySelector('.stream-preview-listen'));
        measureNav();
    });
    if ('ResizeObserver' in window) new ResizeObserver(fitReceiverPlayer).observe(receiverScreen);
    journey.classList.add('stream-interactive');
    showView();
})();
