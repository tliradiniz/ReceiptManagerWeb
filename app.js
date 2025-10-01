(() => {
  const video = document.getElementById('camera');
  const canvas = document.getElementById('snapshot');
  const ctx = canvas.getContext('2d');
  const startBtn = document.getElementById('startBtn');
  const captureBtn = document.getElementById('captureBtn');
  const fileInput = document.getElementById('fileInput');
  const statusEl = document.getElementById('status');
  const outputEl = document.getElementById('textOutput');

  let stream = null;

  function setStatus(text) {
    statusEl.textContent = text;
  }

  async function startCamera() {
    try {
      setStatus('Requesting camera...');
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });
      video.srcObject = stream;
      await video.play();
      captureBtn.disabled = false;
      startBtn.disabled = true;
      setStatus('Camera ready');
    } catch (err) {
      console.error(err);
      setStatus('Camera unavailable. Use Upload Photo fallback.');
    }
  }

  function stopCamera() {
    if (stream) {
      for (const track of stream.getTracks()) track.stop();
      stream = null;
    }
    captureBtn.disabled = true;
    startBtn.disabled = false;
  }

  async function recognizeFromCanvas() {
    try {
      setStatus('Running OCR...');
      outputEl.textContent = '';
      const { data } = await Tesseract.recognize(canvas, 'eng', {
        logger: () => {}
      });
      outputEl.textContent = (data && data.text) ? data.text.trim() : '';
      setStatus('Done');
    } catch (err) {
      console.error(err);
      setStatus('OCR failed');
    }
  }

  async function captureAndOCR() {
    if (!video.videoWidth || !video.videoHeight) {
      setStatus('Camera not ready');
      return;
    }
    captureBtn.disabled = true;
    try {
      const width = video.videoWidth;
      const height = video.videoHeight;
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(video, 0, 0, width, height);
      await recognizeFromCanvas();
    } finally {
      captureBtn.disabled = false;
    }
  }

  function readFile(imageFile) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      const reader = new FileReader();
      reader.onload = () => { img.src = reader.result; };
      reader.onerror = reject;
      reader.readAsDataURL(imageFile);
    });
  }

  async function ocrFromFile(file) {
    try {
      setStatus('Loading image...');
      const img = await readFile(file);
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      await recognizeFromCanvas();
    } catch (err) {
      console.error(err);
      setStatus('Failed to read image');
    }
  }

  // Events
  startBtn.addEventListener('click', startCamera);
  captureBtn.addEventListener('click', captureAndOCR);
  fileInput.addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) ocrFromFile(f);
  });

  // Cleanup on page hide
  window.addEventListener('pagehide', stopCamera);
})();


