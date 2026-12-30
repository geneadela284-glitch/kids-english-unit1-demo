// Two acts with one choice of route in each. Keep practice state in the open lesson.
const revisionLessons = [];

function registerRevision(lesson) {
  revisionLessons.push(lesson);
  const volume = lesson.id.slice(0, 2);
  const units = revisionLessons.filter(item => item.id.startsWith(volume));
  const label = volume === "8b" ? "八年级下册" : "九年级上册";
  const id = "vol" + volume + "Btn";
  let button = $(id);
  if (!button) {
    button = document.createElement("button");
    button.id = id;
    button.className = "big vol-btn revision";
    $("volumeBtns").append(button);
  }
  button.innerHTML = '<span class="vol-name">' + label + '</span><span class="vol-sub">动画复习 · Unit ' +
    units[0].id.slice(2) + (units.length > 1 ? "–" + lesson.id.slice(2) : "") + '</span>';
  button.onclick = () => {
    unlockAudio();
    _volEntry53 = () => openRevision(label, units);
    acct53Gate();
  };
}

function openRevision(label, units) {
  const panel = $("revision");
  const video = document.createElement("video");
  video.playsInline = true;
  video.poster = "mimi-mascot.webp";
  const audio = new Audio();
  let lesson, position, endTime, playback = 0;
  const notice = document.createElement("div");
  notice.className = "notice";
  notice.setAttribute("role", "status");

  function stop() {
    playback++;
    audio.pause();
    video.pause();
    notice.textContent = "";
  }

  function play(media) {
    const request = playback;
    media.volume = masterVol;
    media.play().catch(() => {
      if (request === playback) notice.textContent = "播放失败，请重试或看字幕跟读。";
    });
  }

  function clip(segment, from, until) {
    stop();
    const src = "clips/u" + lesson.id + "-l" + segment + "-native.mp4";
    if (video.getAttribute("src") !== src || video.error) video.src = src;
    endTime = until;
    video.currentTime = from;
    play(video);
  }
  video.ontimeupdate = () => {
    if (video.currentTime >= endTime) video.pause();
  };

  function button(text, action, primary = false) {
    const item = document.createElement("button");
    item.textContent = text;
    item.onclick = action;
    if (primary) item.className = "primary";
    return item;
  }

  function screen(title, back, action) {
    stop();
    const header = document.createElement("header");
    header.append(button(back, action), title);
    panel.replaceChildren(header);
    panel.scrollTop = 0;
  }

  function menu() {
    screen(label, "返回封面", () => {
      stop();
      panel.replaceChildren();
      panel.classList.add("hidden");
    });
    const grid = document.createElement("div");
    grid.className = "units";
    for (const unit of units) {
      const card = button("Unit " + unit.id.slice(2) + " · " + unit.title, () => {
        lesson = unit;
        position = 0;
        turn();
      });
      const english = document.createElement("small");
      english.textContent = unit.english;
      card.append(english);
      grid.append(card);
    }
    panel.append("两幕动画 · 听音填空与跟读", "复习材料，教材版本及原文待核对", grid);
  }

  function advance() {
    position++;
    if (position !== 7 && position !== 15) return turn();
    const finished = position === 15;
    screen(lesson.title, "单元目录", menu);
    panel.append(finished ? "两幕完成！共练习了 15 句。" : "第一幕完成！已练习 7 句。");
    panel.append(button(finished ? "再练一次" : "进入第二幕", () => {
      if (finished) position = 0;
      turn();
    }, true));
  }

  function turn() {
    const act = position < 7 ? 0 : 1;
    screen(lesson.title + " · 第" + (act ? "二" : "一") + "幕", "单元目录", menu);
    const progress = document.createElement("progress");
    progress.max = 15;
    progress.value = position;
    panel.append(progress);
    const step = lesson.steps[position];
    if (step.routes) {
      panel.append(step.question);
      for (const route of step.routes) {
        panel.append(button(route.label, () => {
          panel.replaceChildren(panel.firstChild, progress);
          exercise(route);
        }));
      }
    } else exercise(step);

  }

  function exercise(step) {
    const { frame, answer, zh, model, beat } = step;
    const sentence = document.createElement("div");
    sentence.className = "sentence";
    sentence.textContent = frame;
    const options = document.createElement("div");
    options.className = "options";
    const listen = button("听示范", () => {
      stop();
      audio.src = "audio/" + model + ".mp3";
      play(audio);
    });
    const prompt = document.createElement("strong");
    prompt.textContent = (position + 1) + "/15 · 选词填空，再跟读";
    panel.append(video, prompt, sentence, zh, options, listen, notice);
    if (position === 0 || position === 7) clip(beat[0], 0, beat[1]);

    const words = step.distractors.slice();
    words.splice(Math.floor(Math.random() * (words.length + 1)), 0, answer);
    for (const word of words) {
      const choice = button(word, () => {
        if (word !== answer) {
          choice.disabled = true;
          notice.textContent = "再试一次，听听示范。";
          return;
        }
        sentence.textContent = frame.replace("＿＿", answer);
        prompt.textContent = "答对了！请跟读完整句子";
        options.replaceChildren(button("重播动画", () => clip(...beat)), button("跟读完了", advance, true));
        clip(...beat);
      });
      options.append(choice);
    }
  }

  panel.classList.remove("hidden");
  menu();
}
