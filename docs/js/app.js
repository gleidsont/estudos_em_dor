/**
 * CONFIGURAÇÃO CENTRAL DO APLICATIVO
 * Edite os títulos, capítulos do vídeo e questões de fixação neste bloco.
 */
const APP_CONFIG = {
  title: "Educação em Neurociência da Dor",
  subtitle: "Material educativo em vídeo, esquema visual e exercícios de fixação",
  videoTitle: "Educação em Neurociência da Dor",
  videoDescription: "Assista ao vídeo completo ou selecione um capítulo abaixo.",
  imageTitle: "Infográfico",
  imageDescription: "Use os dedos (pinça) ou os botões acima para ampliar os detalhes da imagem.",
  chapters: [
    { time: 0, label: "Introdução: Educação em Neurociência da Dor" },
    { time: 26, label: "Como funciona a dor?" },
    { time: 90, label: "Sistema de alarme" },
    { time: 141, label: "Dor da cirurgia e processo inflamatório" },
    { time: 190, label: "Seu sistema te protege" },
    { time: 208, label: "Medo do movimento" },
    { time: 248, label: "Enfrentamento da dor" },
    { time: 281, label: "Avaliação da dor e protagonismo do paciente" },
    { time: 342, label: "Créditos e referências" }
  ],
  exercises: [
    {
      question: "Após uma cirurgia abdominal, um paciente passa a acreditar constantemente que a dor indica uma complicação grave, mantendo-se em estado de alerta. De acordo com a neurociência da dor apresentada no vídeo, como esse padrão de pensamento afeta a experiência dolorosa?",
      options: [
        "Elimina os sinais inflamatórios locais para poupar energia do organismo.",
        "Sinaliza ameaça ao cérebro e intensifica a percepção dolorosa.",
        "Bloqueia os receptores periféricos e reduz a sensibilidade na ferida operatória.",
        "Não interfere na dor física, pois apenas lesões teciduais modulam a resposta cerebral."
      ],
      correctIndex: 1,
      hint: "Pense em como o cérebro avalia o nível de risco diante daquilo em que o paciente acredita.",
      justification: "A forma como o paciente reage e pensa influencia o julgamento do cérebro; quando interpreta a situação como ameaçadora, o cérebro intensifica a dor, enquanto compreender que não há perigo evita essa intensificação."
    },
    {
      question: "O vídeo compara a detecção de ameaças pelo organismo a um \"sistema de alarme\" composto por milhões de sensores. Além de estímulos mecânicos, térmicos e químicos, que outro fator é capaz de acionar diretamente esse sistema e desencadear a dor?",
      options: [
        "Exclusivamente a ruptura de fibras musculares profundas.",
        "A diminuição da frequência respiratória durante o repouso.",
        "Os pensamentos do indivíduo.",
        "Apenas a presença de bactérias na corrente sanguínea."
      ],
      correctIndex: 2,
      hint: "Além das agressões físicas ao corpo, o vídeo destaca um fator interno ligado à mente humana capaz de ativar esses sensores.",
      justification: "Assim como os estímulos mecânicos, térmicos e químicos, os pensamentos também ativam o sistema de alarme corporal e podem desencadear a dor."
    },
    {
      question: "Durante o período pós-operatório imediato, ocorre uma reação inflamatória na região operada. Qual é a função biológica essencial dessa inflamação e da consequente ativação do sistema imunológico no local da cirurgia?",
      options: [
        "Impedir qualquer movimentação articular até a retirada completa dos pontos.",
        "Defender o organismo contra germes e promover o reparo tecidual.",
        "Aumentar permanentemente a sensibilidade nervosa da região operada.",
        "Substituir a necessidade de analgesia medicamentosa no pós-operatório."
      ],
      correctIndex: 1,
      hint: "Lembre-se de qual sistema do organismo entra em ação durante a inflamação para proteger a área operada e iniciar a recuperação dos tecidos.",
      justification: "A inflamação é essencial para reparar a área lesionada, ativando o sistema imunológico para defender o corpo contra bactérias e outros germes e iniciar a cicatrização."
    },
    {
      question: "Uma paciente recém-operada evita sair da cama ou caminhar pelo corredor por receio de romper os pontos da cirurgia. Segundo o vídeo, qual benefício fisiológico ela deixa de obter ao permanecer restrita ao leito?",
      options: [
        "A interrupção imediata da resposta inflamatória aguda.",
        "A eliminação total da necessidade de analgésicos orais.",
        "A redução do risco de trombose e a melhora digestória.",
        "O fechamento instantâneo das camadas profundas da ferida operatória."
      ],
      correctIndex: 2,
      hint: "Considere os efeitos positivos da caminhada pós-operatória na circulação sanguínea e no funcionamento dos órgãos internos.",
      justification: "A movimentação pós-cirúrgica (como a caminhada) favorece a autonomia no autocuidado, o funcionamento dos sistemas digestório e respiratório e a redução do risco de trombose."
    },
    {
      question: "Um paciente que já realizou uma cirurgia no joelho anteriormente passará agora por uma cirurgia abdominal. De acordo com o vídeo, qual fator explica a possível diferença na experiência dolorosa entre os dois procedimentos?",
      options: [
        "A variação no tempo de cicatrização tecidual e na percepção de cada experiência.",
        "A impossibilidade de o cérebro registrar memórias de experiências dolorosas anteriores.",
        "O fato de cirurgias abdominais nunca desencadearem processos inflamatórios.",
        "A perda definitiva da função dos sensores periféricos após a primeira cirurgia."
      ],
      correctIndex: 0,
      hint: "Reflita sobre o que muda na recuperação física e na interpretação do cérebro quando o procedimento cirúrgico é diferente.",
      justification: "Cada tipo de cirurgia influencia o tempo esperado de cicatrização e a dor; mesmo quem já passou por outra cirurgia anteriormente pode ter uma percepção diferente em um novo procedimento."
    },
    {
      question: "Além do uso adequado de medicamentos, o vídeo destaca recursos comportamentais e cognitivos que auxiliam no enfrentamento da dor pós-cirúrgica. Qual conjunto de atitudes representa estratégias recomendadas para esse manejo?",
      options: [
        "Permanecer em repouso absoluto no leito, evitar informações sobre a cirurgia e aguardar a dor passar sozinha.",
        "Adquirir conhecimento, manter a positividade e explorar formas de movimentação.",
        "Suportar a dor em silêncio, evitar planos futuros e suspender a caminhada até a alta hospitalar.",
        "Concentrar-se nos riscos cirúrgicos, restringir o autocuidado e usar medicação apenas em último caso."
      ],
      correctIndex: 1,
      hint: "Busque a alternativa que reúne postura ativa, informação sobre o processo e hábitos saudáveis de recuperação.",
      justification: "Entre as formas de enfrentar a dor estão entender o problema por meio da educação e do conhecimento, explorar maneiras de se movimentar, manter-se positivo, fazer planos e utilizar medicamentos."
    },
    {
      question: "Durante a visita clínica, uma enfermeira utiliza uma escala numerada de 0 a 10 para que o paciente classifique sua dor. Qual é o principal objetivo desse instrumento na conduta da equipe de saúde?",
      options: [
        "Comparar a resistência física do paciente com a de outros pacientes internados.",
        "Comprovar se o relato verbal do paciente corresponde a uma lesão real.",
        "Mensurar a intensidade da dor para orientar a escolha do melhor medicamento.",
        "Substituir o acompanhamento clínico presencial da equipe de enfermagem."
      ],
      correctIndex: 2,
      hint: "Pense na utilidade prática de transformar uma sensação subjetiva do paciente em um dado mensurável para a conduta clínica.",
      justification: "Como a dor é única e só quem sente pode descrevê-la, as escalas (com figuras, números ou palavras) ajudam a medir e descrever sua intensidade para que o profissional defina o melhor medicamento."
    },
    {
      question: "Um paciente no pós-operatório começa a sentir uma dor leve na região da cirurgia, mas decide esperar até que ela fique insuportável para chamar a equipe de enfermagem. Qual orientação do vídeo contradiz diretamente essa atitude?",
      options: [
        "Os analgésicos só devem ser administrados quando a dor atingir o nível máximo na escala.",
        "O paciente deve solicitar ajuda profissional antes que a dor leve se torne intensa.",
        "A equipe de saúde consegue identificar a intensidade da dor sem que o paciente precise relatá-la.",
        "Sentir dor intensa sem medicação acelera a regeneração das fibras nervosas."
      ],
      correctIndex: 1,
      hint: "Relembre a recomendação do vídeo sobre o momento ideal de comunicar a dor à equipe de saúde que acompanha o pós-operatório.",
      justification: "O vídeo orienta expressamente que não há necessidade de esperar que uma dor leve se torne intensa para pedir ajuda ao profissional que acompanha o paciente."
    },
    {
      question: "Ao orientar um paciente antes de um procedimento cirúrgico, um profissional de saúde explica a natureza da dor pós-operatória. Qual afirmação sintetiza corretamente essa orientação segundo o vídeo?",
      options: [
        "A dor pós-cirúrgica indica falha técnica no procedimento e não deve ocorrer em cirurgias bem-sucedidas.",
        "A dor na cirurgia é um fenômeno puramente psicológico, sem relação com a lesão dos tecidos.",
        "A dor na cirurgia é biologicamente esperada e deve ser devidamente tratada e controlada.",
        "A intensidade da dor pós-operatória é idêntica para todas as pessoas submetidas à mesma cirurgia."
      ],
      correctIndex: 2,
      hint: "Avalie se a dor após uma cirurgia é considerada um sinal de erro médico ou uma resposta natural do organismo que precisa de manejo.",
      justification: "Cada pessoa é única e a experiência de dor também, mas a dor na cirurgia é normal e biologicamente esperada, devendo ser tratada e controlada com apoio da equipe e das atitudes do paciente."
    },
    {
      question: "No capítulo \"Seu sistema te protege\", o vídeo ilustra diversos sistemas do corpo humano (nervoso, digestório, respiratório, muscular e esquelético). Qual é a função dessa integração sistêmica diante de uma ameaça ou dor?",
      options: [
        "Paralisar temporariamente os órgãos vitais para evitar o gasto energético.",
        "Atuar em conjunto para proteger o organismo e afastá-lo de situações problemáticas.",
        "Isolar o sistema nervoso central dos demais sistemas durante o período de recuperação.",
        "Impedir que o cérebro receba informações sensoriais provenientes da área operada."
      ],
      correctIndex: 1,
      hint: "Concentre-se no objetivo principal da cooperação entre os sistemas do corpo humano em momentos de alerta ou ameaça.",
      justification: "Quando o organismo está em perigo ou sentindo dor, o cérebro aciona vários sistemas que trabalham intensamente em conjunto para proteger o indivíduo e tirá-lo de problemas."
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  initTexts();
  initTabs();
  initVideoChapters();
  initImageZoom();
  initQuiz();
});

/* 1. Textos gerais */
function initTexts() {
  document.title = APP_CONFIG.title;
  document.getElementById("app-title").textContent = APP_CONFIG.title;
  document.getElementById("app-subtitle").textContent = APP_CONFIG.subtitle;
  document.getElementById("video-title").textContent = APP_CONFIG.videoTitle;
  document.getElementById("video-description").textContent = APP_CONFIG.videoDescription;
  document.getElementById("image-title").textContent = APP_CONFIG.imageTitle;
  document.getElementById("image-description").textContent = APP_CONFIG.imageDescription;
}

/* 2. Navegação por abas */
function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");
  const video = document.getElementById("instruction-video");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tab;

      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });

      panels.forEach((panel) => {
        const isTarget = panel.id === targetId;
        panel.classList.toggle("active", isTarget);
        panel.hidden = !isTarget;
      });

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      // Pausa o vídeo automaticamente ao trocar para outra aba
      if (targetId !== "tab-video" && !video.paused) {
        video.pause();
      }
    });
  });
}

/* 3. Capítulos interativos do vídeo */
function initVideoChapters() {
  const video = document.getElementById("instruction-video");
  const listEl = document.getElementById("chapters-list");

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  APP_CONFIG.chapters.forEach((chapter, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chapter-btn";
    btn.dataset.index = index;
    btn.innerHTML = `
      <span class="chapter-time">${formatTime(chapter.time)}</span>
      <span>${chapter.label}</span>
    `;

    btn.addEventListener("click", () => {
      video.currentTime = chapter.time;
      video.play().catch(() => {});
    });

    listEl.appendChild(btn);
  });

  video.addEventListener("timeupdate", () => {
    const current = video.currentTime;
    let activeIndex = 0;

    APP_CONFIG.chapters.forEach((chap, idx) => {
      if (current >= chap.time) {
        activeIndex = idx;
      }
    });

    document.querySelectorAll(".chapter-btn").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === activeIndex);
    });
  });
}

/* 4. Visualizador de Imagem com Zoom (Botões, Mouse e Touch/Pinça) */
function initImageZoom() {
  const viewport = document.getElementById("image-viewport");
  const img = document.getElementById("instruction-image");
  const zoomLabel = document.getElementById("zoom-level");

  let scale = 1;
  let translateX = 0;
  let translateY = 0;

  const MIN_SCALE = 1;
  const MAX_SCALE = 4;

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let initialPinchDistance = null;
  let initialPinchScale = 1;
  let lastTapTime = 0;

  const clampTranslation = () => {
    if (scale <= 1) {
      translateX = 0;
      translateY = 0;
      return;
    }
    const maxOffsetX = (viewport.clientWidth * (scale - 1)) / 2;
    const maxOffsetY = (viewport.clientHeight * (scale - 1)) / 2;
    translateX = Math.max(-maxOffsetX, Math.min(maxOffsetX, translateX));
    translateY = Math.max(-maxOffsetY, Math.min(maxOffsetY, translateY));
  };

  const applyTransform = () => {
    clampTranslation();
    img.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
    zoomLabel.textContent = `${Math.round(scale * 100)}%`;
    viewport.style.touchAction = scale > 1 ? "none" : "pan-y";
  };

  const setZoom = (newScale) => {
    scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, newScale));
    applyTransform();
  };

  document.getElementById("btn-zoom-in").addEventListener("click", () => setZoom(scale + 0.4));
  document.getElementById("btn-zoom-out").addEventListener("click", () => setZoom(scale - 0.4));
  document.getElementById("btn-zoom-reset").addEventListener("click", () => {
    translateX = 0;
    translateY = 0;
    setZoom(1);
  });

  document.getElementById("btn-fullscreen").addEventListener("click", () => {
    if (!document.fullscreenElement) {
      viewport.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    setZoom(scale + delta);
  }, { passive: false });

  viewport.addEventListener("mousedown", (e) => {
    if (scale <= 1) return;
    isDragging = true;
    startX = e.clientX - translateX;
    startY = e.clientY - translateY;
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    translateX = e.clientX - startX;
    translateY = e.clientY - startY;
    applyTransform();
  });

  window.addEventListener("mouseup", () => {
    isDragging = false;
  });

  const getDistance = (t1, t2) => {
    const dx = t1.clientX - t2.clientX;
    const dy = t1.clientY - t2.clientY;
    return Math.hypot(dx, dy);
  };

  viewport.addEventListener("touchstart", (e) => {
    if (e.touches.length === 2) {
      initialPinchDistance = getDistance(e.touches[0], e.touches[1]);
      initialPinchScale = scale;
    } else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapTime < 280) {
        if (scale > 1) {
          translateX = 0;
          translateY = 0;
          setZoom(1);
        } else {
          setZoom(2.2);
        }
      }
      lastTapTime = now;

      if (scale > 1) {
        isDragging = true;
        startX = e.touches[0].clientX - translateX;
        startY = e.touches[0].clientY - translateY;
      }
    }
  }, { passive: true });

  viewport.addEventListener("touchmove", (e) => {
    if (e.touches.length === 2 && initialPinchDistance) {
      e.preventDefault();
      const currentDistance = getDistance(e.touches[0], e.touches[1]);
      const ratio = currentDistance / initialPinchDistance;
      setZoom(initialPinchScale * ratio);
    } else if (e.touches.length === 1 && isDragging && scale > 1) {
      e.preventDefault();
      translateX = e.touches[0].clientX - startX;
      translateY = e.touches[0].clientY - startY;
      applyTransform();
    }
  }, { passive: false });

  viewport.addEventListener("touchend", () => {
    isDragging = false;
    initialPinchDistance = null;
  });
}

/* 5. Exercícios de Fixação (Quiz Pedagógico com Feedback Imediato) */
function initQuiz() {
  const STORAGE_KEY = "guia_instrutivo_exercicios_v1";
  const letters = ["A", "B", "C", "D"];
  const total = APP_CONFIG.exercises.length;

  let currentIndex = 0;
  let hintVisible = false;
  let userAnswers = {};

  try {
    userAnswers = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    userAnswers = {};
  }

  const fillEl = document.getElementById("quiz-progress-fill");
  const progressTextEl = document.getElementById("quiz-progress-text");
  const pillsEl = document.getElementById("quiz-nav-pills");
  const summaryEl = document.getElementById("quiz-summary");
  const counterEl = document.getElementById("question-counter");
  const btnHint = document.getElementById("btn-toggle-hint");
  const hintBox = document.getElementById("hint-box");
  const questionTextEl = document.getElementById("question-text");
  const optionsListEl = document.getElementById("options-list");
  const feedbackBox = document.getElementById("feedback-box");
  const btnPrev = document.getElementById("btn-prev-question");
  const btnNext = document.getElementById("btn-next-question");

  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userAnswers));
    } catch {
      // Ignora erro caso armazenamento local esteja bloqueado
    }
  };

  const updateProgressAndSummary = () => {
    const answeredIndices = Object.keys(userAnswers).map(Number);
    const answeredCount = answeredIndices.length;
    const correctCount = answeredIndices.filter(
      (idx) => userAnswers[idx] === APP_CONFIG.exercises[idx].correctIndex
    ).length;

    const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;
    fillEl.style.width = `${pct}%`;
    progressTextEl.textContent = `${answeredCount} de ${total} respondidas`;

    if (answeredCount === total && total > 0) {
      const scorePct = Math.round((correctCount / total) * 100);
      summaryEl.hidden = false;
      summaryEl.innerHTML = `
        <div>
          <div class="quiz-summary-score">Resultado final: ${correctCount} de ${total} acertos (${scorePct}%)</div>
          <div class="quiz-summary-sub">Você concluiu todos os exercícios. Clique nos números acima para revisar qualquer justificativa.</div>
        </div>
        <button type="button" id="btn-summary-restart" class="primary-btn">Refazer exercícios</button>
      `;
      document.getElementById("btn-summary-restart").addEventListener("click", resetQuiz);
    } else {
      summaryEl.hidden = true;
    }
  };

  const renderPills = () => {
    pillsEl.innerHTML = "";
    APP_CONFIG.exercises.forEach((item, idx) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "quiz-pill";
      pill.textContent = idx + 1;
      pill.setAttribute("aria-label", `Ir para questão ${idx + 1}`);

      if (idx === currentIndex) {
        pill.classList.add("active");
      }

      if (Object.prototype.hasOwnProperty.call(userAnswers, idx)) {
        const isRight = userAnswers[idx] === item.correctIndex;
        pill.classList.add(isRight ? "is-correct" : "is-wrong");
      }

      pill.addEventListener("click", () => {
        currentIndex = idx;
        hintVisible = false;
        renderQuestion();
      });

      pillsEl.appendChild(pill);
    });
  };

  const renderQuestion = () => {
    const item = APP_CONFIG.exercises[currentIndex];
    const hasAnswered = Object.prototype.hasOwnProperty.call(userAnswers, currentIndex);
    const chosenIndex = userAnswers[currentIndex];

    counterEl.textContent = `Questão ${currentIndex + 1} de ${total}`;
    questionTextEl.textContent = item.question;

    // Dica
    hintBox.textContent = `Dica: ${item.hint}`;
    hintBox.hidden = !hintVisible;
    btnHint.textContent = hintVisible ? "Ocultar dica" : "💡 Ver dica";
    btnHint.setAttribute("aria-expanded", String(hintVisible));

    // Alternativas
    optionsListEl.innerHTML = "";
    item.options.forEach((optionText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.disabled = hasAnswered;

      if (hasAnswered) {
        if (optIdx === item.correctIndex) {
          btn.classList.add("correct");
        } else if (optIdx === chosenIndex) {
          btn.classList.add("wrong");
        }
      }

      const letterSpan = document.createElement("span");
      letterSpan.className = "option-letter";
      letterSpan.textContent = letters[optIdx];

      const textSpan = document.createElement("span");
      textSpan.textContent = optionText;

      btn.appendChild(letterSpan);
      btn.appendChild(textSpan);

      btn.addEventListener("click", () => {
        if (Object.prototype.hasOwnProperty.call(userAnswers, currentIndex)) return;
        userAnswers[currentIndex] = optIdx;
        saveState();
        renderQuestion();
      });

      optionsListEl.appendChild(btn);
    });

    // Feedback pedagógico imediato após escolha
    if (hasAnswered) {
      const isCorrect = chosenIndex === item.correctIndex;
      const correctLetter = letters[item.correctIndex];
      feedbackBox.hidden = false;
      feedbackBox.className = `feedback-box ${isCorrect ? "correct" : "wrong"}`;
      feedbackBox.innerHTML = `
        <span class="feedback-title">
          ${isCorrect
            ? `✓ Resposta correta! (Alternativa ${correctLetter})`
            : `✕ Resposta incorreta. A alternativa correta é a ${correctLetter}.`}
        </span>
        <div><strong>Justificativa:</strong> ${item.justification}</div>
      `;
    } else {
      feedbackBox.hidden = true;
      feedbackBox.innerHTML = "";
    }

    // Botões de navegação
    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === total - 1;

    renderPills();
    updateProgressAndSummary();
  };

  const resetQuiz = () => {
    userAnswers = {};
    currentIndex = 0;
    hintVisible = false;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignora erro
    }
    renderQuestion();
  };

  btnHint.addEventListener("click", () => {
    hintVisible = !hintVisible;
    hintBox.hidden = !hintVisible;
    btnHint.textContent = hintVisible ? "Ocultar dica" : "💡 Ver dica";
    btnHint.setAttribute("aria-expanded", String(hintVisible));
  });

  btnPrev.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      hintVisible = false;
      renderQuestion();
    }
  });

  btnNext.addEventListener("click", () => {
    if (currentIndex < total - 1) {
      currentIndex += 1;
      hintVisible = false;
      renderQuestion();
    }
  });

  document.getElementById("btn-reset-quiz").addEventListener("click", resetQuiz);

  renderQuestion();
}