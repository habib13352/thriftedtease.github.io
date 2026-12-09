(() => {
    const stage = document.querySelector('.stream-stage');
    const portal = stage.closest('.stream-portal');
    const entrance = stage.closest('.stream-live');
    const header = entrance.querySelector('.stream-header');
    const navbar = document.querySelector('.navbar');
    const screen = stage.querySelector('.stream-tv-entry');
    const theatre = document.querySelector('.stream-theatre');
    const watch = header.querySelector('.stream-watch');
    const video = document.querySelector('.stream-video');
    const play = video.querySelector('.stream-video-play');
    const poster = play.querySelector('img');
    const watchLink = document.querySelector('.stream-youtube-link');
    const choices = [...document.querySelectorAll('[data-performance]')];
    let selected = choices[0];

    function plainClick(event) {
        return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
    }

    const canOpen = typeof theatre.showModal === 'function';
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let hasOpenedViewer = false;

    function openViewer() {
        if (theatre.open) return;
        theatre.showModal();
        hasOpenedViewer = true;
        theatre.scrollTop = 0;
    }

    if (canOpen) document.querySelector('.stream-video-fallback').hidden = true;
    [watch, screen].forEach(link => {
        if (!canOpen) return;
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', event => {
            if (!plainClick(event)) return;
            event.preventDefault();
            openViewer();
        });
    });

    theatre.addEventListener('close', () => {
        video.querySelector('iframe')?.remove();
        play.hidden = false;
        entrance.classList.remove('has-tv-motion');
        stage.removeAttribute('style');
        header.scrollIntoView({ block: 'start', behavior: 'instant' });
        watch.focus({ preventScroll: true });
    });

    play.addEventListener('click', event => {
        if (!plainClick(event)) return;
        event.preventDefault();

        const player = document.createElement('iframe');
        player.src = `https://www.youtube-nocookie.com/embed/${selected.dataset.performance}?autoplay=1&playsinline=1`;
        player.title = `Thrifted Tease — Live Off the Floor, ${selected.textContent.trim()}`;
        player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
        player.allowFullscreen = true;
        play.hidden = true;
        video.append(player);
        player.focus();
    });

    choices.forEach(link => {
        link.addEventListener('click', event => {
            if (!plainClick(event)) return;
            event.preventDefault();
            if (selected === link) return;

            selected.removeAttribute('aria-current');
            selected = link;
            selected.setAttribute('aria-current', 'true');
            video.querySelector('iframe')?.remove();
            poster.hidden = false;
            poster.src = link.querySelector('img').src;
            play.href = watchLink.href = link.href;
            play.setAttribute('aria-label', `Play ${link.textContent.trim()}`);
            play.hidden = false;
        });
    });

    document.querySelectorAll('.stream-tv-entry img, .stream-video-play img, .stream-performances img').forEach(img => {
        const hideFailedImage = () => { img.hidden = true; };
        img.addEventListener('error', hideFailedImage);
        if (img.complete && !img.naturalWidth) hideFailedImage();
    });

    if (canOpen && CSS.supports('position', 'sticky')) {
        let frame = 0;
        let zoom = 1;
        let x = 0;
        let y = 0;
        let distance = 1;
        let navHeight = 0;
        let previousProgress = 0;

        function render(fromScroll = false) {
            frame = 0;
            if (!motion.matches || hasOpenedViewer) return;
            const travel = navHeight - portal.getBoundingClientRect().top;
            const progress = Math.min(1, Math.max(0, travel / distance));
            const ease = progress * progress * (3 - 2 * progress);
            stage.style.setProperty('--tv-progress', progress);
            stage.style.setProperty('--tv-x', `${x * ease}px`);
            stage.style.setProperty('--tv-y', `${y * ease}px`);
            stage.style.setProperty('--tv-scale', 1 + (zoom - 1) * ease);
            if (fromScroll && previousProgress < .98 && progress >= .98 && travel <= distance + 100) {
                openViewer();
            }
            previousProgress = progress;
        }

        function measure() {
            if (hasOpenedViewer) return;
            entrance.classList.remove('has-tv-motion');
            stage.removeAttribute('style');
            navHeight = navbar.offsetHeight;
            entrance.style.setProperty('--stream-nav-height', `${navHeight}px`);
            if (!motion.matches) return;
            entrance.classList.add('has-tv-motion');
            const target = stage.getBoundingClientRect();
            const opening = screen.getBoundingClientRect();
            distance = Math.max(1, portal.offsetHeight - stage.offsetHeight);
            x = target.left + (target.width - opening.width) / 2 - opening.left;
            y = target.top + (target.height - opening.height) / 2 - opening.top;
            zoom = Math.min(1.7, Math.max(target.width / opening.width, target.height / opening.height));
            render();
        }

        addEventListener('scroll', () => {
            if (!frame && motion.matches && !hasOpenedViewer) frame = requestAnimationFrame(() => render(true));
        }, { passive: true });
        addEventListener('resize', measure);
        motion.addEventListener('change', measure);
        measure();
    }

    const tabs = [...document.querySelectorAll('.player-tabs button')];
    const panels = [...document.querySelectorAll('.focused-panel')];
    if (!tabs.length) return;
    function activate(index) {
        tabs.forEach((tab, i) => {
            const selected = i === index;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
            const panel = panels[i];
            panel.hidden = !selected;
            const mount = panel.querySelector('.player-mount');
            if (!selected) mount.replaceChildren();
            else if (!mount.firstChild) mount.append(panel.querySelector('template').content.cloneNode(true));
        });
    }
    panels.forEach((panel,i) => { panel.setAttribute('role','tabpanel'); panel.setAttribute('aria-labelledby',tabs[i].id); });
    tabs.forEach((tab,i) => {
        tab.addEventListener('click',()=>activate(i));
        tab.addEventListener('keydown',event=>{
            let next;
            if (event.key==='ArrowRight' || event.key==='ArrowLeft') next=(i+1)%tabs.length;
            if (event.key==='Home') next=0;
            if (event.key==='End') next=tabs.length-1;
            if (next===undefined) return;
            event.preventDefault(); activate(next); tabs[next].focus();
        });
    });
    activate(0);
    document.querySelector('.player-tabs').hidden=false;
})();
