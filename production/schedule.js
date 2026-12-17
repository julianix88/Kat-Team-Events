(function () {
    'use strict';

    // -------------------------------------------------------------------------
    // Availability configuration (Phase A)
    // -------------------------------------------------------------------------
    // Local fallback list of CONFIRMED booked dates only (YYYY-MM-DD).
    // Keep this empty unless you intentionally maintain dates in code.
    // Do not put demo/sample dates here — an empty list means "no known booked
    // dates in local config", not "invented availability".
    // Prefer the Google Sheet CSV URL below for live updates (see SCHEDULE-UPDATE.md).
    var BOOKED_DATES = [];

    // Published Google Sheets CSV (or JSON array of "YYYY-MM-DD" strings).
    //
    // How to configure:
    // 1. Create a Sheet with one date per row in column A as YYYY-MM-DD
    //    (optional header row such as "Date" is ignored).
    // 2. File → Share → Publish to web → choose the sheet → CSV → Publish.
    // 3. Paste the export URL below, for example:
    //    var BOOKED_DATES_SOURCE_URL = 'https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/export?format=csv&gid=0';
    // 4. Save schedule.js and deploy it. Add/remove confirmed dates in the Sheet;
    //    visitors get them on the next page load/refresh.
    //
    // Leave as '' to use BOOKED_DATES only (local/static mode).
    // When this URL is set but cannot be loaded, the calendar will NOT pretend
    // every date is free — it shows a manual-confirmation message instead.
    var BOOKED_DATES_SOURCE_URL = '';

    // Runtime booked list used for painting the calendar.
    // Source of truth for the current paint:
    //   'local'         — BOOKED_DATES_SOURCE_URL empty; using BOOKED_DATES
    //   'remote'        — remote CSV/JSON loaded successfully
    //   'remote-failed' — remote URL set but request/parse failed (not "all free")
    //   'loading'       — remote fetch in progress
    var currentBookedDates = BOOKED_DATES.slice();
    var availabilitySource = BOOKED_DATES_SOURCE_URL ? 'loading' : 'local';
    var MONTH_NAMES_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var MONTH_NAMES_RO = ['Ianuarie', 'Februarie', 'Martie', 'Aprilie', 'Mai', 'Iunie', 'Iulie', 'August', 'Septembrie', 'Octombrie', 'Noiembrie', 'Decembrie'];
    var MONTHS_AHEAD = 12;

    function pad2(n) {
        return n < 10 ? '0' + n : String(n);
    }
    function isBooked(year, month, day) {
        var d = year + '-' + pad2(month + 1) + '-' + pad2(day);
        return currentBookedDates.indexOf(d) !== -1;
    }

    function parseBookedDatesFromResponse(text) {
        var dates = [];
        try {
            var parsed = JSON.parse(text);
            if (Array.isArray(parsed)) {
                parsed.forEach(function (item) {
                    var d = typeof item === 'string' ? item.trim() : String(item).trim();
                    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) dates.push(d);
                });
                return dates;
            }
        } catch (e) { /* not JSON, try CSV */ }
        text.split(/\r?\n/).forEach(function (line) {
            var cell = line.split(',')[0];
            if (cell) {
                var d = cell.trim().replace(/^["']|["']$/g, '');
                if (/^\d{4}-\d{2}-\d{2}$/.test(d)) dates.push(d);
            }
        });
        return dates;
    }

    function looksLikeHtmlDocument(text) {
        var trimmed = String(text || '').replace(/^\uFEFF/, '').trim();
        return /^<!DOCTYPE/i.test(trimmed) || /^<html[\s>]/i.test(trimmed);
    }

    function setAvailabilityStatus(source) {
        availabilitySource = source;
        var statusEl = document.getElementById('scheduleAvailabilityStatus');
        var panel = document.getElementById('scheduleBooking');
        var legend = panel && panel.querySelector('.schedule-legend');
        var hint = panel && panel.querySelector('.schedule-select-hint');

        if (panel) {
            panel.classList.toggle('schedule-panel--availability-local', source === 'local');
            panel.classList.toggle('schedule-panel--availability-remote', source === 'remote');
            panel.classList.toggle('schedule-panel--availability-failed', source === 'remote-failed');
            panel.classList.toggle('schedule-panel--availability-loading', source === 'loading');
        }

        if (legend) {
            legend.hidden = source === 'remote-failed' || source === 'loading';
        }

        if (hint) {
            if (source === 'remote-failed') {
                hint.textContent = t('schedule_select_hint_unverified') ||
                    (getLang() === 'ro'
                        ? 'Disponibilitatea nu a putut fi verificată online. Trimiteți o cerere sau contactați-ne pe WhatsApp — confirmăm manual.'
                        : 'Live availability could not be verified. Send a request or contact us on WhatsApp — we confirm manually.');
            } else if (source === 'loading') {
                hint.textContent = t('schedule_availability_loading') ||
                    (getLang() === 'ro' ? 'Se încarcă disponibilitatea…' : 'Loading availability…');
            } else {
                hint.textContent = t('schedule_select_hint') ||
                    (getLang() === 'ro'
                        ? 'Apăsați pe o dată disponibilă pentru a o solicita. Organizatorul vă va confirma prin email.'
                        : 'Tap an available date to send your request. The organiser will confirm by email.');
            }
        }

        if (!statusEl) return;

        statusEl.hidden = false;
        statusEl.removeAttribute('role');

        if (source === 'remote') {
            statusEl.className = 'schedule-availability-status schedule-availability-status--ok';
            statusEl.textContent = t('schedule_availability_remote_ok') ||
                (getLang() === 'ro'
                    ? 'Disponibilitate încărcată din calendarul live.'
                    : 'Availability loaded from the live schedule.');
        } else if (source === 'local') {
            statusEl.className = 'schedule-availability-status schedule-availability-status--local';
            statusEl.textContent = t('schedule_availability_local') ||
                (getLang() === 'ro'
                    ? 'Disponibilitate din configurația locală (fără sursă live).'
                    : 'Availability from local configuration (no live source).');
        } else if (source === 'loading') {
            statusEl.className = 'schedule-availability-status schedule-availability-status--loading';
            statusEl.textContent = t('schedule_availability_loading') ||
                (getLang() === 'ro' ? 'Se încarcă disponibilitatea…' : 'Loading availability…');
        } else if (source === 'remote-failed') {
            statusEl.className = 'schedule-availability-status schedule-availability-status--error';
            statusEl.setAttribute('role', 'alert');
            statusEl.textContent = t('schedule_availability_remote_failed') ||
                (getLang() === 'ro'
                    ? 'Nu am putut încărca disponibilitatea live. Nu tratați zilele ca libere automat — confirmați manual pe WhatsApp sau prin cererea de rezervare.'
                    : 'Live availability could not be loaded. Do not treat days as free automatically — confirm manually via WhatsApp or a booking request.');
        } else {
            statusEl.hidden = true;
            statusEl.textContent = '';
        }
    }

    function bindDayOpenModal(cell, dateStr) {
        function openModal() {
            var modal = document.getElementById('scheduleBookingModal');
            var form = document.getElementById('scheduleBookingForm');
            var successEl = document.getElementById('scheduleModalSuccess');
            var dateDisplay = document.getElementById('scheduleModalDate');
            var formDate = document.getElementById('scheduleFormDate');
            var formSubject = document.getElementById('scheduleFormSubject');
            var errorEl = document.getElementById('scheduleFormError');
            var submitBtn = form && form.querySelector('.schedule-form__submit');
            var headerEl = modal && modal.querySelector('.schedule-modal__header');
            if (!modal || !form) return;
            form.reset();
            setSelectedDay(cell);
            setActiveStep(3);
            formDate.value = dateStr;
            formSubject.value = 'Schedule request: ' + dateStr + ' – Kat Team Events';
            if (submitBtn) {
                submitBtn.disabled = false;
                updateSubmitButtonLabel(submitBtn);
            }
            if (errorEl) {
                errorEl.hidden = true;
                errorEl.textContent = '';
            }
            var formatted = formatDisplayDate(dateStr);
            dateDisplay.textContent = formatted;
            successEl.hidden = true;
            if (headerEl) headerEl.hidden = false;
            form.hidden = false;
            modal.classList.add('schedule-modal--open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            var nameInput = document.getElementById('scheduleFormName');
            if (nameInput) nameInput.focus();
        }
        cell.addEventListener('click', openModal);
        cell.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal();
            }
        });
    }

    function getLang() {
        return document.documentElement.getAttribute('lang') || 'en';
    }

    function t(key) {
        var dict = window.KatTeamI18n && window.KatTeamI18n[getLang()];
        return (dict && dict[key]) || '';
    }

    function getMonthLabel(monthIndex) {
        var names = getLang() === 'ro' ? MONTH_NAMES_RO : MONTH_NAMES_EN;
        return names[monthIndex];
    }

    function getSubmitLabel() {
        return t('schedule_form_send') || (getLang() === 'ro' ? 'Trimite cererea' : 'Send request');
    }

    function getValidationLabel() {
        return t('schedule_form_validation') || (getLang() === 'ro'
            ? 'Completați toate câmpurile obligatorii.'
            : 'Please complete all required fields.');
    }

    function formatDisplayDate(dateStr) {
        var d = new Date(dateStr + 'T12:00:00');
        return d.toLocaleDateString(getLang() === 'ro' ? 'ro-RO' : 'en-GB', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        });
    }

    var selectedDateCell = null;

    function setActiveStep(stepNum) {
        document.querySelectorAll('.schedule-step').forEach(function (el) {
            var n = parseInt(el.getAttribute('data-schedule-step'), 10);
            el.classList.toggle('schedule-step--active', n === stepNum);
        });
    }

    function clearSelectedDay() {
        if (selectedDateCell) {
            selectedDateCell.classList.remove('schedule-day--selected');
            selectedDateCell = null;
        }
    }

    function setSelectedDay(cell) {
        clearSelectedDay();
        if (cell) {
            cell.classList.add('schedule-day--selected');
            selectedDateCell = cell;
        }
    }

    function updateSubmitButtonLabel(btn) {
        if (!btn) return;
        var label = btn.querySelector('span');
        if (label) label.textContent = getSubmitLabel();
    }

    function getSendingLabel() {
        return getLang() === 'ro' ? 'Se trimite...' : 'Sending...';
    }

    function getErrorLabel() {
        return t('schedule_form_error') || (getLang() === 'ro'
            ? 'Cererea nu a putut fi trimisă. Încercați din nou sau contactați-ne pe WhatsApp.'
            : 'Your request could not be sent. Please try again or contact us on WhatsApp.');
    }

    function daysInMonth(year, month) {
        return new Date(year, month + 1, 0).getDate();
    }

    function firstDayOfMonth(year, month) {
        return new Date(year, month, 1).getDay();
    }

    function renderMonthCalendar(year, month, container) {
        var lang = getLang();
        var monthNames = lang === 'ro' ? MONTH_NAMES_RO : MONTH_NAMES_EN;
        var monthLabel = monthNames[month];
        var days = daysInMonth(year, month);
        var firstDay = firstDayOfMonth(year, month);

        container.innerHTML = '';

        var wrap = document.createElement('div');
        wrap.className = 'schedule-month';

        var title = document.createElement('h3');
        title.className = 'schedule-month__title';
        title.textContent = monthLabel + ' ' + year;
        wrap.appendChild(title);

        var weekdays = document.createElement('div');
        weekdays.className = 'schedule-weekdays';
        var dayNames = lang === 'ro' ? ['Lu', 'Ma', 'Mi', 'Jo', 'Vi', 'Sâ', 'Du'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        for (var w = 0; w < 7; w++) {
            var wd = document.createElement('span');
            wd.className = 'schedule-weekday';
            wd.textContent = dayNames[w];
            weekdays.appendChild(wd);
        }
        wrap.appendChild(weekdays);

        var grid = document.createElement('div');
        grid.className = 'schedule-days';

        var start = lang === 'ro' ? (firstDay === 0 ? 6 : firstDay - 1) : (firstDay + 6) % 7;
        for (var i = 0; i < start; i++) {
            var empty = document.createElement('span');
            empty.className = 'schedule-day schedule-day--empty';
            grid.appendChild(empty);
        }
        var unverified = availabilitySource === 'remote-failed';
        var loading = availabilitySource === 'loading';

        for (var d = 1; d <= days; d++) {
            var cell = document.createElement('span');
            cell.className = 'schedule-day';
            var dateStr = year + '-' + pad2(month + 1) + '-' + pad2(d);

            if (loading) {
                cell.classList.add('schedule-day--pending');
                cell.setAttribute('aria-label', d + ' ' + monthLabel + ' ' + year + ' – ' +
                    (t('schedule_availability_loading') || 'Loading availability'));
            } else if (unverified) {
                // Remote source failed: do not label days as Available/Booked.
                // Requests remain possible; confirmation stays manual.
                cell.classList.add('schedule-day--unverified');
                cell.setAttribute('data-date', dateStr);
                cell.setAttribute('role', 'button');
                cell.setAttribute('tabindex', '0');
                cell.setAttribute('aria-label', d + ' ' + monthLabel + ' ' + year + ' – ' +
                    (t('schedule_unverified') || 'Availability unconfirmed'));
            } else if (isBooked(year, month, d)) {
                cell.classList.add('schedule-day--booked');
                cell.setAttribute('aria-label', d + ' ' + monthLabel + ' ' + year + ' – ' + (t('schedule_booked') || 'Booked'));
            } else {
                cell.classList.add('schedule-day--available');
                cell.setAttribute('data-date', dateStr);
                cell.setAttribute('role', 'button');
                cell.setAttribute('tabindex', '0');
                cell.setAttribute('aria-label', d + ' ' + monthLabel + ' ' + year + ' – ' + (t('schedule_available') || 'Available'));
            }
            cell.textContent = d;
            grid.appendChild(cell);
        }

        wrap.appendChild(grid);
        container.appendChild(wrap);

        container.querySelectorAll('.schedule-day--available, .schedule-day--unverified').forEach(function (cell) {
            bindDayOpenModal(cell, cell.getAttribute('data-date'));
        });
    }

    var bookingModalBound = false;
    var calendarModalBound = false;
    var calendarModalOpen = false;
    var scheduleOpenBtn = null;
    var lastFocusBeforeCalendar = null;

    function isFormModalOpen() {
        var modal = document.getElementById('scheduleBookingModal');
        return !!(modal && modal.classList.contains('schedule-modal--open'));
    }

    function syncBodyScrollLock() {
        if (calendarModalOpen || isFormModalOpen()) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    function openCalendarModal() {
        var calModal = document.getElementById('scheduleCalendarModal');
        if (!calModal || calendarModalOpen) return;
        lastFocusBeforeCalendar = document.activeElement;
        scheduleOpenBtn = document.getElementById('scheduleOpenBtn');
        calendarModalOpen = true;
        calModal.classList.add('schedule-cal-modal--open');
        calModal.setAttribute('aria-hidden', 'false');
        syncBodyScrollLock();
        var closeBtn = calModal.querySelector('.schedule-cal-modal__close');
        var firstMonth = calModal.querySelector('.schedule-month-btn');
        var focusTarget = firstMonth || closeBtn;
        if (focusTarget) {
            setTimeout(function () { focusTarget.focus(); }, 30);
        }
    }

    function closeCalendarModal() {
        var calModal = document.getElementById('scheduleCalendarModal');
        if (!calModal || !calendarModalOpen) return;
        if (isFormModalOpen()) {
            var formModal = document.getElementById('scheduleBookingModal');
            if (formModal) {
                formModal.classList.remove('schedule-modal--open');
                formModal.setAttribute('aria-hidden', 'true');
            }
            clearSelectedDay();
            setActiveStep(1);
        }
        calendarModalOpen = false;
        calModal.classList.remove('schedule-cal-modal--open');
        calModal.setAttribute('aria-hidden', 'true');
        syncBodyScrollLock();
        var restore = scheduleOpenBtn || lastFocusBeforeCalendar;
        if (restore && typeof restore.focus === 'function') {
            setTimeout(function () { restore.focus(); }, 30);
        }
    }

    function setupCalendarModal() {
        if (calendarModalBound) return;
        var calModal = document.getElementById('scheduleCalendarModal');
        var openBtn = document.getElementById('scheduleOpenBtn');
        if (!calModal || !openBtn) return;
        calendarModalBound = true;
        scheduleOpenBtn = openBtn;

        openBtn.addEventListener('click', function () {
            openCalendarModal();
        });

        calModal.querySelectorAll('[data-schedule-cal-close]').forEach(function (el) {
            el.addEventListener('click', function () {
                closeCalendarModal();
            });
        });

        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape') return;
            if (isFormModalOpen()) return;
            if (calendarModalOpen) {
                e.preventDefault();
                closeCalendarModal();
            }
        });
    }

    function setupBookingModal() {
        if (bookingModalBound) return;
        var modal = document.getElementById('scheduleBookingModal');
        var form = document.getElementById('scheduleBookingForm');
        var successEl = document.getElementById('scheduleModalSuccess');
        var closeBtn = modal && modal.querySelector('.schedule-form__close');
        var closeX = modal && modal.querySelector('.schedule-modal__close-x');
        var backdrop = modal && modal.querySelector('.schedule-modal__backdrop');
        var errorEl = document.getElementById('scheduleFormError');
        if (!modal) return;
        bookingModalBound = true;

        function closeModal() {
            modal.classList.remove('schedule-modal--open');
            modal.setAttribute('aria-hidden', 'true');
            clearSelectedDay();
            setActiveStep(2);
            syncBodyScrollLock();
            if (calendarModalOpen) {
                var firstAvailable = document.querySelector('#scheduleCalendarView .schedule-day--available, #scheduleCalendarView .schedule-day--unverified');
                var monthBtn = document.querySelector('#scheduleMonthList .schedule-month-btn--active');
                var focusBack = firstAvailable || monthBtn || document.querySelector('.schedule-cal-modal__close');
                if (focusBack) setTimeout(function () { focusBack.focus(); }, 30);
            }
        }

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (closeX) closeX.addEventListener('click', closeModal);
        if (backdrop) backdrop.addEventListener('click', closeModal);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && modal.classList.contains('schedule-modal--open')) {
                e.preventDefault();
                e.stopPropagation();
                closeModal();
            }
        });

        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                var submitBtn = form.querySelector('.schedule-form__submit');
                var eventType = form.querySelector('input[name="event_type"]:checked');
                if (!form.checkValidity() || !eventType) {
                    if (errorEl) {
                        errorEl.textContent = getValidationLabel();
                        errorEl.hidden = false;
                    }
                    form.reportValidity();
                    return;
                }
                if (submitBtn) {
                    submitBtn.disabled = true;
                    var label = submitBtn.querySelector('span');
                    if (label) label.textContent = getSendingLabel();
                }
                if (errorEl) {
                    errorEl.hidden = true;
                    errorEl.textContent = '';
                }
                var action = form.getAttribute('action') || 'schedule-submit.php';
                var fd = new FormData(form);
                var savedDate = form.querySelector('#scheduleFormDate').value;
                fetch(action, {
                    method: 'POST',
                    body: fd,
                    headers: { Accept: 'application/json' }
                }).then(function (res) {
                    return res.json().then(function (data) {
                        return { ok: res.ok, data: data };
                    }).catch(function () {
                        return { ok: false, data: {} };
                    });
                }).then(function (result) {
                    if (result.ok && result.data && result.data.ok) {
                        if (typeof window.katTeamTrack === 'function') {
                            window.katTeamTrack('booking_request', { form: 'schedule' });
                        }
                        var headerEl = modal.querySelector('.schedule-modal__header');
                        var successDate = document.getElementById('scheduleSuccessDate');
                        if (successDate && savedDate) {
                            successDate.textContent = formatDisplayDate(savedDate);
                        }
                        if (headerEl) headerEl.hidden = true;
                        form.hidden = true;
                        if (successEl) successEl.hidden = false;
                        setTimeout(function () {
                            closeModal();
                            closeCalendarModal();
                        }, 4500);
                    } else {
                        throw new Error((result.data && result.data.error) || 'failed');
                    }
                }).catch(function (err) {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        updateSubmitButtonLabel(submitBtn);
                    }
                    var msg = (err && err.message && err.message !== 'failed') ? err.message : getErrorLabel();
                    if (errorEl) {
                        errorEl.textContent = msg;
                        errorEl.hidden = false;
                    } else {
                        alert(msg);
                    }
                });
            });
        }
    }

    function buildMonthList() {
        var listEl = document.getElementById('scheduleMonthList');
        var viewEl = document.getElementById('scheduleCalendarView');
        if (!listEl || !viewEl) return;

        listEl.innerHTML = '';
        viewEl.innerHTML = '';

        var months = buildMonthListData();
        for (var i = 0; i < months.length; i++) {
            var item = months[i];
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'schedule-month-btn';
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
            btn.setAttribute('data-year', item.year);
            btn.setAttribute('data-month', item.month);
            btn.textContent = getMonthLabel(item.month) + ' ' + item.year;
            btn.addEventListener('click', function () {
                var y = parseInt(this.getAttribute('data-year'), 10);
                var m = parseInt(this.getAttribute('data-month'), 10);
                listEl.querySelectorAll('.schedule-month-btn').forEach(function (b) {
                    b.setAttribute('aria-selected', 'false');
                    b.classList.remove('schedule-month-btn--active');
                });
                this.setAttribute('aria-selected', 'true');
                this.classList.add('schedule-month-btn--active');
                clearSelectedDay();
                setActiveStep(2);
                renderMonthCalendar(y, m, viewEl);
            });
            listEl.appendChild(btn);
        }

        var first = listEl.querySelector('.schedule-month-btn');
        if (first) {
            first.classList.add('schedule-month-btn--active');
            setActiveStep(1);
            renderMonthCalendar(months[0].year, months[0].month, viewEl);
        }
    }

    function buildMonthListData() {
        var list = [];
        var now = new Date();
        var y = now.getFullYear();
        var m = now.getMonth();
        for (var i = 0; i < MONTHS_AHEAD; i++) {
            list.push({ year: y, month: m });
            m++;
            if (m > 11) { m = 0; y++; }
        }
        return list;
    }

    function applyLocalAvailability() {
        // Local/static mode only — never used as a silent stand-in for a failed remote load.
        currentBookedDates = BOOKED_DATES.slice();
        setAvailabilityStatus('local');
        buildMonthList();
    }

    function applyRemoteFailure() {
        // Do not copy BOOKED_DATES / empty list and paint every day as Available.
        currentBookedDates = [];
        setAvailabilityStatus('remote-failed');
        buildMonthList();
    }

    function applyRemoteSuccess(dates) {
        currentBookedDates = dates.slice();
        setAvailabilityStatus('remote');
        buildMonthList();
    }

    function init() {
        if (!document.getElementById('scheduleMonthList')) return;

        setupCalendarModal();
        setupBookingModal();

        if (BOOKED_DATES_SOURCE_URL) {
            setAvailabilityStatus('loading');
            currentBookedDates = [];
            buildMonthList();

            fetch(BOOKED_DATES_SOURCE_URL, { credentials: 'omit', cache: 'no-store' })
                .then(function (r) {
                    if (!r.ok) {
                        throw new Error('availability-http-' + r.status);
                    }
                    return r.text();
                })
                .then(function (text) {
                    if (looksLikeHtmlDocument(text)) {
                        throw new Error('availability-html');
                    }
                    // Empty sheet / empty array after parse is a valid success (no booked dates yet).
                    applyRemoteSuccess(parseBookedDatesFromResponse(text));
                })
                .catch(function () {
                    applyRemoteFailure();
                });
        } else {
            applyLocalAvailability();
        }
    }

    function setupScheduleBackgroundAudio() {
        var audio = document.getElementById('scheduleBackgroundAudio');
        var section = document.getElementById('schedule');
        if (!audio || !section) return;
        var targetVolume = 0.2;
        audio.volume = targetVolume;
        audio.dataset.fadeTargetVolume = String(targetVolume);

        function fadeIn() {
            if (window.KatTeamAudioFade) {
                window.KatTeamAudioFade.fadeIn(audio, { volume: targetVolume });
                return;
            }
            if (audio.readyState < 2) audio.load();
            audio.play().catch(function () {});
        }

        function fadeOut() {
            if (window.KatTeamAudioFade) {
                window.KatTeamAudioFade.fadeOut(audio);
                return;
            }
            audio.pause();
            try { audio.currentTime = 0; } catch (e) {}
        }

        function tryPlayIfInView() {
            if (window.KatTeamSound && !window.KatTeamSound.isEnabled()) return;
            var rect = section.getBoundingClientRect();
            var inView = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
            if (inView) fadeIn();
        }

        if (typeof IntersectionObserver !== 'undefined') {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        if (window.KatTeamSound && !window.KatTeamSound.isEnabled()) return;
                        fadeIn();
                    } else {
                        fadeOut();
                    }
                });
            }, { threshold: 0.25 });
            observer.observe(section);
        }

        document.addEventListener('visibilitychange', function () {
            if (document.visibilityState !== 'visible') return;
            tryPlayIfInView();
        });

        document.addEventListener('soundchange', function (e) {
            if (e.detail && e.detail.enabled) tryPlayIfInView();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            init();
            setupScheduleBackgroundAudio();
        });
    } else {
        init();
        setupScheduleBackgroundAudio();
    }
    document.addEventListener('languagechange', init);
})();
