(function () {
    var data = window.PORTFOLIO;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)");

    function ready(fn) {
        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
        else fn();
    }

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function projectHref(project) {
        if (project.page) return project.page;
        return "project.html?id=" + encodeURIComponent(project.id);
    }

    function mediaHtml(project) {
        if (project.cover) {
            return '<img src="' + escapeHtml(project.cover) + '" alt="' + escapeHtml(project.coverAlt || project.title) + '">';
        }
        return '<div class="work-placeholder" role="img" aria-label="' + escapeHtml(project.title) + '">' +
            escapeHtml(project.placeholder || project.title) + "</div>";
    }

    function tagsHtml(tags) {
        return (tags || []).map(function (tag) {
            return '<span class="tag">' + escapeHtml(tag) + "</span>";
        }).join("");
    }

    /* ---------- cursor ---------- */
    function initCursor() {
        var dot = document.querySelector(".cursor-dot");
        var ring = document.querySelector(".cursor-ring");
        if (!dot || !ring) return;

        function enable() {
            var on = fine.matches && !reduce.matches;
            document.body.classList.toggle("has-cursor", on);
        }
        enable();
        fine.addEventListener("change", enable);
        reduce.addEventListener("change", enable);

        var x = 0;
        var y = 0;
        var rx = 0;
        var ry = 0;
        var running = false;

        document.addEventListener("mousemove", function (event) {
            x = event.clientX;
            y = event.clientY;
            dot.style.transform = "translate3d(" + x + "px," + y + "px,0)";
            if (!running) {
                running = true;
                requestAnimationFrame(tick);
            }
        });

        function tick() {
            rx += (x - rx) * 0.18;
            ry += (y - ry) * 0.18;
            ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
            if (Math.abs(x - rx) > 0.4 || Math.abs(y - ry) > 0.4) requestAnimationFrame(tick);
            else running = false;
        }

        document.addEventListener("mousedown", function () {
            document.body.classList.add("is-cursor-down");
        });
        document.addEventListener("mouseup", function () {
            document.body.classList.remove("is-cursor-down");
        });

        document.addEventListener("mouseover", function (event) {
            var hot = event.target.closest("a, button, .filter-btn, .skill-item, .case-dot, input, textarea");
            document.body.classList.toggle("is-cursor-hot", !!hot);
        });

        document.addEventListener("mouseleave", function () {
            dot.style.opacity = "0";
            ring.style.opacity = "0";
        });
        document.addEventListener("mouseenter", function () {
            dot.style.opacity = "1";
            ring.style.opacity = "1";
        });
    }

    /* ---------- header ---------- */
    function initHeader() {
        var header = document.querySelector(".site-header");
        var toggle = document.querySelector(".nav-toggle");
        var nav = document.querySelector(".primary-nav");
        if (header) {
            var onScroll = function () {
                header.classList.toggle("is-scrolled", window.scrollY > 8);
            };
            onScroll();
            window.addEventListener("scroll", onScroll, { passive: true });
        }
        if (toggle && nav) {
            toggle.addEventListener("click", function () {
                var open = nav.classList.toggle("is-open");
                toggle.setAttribute("aria-expanded", open ? "true" : "false");
            });
            nav.querySelectorAll("a").forEach(function (link) {
                link.addEventListener("click", function () {
                    nav.classList.remove("is-open");
                    toggle.setAttribute("aria-expanded", "false");
                });
            });
        }
    }

    /* ---------- home featured ---------- */
    function renderHomeFeatured() {
        var mount = document.getElementById("home-featured");
        if (!mount || !data) return;
        mount.innerHTML = data.featuredIds.map(function (id, index) {
            var project = data.byId(id);
            if (!project) return "";
            var n = ("0" + (index + 1)).slice(-2);
            if (project.kicker) n = n + " · " + escapeHtml(project.kicker);
            var meta = data.labelsFor(project).join(" · ");
            if (project.year) meta = project.year + " · " + meta;
            return '<a class="feat-card" href="' + projectHref(project) + '">' +
                '<div class="feat-media">' + mediaHtml(project) + "</div>" +
                '<div class="feat-copy">' +
                    '<p class="feat-index">' + n + "</p>" +
                    '<p class="eyebrow">' + escapeHtml(meta) + "</p>" +
                    "<h3>" + escapeHtml(project.title) + "</h3>" +
                    "<p>" + escapeHtml(project.summary) + "</p>" +
                "</div>" +
            "</a>";
        }).join("");
    }

    function renderFeaturedPage() {
        var mount = document.getElementById("featured-list");
        if (!mount || !data) return;
        mount.innerHTML = data.featuredIds.map(function (id, index) {
            var project = data.byId(id);
            if (!project) return "";
            var links = '<a class="text-link" href="' + projectHref(project) + '">Case study</a>';
            (project.links || []).forEach(function (link) {
                links += '<a class="text-link" href="' + escapeHtml(link.href) + '" target="_blank" rel="noopener noreferrer">' +
                    escapeHtml(link.label) + "</a>";
            });
            var meta = data.labelsFor(project).join(" · ");
            if (project.year) meta = project.year + " · " + meta;
            return '<article class="feature-row">' +
                '<span class="feature-index">0' + (index + 1) + "</span>" +
                "<div>" +
                    '<p class="feature-kicker">' + escapeHtml(meta) + "</p>" +
                    '<h2><a href="' + projectHref(project) + '">' + escapeHtml(project.title) + "</a></h2>" +
                    "<p>" + escapeHtml(project.blurb || project.summary) + "</p>" +
                    '<div class="tag-row">' + tagsHtml(project.tags) + "</div>" +
                    '<div class="feature-actions">' + links + "</div>" +
                "</div>" +
            "</article>";
        }).join("");
    }

    /* ---------- shuffling projects deck ---------- */
    function initDeck() {
        var stage = document.getElementById("deck-stage");
        var filters = document.getElementById("project-filters");
        var counter = document.getElementById("deck-counter");
        if (!stage || !filters || !data) return;

        var currentFilter = "data-ml";
        var currentIndex = 0;
        var slideMarkup = '<a class="project-slide" href="#projects" data-pos="center">' +
            '<div class="slide-media"></div>' +
            '<div class="slide-copy">' +
                '<p class="slide-cat"></p>' +
                '<h3></h3>' +
                '<p class="slide-summary"></p>' +
                '<div class="tag-row slide-tags"></div>' +
                '<p class="slide-hint">Click to view project</p>' +
            '</div></a>';

        filters.innerHTML = data.categories.map(function (category, index) {
            return '<button type="button" class="filter-btn' + (index === 0 ? " is-active" : "") +
                '" data-filter="' + category.id + '" role="tab" aria-selected="' + (index === 0 ? "true" : "false") + '">' +
                escapeHtml(category.label) + "</button>";
        }).join("");

        function visible() {
            return data.inCategory(currentFilter);
        }

        function warm(project) {
            if (!project || !project.cover) return;
            var img = new Image();
            img.decoding = "async";
            img.src = project.cover;
        }

        function ensureNodes(count) {
            while (stage.childElementCount < count) {
                var holder = document.createElement("div");
                holder.innerHTML = slideMarkup;
                stage.appendChild(holder.firstChild);
            }
            while (stage.childElementCount > count) stage.removeChild(stage.lastElementChild);
        }

        function paint(node, project) {
            if (node.dataset.id === project.id) return;
            node.dataset.id = project.id;
            node.href = projectHref(project);
            var media = node.querySelector(".slide-media");
            if (project.cover) {
                var img = media.querySelector("img");
                if (!img) {
                    media.textContent = "";
                    img = document.createElement("img");
                    img.decoding = "async";
                    img.alt = "";
                    media.appendChild(img);
                }
                if (img.getAttribute("src") !== project.cover) img.src = project.cover;
                img.alt = project.coverAlt || project.title;
            } else {
                media.innerHTML = '<div class="slide-placeholder">' + escapeHtml(project.placeholder || project.title) + "</div>";
            }
            var labels = data.labelsFor(project);
            node.querySelector(".slide-cat").textContent = labels[0] || "";
            node.querySelector("h3").textContent = project.title;
            node.querySelector(".slide-summary").textContent = project.summary;
            node.querySelector(".slide-tags").innerHTML = tagsHtml((project.tags || []).slice(0, 3));
        }

        function render(instant, dir) {
            var list = visible();
            var n = list.length;
            if (currentIndex >= n) currentIndex = 0;
            if (!n) {
                stage.textContent = "";
                if (counter) counter.textContent = "0 / 0";
                return;
            }
            var roles = n === 1 ? ["center"] : n === 2 ? ["center", "right"] : ["left", "center", "right"];
            ensureNodes(roles.length);
            var pool = Array.prototype.slice.call(stage.children);
            var used = [];
            var plan = roles.map(function (role) {
                var index = role === "left" ? (currentIndex - 1 + n) % n
                    : role === "right" ? (currentIndex + 1) % n
                    : currentIndex;
                var project = list[index];
                var node = null;
                for (var i = 0; i < pool.length; i++) {
                    if (used.indexOf(pool[i]) === -1 && pool[i].dataset.id === project.id) {
                        node = pool[i];
                        break;
                    }
                }
                if (node) used.push(node);
                return { role: role, project: project, node: node };
            });
            plan.forEach(function (item) {
                if (item.node) return;
                for (var i = 0; i < pool.length; i++) {
                    if (used.indexOf(pool[i]) === -1) {
                        item.node = pool[i];
                        item.fresh = !instant;
                        used.push(pool[i]);
                        break;
                    }
                }
            });
            if (!instant) {
                plan.forEach(function (item) {
                    if (!item.fresh) return;
                    item.node.classList.add("is-instant");
                    paint(item.node, item.project);
                    item.node.dataset.pos = "hidden";
                });
                if (plan.some(function (item) { return item.fresh; })) {
                    stage.getBoundingClientRect();
                    plan.forEach(function (item) {
                        if (item.fresh) item.node.classList.remove("is-instant");
                    });
                    stage.getBoundingClientRect();
                }
            }
            plan.forEach(function (item) {
                if (instant) item.node.classList.add("is-instant");
                paint(item.node, item.project);
                item.node.dataset.pos = item.role;
                item.node.tabIndex = item.role === "center" ? 0 : -1;
            });
            if (instant) {
                stage.getBoundingClientRect();
                plan.forEach(function (item) { item.node.classList.remove("is-instant"); });
            }
            warm(list[(currentIndex + 2) % n]);
            warm(list[(currentIndex - 2 + n) % n]);
            if (counter) counter.textContent = (currentIndex + 1) + " / " + n;
        }

        function step(dir) {
            var n = visible().length;
            if (!n) return;
            currentIndex = (currentIndex + dir + n) % n;
            render(false, dir);
        }

        filters.addEventListener("click", function (event) {
            var button = event.target.closest(".filter-btn");
            if (!button) return;
            filters.querySelectorAll(".filter-btn").forEach(function (item) {
                item.classList.remove("is-active", "is-pop");
                item.setAttribute("aria-selected", "false");
            });
            button.classList.add("is-active", "is-pop");
            button.setAttribute("aria-selected", "true");
            currentFilter = button.dataset.filter;
            currentIndex = 0;
            render(true, 1);
        });

        stage.addEventListener("click", function (event) {
            var slide = event.target.closest(".project-slide");
            if (!slide) return;
            if (slide.dataset.pos === "left") {
                event.preventDefault();
                step(-1);
            } else if (slide.dataset.pos === "right") {
                event.preventDefault();
                step(1);
            }
        });

        document.querySelector(".deck-arrow.prev").addEventListener("click", function () { step(-1); });
        document.querySelector(".deck-arrow.next").addEventListener("click", function () { step(1); });

        document.addEventListener("keydown", function (event) {
            if (event.target.matches("input, textarea")) return;
            var onDeckPage = document.body.dataset.page === "projects";
            var inDeck = event.target.closest && event.target.closest("#projects");
            if (!onDeckPage && !inDeck) return;
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                step(-1);
            }
            if (event.key === "ArrowRight") {
                event.preventDefault();
                step(1);
            }
        });

        render(true, 1);
    }

    /* ---------- see more work archive ---------- */
    function initWorkArchive() {
        var gallery = document.getElementById("work-gallery");
        var filters = document.getElementById("project-filters");
        if (!gallery || !filters || !data) return;

        var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        var token = 0;

        filters.innerHTML = data.categories.map(function (category, index) {
            return '<button type="button" class="filter-btn' + (index === 0 ? " is-active" : "") +
                '" data-filter="' + category.id + '" role="tab" aria-selected="' + (index === 0 ? "true" : "false") + '">' +
                escapeHtml(category.label) + "</button>";
        }).join("");

        gallery.innerHTML = data.sorted().map(function (project) {
            var cats = (project.categories || []).join(" ");
            var label = data.labelsFor(project)[0] || "";
            return '<a class="work-tile" href="' + projectHref(project) + '" data-categories="' + escapeHtml(cats) + '">' +
                mediaHtml(project) +
                '<div class="work-tile-bar">' +
                    "<p>" + escapeHtml(label) + "</p>" +
                    "<h3>" + escapeHtml(project.title) + "</h3>" +
                "</div>" +
            "</a>";
        }).join("");

        var tiles = gallery.querySelectorAll(".work-tile");

        function matches(tile, filter) {
            if (filter === "all") return true;
            return (tile.dataset.categories || "").split(/\s+/).indexOf(filter) !== -1;
        }

        function apply(filter) {
            var run = ++token;
            var hide = [];
            var show = [];
            tiles.forEach(function (tile) {
                var on = matches(tile, filter);
                var hidden = tile.classList.contains("is-hidden");
                tile.classList.remove("is-exiting", "is-entering");
                if (!on && !hidden) hide.push(tile);
                else if (on && hidden) show.push(tile);
            });
            if (reduceMotion.matches) {
                tiles.forEach(function (tile) {
                    tile.classList.toggle("is-hidden", !matches(tile, filter));
                });
                return;
            }
            hide.forEach(function (tile) { tile.classList.add("is-exiting"); });
            window.setTimeout(function () {
                if (run !== token) return;
                hide.forEach(function (tile) {
                    tile.classList.add("is-hidden");
                    tile.classList.remove("is-exiting");
                });
                show.forEach(function (tile, i) {
                    tile.classList.remove("is-hidden");
                    tile.style.animationDelay = i * 40 + "ms";
                    void tile.offsetWidth;
                    tile.classList.add("is-entering");
                    tile.addEventListener("animationend", function done(e) {
                        if (e.target !== tile) return;
                        tile.classList.remove("is-entering");
                        tile.style.animationDelay = "";
                        tile.removeEventListener("animationend", done);
                    });
                });
            }, hide.length ? 240 : 0);
        }

        filters.addEventListener("click", function (event) {
            var button = event.target.closest(".filter-btn");
            if (!button) return;
            filters.querySelectorAll(".filter-btn").forEach(function (item) {
                item.classList.remove("is-active", "is-pop");
                item.setAttribute("aria-selected", "false");
            });
            button.classList.add("is-active", "is-pop");
            button.setAttribute("aria-selected", "true");
            apply(button.dataset.filter);
        });
    }

    /* ---------- spline hero ---------- */
    var SPLINE_SCENE = "https://prod.spline.design/9D6gECR1BDJHmO97/scene.splinecode";
    var SPLINE_RUNTIME = "https://cdn.jsdelivr.net/npm/@splinetool/runtime@2.0.114/build/runtime.js";
    var SPLINE_ZOOM = 0.2;
    var splineApp = null;

    function presentSpline(app) {
        var page = app._scene && app._scene.activePage;
        var color = page && page.bgColor;
        if (color && typeof color.a === "number") color.a = 0;
        if (app._scene) app._scene.background = null;
        var backdrop = app.findObjectByName("Backdrop");
        if (backdrop) backdrop.visible = false;
        var renderer = app._renderer;
        if (renderer && typeof renderer.setClearAlpha === "function") renderer.setClearAlpha(0);
        if (renderer && typeof renderer.setPixelRatio === "function") {
            renderer.setPixelRatio(1);
        }
        var camera = app._camera;
        if (camera) {
            camera.zoom = SPLINE_ZOOM;
            if (typeof camera.updateProjectionMatrix === "function") camera.updateProjectionMatrix();
        }
        if (typeof app._requestRenderAutoMode === "function") app._requestRenderAutoMode();
    }

    function initSpline() {
        var canvas = document.getElementById("hero-canvas");
        if (!canvas) return Promise.resolve();
        var box = canvas.closest(".hero-spline");
        if (reduce.matches) {
            if (box) box.hidden = true;
            return Promise.resolve();
        }
        var loaded = import(SPLINE_RUNTIME).then(function (mod) {
            var app = new mod.Application(canvas);
            splineApp = app;
            return app.load(SPLINE_SCENE).then(function () {
                presentSpline(app);
                if (!box || !("IntersectionObserver" in window)) return;
                var watcher = new IntersectionObserver(function (entries) {
                    var visible = entries.some(function (entry) { return entry.isIntersecting; });
                    if (visible) {
                        if (typeof app.play === "function") app.play();
                    } else if (typeof app.stop === "function") {
                        app.stop();
                    }
                }, { rootMargin: "160px 0px" });
                watcher.observe(box);
            });
        }).catch(function () {
            if (box) box.hidden = true;
        });
        window.addEventListener("resize", function () {
            if (!splineApp) return;
            window.requestAnimationFrame(function () { presentSpline(splineApp); });
        });
        return loaded;
    }

    /* ---------- case study ---------- */
    function galleryFor(project) {
        var images = [];
        var seen = {};
        function add(src, alt) {
            if (!src || seen[src]) return;
            seen[src] = true;
            images.push({ src: src, alt: alt || project.title });
        }
        add(project.cover, project.coverAlt || project.title);
        (project.sections || []).forEach(function (section) {
            (section.images || []).forEach(function (image) {
                add(image.src, image.alt);
            });
        });
        return images;
    }

    function renderCase() {
        var mount = document.getElementById("case");
        if (!mount || !data) return;
        var params = new URLSearchParams(window.location.search);
        var project = data.byId(params.get("id"));
        if (!project) {
            mount.innerHTML = '<div class="wrap case"><p>That project is not on this site.</p><p><a class="case-back" href="projects.html">Back to all work</a></p></div>';
            return;
        }
        if (project.page) {
            window.location.replace(project.page);
            return;
        }
        document.title = project.title + " — Zeinab Drameh";

        var sorted = data.sorted();
        var index = sorted.findIndex(function (item) { return item.id === project.id; });
        var next = sorted[(index + 1) % sorted.length];
        var images = galleryFor(project);

        var links = (project.links || []).map(function (link) {
            return '<a href="' + escapeHtml(link.href) + '" target="_blank" rel="noopener noreferrer">' +
                escapeHtml(link.label) + "</a>";
        }).join("");

        var stage = "";
        if (images.length) {
            var chevron = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6.5 9 12l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
            var slides = images.map(function (image, imageIndex) {
                return '<figure class="case-slide' + (imageIndex === 0 ? " is-active" : "") + '">' +
                    '<img src="' + escapeHtml(image.src) + '" alt="' + escapeHtml(image.alt) + '">' +
                "</figure>";
            }).join("");
            var arrows = "";
            var pager = "";
            if (images.length > 1) {
                var dots = images.map(function (image, imageIndex) {
                    return '<button type="button" class="case-dot' + (imageIndex === 0 ? " is-active" : "") +
                        '" aria-label="Image ' + (imageIndex + 1) + " of " + images.length + '" aria-selected="' +
                        (imageIndex === 0 ? "true" : "false") + '"></button>';
                }).join("");
                arrows =
                    '<button type="button" class="case-nav prev" aria-label="Previous image">' + chevron + "</button>" +
                    '<button type="button" class="case-nav next" aria-label="Next image">' + chevron + "</button>";
                pager =
                    '<div class="case-pager">' +
                        '<p class="case-caption">' + escapeHtml(images[0].alt || "") + "</p>" +
                        '<div class="case-dots">' + dots + "</div>" +
                        '<p class="case-count"><span class="case-count-current">1</span> / ' + images.length + "</p>" +
                    "</div>";
            }
            stage = '<div class="case-stage" data-case-gallery>' +
                '<div class="case-slides">' + slides + arrows + "</div>" +
                pager +
            "</div>";
        } else {
            stage = '<div class="case-stage"><div class="case-slides"><div class="slide-placeholder">' +
                escapeHtml(project.placeholder || project.title) + "</div></div></div>";
        }

        var highlights = [];
        (project.sections || []).forEach(function (section) {
            (section.highlights || []).forEach(function (item) { highlights.push(item); });
        });

        var sections = (project.sections || []).map(function (section) {
            var paragraphs = (section.paragraphs || []).map(function (paragraph) {
                return "<p>" + escapeHtml(paragraph) + "</p>";
            }).join("");
            if (!paragraphs) return "";
            return '<section class="case-section">' +
                '<h2 class="case-label">' + escapeHtml(section.label) + "</h2>" +
                '<div class="case-copy">' + paragraphs + "</div>" +
            "</section>";
        }).join("");

        var side = "";
        if (highlights.length) {
            side += '<div><p class="case-side-label">Highlights</p><ul class="case-highlights">' +
                highlights.map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") +
            "</ul></div>";
        }
        if ((project.tags || []).length) {
            side += '<div class="case-tools"><p class="case-side-label">Skills &amp; tools utilized</p><div class="tag-row">' +
                tagsHtml(project.tags) + "</div></div>";
        }

        var meta = data.labelsFor(project).join(" · ");
        if (project.year) meta = project.year + " · " + meta;

        mount.innerHTML =
            '<article class="wrap case">' +
                '<a class="case-back" href="projects.html">← See more work</a>' +
                '<p class="case-kicker">' + escapeHtml(meta) + "</p>" +
                "<h1>" + escapeHtml(project.title) + "</h1>" +
                '<p class="case-lede">' + escapeHtml(project.lede || project.summary) + "</p>" +
                (links ? '<div class="case-links">' + links + "</div>" : "") +
                stage +
                '<div class="case-layout">' +
                    '<div class="case-main">' + sections + "</div>" +
                    (side ? '<aside class="case-side">' + side + "</aside>" : "") +
                "</div>" +
                '<a class="next-project" href="' + projectHref(next) + '">' +
                    "<span>Next project</span><strong>" + escapeHtml(next.title) + "</strong>" +
                "</a>" +
            "</article>";

        bindGallery(mount);
    }

    function bindGallery(root) {
        var gallery = root.querySelector("[data-case-gallery]");
        if (!gallery) return;
        var slides = gallery.querySelectorAll(".case-slide");
        var dots = gallery.querySelectorAll(".case-dot");
        var count = gallery.querySelector(".case-count-current");
        var caption = gallery.querySelector(".case-caption");
        if (slides.length < 2) return;
        var index = 0;

        function show(nextIndex) {
            index = (nextIndex + slides.length) % slides.length;
            slides.forEach(function (slide, slideIndex) {
                slide.classList.toggle("is-active", slideIndex === index);
            });
            dots.forEach(function (dot, dotIndex) {
                var on = dotIndex === index;
                dot.classList.toggle("is-active", on);
                dot.setAttribute("aria-selected", on ? "true" : "false");
            });
            if (count) count.textContent = String(index + 1);
            if (caption) {
                var img = slides[index].querySelector("img");
                caption.textContent = img ? img.alt : "";
            }
        }

        gallery.querySelector(".case-nav.prev").addEventListener("click", function () { show(index - 1); });
        gallery.querySelector(".case-nav.next").addEventListener("click", function () { show(index + 1); });
        dots.forEach(function (dot, dotIndex) {
            dot.addEventListener("click", function () { show(dotIndex); });
        });
        gallery.addEventListener("keydown", function (event) {
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                show(index - 1);
            }
            if (event.key === "ArrowRight") {
                event.preventDefault();
                show(index + 1);
            }
        });
    }

    function initSectionNav() {
        if (document.body.dataset.page !== "home") return;
        var links = Array.prototype.slice.call(document.querySelectorAll(".primary-nav a[href^='#']"));
        var items = links.map(function (link) {
            return { link: link, section: document.getElementById(link.getAttribute("href").slice(1)) };
        }).filter(function (item) { return item.section; });
        if (!items.length) return;

        function update() {
            var mark = window.scrollY + 140;
            var current = items[0];
            items.forEach(function (item) {
                if (item.section.offsetTop <= mark) current = item;
            });
            items.forEach(function (item) {
                if (item === current) item.link.setAttribute("aria-current", "page");
                else item.link.removeAttribute("aria-current");
            });
        }
        update();
        window.addEventListener("scroll", update, { passive: true });
    }

    function initContact() {
        var form = document.getElementById("contact-form");
        var message = document.getElementById("form-message");
        if (!form) return;
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            var name = document.getElementById("name").value.trim();
            var email = document.getElementById("email").value.trim();
            var subject = document.getElementById("subject").value.trim();
            var body = document.getElementById("body").value.trim();
            if (!name || !email || !subject || !body) {
                message.textContent = "Please fill in all fields.";
                return;
            }
            if (!email.includes("@") || !email.includes(".")) {
                message.textContent = "Please enter a valid email address.";
                return;
            }
            window.location.href = "mailto:zeinabdrameh@gmail.com?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + body);
            message.textContent = "Opening your email app...";
            form.reset();
        });
    }

    var loaderDismissed = false;
    var playRise = null;

    function dismissLoader() {
        if (loaderDismissed) return;
        loaderDismissed = true;
        var loader = document.getElementById("loader");
        document.body.classList.remove("is-loading");
        if (loader) {
            loader.classList.add("is-done");
            loader.setAttribute("aria-busy", "false");
            window.setTimeout(function () {
                if (loader.parentNode) loader.parentNode.removeChild(loader);
            }, 680);
        }
        var hash = window.location.hash;
        if (hash.length > 1) {
            var target = document.getElementById(hash.slice(1));
            if (target) target.scrollIntoView();
        }
        if (playRise) {
            var start = playRise;
            playRise = null;
            window.requestAnimationFrame(start);
        }
    }

    function whenSettled(promise, ms) {
        return new Promise(function (resolve) {
            var timer = window.setTimeout(resolve, ms);
            Promise.resolve(promise).then(function () {
                window.clearTimeout(timer);
                resolve();
            }, function () {
                window.clearTimeout(timer);
                resolve();
            });
        });
    }

    function whenImage(img) {
        function decoded() {
            if (typeof img.decode === "function") return img.decode().catch(function () {});
            return Promise.resolve();
        }
        if (img.complete) return decoded();
        return new Promise(function (resolve) {
            function done() {
                img.removeEventListener("load", done);
                img.removeEventListener("error", done);
                resolve();
            }
            img.addEventListener("load", done);
            img.addEventListener("error", done);
        }).then(decoded);
    }

    function whenWindowLoad() {
        if (document.readyState === "complete") return Promise.resolve();
        return new Promise(function (resolve) {
            window.addEventListener("load", resolve, { once: true });
        });
    }

    function nextFrames(count) {
        return new Promise(function (resolve) {
            function step(left) {
                if (left <= 0) resolve();
                else window.requestAnimationFrame(function () { step(left - 1); });
            }
            step(count);
        });
    }

    function initLoader(splineReady) {
        var started = performance.now();
        var images = Array.prototype.map.call(document.images, whenImage);
        var fonts = document.fonts && document.fonts.ready
            ? document.fonts.ready
            : Promise.resolve();
        var assets = Promise.all([
            whenWindowLoad(),
            fonts,
            Promise.all(images),
            splineReady || Promise.resolve()
        ]);
        whenSettled(assets, 10000).then(function () {
            var remaining = 700 - (performance.now() - started);
            if (remaining > 0) return new Promise(function (resolve) { window.setTimeout(resolve, remaining); });
        }).then(function () {
            return nextFrames(2);
        }).then(dismissLoader);
    }

    function initRise() {
        if (reduce.matches || !("IntersectionObserver" in window)) return;
        var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-rise]"));
        if (!nodes.length) return;
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-in");
                observer.unobserve(entry.target);
            });
        }, { rootMargin: "0px 0px 18% 0px", threshold: 0 });
        nodes.forEach(function (node) {
            node.classList.add("rise-in", "is-armed");
        });
        function play() {
            nodes.forEach(function (node) {
                if (node.classList.contains("is-in")) return;
                var rect = node.getBoundingClientRect();
                if (rect.top < window.innerHeight * 0.96) node.classList.add("is-in");
                else observer.observe(node);
            });
        }
        window.addEventListener("scroll", play, { passive: true });
        return play;
    }

    window.setTimeout(dismissLoader, 12000);

    ready(function () {
        initCursor();
        initHeader();
        var splineReady = initSpline();
        initSectionNav();
        renderHomeFeatured();
        renderFeaturedPage();
        initDeck();
        initWorkArchive();
        renderCase();
        initContact();
        playRise = initRise();
        initLoader(splineReady);
    });
})();
