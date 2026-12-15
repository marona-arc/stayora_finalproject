/* =====================================================================
   Stayora - manage.js  (Phase 2)
   Manage page (manage.html): add, edit and delete stays through the API,
   like Lab 10.
     - the list comes from GET /api/stays (with the ?country= filter)
     - the form adds with POST /api/stays
     - "Edit" fills the same form, which then saves with PUT /api/stays/:id
     - "Delete" asks first, then calls DELETE /api/stays/:id
   Text from the database is always inserted with textContent.
   ===================================================================== */

StayoraData.onReady(function () {
  const form = document.getElementById("stay-form");
  const formTitle = document.getElementById("form-title");
  const formIntro = document.getElementById("form-intro");
  const formError = document.getElementById("form-error");
  const saveBtn = document.getElementById("save-btn");
  const cancelEditBtn = document.getElementById("cancel-edit-btn");
  const list = document.getElementById("manage-list");
  const count = document.getElementById("manage-count");
  const empty = document.getElementById("manage-empty");
  const filter = document.getElementById("manage-filter");
  const dialog = document.getElementById("delete-dialog");

  const f = {
    name: document.getElementById("m-name"),
    type: document.getElementById("m-type"),
    featured: document.getElementById("m-featured"),
    country: document.getElementById("m-country"),
    city: document.getElementById("m-city"),
    area: document.getElementById("m-area"),
    price: document.getElementById("m-price"),
    currency: document.getElementById("m-currency"),
    guests: document.getElementById("m-guests"),
    short: document.getElementById("m-short"),
    description: document.getElementById("m-description"),
    image: document.getElementById("m-image"),
    imageAlt: document.getElementById("m-image-alt"),
    amenities: document.getElementById("m-amenities"),
    checkIn: document.getElementById("m-checkin"),
    checkOut: document.getElementById("m-checkout"),
    lat: document.getElementById("m-lat"),
    lng: document.getElementById("m-lng")
  };

  let editingId = null;   // null = we are ADDING. A value = we are EDITING that stay.
  let loadedStays = [];   // the stays shown in the list (from the last GET)
  let deletingStay = null;

  /* ---------- Fill the selects and checkboxes from the API data ---------- */
  StayoraData.propertyTypes.forEach(function (type) {
    f.type.appendChild(UI.el("option", { value: type, text: type }));
  });
  StayoraData.countries.forEach(function (c) {
    f.country.appendChild(UI.el("option", { value: c.name, text: c.name }));
    filter.appendChild(UI.el("option", { value: c.name, text: c.name }));
  });
  StayoraData.amenityList.forEach(function (amenity, index) {
    const id = "m-amenity-" + index;
    f.amenities.appendChild(UI.el("label", { className: "checkbox", for: id }, [
      UI.el("input", { type: "checkbox", id: id, value: amenity, name: "amenities" }), amenity
    ]));
  });

  /* Cities and currency follow the chosen country. */
  function fillCities(selectedCity) {
    const country = StayoraData.getCountry(f.country.value);
    f.city.innerHTML = "";
    (country ? country.cities : []).forEach(function (city) {
      f.city.appendChild(UI.el("option", { value: city, text: city }));
    });
    if (selectedCity) {
      // Keep a city that is not in the list (for example edited in Compass).
      if (!Array.from(f.city.options).some(function (o) { return o.value === selectedCity; })) {
        f.city.appendChild(UI.el("option", { value: selectedCity, text: selectedCity }));
      }
      f.city.value = selectedCity;
    }
    f.currency.textContent = country ? "(" + country.currency + ")" : "";
  }
  f.country.addEventListener("change", function () { fillCities(); });
  fillCities();

  /* ---------- The list: GET /api/stays?country=... ---------- */

  async function loadList() {
    count.textContent = "Loading stays…";
    list.setAttribute("aria-busy", "true");
    try {
      const params = filter.value ? { country: filter.value } : {};
      const answer = await StayoraAPI.listStays(params);   // newest first
      loadedStays = answer.results.map(StayoraData.normalizeStay);
      renderList();
    } catch (error) {
      loadedStays = [];
      list.innerHTML = "";
      count.textContent = "The stays could not be loaded: " + error.message;
      empty.hidden = true;
    }
    list.removeAttribute("aria-busy");
  }

  function renderList() {
    list.innerHTML = "";
    count.textContent = loadedStays.length + (loadedStays.length === 1 ? " stay" : " stays") +
      (filter.value ? " in " + filter.value : "") + " (newest first)";
    empty.hidden = loadedStays.length > 0;
    document.getElementById("manage-empty-text").textContent = filter.value
      ? "There are no stays in " + filter.value + " yet. Choose another country or add one with the form."
      : "The database has no stays. Use the form to add one, or run \"npm run seed\" in the backend folder.";

    loadedStays.forEach(function (stay) {
      const item = UI.el("li", { className: "manage-item" + (stay.id === editingId ? " is-editing" : ""), "data-id": stay.id }, [
        UI.el("div", { className: "manage-item__media" }, [UI.image(stay.image, 240, 180, stay.imageAlt)]),
        UI.el("div", { className: "manage-item__body" }, [
          UI.el("p", { className: "manage-item__meta" }, [
            UI.el("span", { className: "badge", text: stay.type }),
            stay.featured ? UI.el("span", { className: "badge badge--confirmed", text: "Featured" }) : null,
            UI.el("span", { className: "muted", text: stay.code || "" })
          ]),
          UI.el("h3", { className: "manage-item__title" }, [
            UI.el("a", { href: "details.html?id=" + encodeURIComponent(stay.id), text: stay.name })
          ]),
          UI.el("p", { className: "muted", text: stay.city + ", " + stay.country + (stay.area ? " · " + stay.area : "") }),
          UI.el("p", { className: "manage-item__price" }, [
            UI.el("strong", { text: Money.format(stay.priceFrom, stay.currency) }),
            UI.el("span", { className: "muted", text: " / night · up to " + stay.maxGuests + " guests · " + stay.rooms.length + (stay.rooms.length === 1 ? " room type" : " room types") })
          ]),
          UI.el("p", { className: "manage-item__id muted" }, ["_id: ", UI.el("code", { text: stay.id })])
        ]),
        UI.el("div", { className: "manage-item__actions" }, [
          UI.el("button", { type: "button", className: "btn btn--dark btn--sm", "data-edit-id": stay.id, text: "Edit", "aria-label": "Edit " + stay.name }),
          UI.el("button", { type: "button", className: "btn btn--danger btn--sm", "data-delete-id": stay.id, text: "Delete", "aria-label": "Delete " + stay.name })
        ])
      ]);
      list.appendChild(item);
    });
  }

  filter.addEventListener("change", loadList);

  /* Event delegation: one listener for every Edit and Delete button. */
  list.addEventListener("click", function (event) {
    const editBtn = event.target.closest("[data-edit-id]");
    if (editBtn) {
      const stay = loadedStays.find(function (s) { return s.id === editBtn.dataset.editId; });
      if (stay) startEditing(stay);
      return;
    }
    const deleteBtn = event.target.closest("[data-delete-id]");
    if (deleteBtn) {
      const stay = loadedStays.find(function (s) { return s.id === deleteBtn.dataset.deleteId; });
      if (stay) askDelete(stay);
    }
  });

  /* ---------- Edit: fill the form with one stay ---------- */

  function startEditing(stay) {
    editingId = stay.id;
    clearFormErrors();
    f.name.value = stay.name;
    f.type.value = stay.type;
    f.featured.checked = Boolean(stay.featured);
    f.country.value = stay.country;
    fillCities(stay.city);
    f.area.value = stay.area || "";
    f.price.value = stay.priceFrom;
    f.guests.value = stay.maxGuests;
    f.short.value = stay.shortDescription || "";
    f.description.value = stay.description || "";
    f.image.value = stay.image || "";
    f.imageAlt.value = stay.imageAlt || "";
    f.amenities.querySelectorAll("input").forEach(function (box) {
      box.checked = stay.amenities.indexOf(box.value) !== -1;
    });
    f.checkIn.value = stay.checkInTime || "15:00";
    f.checkOut.value = stay.checkOutTime || "12:00";
    f.lat.value = stay.coordinates && typeof stay.coordinates.lat === "number" ? stay.coordinates.lat : "";
    f.lng.value = stay.coordinates && typeof stay.coordinates.lng === "number" ? stay.coordinates.lng : "";

    formTitle.textContent = "Edit " + stay.name;
    formIntro.textContent = "Change the fields and press Save Changes. Rooms, gallery and reviews are kept.";
    saveBtn.textContent = "Save Changes";
    cancelEditBtn.hidden = false;
    renderList();
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    f.name.focus({ preventScroll: true });
  }

  function stopEditing() {
    editingId = null;
    form.reset();
    clearFormErrors();
    fillCities();
    formTitle.textContent = "Add a new stay";
    formIntro.textContent = "Fields marked * are required.";
    saveBtn.textContent = "Add Stay";
    cancelEditBtn.hidden = true;
    renderList();
  }

  cancelEditBtn.addEventListener("click", stopEditing);

  /* ---------- Validation (the server checks again) ---------- */

  function clearFormErrors() {
    UI.clearErrors(form);
    formError.hidden = true;
    formError.textContent = "";
  }

  function validate() {
    let ok = true;
    function need(input, condition, message) {
      if (!condition) { UI.setFieldError(input, message); ok = false; }
    }
    need(f.name, f.name.value.trim().length >= 3, "Enter a name of at least 3 characters.");
    need(f.type, f.type.value, "Choose a type.");
    need(f.country, f.country.value, "Choose a country.");
    need(f.city, f.city.value, "Choose a city.");
    need(f.price, Number(f.price.value) > 0, "Enter a price greater than 0.");
    need(f.guests, Number.isInteger(Number(f.guests.value)) && Number(f.guests.value) >= 1 && Number(f.guests.value) <= 20, "Enter 1 to 20 guests.");
    need(f.short, f.short.value.trim().length > 0, "Enter a short description.");
    need(f.description, f.description.value.trim().length >= 20, "Write at least 20 characters.");
    need(f.image, f.image.value.trim().length > 0, "Enter a photo URL or Unsplash photo id.");
    const hasLat = f.lat.value !== "";
    const hasLng = f.lng.value !== "";
    if (hasLat !== hasLng) {
      UI.setFieldError(hasLat ? f.lng : f.lat, "Enter both latitude and longitude, or neither.");
      ok = false;
    }
    return ok;
  }

  /* Read the form into the JSON body of the request. */
  function formData() {
    const data = {
      name: f.name.value.trim(),
      type: f.type.value,
      featured: f.featured.checked,
      country: f.country.value,
      city: f.city.value,
      area: f.area.value.trim(),
      priceFrom: Number(f.price.value),
      maxGuests: Number(f.guests.value),
      shortDescription: f.short.value.trim(),
      description: f.description.value.trim(),
      image: f.image.value.trim(),
      imageAlt: f.imageAlt.value.trim() || f.name.value.trim(),
      amenities: Array.from(f.amenities.querySelectorAll("input:checked")).map(function (box) { return box.value; }),
      checkInTime: f.checkIn.value || "15:00",
      checkOutTime: f.checkOut.value || "12:00"
    };
    if (f.lat.value !== "" && f.lng.value !== "") {
      data.coordinates = { lat: Number(f.lat.value), lng: Number(f.lng.value) };
    }
    // When the country changes, the server sets its currency and time zone.
    const country = StayoraData.getCountry(data.country);
    if (country) { data.currency = country.currency; data.timeZone = country.timeZone; }
    if (!editingId) {
      data.address = "Approx. location: " + (data.area ? data.area + ", " : "") + data.city;
      data.cancellationPolicy = "Free cancellation up to 24 hours before check-in (" + data.checkInTime + " local time).";
    }
    return data;
  }

  /* ---------- Save: POST (add) or PUT (edit) ---------- */

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearFormErrors();
    if (!validate()) {
      const firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    const wasEditing = Boolean(editingId);
    const label = saveBtn.textContent;
    saveBtn.disabled = true;
    saveBtn.textContent = wasEditing ? "Saving…" : "Adding…";
    try {
      // Same fetch for both jobs. Only the URL and the method change when we edit.
      const answer = wasEditing
        ? await StayoraAPI.updateStay(editingId, formData())
        : await StayoraAPI.createStay(formData());
      StayoraData.upsertProperty(answer.result);
      UI.toast(wasEditing ? answer.result.name + " was updated." : answer.result.name + " was added.");
      stopEditing();
      await loadList();
      const item = list.querySelector("[data-id='" + answer.result._id + "']");
      if (item) item.classList.add("is-new");
    } catch (error) {
      formError.textContent = error.message;
      formError.hidden = false;
      // Show the server's message next to the matching field when it names one.
      const fieldMap = { name: f.name, type: f.type, country: f.country, city: f.city, priceFrom: f.price,
        maxGuests: f.guests, shortDescription: f.short, description: f.description, image: f.image };
      Object.keys(error.details || {}).forEach(function (key) {
        if (fieldMap[key]) UI.setFieldError(fieldMap[key], error.details[key]);
      });
      if (error.status === 404) {
        // The stay was deleted meanwhile (for example in Compass).
        stopEditing();
        loadList();
      }
    } finally {
      saveBtn.disabled = false;
      if (saveBtn.textContent === "Saving…" || saveBtn.textContent === "Adding…") saveBtn.textContent = label;
    }
  });

  /* ---------- Delete: confirm, then DELETE /api/stays/:id ---------- */

  function askDelete(stay) {
    deletingStay = stay;
    document.getElementById("delete-text").textContent = "“" + stay.name + "” in " + stay.city + ", " + stay.country + " will be deleted.";
    dialog.showModal();
  }

  dialog.querySelectorAll("[data-close-dialog]").forEach(function (button) {
    button.addEventListener("click", function () { dialog.close(); });
  });
  dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });

  document.getElementById("confirm-delete").addEventListener("click", async function () {
    if (!deletingStay) return;
    const stay = deletingStay;
    const button = this;
    button.disabled = true;
    try {
      await StayoraAPI.deleteStay(stay.id);
      StayoraData.removeProperty(stay.id);
      UI.toast(stay.name + " was deleted.", "info");
      if (editingId === stay.id) stopEditing();
    } catch (error) {
      UI.toast(error.status === 404 ? "This stay was already deleted." : "Could not delete: " + error.message, "error");
    } finally {
      button.disabled = false;
      deletingStay = null;
      dialog.close();
      loadList();
    }
  });

  /* Opening manage.html?edit=<id> starts editing that stay. */
  loadList().then(function () {
    const editParam = UI.getParam("edit");
    const stay = editParam && loadedStays.find(function (s) { return s.id === editParam; });
    if (stay) startEditing(stay);
  });
}, function () {
  document.getElementById("manage-count").textContent = "Stays could not be loaded from the server.";
});
