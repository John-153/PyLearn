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

  const copyButton = document.getElementById("copyCode");
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const code = 'print("Hello, Python!")';
      try {
        await navigator.clipboard.writeText(code);
        copyButton.querySelector("span").textContent = "Copied";
      } catch {
        copyButton.querySelector("span").textContent = "Copy failed";
      }
      window.setTimeout(() => {
        copyButton.querySelector("span").textContent = "Copy";
      }, 1400);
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
  const courseProgress = document.getElementById("courseProgress");
  const progressLabel = document.getElementById("progressLabel");
  if (lessons.length && courseProgress && progressLabel) {
    lessons.forEach((lesson) => {
      lesson.addEventListener("click", () => {
        lessons.forEach((item) => item.classList.remove("active"));
        lesson.classList.add("active");
        const progress = lesson.dataset.progress;
        courseProgress.style.width = `${progress}%`;
        progressLabel.textContent = `${progress}% complete`;
      });
    });

    const nextLesson = document.getElementById("nextLesson");
    if (nextLesson) {
      nextLesson.addEventListener("click", () => {
        const activeIndex = lessons.findIndex((lesson) => lesson.classList.contains("active"));
        if (activeIndex >= 0 && lessons[activeIndex + 1]) {
          lessons[activeIndex + 1].click();
        }
      });
    }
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
        const title = card.querySelector("h3").textContent.toLocaleLowerCase();
        const matches = title.includes(query);
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      emptyMessage.hidden = visibleCount !== 0;
      searchStatus.textContent = query
        ? `${visibleCount} ${visibleCount === 1 ? "lesson" : "lessons"} found`
        : "";
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePage);
} else {
  initializePage();
}
