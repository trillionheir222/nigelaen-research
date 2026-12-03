(() => {
  let playing;
  for (const row of document.querySelectorAll('.name-reading')) {
    const button = row.querySelector('button');
    const recording = row.querySelector('audio');
    const notice = row.querySelector('[role="status"]');
    button.hidden = false;
    button.addEventListener('click', async () => {
      if (playing) playing.pause();
      playing = recording;
      notice.textContent = '';
      recording.currentTime = 0;
      try {
        await recording.play();
      } catch (error) {
        if (error.name !== 'AbortError') notice.textContent = 'Audio is unavailable. The pronunciation is written beside the button.';
      }
    });
  }
})();
