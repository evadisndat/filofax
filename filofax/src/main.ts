//npm run dev - skipun

import data from "./data/prepopulation.json";
console.log(data);

document.querySelector<HTMLDivElement>("#app")!.innerHTML = "<h1>It works</h1>";
console.log("main.ts is running");