/* contact.js: the contact page, with a drawn map and a validated form. */
(function () {
  "use strict";
  const A = window.Atrium, C = A.C, D = A.D, esc = A.esc, P = C.contactPage, S = C.site;
  const main = document.getElementById("main");
  const f = A.field;

  const map = D.sitePlan({
    blocks: 7, seed: 41, form: "slab", width: 1400, height: 720, fill: true, waterAt: 5, waterLabel: "Maashaven",
    pin: S.name + ", " + S.address[0],
    streets: [{ name: "Graanweg", at: 3, dir: "h" }, { name: "Brede Hilledijk", at: 2, dir: "v" }, { name: "Maashaven Zuidzijde", at: 5, dir: "h" }],
    label: "Map of the streets around the studio on Graanweg, beside the Maashaven",
  });

  main.innerHTML =
    '<div class="container container--xl page-head"><h1 data-split="lines">' + esc(P.title) + '</h1><p class="lead">' + esc(P.lead) + "</p></div>" +
    '<div class="container container--xl contact-grid">' +
    '<div class="contact-info"><dl>' +
    "<div><dt>Email</dt><dd><a href=\"mailto:" + S.email + '">' + esc(S.email) + "</a></dd></div>" +
    "<div><dt>Phone</dt><dd><a href=\"tel:" + S.phoneHref + '">' + esc(S.phone) + "</a></dd></div>" +
    "<div><dt>Studio</dt><dd>" + S.address.map(esc).join("<br>") + "</dd></div>" +
    "<div><dt>Open</dt><dd>" + esc(S.hours) + "</dd></div>" +
    "<div><dt>Homes for sale</dt><dd><a href=\"mailto:" + S.salesEmail + '">' + esc(S.salesEmail) + "</a></dd></div>" +
    "</dl><p>" + esc(P.directions) + "</p></div>" +
    '<section class="contact-form" aria-labelledby="form-title"><h2 id="form-title">' + esc(P.formTitle) + "</h2>" +
    '<form class="form" id="contact-form" novalidate>' +
    '<div class="form-summary" tabindex="-1" hidden></div>' +
    '<div class="form__row">' + f({ id: "c-name", name: "name", label: "Name", required: true, autocomplete: "name" }) + f({ id: "c-email", name: "email", label: "Email", type: "email", required: true, autocomplete: "email" }) + "</div>" +
    '<div class="form__row">' + f({ id: "c-org", name: "organisation", label: "Organisation", autocomplete: "organization" }) + f({ id: "c-place", name: "location", label: "Where is the site?", hint: "A town or neighbourhood is enough." }) + "</div>" +
    '<div class="form__row">' + f({ id: "c-type", name: "type", label: "Kind of project", type: "select", options: P.projectTypes, required: true }) + f({ id: "c-budget", name: "budget", label: "Construction budget", type: "select", options: P.budgets }) + "</div>" +
    f({ id: "c-message", name: "message", label: "About the project", type: "textarea", required: true, hint: "The site, the brief, the timing: whatever you know so far." }) +
    f({ id: "c-consent", name: "consent", label: "I agree that Corbel Architects may reply to me about this enquiry.", type: "checkbox", required: true }) +
    '<div class="form__actions"><button class="button" type="submit">Send message</button><span class="small" data-form-status aria-live="polite"></span></div>' +
    "</form></section>" +
    '<figure class="map" data-reveal="mask"><div class="panel">' + map + '</div><figcaption class="figure-caption">' + esc(P.mapCaption) + "</figcaption></figure>" +
    "</div>";
  main.removeAttribute("aria-busy");

  A.wireForm(main.querySelector("#contact-form"), { success: P.success });
})();
