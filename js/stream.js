(() => {
    const journey = document.querySelector('.stream-journey');
    const stage = journey.querySelector('.stream-stage');
    const world = stage.querySelector('.stream-world');
    const cue = stage.querySelector('.stream-cue');
    const navbar = document.querySelector('.navbar');
    const video = journey.querySelector('.stream-video');
    const play = video.querySelector('.stream-video-play');
    const poster = play.querySelector('img');
    const watchLink = journey.querySelector('.stream-youtube-link');
    const choices = [...journey.querySelectorAll('[data-performance]')];
    let selected = choices[0];

    function plainClick(event) {
        return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
    }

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

    journey.querySelectorAll('.stream-video-play img, .stream-performances img').forEach(img => {
        const hideFailedImage = () => { img.hidden = true; };
        img.addEventListener('error', hideFailedImage);
        if (img.complete && !img.naturalWidth) hideFailedImage();
    });

    const tablist = journey.querySelector('.player-tabs');
    const tabs = [...tablist.querySelectorAll('button')];
    const panels = [...journey.querySelectorAll('.focused-panel')];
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
    panels.forEach((panel, index) => {
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tabs[index].id);
    });
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => activate(index));
        tab.addEventListener('keydown', event => {
            let next;
            if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
            if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
            if (event.key === 'Home') next = 0;
            if (event.key === 'End') next = tabs.length - 1;
            if (next === undefined) return;
            event.preventDefault();
            activate(next);
            tabs[next].focus();
        });
    });
    activate(0);
    tablist.hidden = false;

    function setupCamera() {
        const motion = matchMedia('(prefers-reduced-motion: no-preference)');
        const portrait = matchMedia('(max-width: 600px) and (orientation: portrait)');
        const objects = [...world.querySelectorAll('.stream-object')];
        const screen = world.querySelector('.stream-screen');
        const passage = world.querySelector('.stream-passage-frame');
        const receiver = world.querySelector('.stream-receiver');
        const signal = world.querySelector('.stream-signal');
        const rug = world.querySelector('.stream-rug');
        const stops = ['room', 'crt-approach', 'watch', 'pullback', 'passage', 'stereo-approach', 'listen']
            .map(id => document.getElementById(id));
        let frames = [];
        let frameRequest = 0;
        let needsMeasure = false;
        let navHeight = 0;
        let stageWidth = 0;
        let stageHeight = 0;

        // Resolve art coordinates after responsive object transforms have been applied.
        function sceneBounds(element, inverse) {
            const rect = element.getBoundingClientRect();
            const start = new DOMPoint(rect.left, rect.top).matrixTransform(inverse);
            const end = new DOMPoint(rect.right, rect.bottom).matrixTransform(inverse);
            return {
                x: (start.x + end.x) / 2,
                y: (start.y + end.y) / 2,
                width: end.x - start.x
            };
        }

        function measure() {
            navHeight = navbar.offsetHeight;
            journey.style.setProperty('--stream-nav-height', `${navHeight}px`);
            journey.classList.toggle('has-camera', motion.matches);
            if (!motion.matches) {
                frames = [];
                world.setAttribute('viewBox', '0 0 1200 700');
                signal.style.removeProperty('opacity');
                rug.removeAttribute('transform');
                objects.forEach((object, index) => {
                    if (index === 2) object.setAttribute('tabindex', '-1');
                    else object.removeAttribute('tabindex');
                });
                return;
            }

            stageWidth = stage.clientWidth;
            stageHeight = stage.clientHeight;
            if (!stageWidth || !stageHeight) return;
            const aspect = stageWidth / stageHeight;
            const inverse = world.getScreenCTM().inverse();
            const tv = sceneBounds(screen, inverse);
            const doorway = sceneBounds(passage, inverse);
            const stereo = sceneBounds(receiver, inverse);
            const phone = portrait.matches;
            const opening = phone ? [383, 350, 550] : [600, 350, Math.max(1200, 650 * aspect)];
            const player = video.getBoundingClientRect();
            const watchTop = stops[2].getBoundingClientRect().top;
            const watchWidth = tv.width * stageWidth / player.width;
            const watchY = tv.y + (.5 - (player.top - watchTop + player.height / 2) / stageHeight) * watchWidth / aspect;
            const watch = [tv.x, watchY, watchWidth];
            const poses = [
                opening,
                [tv.x, tv.y, phone ? 370 : Math.max(580, 390 * aspect)],
                watch,
                watch,
                [doorway.x + (phone ? 45 : 110), 360, phone ? 560 : Math.max(910, 590 * aspect)],
                [stereo.x, 376, phone ? 670 : Math.max(760, 495 * aspect)],
                [stereo.x, 422, phone ? 510 : Math.max(530, 390 * aspect)]
            ];
            const y = window.scrollY;
            frames = stops.map((stop, index) => ({
                offset: stop.getBoundingClientRect().top + y - navHeight,
                pose: poses[index]
            }));
        }

        function render() {
            frameRequest = 0;
            if (needsMeasure) measure();
            needsMeasure = false;
            if (!frames.length) return;

            const y = window.scrollY;
            let index = 0;
            while (index < frames.length - 2 && y >= frames[index + 1].offset) index++;
            const from = frames[index];
            const to = frames[index + 1];
            const progress = Math.min(1, Math.max(0, (y - from.offset) / Math.max(1, to.offset - from.offset)));
            const ease = progress * progress * (3 - 2 * progress);
            const [x, centerY, width] = from.pose.map((value, axis) => value + (to.pose[axis] - value) * ease);
            const height = width * stageHeight / stageWidth;
            world.setAttribute('viewBox', `${x - width / 2} ${centerY - height / 2} ${width} ${height}`);
            const crossing = Math.max(0, x - frames[0].pose[0]);
            rug.setAttribute('transform', `translate(${-crossing * .12} 0)`);
            cue.hidden = y > frames[0].offset + 48;
            signal.style.opacity = index === 1 ? 1 - ease : index === 2 ? 0 : index === 3 ? ease : 1;

            // Only objects with usable on-screen area should act as shortcuts.
            const bounds = stage.getBoundingClientRect();
            const overPlayer = (y >= frames[2].offset && y < frames[3].offset) || y >= frames[6].offset;
            objects.forEach(object => {
                const rect = object.getBoundingClientRect();
                const hitWidth = Math.min(rect.right, bounds.right) - Math.max(rect.left, bounds.left);
                const hitHeight = Math.min(rect.bottom, bounds.bottom) - Math.max(rect.top, bounds.top, navHeight);
                if (!overPlayer && hitWidth >= 44 && hitHeight >= 44) object.removeAttribute('tabindex');
                else object.setAttribute('tabindex', '-1');
            });
        }

        function schedule(remeasure = false) {
            needsMeasure ||= remeasure;
            if (!frameRequest) frameRequest = requestAnimationFrame(render);
        }

        if (!CSS.supports('position', 'sticky') || !world.getScreenCTM?.() || !window.DOMPoint) return;
        needsMeasure = true;
        render();
        // Initial fragments may have been placed before the animated layout was measured.
        const initialTarget = stops.find(stop => `#${stop.id}` === location.hash);
        if (initialTarget && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
            initialTarget.scrollIntoView({ behavior: 'instant' });
            schedule();
        }

        addEventListener('scroll', () => schedule(), { passive: true });
        addEventListener('resize', () => schedule(true));
        motion.addEventListener('change', () => schedule(true));
        if ('ResizeObserver' in window) {
            const observer = new ResizeObserver(() => schedule(true));
            [navbar, video, ...stops].forEach(element => observer.observe(element));
        }
    }

    setupCamera();
})();
