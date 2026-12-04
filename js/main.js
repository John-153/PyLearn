const exerciseQuizzes = {
  fundamentals: [
    {
      difficulty: "Beginner",
      prompt: "What does this line do?",
      code: 'print("Hello, Python!")',
      options: ["Displays the text", "Stores the text in a variable", "Creates a function", "Asks the user for input"],
      answer: 0,
      explanation: "print() displays the value it receives in the program's output."
    },
    {
      difficulty: "Beginner",
      prompt: "What value is displayed?",
      code: "score = 7\nscore = score + 2\nprint(score)",
      options: ["9", "72", "7", "An error"],
      answer: 0,
      explanation: "The second assignment adds 2 to the current value, so score becomes 9."
    },
    {
      difficulty: "Beginner",
      prompt: "What type of value is 3.0?",
      code: "type(3.0)",
      options: ["int", "float", "str", "bool"],
      answer: 1,
      explanation: "A number written with a decimal point is a float in Python."
    },
    {
      difficulty: "Beginner",
      prompt: "Which expression creates a list?",
      options: ["[2, 4, 6]", "(2, 4, 6)", '{"a": 2}', '"2, 4, 6"'],
      answer: 0,
      explanation: "Square brackets create a list. Parentheses create a tuple, and the braces here create a dictionary."
    },
    {
      difficulty: "Beginner",
      prompt: "What is the result of floor division?",
      code: "7 // 2",
      options: ["3", "3.5", "1", "4"],
      answer: 0,
      explanation: "// divides and rounds down to the nearest whole number, so 7 // 2 is 3."
    },
    {
      difficulty: "Intermediate",
      prompt: "What does this code display?",
      code: 'age = 16\nif age >= 16:\n    print("Ready")\nelse:\n    print("Wait")',
      options: ["Ready", "Wait", "True", "Nothing"],
      answer: 0,
      explanation: "The comparison 16 >= 16 is true, so Python runs the if block."
    },
    {
      difficulty: "Intermediate",
      prompt: "Which numbers are displayed?",
      code: "for number in range(2, 5):\n    print(number)",
      options: ["2, 3, 4", "2, 3, 4, 5", "1, 2, 3, 4", "3, 4, 5"],
      answer: 0,
      explanation: "range(2, 5) starts at 2 and stops before 5, so it produces 2, 3, and 4."
    },
    {
      difficulty: "Intermediate",
      prompt: "What is displayed before the loop stops?",
      code: "for number in range(5):\n    if number == 3:\n        break\n    print(number)",
      options: ["0, 1, 2", "0, 1, 2, 3", "1, 2, 3", "3, 4"],
      answer: 0,
      explanation: "When number reaches 3, break ends the loop before print(number) runs for that value."
    },
    {
      difficulty: "Intermediate",
      prompt: "What value is displayed?",
      code: "def add(a, b=2):\n    return a + b\n\nprint(add(3))",
      options: ["3", "5", "2", "An error"],
      answer: 1,
      explanation: "The call supplies 3 for a and leaves b at its default value of 2. The function returns 3 + 2."
    },
    {
      difficulty: "Intermediate",
      prompt: "What does this membership test display?",
      code: 'colors = ["red", "blue"]\nprint("red" in colors)',
      options: ["True", "False", '"red"', "An error"],
      answer: 0,
      explanation: "The in operator checks whether a value is present in a collection. The string red is in the list."
    }
  ],
  output: [
    {
      difficulty: "Beginner",
      prompt: "What is printed?",
      code: "value = 4\nprint(value * 2)",
      options: ["6", "8", "42", "4"],
      answer: 1,
      explanation: "value contains 4, and multiplying it by 2 gives 8."
    },
    {
      difficulty: "Beginner",
      prompt: "What text is printed?",
      code: 'print("Py" + "thon")',
      options: ["Py thon", "Python", "Py+thon", "An error"],
      answer: 1,
      explanation: "The + operator joins the two strings directly, producing Python."
    },
    {
      difficulty: "Beginner",
      prompt: "What lines are printed, in order?",
      code: "for number in range(3):\n    print(number)",
      options: ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3", "3"],
      answer: 0,
      explanation: "range(3) produces 0, 1, and 2. Its stop value, 3, is not included."
    },
    {
      difficulty: "Intermediate",
      prompt: "What number is printed?",
      code: 'items = ["a", "b"]\nprint(len(items))',
      options: ["1", "2", "3", "a, b"],
      answer: 1,
      explanation: "len() returns how many items are in the list. This list contains two strings."
    },
    {
      difficulty: "Intermediate",
      prompt: "What text is printed?",
      code: 'def greet(name, greeting="Hi"):\n    return greeting + ", " + name\n\nprint(greet("Mia"))',
      options: ["Hello, Mia", "Hi, Mia", "Mia, Hi", "Hi name"],
      answer: 1,
      explanation: "The call omits greeting, so its default value Hi is used and joined with the name."
    }
  ]
};

function shuffleQuestions(questions) {
  const shuffled = [...questions];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function renderQuiz(quizElement, quizData, state) {
  const content = quizElement.querySelector("[data-quiz-content]");
  const progress = quizElement.querySelector("[data-quiz-progress]");
  const scoreLabel = quizElement.querySelector("[data-quiz-score]");
  const feedback = quizElement.querySelector("[data-quiz-feedback]");
  const checkButton = quizElement.querySelector('[data-quiz-action="check"]');
  const nextButton = quizElement.querySelector('[data-quiz-action="next"]');

  if (!content || !progress || !scoreLabel || !feedback || !checkButton || !nextButton) {
    throw new Error("Quiz cards must include their content, status, feedback, and controls.");
  }

  content.replaceChildren();
  feedback.textContent = "";
  feedback.className = "quiz-feedback";

  if (state.index === quizData.length) {
    if (!state.resultSaved) {
      localStorage.setItem(
        `pylearn-quiz-result-${state.quizId}`,
        JSON.stringify({ score: state.score, total: quizData.length })
      );
      state.resultSaved = true;
    }

    progress.textContent = "Quiz complete";
    scoreLabel.textContent = `Score: ${state.score} / ${quizData.length}`;
    checkButton.hidden = true;
    nextButton.hidden = true;

    const result = document.createElement("div");
    result.className = "quiz-result";
    const resultScore = document.createElement("p");
    resultScore.className = "quiz-result-score";
    resultScore.textContent = `${state.score} / ${quizData.length}`;
    const resultMessage = document.createElement("p");
    const percentage = (state.score / quizData.length) * 100;
    resultMessage.textContent = percentage === 100
      ? "Perfect score! You know these Python fundamentals well."
      : percentage >= 70
        ? "Nice work! Review any explanations that were new to you."
        : "Good practice. Review the explanations, then try again.";
    const savedNotice = document.createElement("p");
    savedNotice.className = "quiz-saved-notice";
    savedNotice.textContent = "Your result is saved in this browser.";
    const restartButton = document.createElement("button");
    restartButton.type = "button";
    restartButton.className = "quiz-button quiz-restart";
    restartButton.dataset.quizAction = "restart";
    restartButton.textContent = "Try quiz again";
    result.append(resultScore, resultMessage, savedNotice, restartButton);
    content.append(result);
    restartButton.focus();
    return;
  }

  const question = quizData[state.index];
  progress.textContent = `Question ${state.index + 1} of ${quizData.length} · ${question.difficulty}`;
  scoreLabel.textContent = `Score: ${state.score}`;
  checkButton.hidden = state.answered;
  checkButton.disabled = true;
  nextButton.hidden = !state.answered;
  nextButton.textContent = state.index === quizData.length - 1 ? "See results" : "Next question";

  const prompt = document.createElement("p");
  prompt.className = "quiz-prompt";
  prompt.textContent = question.prompt;
  content.append(prompt);

  if (question.code) {
    const codeBlock = document.createElement("pre");
    codeBlock.className = "quiz-code";
    const code = document.createElement("code");
    code.textContent = question.code;
    codeBlock.append(code);
    content.append(codeBlock);
  }

  const fieldset = document.createElement("fieldset");
  fieldset.className = "quiz-options";
  const legend = document.createElement("legend");
  legend.className = "visually-hidden";
  legend.textContent = "Choose one answer";
  fieldset.append(legend);

  question.options.forEach((option, optionIndex) => {
    const label = document.createElement("label");
    label.className = "quiz-option";
    label.dataset.optionIndex = String(optionIndex);
    const input = document.createElement("input");
    input.type = "radio";
    input.name = `${quizElement.dataset.quiz}-question-${state.index}`;
    input.value = String(optionIndex);
    const optionText = document.createElement("span");
    optionText.textContent = option;
    label.append(input, optionText);
    fieldset.append(label);
  });

  content.append(fieldset);
}

function initializeQuiz(quizElement) {
  const quizId = quizElement.dataset.quiz;
  const questions = exerciseQuizzes[quizId];
  if (!questions) {
    throw new Error(`No question data found for quiz "${quizId}".`);
  }

  const resultKey = `pylearn-quiz-result-${quizId}`;
  const savedResultText = localStorage.getItem(resultKey);
  const savedResult = savedResultText ? JSON.parse(savedResultText) : null;
  if (
    savedResult &&
    (!Number.isInteger(savedResult.score) ||
      savedResult.score < 0 ||
      savedResult.score > questions.length ||
      savedResult.total !== questions.length)
  ) {
    throw new Error(`Saved quiz result for "${quizId}" is invalid.`);
  }

  let quizData = shuffleQuestions(questions);
  const state = {
    index: savedResult ? quizData.length : 0,
    score: savedResult?.score ?? 0,
    answered: false,
    quizId,
    resultSaved: Boolean(savedResult)
  };
  renderQuiz(quizElement, quizData, state);

  quizElement.addEventListener("change", (event) => {
    if (state.answered || !(event.target instanceof HTMLInputElement)) return;
    if (event.target.matches('input[type="radio"]')) {
      quizElement.querySelector('[data-quiz-action="check"]').disabled = false;
    }
  });

  quizElement.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button[data-quiz-action]");
    if (!button) return;

    if (button.dataset.quizAction === "check") {
      const selected = quizElement.querySelector('input[type="radio"]:checked');
      if (!selected || state.answered) return;

      const question = quizData[state.index];
      const selectedIndex = Number(selected.value);
      const correct = selectedIndex === question.answer;
      state.answered = true;
      if (correct) state.score += 1;

      quizElement.querySelectorAll(".quiz-option").forEach((option) => {
        const optionIndex = Number(option.dataset.optionIndex);
        if (optionIndex === question.answer) option.classList.add("is-correct");
        if (optionIndex === selectedIndex && !correct) option.classList.add("is-incorrect");
        option.querySelector("input").disabled = true;
      });

      const feedback = quizElement.querySelector("[data-quiz-feedback]");
      feedback.classList.add(correct ? "is-correct" : "is-incorrect");
      feedback.textContent = correct
        ? `Correct! ${question.explanation}`
        : `Not quite. The correct answer is ${question.options[question.answer]}. ${question.explanation}`;
      quizElement.querySelector("[data-quiz-score]").textContent = `Score: ${state.score}`;
      renderQuizControls(quizElement, state, quizData);
    } else if (button.dataset.quizAction === "next") {
      if (!state.answered) return;
      state.index += 1;
      state.answered = false;
      renderQuiz(quizElement, quizData, state);
      quizElement.querySelector('input[type="radio"]')?.focus();
    } else if (button.dataset.quizAction === "restart") {
      localStorage.removeItem(resultKey);
      quizData = shuffleQuestions(questions);
      state.index = 0;
      state.score = 0;
      state.answered = false;
      state.resultSaved = false;
      renderQuiz(quizElement, quizData, state);
      quizElement.querySelector('input[type="radio"]')?.focus();
    }
  });
}

function renderQuizControls(quizElement, state, quizData) {
  quizElement.querySelector('[data-quiz-action="check"]').hidden = true;
  const nextButton = quizElement.querySelector('[data-quiz-action="next"]');
  nextButton.hidden = false;
  nextButton.textContent = state.index === quizData.length - 1 ? "See results" : "Next question";
  nextButton.focus();
}

function initializePage() {
  const runButton = document.getElementById("runCode");
  const consoleOutput = document.getElementById("consoleOutput");

  if (runButton && consoleOutput) {
    runButton.addEventListener("click", () => {
      consoleOutput.className = "console-output running";
      consoleOutput.textContent = "Running...";

      window.setTimeout(() => {
        consoleOutput.className = "console-output";
        consoleOutput.textContent = "Hello, Python!";
      }, 450);
    });
  }

  const copyButtons = document.querySelectorAll(".copy-button");
  if (copyButtons.length) {
    copyButtons.forEach((copyButton) => {
      copyButton.addEventListener("click", async () => {
        const code = copyButton.closest(".code-card")?.querySelector(".editor code");
        const copyLabel = copyButton.querySelector("span");
        if (!code || !copyLabel) {
          throw new Error("Copy buttons must belong to a code card with a code sample.");
        }

        try {
          await navigator.clipboard.writeText(code.textContent);
          copyLabel.textContent = "Copied";
        } catch {
          copyLabel.textContent = "Copy failed";
        }
        window.setTimeout(() => {
          copyLabel.textContent = "Copy";
        }, 1400);
      });
    });
  }

  const bookmark = document.querySelector(".bookmark");
  if (bookmark) {
    bookmark.addEventListener("click", () => {
      bookmark.classList.toggle("saved");
      bookmark.setAttribute(
        "aria-label",
        bookmark.classList.contains("saved") ? "Remove bookmark" : "Bookmark lesson"
      );
    });
  }

  const lessons = Array.from(document.querySelectorAll(".lesson"));
  const courseHeading = document.querySelector(".course-heading");
  const lessonHeader = document.querySelector(".lesson-header > div");
  const lessonBody = document.querySelector(".lesson-body");

  if (lessons.length && courseHeading && lessonHeader && lessonBody) {
    const courseId = document.body.dataset.courseId || "fundamentals";
    const courseName = courseHeading.querySelector("h2")?.textContent.trim() || "Course";
    const storageKey = `pylearn-course-progress-${courseId}`;
    const lessonIds = lessons.map((lesson) => {
      const href = lesson.getAttribute("href");
      return href ? href.split("/").pop().replace(/\.html$/, "") : "";
    });
    const currentLesson = window.location.pathname.split("/").pop().replace(/\.html$/, "");
    const validLessonIds = new Set(lessonIds.filter(Boolean));
    const savedLessons = (localStorage.getItem(storageKey) || "")
      .split(",")
      .filter((lessonId) => validLessonIds.has(lessonId));
    const completedLessons = new Set(savedLessons);
    const currentLessonIndex = lessonIds.indexOf(currentLesson);
    const progressWidgets = [];

    function createProgressWidget(className) {
      const widget = document.createElement("div");
      widget.className = `lesson-progress ${className}`;

      const label = document.createElement("div");
      label.className = "lesson-progress-label";
      label.setAttribute("aria-live", "polite");

      const track = document.createElement("div");
      track.className = "lesson-progress-track";
      track.setAttribute("role", "progressbar");
      track.setAttribute("aria-label", `${courseName} course progress`);
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", String(lessons.length));

      const fill = document.createElement("span");
      track.append(fill);
      widget.append(label, track);
      progressWidgets.push({ label, track, fill });
      return widget;
    }

    courseHeading.append(createProgressWidget("lesson-progress-sidebar"));
    const mobileProgress = createProgressWidget("lesson-progress-mobile");
    const lessonPicker = document.createElement("select");
    lessonPicker.className = "lesson-progress-picker";
    lessonPicker.setAttribute("aria-label", "Choose a lesson");
    lessons.forEach((lesson, index) => {
      const option = document.createElement("option");
      option.value = lesson.getAttribute("href");
      option.textContent = lesson.querySelector(".lesson-copy strong").textContent;
      option.selected = lessonIds[index] === currentLesson;
      lessonPicker.append(option);
    });
    lessonPicker.addEventListener("change", () => {
      window.location.assign(lessonPicker.value);
    });
    mobileProgress.append(lessonPicker);
    lessonHeader.append(mobileProgress);

    const completionButton = document.createElement("button");
    completionButton.type = "button";
    completionButton.className = "lesson-completion-button";
    lessonBody.append(completionButton);

    function renderProgress() {
      const completedCount = completedLessons.size;
      const percentage = Math.round((completedCount / lessons.length) * 100);

      progressWidgets.forEach(({ label, track, fill }) => {
        label.textContent = `${completedCount} of ${lessons.length} lessons complete`;
        track.setAttribute("aria-valuenow", String(completedCount));
        track.setAttribute("aria-valuetext", `${percentage}% complete`);
        fill.style.width = `${percentage}%`;
      });

      lessons.forEach((lesson, index) => {
        let completionLabel = lesson.querySelector(".lesson-completion-label");
        const isComplete = completedLessons.has(lessonIds[index]);
        lesson.classList.toggle("is-complete", isComplete);
        if (isComplete && !completionLabel) {
          completionLabel = document.createElement("span");
          completionLabel.className = "lesson-completion-label";
          completionLabel.textContent = "Completed";
          lesson.querySelector(".lesson-copy").append(completionLabel);
        } else if (!isComplete) {
          completionLabel?.remove();
        }
      });

      const isComplete = completedLessons.has(currentLesson);
      completionButton.classList.toggle("is-complete", isComplete);
      completionButton.setAttribute("aria-pressed", String(isComplete));
      completionButton.textContent = isComplete ? "Lesson completed ✓" : "Mark lesson as complete";
    }

    if (currentLessonIndex >= 0) {
      completionButton.addEventListener("click", () => {
        if (completedLessons.has(currentLesson)) {
          completedLessons.delete(currentLesson);
        } else {
          completedLessons.add(currentLesson);
        }
        localStorage.setItem(storageKey, Array.from(completedLessons).join(","));
        renderProgress();
      });
    } else {
      completionButton.hidden = true;
    }

    renderProgress();
  }

  const searchInput = document.getElementById("tutorial-search");
  const tutorialCards = Array.from(document.querySelectorAll(".tutorial-card"));
  const emptyMessage = document.getElementById("tutorial-empty");
  const searchStatus = document.getElementById("tutorial-search-status");

  if (searchInput && tutorialCards.length && emptyMessage && searchStatus) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLocaleLowerCase();
      let visibleCount = 0;

      tutorialCards.forEach((card) => {
        const searchableText = `${card.textContent} ${card.dataset.keywords || ""}`.toLocaleLowerCase();
        const matches = searchableText.includes(query);
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      emptyMessage.hidden = visibleCount !== 0;
      searchStatus.textContent = query
        ? `${visibleCount} ${visibleCount === 1 ? "lesson" : "lessons"} found`
        : "";
    });
  }

  document.querySelectorAll(".quiz-card[data-quiz]").forEach(initializeQuiz);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePage);
} else {
  initializePage();
}
