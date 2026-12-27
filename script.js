/*
  ضع رابط ملف الأغنية الخارجي هنا.
  مثال: https://example.com/ramadan-song.mp3
  لا تضع ملف الأغنية داخل مجلد الموقع؛ استخدم رابطاً مباشراً عاماً لملف صوتي.
*/
const AUDIO_URL = "PUT_DIRECT_AUDIO_URL_HERE";

const celebrateBtn = document.getElementById("celebrateBtn");
const celebrateText = document.getElementById("celebrateText");
const hint = document.getElementById("hint");
const progressFill = document.getElementById("progressFill");
const unlockNote = document.getElementById("unlockNote");
const musicCard = document.getElementById("musicCard");
const playBtn = document.getElementById("playBtn");
const playText = document.getElementById("playText");
const playIcon = document.getElementById("playIcon");
const audioStatus = document.getElementById("audioStatus");
const audio = document.getElementById("ramadanAudio");
const toast = document.getElementById("toast");

let holdTimer = null;
let holdStartedAt = 0;
let unlocked = false;
let toastTimer = null;
const HOLD_DURATION = 2000;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function updateProgress() {
  if (!holdStartedAt || unlocked) return;
  const elapsed = Date.now() - holdStartedAt;
  const progress = Math.min(100, (elapsed / HOLD_DURATION) * 100);
  progressFill.style.width = progress + "%";
  if (progress >= 100) {
    unlockCelebration();
  } else {
    holdTimer = requestAnimationFrame(updateProgress);
  }
}

function startHold(event) {
  if (unlocked) return;
  if (event && event.type === "pointerdown" && event.button !== 0) return;
  event?.preventDefault();
  cancelHold();
  holdStartedAt = Date.now();
  progressFill.style.width = "0%";
  holdTimer = requestAnimationFrame(updateProgress);
}

function cancelHold() {
  if (holdTimer) cancelAnimationFrame(holdTimer);
  holdTimer = null;
  if (!unlocked) {
    holdStartedAt = 0;
    progressFill.style.width = "0%";
  }
}

function unlockCelebration() {
  if (unlocked) return;
  unlocked = true;
  if (holdTimer) cancelAnimationFrame(holdTimer);
  holdTimer = null;
  progressFill.style.width = "100%";
  celebrateBtn.classList.add("done");
  celebrateText.textContent = "تم الاحتفال! 🎉";
  celebrateBtn.disabled = true;
  hint.textContent = "يا سلام! رمضان دخل بالفرحة ❤️";
  unlockNote.textContent = "المفاجأة اتفتحت — الأغاني بقت جاهزة ليك";
  musicCard.classList.remove("locked");
  playBtn.disabled = false;
  audioStatus.textContent = "اضغط على الزر لتشغيل الأغنية";
  showToast("كل سنة وأنتم طيبين! 🌙");
  document.querySelector(".music-card").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

celebrateBtn.addEventListener("pointerdown", startHold);
["pointerup", "pointerleave", "pointercancel"].forEach(type =>
  celebrateBtn.addEventListener(type, cancelHold)
);
celebrateBtn.addEventListener("contextmenu", event => event.preventDefault());

playBtn.addEventListener("click", async () => {
  if (!unlocked) return;
  if (AUDIO_URL === "PUT_DIRECT_AUDIO_URL_HERE" || !AUDIO_URL.trim()) {
    audioStatus.textContent = "أضف رابط الأغنية الخارجي في ملف script.js داخل AUDIO_URL أولاً.";
    showToast("لسه محتاج تضيف رابط الأغنية 🎵");
    return;
  }

  if (audio.paused) {
    if (!audio.src) audio.src = AUDIO_URL.trim();
    try {
      await audio.play();
      playIcon.textContent = "Ⅱ";
      playText.textContent = "إيقاف الأغنية مؤقتاً";
      audioStatus.textContent = "استمتع بأجواء رمضان الجميلة ✨";
    } catch (error) {
      audioStatus.textContent = "تعذر تشغيل الرابط. تأكد أنه رابط مباشر لملف MP3 أو صوت مدعوم.";
    }
  } else {
    audio.pause();
    playIcon.textContent = "▶";
    playText.textContent = "كمّل سماع أغاني رمضان";
    audioStatus.textContent = "الأغنية متوقفة مؤقتاً";
  }
});

audio.addEventListener("ended", () => {
  playIcon.textContent = "▶";
  playText.textContent = "اسمع الأغنية مرة تانية";
  audioStatus.textContent = "خلصت الأغنية — عيدها وقت ما تحب";
});
audio.addEventListener("error", () => {
  audioStatus.textContent = "مش قادرين نوصل للأغنية. راجع الرابط الخارجي.";
});
