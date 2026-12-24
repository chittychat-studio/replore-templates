/*
  answers.js: the hero's sample answers. Previous and Next step through three questions; the card keeps its size.
  Classic script, so it also works from disk. Edit the questions here (sample content).
  Original work for Cardzo. MIT licence.
*/
(function () {
  var ANSWERS = [
    { q: "Why did the gimbal bracket run hot in the third vacuum test?",
      a: "The heat shield seal on the bracket shifted after the actuator vibration step, so plume heat reached the mount. The seal spec allows less travel than the test produced.",
      c: ["vacuum-test-03-log.csv, rows 4120 to 4188", "heat-shield-seal-spec.pdf, page 11"] },
    { q: "Which harness revision is on the flight unit?",
      a: "Revision F. The build record lists it at final assembly, and the two later change requests were closed without a harness change.",
      c: ["build-record-fu1.pdf, page 3", "change-requests-q3.xlsx, rows 18 and 22"] },
    { q: "Has the wheel motor passed its thermal cycle test before?",
      a: "Yes, twice: on the qualification unit and on the first flight spare. Both runs stayed inside the limits in the test plan.",
      c: ["thermal-cycle-qm.csv, summary tab", "wheel-motor-test-plan.docx, section 6"] },
  ];
  var i = 0;
  function show(n) {
    var root = document.querySelector("[data-answers]");
    if (!root) return;
    i = (n + ANSWERS.length) % ANSWERS.length;
    var x = ANSWERS[i];
    root.querySelector("[data-answer-index]").textContent = "0" + (i + 1);
    root.querySelector("[data-answer-q]").textContent = x.q;
    root.querySelector("[data-answer-a]").textContent = x.a;
    root.querySelector("[data-answer-c1] b").textContent = x.c[0];
    root.querySelector("[data-answer-c2] b").textContent = x.c[1];
    root.dispatchEvent(new CustomEvent("answer:change"));
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-answer-next]")) show(i + 1);
    else if (e.target.closest("[data-answer-prev]")) show(i - 1);
  });
})();
