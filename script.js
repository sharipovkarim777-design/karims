// Каталог ориентировочных розничных цен в России на 14.12.2026.
// Это учебный снимок цен: GitHub Pages не обновляет их автоматически.
const catalog = {
  cpu: [
    // Бюджетная/предыдущая платформа. Цены для старых деталей — ориентиры, часто это вторичный рынок.
    {name:"Intel Xeon E5-2650 v2",price:2600,score:35,platform:"LGA2011_DDR3",watts:95,condition:"Б/у"},
    {name:"Intel Core i3-9100F",price:4500,score:43,platform:"LGA1151_DDR4",watts:65},
    {name:"AMD Ryzen 5 2600",price:5200,score:52,platform:"AM4",watts:65,condition:"Б/у / остатки"},
    {name:"AMD Ryzen 5 3600",price:8106,score:66,platform:"AM4",watts:65},
    {name:"AMD Ryzen 5 3600X",price:9500,score:70,platform:"AM4",watts:95,condition:"Ориентир"},
    {name:"Intel Core i3-10100F",price:11974,score:59,platform:"LGA1200",watts:65},
    {name:"AMD Ryzen 5 5500",price:9390,score:62,platform:"AM4",watts:65},
    {name:"AMD Ryzen 5 5600",price:9900,score:76,platform:"AM4",watts:65},
    {name:"AMD Ryzen 7 5700X",price:14710,score:88,platform:"AM4",watts:65},
    {name:"AMD Ryzen 5 7500F",price:12990,score:82,platform:"AM5",watts:65},
    {name:"AMD Ryzen 5 7600",price:16260,score:88,platform:"AM5",watts:65},
    {name:"AMD Ryzen 7 7700",price:17990,score:101,platform:"AM5",watts:65},
    {name:"AMD Ryzen 7 7800X3D",price:27990,score:132,platform:"AM5",watts:120},
    {name:"AMD Ryzen 7 9800X3D",price:43990,score:150,platform:"AM5",watts:120},
    {name:"Intel Core i3-12100F",price:8690,score:58,platform:"LGA1700",watts:58},
    {name:"Intel Core i5-12400F",price:10360,score:77,platform:"LGA1700",watts:65},
    {name:"Intel Core i5-13400F",price:13710,score:89,platform:"LGA1700",watts:65},
    {name:"Intel Core i5-14400F",price:13820,score:92,platform:"LGA1700",watts:65},
    {name:"Intel Core i5-14600KF",price:20990,score:112,platform:"LGA1700",watts:125},
    {name:"Intel Core i7-14700F",price:31990,score:130,platform:"LGA1700",watts:65},
    {name:"Intel Core Ultra 5 225F",price:12990,score:91,platform:"LGA1851",watts:65}
  ],
  gpu: [
    {name:"GeForce GTX 750 1 ГБ",price:3500,score:18,watts:55,condition:"Б/у"},
    {name:"Radeon RX 560 4 ГБ",price:5500,score:29,watts:80,condition:"Б/у / остатки"},
    {name:"Radeon RX 580 8 ГБ",price:8500,score:43,watts:185,condition:"Б/у / восстановленная"},
    {name:"GeForce GTX 1650 4 ГБ",price:12500,score:46,watts:75,condition:"Ориентир"},
    {name:"GeForce RTX 3050 6 ГБ",price:28560,score:42,watts:70},
    {name:"GeForce RTX 3050 8 ГБ",price:36730,score:49,watts:130},
    {name:"GeForce RTX 3060 12 ГБ",price:45140,score:63,watts:170},
    {name:"Radeon RX 7600 8 ГБ",price:47830,score:68,watts:165},
    {name:"GeForce RTX 5060 8 ГБ",price:65950,score:84,watts:145},
    {name:"GeForce RTX 5060 Ti 16 ГБ",price:101330,score:101,watts:180},
    {name:"Radeon RX 9060 XT 16 ГБ",price:92133,score:105,watts:190},
    {name:"GeForce RTX 5070 12 ГБ",price:127010,score:119,watts:250},
    {name:"Radeon RX 9070 XT 16 ГБ",price:133590,score:125,watts:300},
    {name:"GeForce RTX 5070 Ti 16 ГБ",price:187720,score:139,watts:300},
    {name:"GeForce RTX 5080 16 ГБ",price:239850,score:158,watts:360}
  ],
  ram: [
    {name:"8 ГБ DDR3 (1×8), 1600 МГц",price:1400,score:3,type:"DDR3"},
    {name:"16 ГБ DDR3 (2×8), 1600 МГц",price:2600,score:5,type:"DDR3"},
    {name:"8 ГБ DDR4 (1×8), 2666 МГц",price:2200,score:4,type:"DDR4"},
    {name:"16 ГБ DDR4 (2×8), 3200 МГц",price:11700,score:8,type:"DDR4"},
    {name:"32 ГБ DDR4 (2×16), 3200 МГц",price:22000,score:14,type:"DDR4"},
    {name:"64 ГБ DDR4 (2×32), 3200 МГц",price:35000,score:18,type:"DDR4"},
    {name:"16 ГБ DDR5 (2×8), 5600 МГц",price:15300,score:10,type:"DDR5"},
    {name:"32 ГБ DDR5 (2×16), 6000 МГц",price:27000,score:17,type:"DDR5"},
    {name:"64 ГБ DDR5 (2×32), 6000 МГц",price:49000,score:22,type:"DDR5"}
  ],
  board: [
    {name:"X79 / LGA2011, DDR3",price:4500,platform:"LGA2011_DDR3",ram:"DDR3"},
    {name:"H310, LGA1151 v2, DDR4",price:5200,platform:"LGA1151_DDR4",ram:"DDR4"},
    {name:"A320M, AM4, DDR4",price:5500,platform:"AM4",ram:"DDR4"},
    {name:"A520M, AM4, DDR4",price:6500,platform:"AM4",ram:"DDR4"},
    {name:"B550M, AM4, DDR4",price:9500,platform:"AM4",ram:"DDR4"},
    {name:"H410, LGA1200, DDR4",price:6500,platform:"LGA1200",ram:"DDR4"},
    {name:"B650M, AM5, DDR5",price:15900,platform:"AM5",ram:"DDR5"},
    {name:"B850M, AM5, DDR5",price:19900,platform:"AM5",ram:"DDR5"},
    {name:"H610M, LGA1700, DDR4",price:8500,platform:"LGA1700",ram:"DDR4"},
    {name:"B760M, LGA1700, DDR4",price:11900,platform:"LGA1700",ram:"DDR4"},
    {name:"B760M, LGA1700, DDR5",price:13900,platform:"LGA1700",ram:"DDR5"},
    {name:"Z790, LGA1700, DDR5",price:24900,platform:"LGA1700",ram:"DDR5"},
    {name:"B860M, LGA1851, DDR5",price:18900,platform:"LGA1851",ram:"DDR5"}
  ],
  psu: [
    {name:"400 Вт, базовый",price:2800,watts:400},
    {name:"450 Вт, 80+ Bronze",price:3500,watts:450},
    {name:"550 Вт, 80+ Bronze",price:4500,watts:550},
    {name:"650 Вт, 80+ Bronze",price:5600,watts:650},
    {name:"750 Вт, 80+ Bronze/Gold",price:7200,watts:750},
    {name:"850 Вт, 80+ Gold",price:9500,watts:850},
    {name:"1000 Вт, 80+ Gold",price:12900,watts:1000}
  ],
  ssd: [
    {name:"SSD SATA 256 ГБ",price:2600,score:1},
    {name:"SSD SATA 480/512 ГБ",price:4300,score:2},
    {name:"SSD NVMe 500 ГБ",price:7500,score:3},
    {name:"SSD NVMe 1 ТБ",price:12500,score:6},
    {name:"SSD NVMe 2 ТБ",price:23500,score:9}
  ],
  case: [
    {name:"Бюджетный корпус mATX",price:2500},
    {name:"Корпус mATX с базовой вентиляцией",price:4200},
    {name:"Корпус ATX с 2 вентиляторами",price:5900},
    {name:"Корпус с сетчатой передней панелью и 3 вентиляторами",price:7900},
    {name:"Просторный корпус с хорошим airflow",price:10500}
  ],
  cooler: [
    {name:"Базовый кулер для CPU до 95 Вт",price:900,maxWatts:95},
    {name:"Башенный кулер 120 мм (до 150 Вт)",price:2500,maxWatts:150},
    {name:"Усиленный башенный кулер (до 220 Вт)",price:4200,maxWatts:220},
    {name:"СЖО 240 мм (до 250 Вт)",price:8500,maxWatts:250}
  ]
};

const labels = {
  cpu:"Процессор",gpu:"Видеокарта",ram:"Оперативная память",board:"Материнская плата",
  psu:"Блок питания",ssd:"SSD",case:"Корпус",cooler:"Охлаждение процессора"
};
const keys = Object.keys(labels);
const budget = document.getElementById("budget");
const range = document.getElementById("budgetRange");
const result = document.getElementById("result");
const controls = document.getElementById("componentControls");
const buildBtn = document.getElementById("buildBtn");
const rub = n => `${Math.round(n).toLocaleString("ru-RU")} ₽`;

function syncBudget(value, fromRange=false) {
  let n = Number(value);
  if (!Number.isFinite(n)) return;
  n = Math.max(18000, Math.min(300000, Math.round(n/1000)*1000));
  budget.value = n;
  range.value = n;
}
budget.addEventListener("input", () => { if (budget.value !== "") range.value = Math.max(18000, Math.min(300000, Number(budget.value))); });
budget.addEventListener("change", () => syncBudget(budget.value));
range.addEventListener("input", () => syncBudget(range.value, true));

function renderControls() {
  controls.innerHTML = keys.map(key => `
    <div class="component-control">
      <label for="pick-${key}">${labels[key]}</label>
      <select id="pick-${key}" data-key="${key}">
        <option value="">Автоматически подобрать</option>
        ${catalog[key].map((item,i)=>`<option value="${i}">${item.name} — ${rub(item.price)}</option>`).join("")}
      </select>
      <div class="lock-row">
        <input type="checkbox" id="lock-${key}" data-lock="${key}">
        <label for="lock-${key}">Зафиксировать эту деталь</label>
        <span class="lock-status" id="status-${key}">АВТО</span>
      </div>
    </div>`).join("");

  controls.querySelectorAll("input[data-lock]").forEach(box => {
    box.addEventListener("change", () => {
      const key = box.dataset.lock;
      document.getElementById(`status-${key}`).textContent = box.checked ? "ЗАКРЕПЛЕНО" : "АВТО";
      document.getElementById(`status-${key}`).style.color = box.checked ? "#a5f05b" : "#929aaa";
    });
  });
}
renderControls();

function selectedLocks() {
  const locked = {};
  for (const key of keys) {
    const isLocked = document.getElementById(`lock-${key}`).checked;
    const value = document.getElementById(`pick-${key}`).value;
    if (isLocked && value === "") {
      throw new Error(`Для фиксации выбери конкретную деталь: ${labels[key].toLowerCase()}.`);
    }
    if (isLocked) locked[key] = catalog[key][Number(value)];
  }
  return locked;
}
function optionsFor(key, locked) {
  return locked[key] ? [locked[key]] : catalog[key];
}
function calcBuild(limit, locked) {
  let best = null;
  const cpus=optionsFor("cpu",locked), gpus=optionsFor("gpu",locked), rams=optionsFor("ram",locked),
        boards=optionsFor("board",locked), psus=optionsFor("psu",locked), ssds=optionsFor("ssd",locked),
        cases=optionsFor("case",locked), coolers=optionsFor("cooler",locked);

  for (const cpu of cpus) for (const gpu of gpus) {
    const boardChoices = boards.filter(b=>b.platform===cpu.platform);
    if (!boardChoices.length) continue;
    const neededPower = Math.ceil((cpu.watts + gpu.watts + 100) * 1.35);
    const psuChoices = psus.filter(p=>p.watts>=neededPower);
    if (!psuChoices.length) continue;
    const coolerChoices = coolers.filter(c=>c.maxWatts>=cpu.watts);
    if (!coolerChoices.length) continue;
    for (const board of boardChoices) for (const ram of rams) {
      if (board.ram !== ram.type) continue;
      for (const psu of psuChoices) for (const ssd of ssds)
      for (const pcCase of cases) for (const cooler of coolerChoices) {
        const parts = [
          ["cpu",cpu],["gpu",gpu],["ram",ram],["board",board],
          ["psu",psu],["ssd",ssd],["case",pcCase],["cooler",cooler]
        ];
        const cost = parts.reduce((sum,[,item])=>sum+item.price,0);
        if (cost > limit) continue;
        const performance = gpu.score*1.65 + cpu.score + ram.score + ssd.score;
        const budgetUse = cost/limit;
        // Сочетаем производительность и использование бюджета. Так алгоритм не выбирает слишком дешёвую сборку при большом бюджете.
        const objective = performance*0.72 + budgetUse*95;
        if (!best || objective > best.objective || (objective===best.objective && cost>best.cost)) {
          best={parts,cost,performance,objective};
        }
      }
    }
  }
  return best;
}
function showError(message) {
  result.classList.remove("hidden");
  result.innerHTML = `<h3>Не удалось подобрать сборку</h3><p class="result-note">${message}</p>`;
}
function buildPC() {
  const limit = Number(budget.value);
  if (!Number.isFinite(limit) || limit < 18000 || limit > 300000) {
    showError("Укажи бюджет от 18 000 до 300 000 ₽.");
    return;
  }
  let locked;
  try { locked = selectedLocks(); }
  catch(e) { showError(e.message); return; }

  const best = calcBuild(limit, locked);
  result.classList.remove("hidden");
  if (!best) {
    const lockedNames = Object.keys(locked).map(k=>labels[k]).join(", ");
    showError(`Не найден вариант в пределах бюджета с учётом совместимости${lockedNames ? ` и зафиксированных деталей (${lockedNames})` : ""}. Попробуй увеличить бюджет или снять фиксацию с одной из деталей.`);
    return;
  }

  const percent = Math.round(best.cost/limit*100);
  const leftover = limit-best.cost;
  result.innerHTML = `
    <div class="result-top">
      <div><div class="eyebrow">ОПТИМАЛЬНЫЙ ВАРИАНТ</div><h3>Твоя игровая сборка</h3></div>
      <div class="total">${rub(best.cost)}</div>
    </div>
    <div class="parts">${best.parts.map(([key,item])=>`
      <div class="part"><small>${labels[key]} ${locked[key] ? "· ЗАФИКСИРОВАНО" : ""}</small><strong>${item.name}</strong>${item.condition ? `<small class="condition">${item.condition}</small>` : ""}<b>${rub(item.price)}</b></div>
    `).join("")}</div>
    <div class="remaining">Использовано ${percent}% бюджета · Остаток ${rub(leftover)}</div>
    <p class="result-note">Условный балл производительности: ${best.performance.toFixed(1)}. Алгоритм проверил совместимость платформы, типа памяти, мощности БП и охлаждения. Он старается использовать бюджет максимально полно, но не превышает его. В бюджетном сегменте часть CPU, GPU и платформ может быть б/у или восстановленной — это отмечено рядом с деталью. Цены являются ориентировочными и могут измениться. 8 ГБ RAM и DDR3 подходят только для очень экономной/старой сборки; для современного игрового ПК лучше 16 ГБ DDR4 или DDR5. Перед покупкой проверь точную модель платы, BIOS, размеры, разъёмы и качество блока питания.</p>`;
  result.scrollIntoView({behavior:"smooth",block:"start"});
}
buildBtn.addEventListener("click", buildPC);
