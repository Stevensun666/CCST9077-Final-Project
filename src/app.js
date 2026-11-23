(function (root) {
  "use strict";
  const copy = root.QuantumCopy;
  const ui = new root.QuantumUI.StoryUI(copy);
  const story = root.QuantumStoryData;
  const report = root.QuantumValidator.validateStory(story);
  if (!report.valid) { ui.invalidStory(report.errors); return; }
  ui.warnings(report.warnings);
  let engine = new root.QuantumEngine.StoryEngine(story);
  const storage = new root.QuantumStorage.SaveStorage(`ccst9077.story.${story.id}`);
  let resumeSnapshot = null, storedExists = false, started = false;
  const loaded = storage.load();
  let initialNotice = "";
  if (loaded.status === "ok") {
    storedExists = true;
    try { resumeSnapshot = engine.restore(loaded.save); }
    catch (error) { initialNotice = error.code === "incompatible" ? copy.saveIncompatible : copy.saveInvalid; }
  } else if (loaded.status === "invalid") { storedExists = true; initialNotice = copy.saveInvalid; }
  function notify(message = "", warning = false) {
    if (!storage.available) {
      message = message ? `${message} ${copy.saveUnavailable}` : copy.saveUnavailable;
      warning = true;
    }
    ui.notify(message, warning ? "warning" : "normal");
  }
  function updateControls() { ui.controls(Boolean(resumeSnapshot), storedExists && storage.available); }
  function persist() {
    resumeSnapshot = engine.getSnapshot();
    const result = storage.save(resumeSnapshot);
    if (result.status === "ok") storedExists = true;
    updateControls();
    notify(result.status === "ok" ? copy.saveReady : "");
  }
  function render() { ui.renderStory(engine, choose); updateControls(); }
  function choose(id) {
    try { engine.choose(id); persist(); render(); }
    catch (error) { ui.actionError(error); }
  }
  async function startNew(restarting = false) {
    if ((started || storedExists) && !await ui.confirm(restarting ? copy.restartConfirm : copy.newConfirm)) return;
    engine.restart(); started = true; persist(); render();
  }
  document.getElementById("start-new").addEventListener("click", () => startNew());
  document.getElementById("restart").addEventListener("click", () => startNew(true));
  document.getElementById("play-again").addEventListener("click", () => startNew(true));
  document.getElementById("continue").addEventListener("click", () => {
    if (!resumeSnapshot) return;
    try { engine.restore(resumeSnapshot); started = true; render(); }
    catch (error) { ui.actionError(error); }
  });
  document.getElementById("home").addEventListener("click", () => ui.home(Boolean(resumeSnapshot), true));
  document.getElementById("clear-save").addEventListener("click", async () => {
    if (!await ui.confirm(copy.clearConfirm)) return;
    const result = storage.clear();
    if (result.status === "ok") {
      storedExists = false;
      if (!started) resumeSnapshot = null;
      if (!document.getElementById("start-screen").hidden) ui.home(Boolean(resumeSnapshot));
      notify(started ? copy.saveCleared : copy.saveEmptyCleared);
    } else notify();
    updateControls();
  });
  document.getElementById("export-save").addEventListener("click", () => {
    if (!resumeSnapshot) return;
    const blob = new Blob([JSON.stringify(resumeSnapshot, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob), link = document.createElement("a");
    link.href = url;
    link.download = "ccst9077-save.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify(copy.exported);
  });
  const fileInput = document.getElementById("import-file");
  document.getElementById("import-save").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0]; fileInput.value = "";
    if (!file) return;
    if (file.size > 1024 * 1024) { notify(copy.importLarge, true); return; }
    let contents;
    try { contents = await file.text(); } catch (_) { notify(copy.importFailed, true); return; }
    const candidate = new root.QuantumEngine.StoryEngine(story);
    try { candidate.restore(JSON.parse(contents)); }
    catch (error) { notify(error.code === "incompatible" ? copy.saveIncompatible : copy.importInvalid, true); return; }
    if ((started || storedExists) && !await ui.confirm(copy.importConfirm)) return;
    engine = candidate; started = true; persist(); render(); notify(copy.imported);
  });
  ui.home(Boolean(resumeSnapshot));
  updateControls();
  notify(initialNotice, Boolean(initialNotice));
})(globalThis);
