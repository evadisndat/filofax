import "./style.css";
import prepop from "./data/prepopulation.json";

import { ContactType } from "./types/ContactType";
import type { IndividualInfo } from "./types/IndividualInfo";
import type { CompanyInfo } from "./types/CompanyInfo";
import type { Contact } from "./types/Contact";

const STORAGE_KEY = "filofax-contacts";

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const second = parts[1]?.[0] ?? "";
  return (first + second).toUpperCase();
}

// load or create from json

let contacts: Array<Contact<IndividualInfo | CompanyInfo>> = [];

const stored = localStorage.getItem(STORAGE_KEY);

if (stored) {
  contacts = JSON.parse(stored);
} else {
  
  for (let i = 0; i < prepop.contacts.length; i++) {
    const c: any = prepop.contacts[i];

    if (c.type === "individual") {
      const info: IndividualInfo = {
        phoneNumber: c.phoneNumber,
        title: c.title,
        email: c.email,
        address: c.address,
        website: c.website,
      };

      contacts.push({
        name: c.name,
        thumbnail: getInitials(c.name),
        type: ContactType.Individual,
        info,
      });
    } else {
      // it is a company
      const keyContacts: IndividualInfo[] = [];

      if (c.keyContacts) {
        for (let j = 0; j < c.keyContacts.length; j++) {
          const kc = c.keyContacts[j];

          keyContacts.push({
            phoneNumber: "",
            title: kc.name,
            email: kc.email,
            address: "",
            website: "",
          });
        }
      }

      const info: CompanyInfo = {
        phoneNumber: c.phoneNumber,
        industry: c.industry,
        email: c.email,
        address: c.address,
        website: c.website,
        keyContacts,
      };

      contacts.push({
        name: c.name,
        thumbnail: getInitials(c.name),
        type: ContactType.Company,
        info,
      });
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

// beinagrind

const app = document.querySelector<HTMLDivElement>("#app")!;
app.innerHTML =
  "<h1>ADDRESS BOOK</h1>" +
  "<p class='subtitleTop'>You can see all stored contacts in the list seen below. Each contact is either an individual or a company account.</p>" +
  "<div class='cards'></div>";

const cardsContainer = document.querySelector<HTMLDivElement>(".cards")!;

// render starts

for (let i = 0; i < contacts.length; i++) {
  const contact = contacts[i];

  const card = document.createElement("div");
  card.className = "card";

  const thumb = document.createElement("div");
  thumb.className = "thumb";
  thumb.textContent = contact.thumbnail;

  const nameEl = document.createElement("h3");
  nameEl.textContent = contact.name;

  const subtitleEl = document.createElement("p");
  subtitleEl.className = "subtitle";

  if (contact.type === ContactType.Individual) {
    subtitleEl.textContent = (contact.info as IndividualInfo).title;
  } else {
    subtitleEl.textContent = (contact.info as CompanyInfo).industry;
  }

  const details = document.createElement("div");
  details.className = "details";

  
  if (contact.type === ContactType.Individual) {
    const info = contact.info as IndividualInfo;

    const r1 = document.createElement("div");
    r1.className = "detailRow";
    r1.textContent = info.phoneNumber;

    const r2 = document.createElement("div");
    r2.className = "detailRow";
    r2.textContent = info.email;

    const r3 = document.createElement("div");
    r3.className = "detailRow";
    r3.textContent = info.address;

    const r4 = document.createElement("div");
    r4.className = "detailRow";
    r4.textContent = info.website;

    details.appendChild(r1);
    details.appendChild(r2);
    details.appendChild(r3);
    details.appendChild(r4);
  } else {
    const info = contact.info as CompanyInfo;

    const r1 = document.createElement("div");
    r1.className = "detailRow";
    r1.textContent = info.phoneNumber;

    const r2 = document.createElement("div");
    r2.className = "detailRow email";
    r2.textContent = info.email;

    const r3 = document.createElement("div");
    r3.className = "detailRow";
    r3.textContent = info.address;

    const r4 = document.createElement("div");
    r4.className = "detailRow website";
    r4.textContent = info.website;

    details.appendChild(r1);
    details.appendChild(r2);
    details.appendChild(r3);
    details.appendChild(r4);

    if (info.keyContacts.length > 0) {
      const title = document.createElement("div");
      title.className = "keyContactsTitle";
      title.textContent = "Key contacts";
      details.appendChild(title);

      for (let j = 0; j < info.keyContacts.length; j++) {
        const kc = info.keyContacts[j];

        const person = document.createElement("div");
        person.className = "keyContact";

        const personName = document.createElement("div");
        personName.className = "keyContactName";
        personName.textContent = kc.title;

        const personEmail = document.createElement("div");
        personEmail.className = "keyContactEmail";
        personEmail.textContent = `<${kc.email}>`;

        person.appendChild(personName);
        person.appendChild(personEmail);
        details.appendChild(person);
      }
    }
  }

  const actions = document.createElement("div");
  actions.className = "actions";

  const icons = ["receiver", "mail", "comment", "calendar"];
  for (let k = 0; k < icons.length; k++) {
    const btn = document.createElement("button");
    btn.className = "actionBtn";
    btn.type = "button";

    const icon = document.createElement("span");
    icon.setAttribute("uk-icon", icons[k]);

    btn.appendChild(icon);
    actions.appendChild(btn);
  }

  const toggle = document.createElement("button");
  toggle.className = "toggle";
  toggle.type = "button";

  const chevron = document.createElement("span");
  chevron.setAttribute("uk-icon", "chevron-down");
  toggle.appendChild(chevron);

  toggle.addEventListener("click", () => {
    card.classList.toggle("open");
  });

  card.appendChild(thumb);
  card.appendChild(nameEl);
  card.appendChild(subtitleEl);
  card.appendChild(details);
  card.appendChild(actions);
  card.appendChild(toggle);

  cardsContainer.appendChild(card);
}