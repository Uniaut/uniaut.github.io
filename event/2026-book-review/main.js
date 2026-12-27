(function () {
  'use strict';

  /* ==========================================================================
     2026 Book Reviews — Virtualized 5-Phase 3D Book Choreography Engine
     01 Expo In (0.00-0.22) -> 02 Hold (0.22-0.34) -> 03 360° Rotate (0.34-0.70)
     -> 04 Hold (0.70-0.82) -> 05 Ease-In Out (0.82-1.00)
     Low overhead: IntersectionObserver active set + self-stopping rAF loop
     ========================================================================== */

  var P1_END = 0.22;
  var P2_END = 0.34;
  var P3_END = 0.70;
  var P4_END = 0.82;
  var P3_SPAN = P3_END - P2_END; // 0.36
  var P5_SPAN = 1 - P4_END; // 0.18

  var BASE_ROT_X = 8;
  var BASE_ROT_Y = 22;

  // Full 360° perceptual OKLCH hue cycle (Intro 248° -> all books -> Outro 248°)
  var BASE_HUE = 248;

  var LERP_FACTOR = 0.14;
  var SETTLE_EPSILON = 0.0004;

  var rootEl = document.documentElement;
  var lastBgHue = -1;

  var readBooks = window.BOOKS_2026 || [];
  var partialBooks = window.PARTIAL_BOOKS_2026 || [];
  var copy = window.SITE_COPY || {};
  var booksReadRoot = document.getElementById('books-read-root');
  var booksPartialRoot = document.getElementById('books-partial-root');
  var tableStageEl = document.getElementById('table-stage');
  var tableNoteEl = document.getElementById('table-note');
  var tableStacksEl = document.getElementById('table-stacks');
  var stackChapterEl = document.getElementById('stack-chapter');

  var introTitleEl = document.getElementById('intro-title');
  var introCreditEl = document.getElementById('intro-credit');
  var introBodyEl = document.getElementById('intro-body');
  var outroAwardsEl = document.getElementById('outro-awards');
  var outroClosingEl = document.getElementById('outro-closing');
  var outroEndEl = document.getElementById('outro-end');

  var railCounterEl = document.getElementById('rail-counter');
  var railMonthEl = document.getElementById('rail-month');
  var railFillEl = document.getElementById('rail-fill');
  var railPinEl = document.getElementById('rail-pin');
  var railTrackWrapEl = document.getElementById('rail-track-wrap');

  var totalCount = readBooks.length + partialBooks.length;
  var HUE_STEP = 360 / (totalCount + 1); // Full 360° cycle across all books -> Outro

  if (!booksReadRoot || !totalCount) {
    return;
  }

  // Hydrate intro & outro copy from books-data.js
  if (introTitleEl && copy.introTitle) introTitleEl.textContent = copy.introTitle;
  if (introCreditEl && copy.introCredit) introCreditEl.textContent = copy.introCredit;
  if (introBodyEl && copy.introBody) {
    var introLines = Array.isArray(copy.introBody) ? copy.introBody : [copy.introBody];
    var introHtml = '';
    for (var il = 0; il < introLines.length; il++) {
      introHtml += '<p class="slot-subcopy">' + escapeHtml(introLines[il]) + '</p>';
    }
    introBodyEl.innerHTML = introHtml;
  }
  if (tableNoteEl && copy.stackNote) {
    var noteLines = Array.isArray(copy.stackNote) ? copy.stackNote : [copy.stackNote];
    var noteHtml = '';
    for (var nl = 0; nl < noteLines.length; nl++) {
      noteHtml += '<p>' + escapeHtml(noteLines[nl]) + '</p>';
    }
    tableNoteEl.innerHTML = noteHtml;
  }
  if (outroAwardsEl && Array.isArray(copy.outroAwards)) {
    var awardsHtml = '';
    for (var aw = 0; aw < copy.outroAwards.length; aw++) {
      var award = copy.outroAwards[aw];
      awardsHtml +=
        '<div class="award-card">' +
          '<span class="award-card__label">' + escapeHtml(award.label) + '</span>' +
          '<img class="award-card__cover" src="' + escapeHtml(award.cover) + '" alt="' + escapeHtml(award.title) + ' 표지" loading="lazy" decoding="async" />' +
          '<div class="award-card__info">' +
            '<h3 class="award-card__title">' + escapeHtml(award.title) + '</h3>' +
            '<p class="award-card__author">' + escapeHtml(award.author) + '</p>' +
          '</div>' +
        '</div>';
    }
    outroAwardsEl.innerHTML = awardsHtml;
  }
  if (outroClosingEl && copy.outroClosing) outroClosingEl.textContent = copy.outroClosing;
  if (outroEndEl && copy.outroEnd) outroEndEl.textContent = copy.outroEnd;

  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var prefersReducedMotion = motionQuery.matches;

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function clamp(value, min, max) {
    return value < min ? min : value > max ? max : value;
  }

  function easeOutExpo(t) {
    return t >= 1 ? 1 : t <= 0 ? 0 : 1 - Math.pow(2, -10 * t);
  }

  function easeInOutSine(t) {
    return -(Math.cos(Math.PI * t) - 1) / 2;
  }

  function easeInCubic(t) {
    return t * t * t;
  }

  function easeInQuad(t) {
    return t * t;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildBookSurfaceStyle(design) {
    if (!design) return '';
    var surface = design.primary || '#023b68';
    if (design.mode === 'gradient') {
      surface = design.mid
        ? 'linear-gradient(180deg, ' + design.primary + ' 0%, ' + design.mid + ' 52%, ' + design.secondary + ' 100%)'
        : 'linear-gradient(180deg, ' + design.primary + ' 0%, ' + design.secondary + ' 100%)';
    } else if (design.mode === 'split') {
      var splitAt = typeof design.splitAt === 'number' ? design.splitAt : 66;
      surface = 'linear-gradient(180deg, ' + design.primary + ' 0% ' + splitAt + '%, ' + design.secondary + ' ' + splitAt + '% 100%)';
    }

    var markFg = design.secondary || design.primary || '#023b68';
    var vars = [
      '--book-surface:' + surface,
      '--book-ink:' + (design.ink || '#FFFFFF'),
      '--book-ink-muted:' + (design.inkMuted || 'rgba(255,255,255,0.75)'),
      '--book-border:' + (design.border || 'rgba(255,255,255,0.3)'),
      '--book-mark-fg:' + markFg
    ];
    if (design.inkTop) vars.push('--book-ink-top:' + design.inkTop);
    if (design.inkBottom) vars.push('--book-ink-bottom:' + design.inkBottom);
    return vars.join(';');
  }

  function buildTableStacks() {
    if (!tableStacksEl) return;

    // Subtle organic horizontal shifts & widths so each stacked pile feels physical
    var offsets = [-4, 3, -2, 5, -5, 2, -3, 4, -1, 3, -4, 2, -2, 1];
    var widths = [94, 88, 96, 90, 95, 86, 93, 91, 89, 97, 87, 92, 95, 90];

    function buildHorizontalBg(design) {
      if (!design) return '#023b68';
      if (design.mode === 'gradient') {
        return design.mid
          ? 'linear-gradient(90deg, ' + design.primary + ' 0%, ' + design.mid + ' 52%, ' + design.secondary + ' 100%)'
          : 'linear-gradient(90deg, ' + design.primary + ' 0%, ' + design.secondary + ' 100%)';
      }
      if (design.mode === 'split') {
        var sp = typeof design.splitAt === 'number' ? design.splitAt : 66;
        return 'linear-gradient(90deg, ' + design.primary + ' 0% ' + sp + '%, ' + design.secondary + ' ' + sp + '% 100%)';
      }
      return design.primary || '#023b68';
    }

    // 1. 읽은 책 (14권) — stacked bottom-to-top
    var readHtml = '';
    for (var r = readBooks.length - 1; r >= 0; r--) {
      var rb = readBooks[r];
      var bg = buildHorizontalBg(rb.design);
      var ink = (rb.design && rb.design.ink) || '#FFFFFF';
      var w = widths[r % widths.length];
      var x = offsets[r % offsets.length];
      var h = r % 3 === 0 ? 25 : (r % 3 === 1 ? 22 : 24);
      readHtml +=
        '<div class="stack-book" style="--sb-w:' + w + '%;--sb-h:' + h + 'px;--sb-x:' + x + 'px;--sb-bg:' + escapeHtml(bg) + ';--sb-ink:' + escapeHtml(ink) + '">' +
          '<span class="stack-book__title">' + escapeHtml(rb.title) + '</span>' +
          '<span class="stack-book__idx">' + pad2(rb.chapter) + '</span>' +
        '</div>';
    }

    // 2. 부분적으로 읽은 책 (4권) — using real cover-matched palettes
    var partialHtml = '';
    for (var pIdx = partialBooks.length - 1; pIdx >= 0; pIdx--) {
      var pb = partialBooks[pIdx];
      var pbg = buildHorizontalBg(pb.design);
      var pink = (pb.design && pb.design.ink) || '#FFFFFF';
      var pw = widths[(pIdx + 3) % widths.length];
      var px = offsets[(pIdx + 2) % offsets.length];
      partialHtml +=
        '<div class="stack-book" style="--sb-w:' + pw + '%;--sb-h:26px;--sb-x:' + px + 'px;--sb-bg:' + escapeHtml(pbg) + ';--sb-ink:' + escapeHtml(pink) + '">' +
          '<span class="stack-book__title">' + escapeHtml(pb.title) + '</span>' +
          '<span class="stack-book__idx">' + pad2(pIdx + 1) + '</span>' +
        '</div>';
    }

    tableStacksEl.innerHTML =
      '<div class="stack-col">' +
        '<div class="stack-col__header">' +
          '<span class="stack-col__title">읽은 책</span>' +
          '<span class="stack-col__count">' + readBooks.length + '권</span>' +
        '</div>' +
        '<div class="stack-pile">' + readHtml + '</div>' +
        '<div class="stack-shadow" aria-hidden="true"></div>' +
      '</div>' +
      '<div class="stack-col">' +
        '<div class="stack-col__header">' +
          '<span class="stack-col__title">부분적으로 읽은 책</span>' +
          '<span class="stack-col__count">' + partialBooks.length + '권</span>' +
        '</div>' +
        '<div class="stack-pile">' + partialHtml + '</div>' +
        '<div class="stack-shadow" aria-hidden="true"></div>' +
      '</div>';
  }

  buildTableStacks();

  // Only paint fixed #table-stage while #stack-chapter window is near/in viewport (0% GPU cost elsewhere)
  if (tableStageEl && stackChapterEl && typeof IntersectionObserver === 'function') {
    var tableObserver = new IntersectionObserver(
      function (entries) {
        if (entries[0]) {
          tableStageEl.classList.toggle('is-visible', entries[0].isIntersecting);
        }
      },
      { rootMargin: '25% 0px 25% 0px' }
    );
    tableObserver.observe(stackChapterEl);
  } else if (tableStageEl) {
    tableStageEl.classList.add('is-visible');
  }

  /* ==========================================================================
     1. Build DOM Sections for Chapter 1 (Book 1..14) & Chapter 2 (Book 15..18)
     ========================================================================== */
  var items = [];

  function mountBookGroup(list, targetRoot, startOffset) {
    if (!targetRoot || !list.length) return;
    var frag = document.createDocumentFragment();

    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      var globalIdx = startOffset + i;
      var bookNum = b.bookNumber || b.chapter || (globalIdx + 1);
      var numStr = pad2(bookNum);
      var section = document.createElement('section');
      section.className = 'book-runway';
      section.id = 'book-' + numStr;
      section.setAttribute('aria-label', b.title);

      var loadingAttr = globalIdx === 0 ? 'eager' : 'lazy';
      var titleEsc = escapeHtml(b.title);
      var authorEsc = escapeHtml(b.author);
      var tagLabel = b.month || b.status || '';
      var railTag = b.month || 'Ch.2';
      var metaText = tagLabel ? authorEsc + ' · ' + escapeHtml(tagLabel) : authorEsc;
      var spineLabelEsc = escapeHtml(b.month || 'Ch.2');
      var coverEsc = escapeHtml(b.cover);

      var quoteHtml = '';
      if (b.quote) {
        quoteHtml =
          '<blockquote class="editorial-panel__quote">' +
            '<span class="editorial-panel__quote-mark" aria-hidden="true">&ldquo;</span>' +
            '<p>' + escapeHtml(b.quote) + '</p>' +
          '</blockquote>';
      }

      var memoLines = Array.isArray(b.memo) ? b.memo : [b.memo];
      var memoHtml = '';
      for (var ml = 0; ml < memoLines.length; ml++) {
        memoHtml += '<p class="editorial-panel__memo">' + escapeHtml(memoLines[ml]) + '</p>';
      }
      var bookStyleAttr = escapeHtml(buildBookSurfaceStyle(b.design));

      section.innerHTML =
        '<div class="book-stage">' +
          '<div class="stage-bg" aria-hidden="true">' +
            '<div class="stage-bg__glow"></div>' +
            '<div class="arch-grid"><span></span><span></span><span></span><span></span></div>' +
            '<div class="ghost-numeral">' + numStr + '</div>' +
          '</div>' +
          '<div class="stage-layout">' +
            '<div class="pedestal">' +
              '<div class="book-rig">' +
                '<div class="book-scene">' +
                  '<div class="book" style="' + bookStyleAttr + '" role="img" aria-label="' + titleEsc + '">' +
                    '<div class="book__face book__face--front">' +
                      '<div class="book__hinge" aria-hidden="true"></div>' +
                      '<img class="book__cover-img" src="' + coverEsc + '" alt="' + titleEsc + ' 표지" loading="' + loadingAttr + '" decoding="async" />' +
                      '<div class="book__sheen book__sheen--front" aria-hidden="true"></div>' +
                    '</div>' +
                    '<div class="book__face book__face--spine">' +
                      '<div class="book__spine-inner">' +
                        '<span class="book__spine-month">' + spineLabelEsc + '</span>' +
                        '<span class="book__spine-title">' + titleEsc + '</span>' +
                        '<span class="book__spine-mark" aria-hidden="true">' + numStr + '</span>' +
                      '</div>' +
                      '<div class="book__sheen book__sheen--spine" aria-hidden="true"></div>' +
                    '</div>' +
                    '<div class="book__face book__face--back">' +
                      '<div class="book__hinge book__hinge--right" aria-hidden="true"></div>' +
                      '<div class="book__back-frame">' +
                        '<div class="book__back-head"><span>2026</span><span>' + spineLabelEsc + '</span></div>' +
                        '<div class="book__back-center">' +
                          '<p class="book__back-title">' + titleEsc + '</p>' +
                          '<p class="book__back-author">' + authorEsc + '</p>' +
                        '</div>' +
                        '<div class="book__back-foot">' + numStr + ' / ' + pad2(totalCount) + '</div>' +
                      '</div>' +
                      '<div class="book__sheen book__sheen--back" aria-hidden="true"></div>' +
                    '</div>' +
                    '<div class="book__face book__face--fore">' +
                      '<div class="book__pages-block" aria-hidden="true"></div>' +
                      '<div class="book__sheen book__sheen--fore" aria-hidden="true"></div>' +
                    '</div>' +
                    '<div class="book__face book__face--top">' +
                      '<div class="book__pages-block book__pages-block--horizontal" aria-hidden="true"></div>' +
                    '</div>' +
                    '<div class="book__face book__face--bottom">' +
                      '<div class="book__pages-block book__pages-block--horizontal" aria-hidden="true"></div>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="book-shadow" aria-hidden="true"></div>' +
            '</div>' +
            '<article class="editorial-panel">' +
              '<div class="editorial-panel__header">' +
                '<span class="editorial-panel__chapter">Book ' + bookNum + ' - ' + titleEsc + '</span>' +
              '</div>' +
              '<h2 class="editorial-panel__title">' + titleEsc + '</h2>' +
              '<p class="editorial-panel__meta">' + metaText + '</p>' +
              quoteHtml +
              '<div class="editorial-panel__detail">' + memoHtml + '</div>' +
            '</article>' +
          '</div>' +
        '</div>';

      frag.appendChild(section);

      items.push({
        index: globalIdx,
        bookNum: bookNum,
        railTag: railTag,
        el: section,
        rigEl: section.querySelector('.book-rig'),
        bookEl: section.querySelector('.book'),
        shadowEl: section.querySelector('.book-shadow'),
        panelEl: section.querySelector('.editorial-panel'),
        numeralEl: section.querySelector('.ghost-numeral'),
        gridEl: section.querySelector('.arch-grid'),
        glowEl: section.querySelector('.stage-bg__glow'),
        sheenFrontEl: section.querySelector('.book__sheen--front'),
        sheenSpineEl: section.querySelector('.book__sheen--spine'),
        sheenBackEl: section.querySelector('.book__sheen--back'),
        sheenForeEl: section.querySelector('.book__sheen--fore'),
        top: 0,
        scrollable: 1,
        targetP: 0,
        currentP: 0,
        active: false
      });
    }

    targetRoot.appendChild(frag);
  }

  mountBookGroup(readBooks, booksReadRoot, 0);
  mountBookGroup(partialBooks, booksPartialRoot, readBooks.length);

  /* ==========================================================================
     2. Geometry Cache & IntersectionObserver Active Tracking
     ========================================================================== */
  var viewportHeight = window.innerHeight || 900;
  var docScrollable = 1;
  var railHeight = 176;
  var isStackedLayout = window.innerWidth <= 920;

  var activeItems = [];
  var rafId = null;

  var lastRailCounter = '';
  var lastRailMonth = '';
  var totalStr = pad2(totalCount);

  function measureAll() {
    viewportHeight = window.innerHeight || 900;
    isStackedLayout = window.innerWidth <= 920;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    docScrollable = Math.max(1, document.documentElement.scrollHeight - viewportHeight);

    if (railTrackWrapEl) {
      railHeight = railTrackWrapEl.offsetHeight || 176;
    }

    for (var k = 0; k < items.length; k++) {
      var it = items[k];
      var rect = it.el.getBoundingClientRect();
      it.top = rect.top + scrollY;
      it.scrollable = Math.max(1, it.el.offsetHeight - viewportHeight);
    }
  }

  function renderItem(it, p) {
    var translateYVh = 0;
    var scale = 1;
    var opacity = 1;
    var rotateX = BASE_ROT_X;
    var rotateY = BASE_ROT_Y;

    if (prefersReducedMotion) {
      translateYVh = 0;
      scale = 1;
      opacity = 1;
      rotateX = BASE_ROT_X;
      rotateY = BASE_ROT_Y;
    } else if (p < P1_END) {
      var t1 = clamp(p / P1_END, 0, 1);
      var e1 = easeOutExpo(t1);
      translateYVh = (1 - e1) * 72;
      scale = 0.78 + e1 * 0.22;
      opacity = e1;
      rotateX = 18 - e1 * (18 - BASE_ROT_X);
      rotateY = BASE_ROT_Y;
    } else if (p < P2_END) {
      // Hold 1
      translateYVh = 0;
      scale = 1;
      opacity = 1;
      rotateX = BASE_ROT_X;
      rotateY = BASE_ROT_Y;
    } else if (p < P3_END) {
      // 360° Rotation
      var t3 = clamp((p - P2_END) / P3_SPAN, 0, 1);
      translateYVh = 0;
      scale = 1;
      opacity = 1;
      rotateX = BASE_ROT_X;
      rotateY = BASE_ROT_Y + easeInOutSine(t3) * 360;
    } else if (p < P4_END) {
      // Hold 2
      translateYVh = 0;
      scale = 1;
      opacity = 1;
      rotateX = BASE_ROT_X;
      rotateY = BASE_ROT_Y + 360;
    } else {
      // Ease-In Exit
      var t5 = clamp((p - P4_END) / P5_SPAN, 0, 1);
      var e5Move = easeInCubic(t5);
      var e5Fade = easeInQuad(t5);
      translateYVh = -e5Move * 74;
      scale = 1 - e5Move * 0.18;
      opacity = 1 - e5Fade;
      rotateX = BASE_ROT_X - e5Move * 20;
      rotateY = BASE_ROT_Y + 360;
    }

    it.rigEl.style.transform =
      'translate3d(0, ' + translateYVh.toFixed(3) + 'vh, 0) ' +
      'scale3d(' + scale.toFixed(4) + ', ' + scale.toFixed(4) + ', ' + scale.toFixed(4) + ')';
    it.rigEl.style.opacity = opacity.toFixed(4);

    it.bookEl.style.transform =
      'rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg)';

    var rad = (rotateY * Math.PI) / 180;
    var cosA = Math.cos(rad);
    var sinA = Math.sin(rad);

    var frontShift = (sinA * 65 - 12).toFixed(1);
    it.sheenFrontEl.style.opacity = (Math.max(0, cosA) * 0.42 * opacity).toFixed(3);
    it.sheenFrontEl.style.transform = 'translate3d(' + frontShift + '%, 0, 0)';

    var backShift = (-sinA * 65 - 12).toFixed(1);
    it.sheenBackEl.style.opacity = (Math.max(0, -cosA) * 0.46 * opacity).toFixed(3);
    it.sheenBackEl.style.transform = 'translate3d(' + backShift + '%, 0, 0)';

    it.sheenSpineEl.style.opacity = (Math.max(0, sinA) * 0.44 * opacity).toFixed(3);
    it.sheenForeEl.style.opacity = (Math.max(0, -sinA) * 0.34 * opacity).toFixed(3);

    var silhouetteWidth = 0.44 + 0.56 * Math.abs(cosA);
    var elevationFactor = clamp(1 - Math.abs(translateYVh) / 90, 0.25, 1);
    it.shadowEl.style.transform =
      'scale3d(' + (silhouetteWidth * elevationFactor * scale).toFixed(4) + ', ' + (0.78 * elevationFactor).toFixed(4) + ', 1)';
    it.shadowEl.style.opacity = (opacity * elevationFactor * 0.92).toFixed(3);

    // Editorial panel: Expo In -> serene Hold -> Ease-In Out
    var panelY = 0;
    var panelOpacity = 1;
    if (!prefersReducedMotion) {
      if (p < P1_END) {
        var tCopyIn = clamp((p - 0.03) / (P1_END - 0.03), 0, 1);
        var eCopyIn = easeOutExpo(tCopyIn);
        panelY = (1 - eCopyIn) * 46;
        panelOpacity = eCopyIn;
      } else if (p >= P4_END) {
        var tCopyOut = clamp((p - P4_END) / (P5_SPAN * 0.92), 0, 1);
        panelY = -easeInCubic(tCopyOut) * 52;
        panelOpacity = 1 - easeInQuad(tCopyOut);
      }
    }
    it.panelEl.style.transform = 'translate3d(0, ' + panelY.toFixed(2) + 'px, 0)';
    it.panelEl.style.opacity = clamp(panelOpacity, 0, 1).toFixed(4);

    if (!prefersReducedMotion) {
      var centered = 0.5 - p;
      var numOffsetVh = (centered * 12).toFixed(3);
      it.numeralEl.style.transform = isStackedLayout
        ? 'translate3d(-50%, calc(-50% + ' + numOffsetVh + 'vh), 0)'
        : 'translate3d(0, calc(-50% + ' + numOffsetVh + 'vh), 0)';

      it.gridEl.style.transform = 'translate3d(0, ' + (centered * 24).toFixed(2) + 'px, 0)';
      it.glowEl.style.transform = 'translate3d(calc(-50% + ' + (sinA * 18).toFixed(2) + 'px), -50%, 0)';
      it.glowEl.style.opacity = (0.55 + opacity * 0.45).toFixed(3);
    }
  }

  function computeBackgroundHue(scrollY) {
    var count = items.length;
    if (!count) return BASE_HUE;

    // Intro region: anchor at BASE_HUE
    if (scrollY <= items[0].top) {
      return BASE_HUE;
    }

    // Find active book index by scrollY
    for (var k = 0; k < count; k++) {
      var it = items[k];
      var endY = it.top + it.scrollable;
      if (scrollY <= endY) {
        var p = clamp((scrollY - it.top) / it.scrollable, 0, 1);
        var prevHue = BASE_HUE + k * HUE_STEP;
        var currHue = BASE_HUE + (k + 1) * HUE_STEP;

        if (p < P1_END) {
          // Smoothly glide from previous hue into this book's hue during Expo entrance
          var tIn = clamp(p / P1_END, 0, 1);
          return prevHue + easeInOutSine(tIn) * HUE_STEP;
        }
        if (k === count - 1 && p >= P4_END) {
          // On final book's exit, complete the 360° circle back to Intro/Outro hue
          var tOut = clamp((p - P4_END) / P5_SPAN, 0, 1);
          return currHue + easeInOutSine(tOut) * HUE_STEP;
        }
        return currHue;
      }
    }

    // Outro region: completed exact 360° return to BASE_HUE
    return BASE_HUE + 360;
  }

  function applyBackgroundHue(scrollY) {
    var hue = computeBackgroundHue(scrollY) % 360;
    if (Math.abs(hue - lastBgHue) >= 0.08) {
      lastBgHue = hue;
      rootEl.style.setProperty('--bg-hue', hue.toFixed(2));
    }
  }

  function updateTargetsAndRail() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var docProg = clamp(scrollY / docScrollable, 0, 1);

    applyBackgroundHue(scrollY);

    if (railFillEl) {
      railFillEl.style.transform = 'scaleY(' + docProg.toFixed(4) + ')';
    }
    if (railPinEl) {
      railPinEl.style.transform = 'translate3d(0, ' + (docProg * railHeight).toFixed(2) + 'px, 0) rotate(45deg)';
    }

    var currentBook = null;
    for (var k = 0; k < activeItems.length; k++) {
      var it = activeItems[k];
      var raw = (scrollY - it.top) / it.scrollable;
      it.targetP = clamp(raw, 0, 1);
      if (raw >= -0.05 && raw <= 1.05) {
        currentBook = it;
      }
    }

    var nextCounter = currentBook ? pad2(currentBook.bookNum) + ' / ' + totalStr : (docProg > 0.5 ? totalStr + ' / ' + totalStr : '00 / ' + totalStr);
    var nextMonth = currentBook ? currentBook.railTag : '2026';

    if (nextCounter !== lastRailCounter) {
      lastRailCounter = nextCounter;
      if (railCounterEl) railCounterEl.textContent = nextCounter;
    }
    if (nextMonth !== lastRailMonth) {
      lastRailMonth = nextMonth;
      if (railMonthEl) railMonthEl.textContent = nextMonth;
    }
  }

  function tick() {
    var needsMore = false;

    for (var k = 0; k < activeItems.length; k++) {
      var it = activeItems[k];
      var diff = it.targetP - it.currentP;

      if (prefersReducedMotion || Math.abs(diff) < SETTLE_EPSILON) {
        it.currentP = it.targetP;
        renderItem(it, it.currentP);
      } else {
        it.currentP += diff * LERP_FACTOR;
        renderItem(it, it.currentP);
        needsMore = true;
      }
    }

    if (needsMore) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function scheduleTick() {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function rebuildActiveList() {
    activeItems = [];
    for (var k = 0; k < items.length; k++) {
      if (items[k].active) {
        activeItems.push(items[k]);
      }
    }
  }

  if (typeof IntersectionObserver === 'function') {
    var observer = new IntersectionObserver(
      function (entries) {
        var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
        for (var e = 0; e < entries.length; e++) {
          var entry = entries[e];
          for (var k = 0; k < items.length; k++) {
            if (items[k].el === entry.target) {
              var it = items[k];
              it.active = entry.isIntersecting;
              // Snap immediately on enter/leave so off-screen books settle cleanly
              it.targetP = clamp((scrollY - it.top) / it.scrollable, 0, 1);
              it.currentP = it.targetP;
              renderItem(it, it.currentP);
              break;
            }
          }
        }
        rebuildActiveList();
        updateTargetsAndRail();
        scheduleTick();
      },
      { rootMargin: '45% 0px 45% 0px' }
    );

    for (var idx = 0; idx < items.length; idx++) {
      observer.observe(items[idx].el);
    }
  } else {
    for (var idx2 = 0; idx2 < items.length; idx2++) {
      items[idx2].active = true;
    }
    rebuildActiveList();
  }

  window.addEventListener(
    'scroll',
    function () {
      updateTargetsAndRail();
      scheduleTick();
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    function () {
      measureAll();
      updateTargetsAndRail();
      for (var k = 0; k < activeItems.length; k++) {
        renderItem(activeItems[k], activeItems[k].currentP);
      }
      scheduleTick();
    },
    { passive: true }
  );

  if (railTrackWrapEl) {
    railTrackWrapEl.addEventListener('click', function (event) {
      var rect = railTrackWrapEl.getBoundingClientRect();
      var ratio = clamp((event.clientY - rect.top) / Math.max(1, rect.height), 0, 1);
      window.scrollTo({
        top: ratio * docScrollable,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', function (e) {
      prefersReducedMotion = e.matches;
      for (var k = 0; k < items.length; k++) {
        renderItem(items[k], items[k].currentP);
      }
    });
  }

  // Initial synchronous hydration
  measureAll();
  var initScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
  for (var m = 0; m < items.length; m++) {
    items[m].targetP = clamp((initScrollY - items[m].top) / items[m].scrollable, 0, 1);
    items[m].currentP = items[m].targetP;
    renderItem(items[m], items[m].currentP);
  }
  updateTargetsAndRail();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      measureAll();
      updateTargetsAndRail();
    });
  }
})();
