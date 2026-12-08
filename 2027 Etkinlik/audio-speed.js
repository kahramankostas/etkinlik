(() => {
  'use strict';
  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
  document.querySelectorAll('audio').forEach((audio, index) => {
    if (audio.dataset.speedControl === 'ready') return;
    audio.dataset.speedControl = 'ready';

    const row = document.createElement('p');
    row.style.cssText = 'margin:14px 0;display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap';
    const label = document.createElement('label');
    const select = document.createElement('select');
    select.id = `audio-playback-speed-${index}`;
    label.htmlFor = select.id;
    label.textContent = 'Oynatma hızı:';
    select.style.cssText = 'font:inherit;color:inherit;background:#fff;border:1px solid #b9c8d8;border-radius:8px;padding:8px 12px;min-height:44px';
    speeds.forEach(rate => {
      const option = document.createElement('option');
      option.value = String(rate);
      option.textContent = rate === 1 ? '1× (Normal)' : `${String(rate).replace('.', ',')}×`;
      select.appendChild(option);
    });
    select.value = String(audio.playbackRate);
    select.addEventListener('change', () => {
      const rate = Number(select.value);
      if (!speeds.includes(rate)) return;
      audio.preservesPitch = true;
      audio.defaultPlaybackRate = rate;
      audio.playbackRate = rate;
    });
    audio.addEventListener('ratechange', () => {
      select.value = String(audio.playbackRate);
    });
    row.append(label, select);
    const time = audio.id === 'player' ? document.getElementById('time') : null;
    (time || audio).insertAdjacentElement('afterend', row);
  });
})();
