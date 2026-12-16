const tour = document.querySelector("#tour");
const scenes = [...tour.querySelectorAll(".scene")];
const controls = tour.querySelector(".controls");
const progress = controls.querySelector(".progress");
const back = controls.querySelector(".back");
const advance = controls.querySelector(".advance");
const statusLine = tour.querySelector("[role=status]");
const run = controls.querySelector(".run");
const labels = ["Try Lee’s phone", "I’ll do it", "Done"];
const targets = ["switch", "claim", "finish"];
let current = 0;

function go(step, announce = true) {
  current = step;
  scenes.forEach((scene, i) => {
    scene.hidden = i !== step;
    const button = progress.children[i];
    if (i === step) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  back.disabled = step === 0;
  const last = step === scenes.length - 1;
  const keepFocus = document.activeElement === advance || document.activeElement === run;
  advance.hidden = last;
  run.hidden = !last;
  if (!last) advance.textContent = labels[step] + " →";
  if (keepFocus) (last ? run : advance).focus({preventScroll:true});
  if (announce) statusLine.textContent = scenes[step].querySelector(".copy").textContent;
}

scenes.forEach((scene, i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", scene.querySelector("h3").textContent);
  button.addEventListener("click", () => go(i));
  progress.append(button);

  // Overlay only the action for this step. The controls below do the same thing.
  if (!targets[i]) return;
  const target = document.createElement("button");
  target.type = "button";
  target.className = targets[i];
  target.setAttribute("aria-label", labels[i]);
  target.addEventListener("click", () => {
    go(i + 1);
    (advance.hidden ? run : advance).focus({preventScroll:true});
  });
  scene.querySelector(".shot").append(target);
});
back.addEventListener("click", () => {
  go(current - 1);
  if (back.disabled) advance.focus({preventScroll:true});
});
advance.addEventListener("click", () => go(current + 1));
tour.classList.add("ready");
controls.hidden = false;
go(0, false);

const copy = document.querySelector(".command button");
const code = document.querySelector("code");
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.setAttribute("aria-live", "polite");
  let timer;
  copy.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = "Copied";
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(code);
      copy.textContent = "Selected";
    }
    timer = setTimeout(() => { copy.textContent = "Copy"; }, 2200);
  });
}
