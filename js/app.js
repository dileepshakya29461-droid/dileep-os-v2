
/* DileepOS 2.0 */

document.addEventListener("DOMContentLoaded", () => {
  console.log("DileepOS 2.0 initialized");

  const app = document.getElementById("app");

  if (app) {
    app.setAttribute("data-status", "ready");
  }
});
