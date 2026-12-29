(function () {
  'use strict';

  var CHANNELS = {
    all: {
      label: 'All Private NAS',
      route: 'LAN · 10Gbps SMB3',
      theme: 'indigo',
      clips: [
        {
          id: 'clip-1',
          title: 'Kyoto_Night_Walk_9x16.mp4',
          folder: 'Synology DS923+ · /Family/Travel2026',
          codec: '4K HEVC · AVPlayer / Media3 HW',
          engine: 'HW Direct',
          duration: '00:48',
          size: '118 MB',
          aspect: '9:16 Portrait Fill'
        },
        {
          id: 'clip-2',
          title: 'Dolomites_Drone_Master.mkv',
          folder: 'fnOS NAS · /Drone/RAW_Archive',
          codec: '4K 10-bit MKV · Pure LGPL libmpv',
          engine: 'LGPL libmpv',
          duration: '02:14',
          size: '642 MB',
          aspect: '16:9 Cinema Fit'
        },
        {
          id: 'clip-3',
          title: 'Home_Studio_TimeLapse.m2ts',
          folder: 'WebDAV · /Projects/Timelapses',
          codec: '1080p M2TS · Pure LGPL libmpv',
          engine: 'LGPL libmpv',
          duration: '01:05',
          size: '284 MB',
          aspect: '16:9 Cinema Fit'
        }
      ]
    },
    synology: {
      label: 'Synology DSM',
      route: 'DSM 7 · Auto LAN/Remote',
      theme: 'slate',
      clips: [
        {
          id: 'clip-4',
          title: 'Alpine_Train_Window_Vertical.mov',
          folder: 'DS923+ · /Moments/Trips',
          codec: '4K ProRes/HEVC · HW Direct',
          engine: 'HW Direct',
          duration: '00:36',
          size: '164 MB',
          aspect: '9:16 Portrait Fill'
        },
        {
          id: 'clip-5',
          title: 'Concert_Rehearsal_Remux.mkv',
          folder: 'DS923+ · /Archive/AudioVisual',
          codec: 'FLAC + ASS Sub · Pure LGPL libmpv',
          engine: 'LGPL libmpv',
          duration: '04:22',
          size: '1.12 GB',
          aspect: '16:9 Cinema Fit'
        }
      ]
    },
    fnos: {
      label: 'fnOS & WebDAV',
      route: 'Dual-Stack IPv6 · TLS',
      theme: 'amber',
      clips: [
        {
          id: 'clip-6',
          title: 'TrackDay_Dashcam_Clip09.mp4',
          folder: 'fnOS · /Dashcam/2026-12',
          codec: '1440p H.264 · HW Direct',
          engine: 'HW Direct',
          duration: '01:12',
          size: '196 MB',
          aspect: '16:9 Cinema Fit'
        },
        {
          id: 'clip-7',
          title: 'Family_BDMV_Backup_Reel.iso',
          folder: 'OpenList / Alist · /BluRay_Home',
          codec: 'BDMV / ISO · Pure LGPL libmpv',
          engine: 'LGPL libmpv',
          duration: '03:40',
          size: '1.48 GB',
          aspect: '16:9 Cinema Fit'
        }
      ]
    },
    vault: {
      label: 'Biometric Vault',
      route: 'Face ID · Isolated Path',
      theme: 'vault',
      clips: [
        {
          id: 'clip-8',
          title: 'Private_Family_Archive_01.mov',
          folder: 'Locked Path · Hidden From Public Feed',
          codec: 'Keychain Credentials · Local Only',
          engine: 'Vault Lock',
          duration: '01:54',
          size: '312 MB',
          aspect: '9:16 Portrait Fill'
        }
      ]
    }
  };

  var SPEEDS = ['1.0x', '1.25x', '1.5x', '2.0x'];

  var state = {
    channel: 'all',
    clipIndex: 0,
    speedIndex: 0,
    saved: { 'clip-1': true },
    progress: 34,
    queuePaused: false,
    queue: [
      { id: 'clip-1', name: 'Kyoto_Night_Walk_9x16.mp4', pct: 100, size: '118 MB', proto: 'SMB3 · Offline Ready' },
      { id: 'clip-2', name: 'Dolomites_Drone_Master.mkv', pct: 62, size: '642 MB', proto: 'HTTP Range · 48.2 MB/s' }
    ]
  };

  var viewport = document.getElementById('demo-viewport');
  if (!viewport) return;

  var elRoute = document.getElementById('demo-route');
  var elEngine = document.getElementById('demo-engine');
  var elCodec = document.getElementById('demo-codec');
  var elTitle = document.getElementById('demo-title');
  var elMeta = document.getElementById('demo-meta');
  var elScrub = document.getElementById('demo-scrub');
  var elCount = document.getElementById('demo-count');
  var elSaveBtn = document.getElementById('demo-save-btn');
  var elSpeedBtn = document.getElementById('demo-speed-btn');
  var elQueueList = document.getElementById('demo-queue-list');
  var elQueueBadge = document.getElementById('demo-queue-badge');
  var elPauseBtn = document.getElementById('demo-queue-pause');
  var elEnqueueBtn = document.getElementById('demo-enqueue-btn');

  function currentClip() {
    var ch = CHANNELS[state.channel];
    return ch.clips[state.clipIndex % ch.clips.length];
  }

  function renderReel() {
    var ch = CHANNELS[state.channel];
    var clip = currentClip();
    viewport.setAttribute('data-theme', ch.theme);
    elRoute.textContent = ch.label + ' · ' + ch.route;
    elEngine.textContent = clip.engine;
    elCodec.textContent = clip.codec;
    elTitle.textContent = clip.title;
    elMeta.textContent = clip.folder + ' · ' + clip.aspect + ' · ' + clip.duration + ' · ' + clip.size;
    elCount.textContent = (state.clipIndex + 1) + ' / ' + ch.clips.length;
    elScrub.style.width = state.progress + '%';

    var isSaved = !!state.saved[clip.id];
    elSaveBtn.setAttribute('aria-pressed', isSaved ? 'true' : 'false');
    elSaveBtn.textContent = isSaved ? 'Saved' : 'Save';
    elSpeedBtn.textContent = SPEEDS[state.speedIndex];

    var pills = document.querySelectorAll('[data-channel]');
    for (var i = 0; i < pills.length; i++) {
      var active = pills[i].getAttribute('data-channel') === state.channel;
      pills[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function renderQueue() {
    var html = '';
    var activeCount = 0;
    for (var i = 0; i < state.queue.length; i++) {
      var item = state.queue[i];
      var done = item.pct >= 100;
      if (!done) activeCount++;
      var statusText = done
        ? 'Verified · Playable Offline'
        : (state.queuePaused ? 'Paused (Resumable)' : item.proto);
      html +=
        '<div class="queue-item' + (done ? ' done' : '') + '">' +
          '<div class="queue-item-top">' +
            '<span class="queue-item-name">' + item.name + '</span>' +
            '<span class="queue-item-pct">' + item.pct + '%</span>' +
          '</div>' +
          '<div class="queue-bar"><div class="queue-bar-fill" style="width:' + item.pct + '%"></div></div>' +
          '<div class="queue-item-sub"><span>' + statusText + '</span><span>' + item.size + '</span></div>' +
        '</div>';
    }
    elQueueList.innerHTML = html;
    elQueueBadge.textContent = activeCount === 0
      ? 'All Cached'
      : (state.queuePaused ? 'Paused' : activeCount + ' Active');
    elPauseBtn.textContent = state.queuePaused ? 'Resume Queue' : 'Pause Queue';
  }

  function stepClip(delta) {
    var len = CHANNELS[state.channel].clips.length;
    state.clipIndex = (state.clipIndex + delta + len) % len;
    state.progress = 18;
    renderReel();
  }

  var channelButtons = document.querySelectorAll('[data-channel]');
  for (var i = 0; i < channelButtons.length; i++) {
    channelButtons[i].addEventListener('click', function () {
      state.channel = this.getAttribute('data-channel');
      state.clipIndex = 0;
      state.progress = 22;
      renderReel();
    });
  }

  document.getElementById('demo-prev').addEventListener('click', function () { stepClip(-1); });
  document.getElementById('demo-next').addEventListener('click', function () { stepClip(1); });

  elSaveBtn.addEventListener('click', function () {
    var clip = currentClip();
    state.saved[clip.id] = !state.saved[clip.id];
    renderReel();
  });

  elSpeedBtn.addEventListener('click', function () {
    state.speedIndex = (state.speedIndex + 1) % SPEEDS.length;
    renderReel();
  });

  elEnqueueBtn.addEventListener('click', function () {
    var clip = currentClip();
    var exists = false;
    for (var j = 0; j < state.queue.length; j++) {
      if (state.queue[j].id === clip.id) {
        exists = true;
        if (state.queue[j].pct >= 100) {
          state.queue[j].pct = 12;
        }
        break;
      }
    }
    if (!exists) {
      if (state.queue.length >= 3) {
        state.queue.pop();
      }
      state.queue.unshift({
        id: clip.id,
        name: clip.title,
        pct: 14,
        size: clip.size,
        proto: 'Resumable Range · 54.6 MB/s'
      });
    }
    state.queuePaused = false;
    renderQueue();
  });

  elPauseBtn.addEventListener('click', function () {
    state.queuePaused = !state.queuePaused;
    renderQueue();
  });

  viewport.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowDown' || ev.key === 'j') {
      ev.preventDefault();
      stepClip(1);
    } else if (ev.key === 'ArrowUp' || ev.key === 'k') {
      ev.preventDefault();
      stepClip(-1);
    }
  });

  // Gentle simulated progress (honors reduced motion)
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    window.setInterval(function () {
      state.progress = state.progress >= 96 ? 8 : state.progress + 3;
      elScrub.style.width = state.progress + '%';

      if (!state.queuePaused) {
        var changed = false;
        for (var q = 0; q < state.queue.length; q++) {
          if (state.queue[q].pct < 100) {
            state.queue[q].pct = Math.min(100, state.queue[q].pct + 6);
            changed = true;
          }
        }
        if (changed) renderQueue();
      }
    }, 1100);
  }

  // Zero-cost GitHub launch alert form builder (zero external API, zero cookies)
  var form = document.getElementById('launch-alert-form');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var platform = document.getElementById('wl-platform').value;
      var nas = document.getElementById('wl-nas').value;
      var note = (document.getElementById('wl-note').value || '').trim();
      var feedback = document.getElementById('wl-feedback');

      var title = encodeURIComponent('[Launch Alert] ' + platform + ' · ' + nas);
      var bodyLines = [
        'Please notify this thread when ReelNAS launches with the 48-hour $19.99 Lifetime early-bird window.',
        '',
        '- Primary platform: ' + platform,
        '- NAS / Protocol setup: ' + nas
      ];
      if (note) {
        bodyLines.push('- Requested format or workflow: ' + note);
      }
      var url = 'https://github.com/wangyanshang/reelnas/issues/new?title=' + title + '&body=' + encodeURIComponent(bodyLines.join('\n'));
      feedback.textContent = 'Opening pre-filled GitHub Launch Alert ticket (zero email harvesting, zero trackers)...';
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  renderReel();
  renderQueue();
})();
