(function (root) {
  "use strict";
  const byId = id => document.getElementById(id);
  const textElement = (tag, text, className) => {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  };
  class StoryUI {
    constructor(copy) {
      this.copy = copy;
      document.title = copy.pageTitle;
      document.querySelectorAll("[data-copy]").forEach(element => { element.textContent = copy[element.dataset.copy]; });
      byId("save-controls").setAttribute("aria-label", copy.saveTools);
      byId("import-file").setAttribute("aria-label", copy.importLabel);
    }
    showScreen(id) {
      for (const name of ["start-screen", "story-screen", "error-screen"]) byId(name).hidden = name !== id;
    }
    home(hasSave, focus = false) {
      this.showScreen("start-screen");
      byId("continue").disabled = !hasSave;
      byId("resume-hint").textContent = hasSave ? this.copy.resume : this.copy.noSave;
      if (focus) byId("game-title").focus();
    }
    controls(canExport, canClear) {
      byId("export-save").disabled = !canExport;
      byId("clear-save").disabled = !canClear;
    }
    notify(message, tone = "normal") {
      const element = byId("status-message");
      element.hidden = !message;
      element.dataset.tone = tone;
      element.textContent = message;
    }
    renderStory(engine, onChoose) {
      this.showScreen("story-screen");
      const node = engine.getNode(), snapshot = engine.getSnapshot();
      const ending = node.type === "ending";
      byId("scene-card").dataset.ending = String(ending);
      byId("node-type").textContent = ending ? this.copy.ending : this.copy.scene;
      byId("node-id").textContent = node.id;
      byId("scene-title").textContent = node.title;
      byId("story-text").replaceChildren(...node.text.split(/\n\s*\n/).map(paragraph => textElement("p", paragraph)));
      byId("ending-label").hidden = !ending;
      byId("ending-label").textContent = `${this.copy.endingId}: ${node.id}`;
      byId("play-again").hidden = !ending;
      byId("choice-section").hidden = ending;
      const choices = engine.getChoices().filter(choice => choice.visible);
      byId("choices").replaceChildren();
      for (const choice of choices) {
        const button = textElement("button", "", "choice-button");
        button.type = "button";
        button.dataset.choiceId = choice.id;
        button.disabled = !choice.available;
        const label = textElement("span", choice.text);
        if (!choice.available) label.append(textElement("small", choice.lockedText || this.copy.locked));
        button.append(label);
        button.addEventListener("click", () => onChoose(choice.id));
        byId("choices").append(button);
      }
      if (!ending && !choices.some(choice => choice.available)) byId("choices").append(textElement("p", this.copy.emptyChoices, "notice"));
      byId("progress").textContent = this.copy.progress.replace("{decisions}", snapshot.history.length).replace("{visited}", new Set(snapshot.visitedNodes).size);
      byId("state-list").replaceChildren();
      for (const [key, value] of Object.entries(snapshot.state)) {
        const display = typeof value === "boolean" ? (value ? this.copy.trueValue : this.copy.falseValue) : String(value);
        byId("state-list").append(textElement("dt", engine.story.stateLabels?.[key] || key), textElement("dd", display));
      }
      if (!Object.keys(snapshot.state).length) byId("state-list").append(textElement("dt", this.copy.stateEmpty));
      byId("history-list").replaceChildren(...snapshot.history.map(entry => {
        const item = textElement("li", entry.text);
        item.append(textElement("small", `${entry.nodeId} / ${entry.targetNodeId}`));
        return item;
      }));
      byId("history-empty").hidden = snapshot.history.length > 0;
      const card = byId("scene-card");
      card.classList.remove("scene-enter");
      void card.offsetWidth;
      card.classList.add("scene-enter");
      byId("scene-title").focus({ preventScroll: true });
      // On small screens keep the next scene's heading in view, without animated scrolling.
      if (byId("scene-title").getBoundingClientRect().top < 0) card.scrollIntoView({ block: "start" });
    }
    warnings(messages) {
      byId("author-warnings").hidden = !messages.length;
      byId("warning-list").replaceChildren(...messages.map(message => textElement("li", message)));
    }
    invalidStory(messages) {
      this.showScreen("error-screen");
      byId("save-controls").hidden = true;
      byId("validation-errors").replaceChildren(...messages.map(message => textElement("li", message)));
      byId("error-screen").querySelector("h1").focus();
    }
    actionError(error) {
      byId("action-error-message").textContent = error.message;
      if (!byId("action-error").open) byId("action-error").showModal();
    }
    confirm(message) {
      const dialog = byId("confirm-dialog");
      if (dialog.open) return Promise.resolve(false);
      byId("confirm-message").textContent = message;
      dialog.returnValue = "cancel";
      return new Promise(resolve => {
        dialog.addEventListener("close", () => resolve(dialog.returnValue === "confirm"), { once: true });
        dialog.showModal();
      });
    }
  }
  root.QuantumUI = { StoryUI };
})(globalThis);
