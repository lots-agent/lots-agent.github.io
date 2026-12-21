const $ = selector => document.querySelector(selector);
const menu = $('#menu');
const nav = $('#nav');
function toggleNav(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleNav(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleNav(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleNav(false);
    menu.focus();
  }
});
const links = [...nav.querySelectorAll('a')];
function updateNav() {
  const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const active = end ? links.at(-1) : links.filter(a => $(a.hash).getBoundingClientRect().top < 130).pop();
  links.forEach(a => {
    if (a === active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNav, {passive:true});
window.addEventListener('load', updateNav);

function bindChoices(selector, show) {
  const buttons = document.querySelectorAll(selector + ' button');
  buttons.forEach((button, i) => {
    button.onclick = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      show(i);
    };
  });
  show(0);
}
bindChoices('.steps', index => {
  document.querySelectorAll('.trace > div').forEach((panel,i) => panel.hidden = i !== index);
});
// Appendix worked example. The displayed likelihoods and scores are rounded independently.
const interventions = [
  [-2.6867,2.555], [-2.7974,2.666], [-2.6290,2.497], [-1.2136,1.082],
  [-0.8356,0.704], [-0.3350,0.203], [-1.2569,1.125]
];
function updateScore() {
  const [removed, score] = interventions[$('#tool').selectedIndex];
  $('#removed').textContent = removed.toFixed(4).replace('-', '−');
  $('#delta').textContent = '+' + score.toFixed(3);
}
$('#tool').onchange = updateScore;
updateScore();

// Main benchmark tables, accuracy in percent. Columns are model, Keep all, LOTS.
const benchmarks = [
  {
    summary: 'On TGB, LOTS improves accuracy for all eight models. Qwen3-8B rises from 56.5% to 81.5% with an average of 2.8 tools out of 15.',
    protocol: 'TGB · 10 task families, each with 80 fitting and 320 evaluation requests. LOTS selects a separate tool set for each family.',
    digits: 1,
    rows: [
      ['Qwen2.5-7B',69.6,82.9],['Qwen2.5-14B',88.0,91.8],['Llama3.1-8B',77.7,84.8],
      ['Mistral-7B',46.4,65.8],['Qwen3.5-9B',50.9,65.2],['Qwen3-8B',56.5,81.5],
      ['Phi4-14B',79.7,92.1],['Gemma4-12B',86.7,91.4]
    ]
  },
  {
    summary: 'On BFCL, LOTS keeps every function callable and reserves full documentation for the highest-ranked tools. Qwen3-4B gains 10.41 percentage points.',
    protocol: 'BFCL v4 multi-turn · Mean accuracy over three seeds on 160 evaluation records across four API classes.',
    digits: 2,
    rows: [
      ['Qwen3-4B',17.71,28.12],['Qwen3.5-4B',14.37,15.62],['Qwen3.5-9B',23.12,29.38],
      ['Gemma4-12B',24.79,28.75],['Phi-4-mini-3.8B',3.33,5.00]
    ]
  },
  {
    summary: 'On GTA-Atomic, six of seven models improve with LOTS. Qwen3-8B rises from 10.71% to 22.32%, while Qwen2.5-14B drops from 8.04% to 7.14%.',
    protocol: 'GTA-Atomic · Accuracy pooled over 112 evaluation requests across three task types, with one ReAct serving session per model.',
    digits: 2,
    rows: [
      ['Qwen2.5-3B',7.14,13.39],['Qwen2.5-7B',7.14,14.29],['Qwen3-8B',10.71,22.32],
      ['Qwen2.5-14B',8.04,7.14],['Qwen3.5-9B',40.18,45.54],['Phi-4-14B',11.61,16.07],['Gemma4-12B',24.11,29.46]
    ]
  }
];
bindChoices('.tabs', index => {
  const {summary, protocol, digits, rows} = benchmarks[index];
  $('#summary').textContent = summary;
  $('#protocol').textContent = protocol;
  $('#chart').innerHTML = rows.map(([name,...scores]) => {
    const bars = scores.map((score,i) => {
      const value = score.toFixed(digits) + '%';
      return `<div class="value" style="width:${value}" role="img" aria-label="${i ? 'LOTS' : 'Keep all'} ${value}"><span>${value}</span></div>`;
    }).join('');
    return `<div class="row"><span>${name}</span><div class="pair">${bars}</div></div>`;
  }).join('');
});

let reset;
$('#copyBib').onclick = async () => {
  const label = $('#copyBib span');
  try {
    await navigator.clipboard.writeText($('#bibtex').textContent);
    label.textContent = 'Copied';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren($('#bibtex'));
    label.textContent = 'Selected · copy manually';
    if (document.execCommand('copy')) {
      label.textContent = 'Copied';
      selection.removeAllRanges();
    }
  }
  clearTimeout(reset);
  reset = setTimeout(() => label.textContent = 'Copy BibTeX', 2600);
};
