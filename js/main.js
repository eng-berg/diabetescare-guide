// دليل رعاية السكري الشامل - Shared Interactions

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile navigation toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // 2. Blood Sugar Reading Checker (blood-sugar.html)
  const checkSugarBtn = document.getElementById('checkSugarBtn');
  const sugarInput = document.getElementById('sugarInput');
  const sugarResult = document.getElementById('sugarResult');

  if (checkSugarBtn && sugarInput && sugarResult) {
    const evaluateReading = () => {
      const val = parseFloat(sugarInput.value);
      sugarResult.className = 'widget-result show';

      if (isNaN(val) || val <= 0) {
        sugarResult.classList.add('low');
        sugarResult.innerHTML = 'يرجى إدخال قراءة صحيحة لسكر الدم بوحدة مجم/دسل.';
        return;
      }

      if (val < 70) {
        sugarResult.classList.add('low');
        sugarResult.innerHTML =
          '<strong>انخفاض سكر الدم (أقل من 70 مجم/دسل):</strong> إذا كنت واعياً وقادراً على البلع، طبّق قاعدة 15/15: تناول 15 غراماً من السكر سريع الامتصاص (أقراص جلوكوز أو نصف كوب عصير أو مشروب غازي عادي)، وانتظر 15 دقيقة ثم أعد القياس. لا تقُد السيارة ولا تعتمد على الشوكولاتة.';
      } else if (val <= 180) {
        sugarResult.classList.add('normal');
        sugarResult.innerHTML =
          '<strong>قراءة ضمن النطاق المعتاد للمتابعة (70 - 180 مجم/دسل):</strong> استمر في الالتزام بالنظام الغذائي الصحي، شرب الماء، ومواعيد الأدوية، مع اتباع الخطة المحددة من طبيبك.';
      } else if (val <= 300) {
        sugarResult.classList.add('high');
        sugarResult.innerHTML =
          '<strong>ارتفاع في سكر الدم (181 - 300 مجم/دسل):</strong> اشرب كمية كافية من الماء، تجنب السكريات والحلويات، راقب الأعراض، وتابع القياس بانتظام وأبلغ الطبيب عند استمرار الارتفاع. لا توقف أدويتك من تلقاء نفسك.';
      } else {
        sugarResult.classList.add('critical');
        sugarResult.innerHTML =
          '<strong>علامة خطر — طوارئ فوراً (أكثر من 300 مجم/دسل):</strong> توجه للطبيب أو الطوارئ بشكل عاجل، خاصة إذا صاحب الارتفاع قيء مستمر، ألم في البطن، تنفس سريع وعميق، رائحة نفس تشبه الفاكهة، أو خمول وتشوش في الوعي.';
      }
    };

    checkSugarBtn.addEventListener('click', evaluateReading);
    sugarInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') evaluateReading();
    });
  }

  // 3. Daily Foot Care Interactive Checklist (foot-care.html)
  const checklistItems = document.querySelectorAll('.checklist-item input[type="checkbox"]');
  const progressFill = document.getElementById('footProgressFill');
  const progressText = document.getElementById('footProgressText');

  if (checklistItems.length > 0 && progressFill && progressText) {
    const updateProgress = () => {
      const total = checklistItems.length;
      const checked = Array.from(checklistItems).filter((cb) => cb.checked).length;
      const pct = Math.round((checked / total) * 100);
      progressFill.style.width = `${pct}%`;
      progressText.textContent = `تم إنجاز ${checked} من ${total} خطوات (${pct}%)`;

      checklistItems.forEach((cb) => {
        cb.closest('.checklist-item').classList.toggle('checked', cb.checked);
      });
    };

    checklistItems.forEach((cb) => cb.addEventListener('change', updateProgress));
    updateProgress();
  }

  // 4. Interactive Animated Insulin Injection Video Player (insulin-injection.html)
  const canvas = document.getElementById('injectionCanvas');
  const playPauseBtn = document.getElementById('videoPlayPause');
  const restartBtn = document.getElementById('videoRestart');
  const timelineFill = document.getElementById('videoTimelineFill');
  const captionText = document.getElementById('videoCaptionText');
  const timeDisplay = document.getElementById('videoTimeDisplay');
  const stepButtons = document.querySelectorAll('.video-step-btn');

  if (canvas && playPauseBtn && restartBtn) {
    const ctx = canvas.getContext('2d');
    const scenes = [
      {
        title: '1. التحضير وغسل اليدين',
        caption: 'اغسل يديك بالماء والصابون، وتأكد من نوع الإنسولين وتاريخ الصلاحية.',
        duration: 5000
      },
      {
        title: '2. تركيب الإبرة وتفريغ الهواء',
        caption: 'ركّب إبرة جديدة، واضبط وحدتين للأعلى واضغط حتى ترى قطرة إنسولين.',
        duration: 5000
      },
      {
        title: '3. ضبط الجرعة واختيار الموضع',
        caption: 'اضبط الجرعة الموصوفة، واختر موضع الحقن (البطن أو الفخذ) مع تدوير الأماكن.',
        duration: 5000
      },
      {
        title: '4. الحقن بزاوية 90° والانتظار 10 ثوانٍ',
        caption: 'عقّم الجلد، أدخل الإبرة بزاوية 90 درجة، اضغط الزر وانتظر 10 ثوانٍ قبل السحب.',
        duration: 6000
      },
      {
        title: '5. التخلص الآمن والتعايش اليومي',
        caption: 'تخلص من الإبرة في حاوية حادة، وتناول وجبتك في موعدها مع قياس السكر بانتظام.',
        duration: 5000
      }
    ];

    const totalDuration = scenes.reduce((sum, s) => sum + s.duration, 0);
    let elapsed = 0;
    let isPlaying = true;
    let lastTimestamp = null;

    const getSceneAt = (ms) => {
      let acc = 0;
      for (let i = 0; i < scenes.length; i++) {
        if (ms <= acc + scenes[i].duration || i === scenes.length - 1) {
          return { index: i, progress: Math.min(1, (ms - acc) / scenes[i].duration) };
        }
        acc += scenes[i].duration;
      }
      return { index: 0, progress: 0 };
    };

    const drawScene = (sceneIdx, p) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Background
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#1e293b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle decorative circles
      ctx.fillStyle = 'rgba(20, 184, 166, 0.12)';
      ctx.beginPath();
      ctx.arc(w * 0.18, h * 0.25, 90, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
      ctx.beginPath();
      ctx.arc(w * 0.82, h * 0.78, 110, 0, Math.PI * 2);
      ctx.fill();

      // Step badge
      ctx.fillStyle = '#0d9488';
      ctx.beginPath();
      ctx.roundRect(w / 2 - 170, 24, 340, 42, 21);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px Cairo, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(scenes[sceneIdx].title, w / 2, 45);

      const cx = w / 2;
      const cy = h / 2 + 20;

      if (sceneIdx === 0) {
        // Washing hands & checking pen
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.roundRect(cx - 170, cy - 65, 130, 140, 20);
        ctx.fill();
        ctx.fillStyle = '#0284c7';
        for (let i = 0; i < 3; i++) {
          const dropY = cy - 35 + ((p * 80 + i * 25) % 70);
          ctx.beginPath();
          ctx.arc(cx - 130 + i * 25, dropY, 8, 0, Math.PI * 2);
          ctx.fill();
        }
        // Pen check
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(cx + 20, cy - 45, 160, 46, 12);
        ctx.fill();
        ctx.fillStyle = '#0d9488';
        ctx.beginPath();
        ctx.roundRect(cx + 140, cy - 40, 32, 36, 8);
        ctx.fill();
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(cx + 100, cy + 45, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx + 89, cy + 45);
        ctx.lineTo(cx + 97, cy + 54);
        ctx.lineTo(cx + 113, cy + 37);
        ctx.stroke();
      } else if (sceneIdx === 1) {
        // Upright pen priming (2 units)
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.roundRect(cx - 24, cy - 60, 48, 150, 12);
        ctx.fill();
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(cx - 8, cy - 82, 16, 22);
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 82);
        ctx.lineTo(cx, cy - 110);
        ctx.stroke();
        // Insulin drop at tip
        const dropOffset = Math.sin(p * Math.PI) * 14;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(cx, cy - 118 - dropOffset, 7, 0, Math.PI * 2);
        ctx.fill();
        // 2 Units badge
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.roundRect(cx + 60, cy - 20, 120, 44, 10);
        ctx.fill();
        ctx.fillStyle = '#92400e';
        ctx.font = 'bold 18px Cairo, sans-serif';
        ctx.fillText('2 وحدة (تفريغ)', cx + 120, cy + 3);
      } else if (sceneIdx === 2) {
        // Site rotation diagram (Abdomen & Thighs)
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.roundRect(cx - 90, cy - 90, 180, 180, 30);
        ctx.fill();
        // Belly button
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.arc(cx, cy - 10, 8, 0, Math.PI * 2);
        ctx.fill();
        // Valid rotating injection spots around abdomen
        const spots = [
          [cx - 50, cy - 35],
          [cx + 50, cy - 35],
          [cx - 50, cy + 25],
          [cx + 50, cy + 25]
        ];
        const activeSpot = Math.floor(p * spots.length) % spots.length;
        spots.forEach((sp, idx) => {
          ctx.fillStyle = idx === activeSpot ? '#14b8a6' : 'rgba(20, 184, 166, 0.35)';
          ctx.beginPath();
          ctx.arc(sp[0], sp[1], idx === activeSpot ? 14 : 9, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (sceneIdx === 3) {
        // 90-degree injection & 10-second countdown
        // Skin surface
        ctx.fillStyle = '#f5d0c5';
        ctx.beginPath();
        ctx.roundRect(cx - 180, cy + 45, 360, 45, 16);
        ctx.fill();
        // Pen moving down smoothly to 90 degrees
        const insertDepth = Math.min(1, p * 2.5) * 30;
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.roundRect(cx - 22, cy - 115 + insertDepth, 44, 115, 10);
        ctx.fill();
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy + insertDepth);
        ctx.lineTo(cx, cy + 30 + insertDepth);
        ctx.stroke();
        // 10s timer circle
        const sec = Math.min(10, Math.max(1, Math.ceil(p * 10)));
        ctx.fillStyle = '#0d9488';
        ctx.beginPath();
        ctx.arc(cx + 145, cy - 35, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px Cairo, sans-serif';
        ctx.fillText(`${sec} ث`, cx + 145, cy - 33);
      } else {
        // Safe disposal & daily living
        // Sharps container
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.roundRect(cx - 160, cy - 55, 95, 115, 12);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(cx - 140, cy - 35, 55, 14);
        // Daily care cards (Glucometer + Meal)
        ctx.fillStyle = '#0d9488';
        ctx.beginPath();
        ctx.roundRect(cx + 15, cy - 55, 155, 115, 16);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 18px Cairo, sans-serif';
        ctx.fillText('قياس + وجبة', cx + 92, cy - 10);
        ctx.font = '15px Cairo, sans-serif';
        ctx.fillText('تعايش آمن يومياً', cx + 92, cy + 22);
      }
    };

    const renderFrame = (timestamp) => {
      if (lastTimestamp !== null && isPlaying) {
        elapsed += timestamp - lastTimestamp;
        if (elapsed >= totalDuration) {
          elapsed = 0;
        }
      }
      lastTimestamp = timestamp;

      const { index, progress } = getSceneAt(elapsed);
      drawScene(index, progress);

      if (timelineFill) {
        timelineFill.style.width = `${(elapsed / totalDuration) * 100}%`;
      }
      if (captionText) {
        captionText.textContent = scenes[index].caption;
      }
      if (timeDisplay) {
        const curSec = Math.floor(elapsed / 1000);
        const totSec = Math.floor(totalDuration / 1000);
        timeDisplay.textContent = `${curSec}ث / ${totSec}ث`;
      }
      stepButtons.forEach((btn, idx) => {
        btn.classList.toggle('active', idx === index);
      });

      requestAnimationFrame(renderFrame);
    };

    playPauseBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      playPauseBtn.textContent = isPlaying ? 'إيقاف مؤقت ⏸' : 'تشغيل العرض ▶';
    });

    restartBtn.addEventListener('click', () => {
      elapsed = 0;
      isPlaying = true;
      playPauseBtn.textContent = 'إيقاف مؤقت ⏸';
    });

    stepButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetIdx = parseInt(btn.dataset.step, 10);
        let acc = 0;
        for (let i = 0; i < targetIdx; i++) acc += scenes[i].duration;
        elapsed = acc + 10;
        isPlaying = true;
        playPauseBtn.textContent = 'إيقاف مؤقت ⏸';
      });
    });

    requestAnimationFrame(renderFrame);
  }
});
