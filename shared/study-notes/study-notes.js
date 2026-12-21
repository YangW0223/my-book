"use strict";
document.querySelectorAll("[data-reading-votes]").forEach((demo) => {
  const days = Array.from(demo.querySelectorAll("[data-day]"));
  const initial = days.map((day) => day.getAttribute("aria-pressed") === "true");
  const render = () => {
    const count = days.filter((day) => day.getAttribute("aria-pressed") === "true").length;
    days.forEach((day) => {
      const done = day.getAttribute("aria-pressed") === "true";
      day.querySelector("span").textContent = done ? "完成" : "未完成";
      day.setAttribute("aria-label", day.dataset.day + "：" + (done ? "已完成阅读" : "未完成阅读"));
    });
    demo.querySelector("[data-done]").textContent = String(count);
    demo.querySelector("[data-missed]").textContent = String(days.length - count);
    demo.querySelector("progress").value = count;
    demo.querySelector("[data-feedback]").textContent = count >= 4
      ? "多数行动都支持你想建立的阅读习惯。偶尔中断并不等于失败。"
      : "这周完成得较少，但下一次行动仍可成为新的证据；留意阻碍，调整任务。";
  };
  days.forEach((day) => day.addEventListener("click", () => {
    day.setAttribute("aria-pressed", String(day.getAttribute("aria-pressed") !== "true"));
    render();
  }));
  demo.querySelector("[data-reset]").addEventListener("click", () => {
    days.forEach((day, index) => day.setAttribute("aria-pressed", String(initial[index])));
    render();
  });
  render();
  demo.hidden = false;
});
