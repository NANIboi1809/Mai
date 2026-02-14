/* ============================================
   GAME STATE MANAGER
   ============================================ */

// DOM Elements
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const thankYouScreen = document.getElementById("thank-you-screen");
const startButton = document.getElementById("start-button");
const background = document.getElementById("background");
const charLeft = document.getElementById("char-left");
const charRight = document.getElementById("char-right");
const dialogueText = document.getElementById("dialogue-text");
const questionArea = document.getElementById("question-area");
const choiceButtons = document.getElementById("choice-buttons");
const inputArea = document.getElementById("input-area");
const bgm = document.getElementById("bgm");
const confessionMusic = document.getElementById("confession-music");
const confessionArea = document.getElementById("confession-area");
const nameInput = document.getElementById("name-input");
let playerName = "bạn";

// Hide dialogue box on game screen (narration shown in question-area)
gameScreen.classList.add("hide-dialogue");

// Game State
let currentScene = "start";
let sceneData = null;
let inputSubmitted = false;

// Background path (images at assets/backgrounds/<filename>)
const BACKGROUND_PATH = "assets/backgrounds/";

// Scene Configuration
const scenes = {
  start: {
    type: "start",
    backgroundImage: "start.jpg"
  },
  question1: {
    type: "question",
    backgroundImage: "question1.jpg",
    narration: "Vậy là mình đã gặp nhau rồi đấy, {name}!",
    question: "Em có nhớ lần đầu ta gặp nhau không, {name}?",
    choices: [
      { label: "⬅ Hỏng nhớ òi", action: "fail" },
      { label: "➡ Kó, mà chút nói ik", action: "next" }
    ]
  },
  question2: {
    type: "question",
    backgroundImage: "story.jpg",
    narration: "Hành trình vẫn tiếp tục...",
    question: "Em có cảm thấy chúng mình đang dần thân thiết hơn không?",
    choices: [
      { label: "⬅ Có nè", action: "next" },
      { label: "➡ Có cái dippe", action: "fail" }
    ]
  },
  trick: {
    type: "question",
    backgroundImage: "trick.jpg",
    narration: "Có gì đó khác lạ trong không khí...",
    question: "Thế theo em chúng mình là gì của nhau nhỉ?",
    choices: [
      { label: "⬅ Mập mờ", action: "next" },
      { label: "➡ Bạn", action: "next" }
    ]
  },
  confession: {
    type: "confession",
    backgroundImage: "valentine.jpg",
    narration: "Trái tim em đang đập thình thịch...",
    question: "Thế thì em có muốn làm Valentine của anh không?",
    choices: [
      { label: "CÓ 😳", action: "next" },
      { label: "KHÔNG 😭", action: "runningNo" }
    ]
  },
  final: {
    type: "final",
    backgroundImage: "story.jpg",
    letter:[ `Gửi em {name}, trước khi anh bắt đầu, anh không hi vọng em sẽ thích món quà này (nói dối đó hihi). Anh chỉ  muốn thú nhận cảm xúc của anh dành cho em. Anh muốn viết lời này bằng Tiếng Việt vì có lẽ như nó là thứ ngôn ngữ tình yêu tuyệt vời nhất mà anh từng được học. Lần đầu tiên anh gặp em là qua kênh chat tú xanax, mặc dù lúc đầu a khá là vô duyên khi liên tục rủ em đi ăn omakase which is khá kì cục nhỉ? (cười nhạt). Lúc đấy anh cũng chả nghĩ gì nhiều đâu vì em cũng chỉ là 1 trong số những cô gái anh trêu trên kênh chat (vô duyên ác).❤️`,
    `Tuy có những lời nghi ngờ em về thông tin của em, nhưng anh thì cũng chả quan tâm mấy. Thế nhưng anh nghĩ mình nên có trách nhiệm để giúp những bạn viewer đang trong những tình cảnh éo le như em. Và thế là anh gọi em vào room discord ấy, lần đầu nghe giọng em anh cảm thấy rất ấn tượng với chất giọng trầm nhưng lại nhẹ nhàng và nữ tính 1 cách lạ thường. Sau đấy anh liên tục tìm kiếm sự chú ý của em (em có khó chịu không?), có thể thông qua những dòng chat thì nó chả có ý nghĩa gì đâu. Lúc đấy anh nghĩ thấy bạn {name} này cũng dễ thương nên là anh làm tới luôn, Ai ngờ đâu em dễ thương thật (hihi). Sau đấy anh bắt đầu tán tỉnh em cũng gọi là có thể khiến em khó chịu nhỉ? nhưng mà khoản 2 tuần sau khi mọi thứ đã bắt đầu nhẹ nhàng đi một tí thì chúng mình cũng dần thoải mái với nhau hơn 1 chút và bắt đầu chia sẻ vời đời sống của nhau.`,
    `Mối quan hệ này đối với em có thể hơi nhanh (anh hiểu mà) nhưng có lẽ vì qua những buổi deep talk thì chúng ta cũng chịu mở lòng nhiều hơn và nói ra những gì mình nghĩ, nói những sự thật giấu trong lòng bao lâu nay. Anh cũng rất thích những buổi xem phim cùng nhau, nó vừa là nơi để em và anh relax sau 1 ngày làm mệt mỏi cũng như để ta ngồi lại và kể cho nhau nghe ngày hôm nay của đối phương như nào.`,
    `Và thế là sau một pha a quyết định nói hết tâm can của anh cho em vì đối với anh đây là ván cược to nhất đời anh nếu thắng thì anh là tương lai của em, còn nếu thua thì anh sẽ là quá khứ mới của em. Anh hiểu em là một cô gái có những quá khứ không vui vẻ với tình yêu và cũng có thể là với tình bạn, em có quyền nghi ngờ anh trong mqh này vì đó là điều em nên làm, bản thân anh thì lí trí bảo anh đây chỉ là ảo tưởng nhưng con tim anh tin rằng đây là "thương". Tuy lời confess lúc trước là đã nói rồi nhưng anh giờ đây muốn là lần chính thức của chúng mình. Liệu em {name} có muốn làm người sẽ đồng hành cùng với anh trong chặn đường sau này hay không?`,
    `I love you, {name}
Anh yêu em, {name}
Я тебя люблю, {name}
Te amo, {name}`,
    ]
  },
  thankYou: {
    type: "thankYou",
    backgroundImage: "thankyou.jpg"
  }
};

// Scene Flow
const sceneFlow = [
  "start",
  "question1",
  "question2",
  "trick",
  "confession",
  "final",
  "thankYou"
];

let currentSceneIndex = 0;

/* ============================================
   BACKGROUND
   ============================================ */

function setBackground(imageName) {
  const el = background;
  el.style.opacity = "0";
  setTimeout(() => {
    el.style.backgroundImage = imageName
      ? `url('${BACKGROUND_PATH}${imageName}')`
      : "none";
    el.style.opacity = "1";
  }, 350);
}

/* ============================================
   INITIALIZATION
   ============================================ */

function init() {
  // Start button: disabled until name is entered
  startButton.addEventListener("click", handleStartGame);
  nameInput.addEventListener("input", updateStartButtonState);
  nameInput.addEventListener("keyup", updateStartButtonState);
  updateStartButtonState();
  showScene("start");
}

function updateStartButtonState() {
  startButton.disabled = !nameInput.value.trim();
}

/* ============================================
   SCENE MANAGEMENT
   ============================================ */

function showScene(sceneName) {
  currentScene = sceneName;
  sceneData = scenes[sceneName];

  const img = sceneData && sceneData.backgroundImage;
  if (img) setBackground(img);

  // Switch music for confession/final scenes
  if (sceneName === "confession" || sceneName === "final") {
    fadeOutAudio(bgm, 1200);
    playConfessionSegment();
  } else {
    stopConfessionSegment();
  }

  if (sceneName === "start") {
    fadeToScreen(startScreen, [gameScreen, thankYouScreen]);
  } else if (sceneName === "thankYou") {
    fadeToScreen(thankYouScreen, [gameScreen, startScreen]);
  } else {
    fadeToScreen(gameScreen, [startScreen, thankYouScreen]);
    renderScene(sceneData);
  }
}

function fadeToScreen(showScreen, hideScreens) {
  const toHide = Array.isArray(hideScreens) ? hideScreens : [hideScreens];
  toHide.forEach(s => s.classList.remove("active"));
  setTimeout(() => {
    showScreen.classList.add("active");
  }, 100);
}

function renderScene(scene) {
  // Hide characters initially
  charLeft.style.opacity = "0";
  charRight.style.opacity = "0";

  // Clear all UI areas
  questionArea.textContent = "";
  questionArea.classList.remove("visible");
  choiceButtons.innerHTML = "";
  choiceButtons.classList.remove("has-buttons");
  dialogueText.textContent = "";
  dialogueText.classList.remove("typing");
  inputArea.innerHTML = "";
  inputArea.classList.remove("visible", "fade-out");
  confessionArea.textContent = "";
  confessionArea.style.opacity = "0";
  confessionArea.classList.remove("pulse");

  switch (scene.type) {
    case "question":
    case "confession":
      setDialogue(scene.narration);
      setQuestion(scene.question);
      renderChoices(scene.choices);
      break;
    case "final":
      setDialogue("");
      setQuestion("");
      renderConfessionText(scene.letter);
      break;
  }
}

function setDialogue(text) {
  dialogueText.textContent = withName(text) || "";
  dialogueText.classList.remove("typing");
}

function setQuestion(text) {
  questionArea.textContent = withName(text) || "";
  if (text) {
    questionArea.classList.add("visible");
  }
}

function renderChoices(choiceList) {
  choiceButtons.classList.add("has-buttons");
  choiceList.forEach((choice) => {
    const button = document.createElement("button");
    button.textContent = choice.label;

    if (choice.action === "runningNo") {
      button.classList.add("running-no");
      setupRunningButton(button, gameScreen);
    } else {
      button.addEventListener("click", () => handleChoice(choice.action));
    }

    choiceButtons.appendChild(button);
  });
}

function showInputBox() {
  inputSubmitted = false;
  inputArea.innerHTML = "";
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Nói gì đó với em đi…";
  input.setAttribute("aria-label", "Nói gì đó với em đi");
  input.setAttribute("autocomplete", "off");

  const handleSubmit = () => {
    if (inputSubmitted) return;
    inputSubmitted = true;
    const value = input.value.trim();
    input.blur();
    inputArea.classList.add("fade-out");
    setTimeout(() => {
      inputArea.innerHTML = "";
      inputArea.classList.remove("visible", "fade-out");
      currentSceneIndex = sceneFlow.indexOf("thankYou");
      showScene("thankYou");
    }, 500);
  };

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
  });

  inputArea.appendChild(input);
  inputArea.classList.add("visible");
  setTimeout(() => input.focus(), 150);
}

function renderConfessionText(paragraphs) {
  confessionArea.textContent = "";
  confessionArea.style.opacity = "1";
  let index = 0;

  function typeNext() {
    confessionArea.textContent = "";
    const text = withName(paragraphs[index]);
    typewriterBlock(text, () => {
      index++;
      if (index < paragraphs.length) {
        setTimeout(typeNext, 1200);
      } else {
        confessionArea.classList.add("pulse");
        showInputBox();
      }
    });
  }

  typeNext();
}

function typewriterBlock(text, onComplete) {
  let i = 0;
  function step() {
    if (i < text.length) {
      confessionArea.textContent += text[i++];
      setTimeout(step, 40);
    } else {
      onComplete();
    }
  }
  step();
}

/* ============================================
   CHOICE HANDLING
   ============================================ */

function handleChoice(action) {
  switch (action) {
    case "next":
      currentSceneIndex++;
      if (currentSceneIndex < sceneFlow.length) {
        showScene(sceneFlow[currentSceneIndex]);
      }
      break;
    case "fail":
      showFailureMessage();
      break;
    case "runningNo":
      // This shouldn't be called, but handle just in case
      break;
  }
}

function showFailureMessage() {
  setDialogue("");
  setQuestion("Ôi~ Thử lại nhé 💔");
  choiceButtons.innerHTML = "";
  choiceButtons.classList.remove("has-buttons");
  setTimeout(() => {
    currentSceneIndex = 0;
    showScene("start");
  }, 1500);
}

function handleStartGame() {
  const inputName = nameInput.value.trim();
  if (inputName !== "") {
    playerName = inputName;
  }
  bgm.volume = 0;
  bgm.play().catch(err => {
    console.log("Audio autoplay prevented:", err);
  });
  fadeInBgm(0.45, 1500);

  currentSceneIndex = 1;
  showScene(sceneFlow[currentSceneIndex]);
}

/* ============================================
   AUDIO
   ============================================ */

function fadeInBgm(targetVolume, durationMs) {
  const start = performance.now();
  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / durationMs, 1);
    bgm.volume = progress * targetVolume;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function fadeOutAudio(audio, duration = 1000) {
  const startVolume = audio.volume;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    audio.volume = startVolume * (1 - progress);

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      audio.volume = 0;
      audio.pause();
    }
  }

  requestAnimationFrame(step);
}

function fadeInAudio(audio, targetVolume = 0.45, duration = 1500) {
  audio.volume = 0;
  audio.play();

  const start = performance.now();
  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    audio.volume = progress * targetVolume;

    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}
const CONFESSION_START = 45;
const CONFESSION_END = 90;

function playConfessionSegment() {
  confessionMusic.currentTime = CONFESSION_START;
  fadeInAudio(confessionMusic, 0.5, 1500);

  confessionMusic._loop = () => {
    if (confessionMusic.currentTime >= CONFESSION_END) {
      confessionMusic.currentTime = CONFESSION_START;
    }
  };

  confessionMusic.addEventListener("timeupdate", confessionMusic._loop);
}

function stopConfessionSegment() {
  if (!confessionMusic.paused) {
    if (confessionMusic._loop) {
      confessionMusic.removeEventListener("timeupdate", confessionMusic._loop);
    }
    fadeOutAudio(confessionMusic, 1000);
  }
}


/* ============================================
   RUNNING NO BUTTON
   ============================================ */

function setupRunningButton(button, movementContainer) {
  const container = movementContainer || gameScreen;
  let isMoving = false;

  button.style.position = "fixed";

  function moveButton(e) {
    if (isMoving) return;
    isMoving = true;

    const rect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    const mouseX = (e.clientX !== undefined ? e.clientX : e.touches[0].clientX) - rect.left;
    const mouseY = (e.clientY !== undefined ? e.clientY : e.touches[0].clientY) - rect.top;
    const buttonCenterX = buttonRect.left - rect.left + buttonRect.width / 2;
    const buttonCenterY = buttonRect.top - rect.top + buttonRect.height / 2;

    const dx = mouseX - buttonCenterX;
    const dy = mouseY - buttonCenterY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 180) {
      const escapeDistance = 220;
      const angle = Math.atan2(dy, dx);
      const newX = buttonCenterX - Math.cos(angle) * escapeDistance;
      const newY = buttonCenterY - Math.sin(angle) * escapeDistance;
      const maxX = rect.width - buttonRect.width;
      const maxY = rect.height - buttonRect.height;

      button.style.left = (rect.left + Math.max(10, Math.min(newX, maxX - 10))) + "px";
      button.style.top = (rect.top + Math.max(10, Math.min(newY, maxY - 10))) + "px";
    }

    setTimeout(() => { isMoving = false; }, 50);
  }

  const rect = container.getBoundingClientRect();
  const br = button.getBoundingClientRect();
  button.style.left = (rect.left + Math.random() * (rect.width - br.width - 40) + 20) + "px";
  button.style.top = (rect.top + Math.random() * (rect.height - br.height - 40) + 20) + "px";

  document.addEventListener("mousemove", moveButton);
  document.addEventListener("touchmove", (e) => {
    if (e.touches.length > 0) moveButton(e);
  }, { passive: true });
}

/* ============================================
   UI HELPERS
   ============================================ */

function withName(text) {
  if (!text) return "";
  return text.replaceAll("{name}", playerName);
}

// Entry point
init();
