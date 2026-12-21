// TGB, Figure 4. Accuracy percentages and tool counts recovered from the
// vector paths of tgb_updates_rounds.pdf using the axes in plot_updates_rounds.py.
// Every value is one update, in order. No interpolation or smoothing.
(() => {
  const means = [
    [0.104167, 0.104167, 0.104167, 2.916667, 2.916667, 2.916667, 2.916667, 6.979167, 13.125, 13.229167, 16.875, 17.083333, 13.645833, 13.541667, 17.708333, 20.833333, 20.0, 20.208333, 16.5625, 20.3125, 23.75, 26.979167, 27.083333, 27.1875, 26.875, 26.666667, 27.1875, 26.979167, 25.520833, 26.458333],
    [0.729167, 0.729167, 3.958333, 3.958333, 3.958333, 8.333333, 10.833333, 10.625, 18.333333, 18.958333, 18.4375, 18.333333, 18.854167, 18.75, 18.75, 19.0625, 18.854167, 18.958333, 18.854167, 22.8125, 22.8125, 22.8125, 23.125, 23.125, 23.125, 23.125, 26.145833, 26.041667, 26.145833, 25.520833],
    [0.416667, 0.208333, 2.1875, 0.416667, 0.520833, 5.9375, 4.166667, 6.458333, 10.625, 11.770833, 10.9375, 7.708333, 10.9375, 10.729167, 11.145833, 9.375, 13.75, 14.166667, 13.854167, 11.875, 12.5, 11.979167, 13.645833, 12.8125, 12.291667, 14.895833, 15.0, 12.291667, 16.770833, 16.666667],
  ];
  const tasks = [
    { name: "FX settlement", model: 0, seed: 0, full: 22.5,
      count: [0, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3],
      acc: [0.0, 0.0, 0.0, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5, 67.5] },
    { name: "FX settlement", model: 1, seed: 1, full: 70.0,
      count: [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3],
      acc: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.5] },
    { name: "Sensor mean", model: 1, seed: 0, full: 90.0,
      count: [0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
      acc: [0.0, 0.0, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5, 92.5] },
    { name: "Table filter", model: 0, seed: 1, full: 50.0,
      count: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2],
      acc: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 85.0, 85.0, 85.0, 85.0, 85.0, 85.0, 82.5, 85.0, 85.0] },
  ];
  const models = ['Qwen2.5-7B','Qwen2.5-14B','Qwen3-8B'];
  const colors = ['#235de1','#008274','#c05818'];
  const slides = document.querySelectorAll('.timeline input');
  const playButtons = document.querySelectorAll('.playback');
  const total = means[0].length;
  const percent = n => n.toFixed(1) + '%';
  let round = total;
  let timer;

  $('#models').innerHTML = models.map((model, i) =>
    `<span style="--series:${colors[i]}">${model} <b></b></span>`).join('');
  $('.task-plots').innerHTML = tasks.map(task => {
    task.required = Math.max(...task.count);
    task.first = task.count.indexOf(task.required) + 1;
    return `<figure>
      <figcaption><div class="run-head">${task.name}<b></b></div>
        <small>${models[task.model]} · Seed ${task.seed}</small></figcaption>
      <div class="run-plot"></div>
      <small class="kept"></small>
      <small>All ${task.required} tools first kept in round ${task.first}</small>
    </figure>`;
  }).join('');

  // Keep axes and marks at their native CSS size even on narrow displays.
  function makePlot(root, series, task, id) {
    const isMean = !task;
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('class', 'evo-svg');
    svg.setAttribute('role','img');
    root.append(svg);
    const left = isMean ? 38 : 37;
    const ticks = isMean ? [0,10,20,30] : [0,50,100];
    let width, height, step;
    const x = i => left + step*i;
    const y = value => height - 25 - (height - 39) * value / ticks.at(-1);
    function layout() {
      width = svg.clientWidth;
      height = svg.clientHeight;
      step = (width-left-(isMean ? 11 : 21))/(total-1);
      const grid = ticks.map(tick =>
        `<path d="M${left} ${y(tick)}H${x(total-1)}" stroke="#dce5f2"/>
         <text x="${left-7}" y="${y(tick)+4}" text-anchor="end">${tick}%</text>`).join('');
      const labels = (width > 350 ? [1,5,10,15,20,25,30] : [1,10,20,30])
        .map(n => `<text x="${x(n-1)}" y="${height-4}" text-anchor="middle">${n}</text>`).join('');
      const reference = isMean ? '' :
        `<path stroke="#7485a1" stroke-width="1.7" stroke-dasharray="5 4" d="M${left} ${y(task.full)}H${x(total-1)}"/>`;
      const toolAxis = isMean ? '' : Array.from({length: task.required + 1}, (_,k) =>
        `<text x="${x(total-1)+9}" y="${y(48*k/task.required)+4}" fill="#087564">${k}</text>`).join('');
      const bars = isMean ? '' : task.count.map((k,i) => {
        const top = y(48 * k / task.required);
        return `<rect x="${x(i)-step*.4}" y="${top}" width="${step*.8}" height="${y(0)-top}" fill="#92d8cc"/>`;
      }).join('');
      const lines = series.map((line,i) =>
        `<polyline fill="none" stroke="${colors[i]}" stroke-width="${isMean ? 2.8 : 2.3}" stroke-linejoin="round" stroke-linecap="round"
           points="${line.map((v,j) => x(j)+','+y(v)).join(' ')}"/>`).join('');
      const markers = series.map((_,i) =>
        `<circle fill="${colors[i]}" stroke="white" stroke-width="1.6" r="${isMean ? 4.8 : 4}"/>`).join('');
      svg.innerHTML = `<defs><clipPath id="clip-${id}"><rect height="${height}"/></clipPath>
          <clipPath id="bars-clip-${id}"><rect height="${height}"/></clipPath>
          <g id="data-${id}">${lines}</g><g id="bars-${id}">${bars}</g></defs>
        ${grid}${labels}${toolAxis}
        <use href="#bars-${id}" opacity=".15"/>
        <use href="#bars-${id}" clip-path="url(#bars-clip-${id})"/>
        <use href="#data-${id}" opacity=".15"/>
        <use href="#data-${id}" clip-path="url(#clip-${id})"/>${reference}
        <line y1="10" y2="${y(0)}" stroke="#869abd" stroke-dasharray="3 4"/>${markers}`;
      selectRound();
    }
    function selectRound() {
      const j = round - 1;
      const px = x(j);
      svg.querySelector('clipPath rect').setAttribute('width', px + (round===total ? 4 : 0));
      svg.querySelector('#bars-clip-'+id+' rect').setAttribute('width', px + step*.5);
      const cursor = svg.querySelector('line');
      cursor.setAttribute('x1',px);
      cursor.setAttribute('x2',px);
      svg.querySelectorAll('circle').forEach((dot,i) => {
        dot.setAttribute('cx',px);
        dot.setAttribute('cy',y(series[i][j]));
      });
      const description = isMean
        ? models.map((m,i) => m+' '+percent(means[i][j])).join(', ')
        : `${task.name}, ${models[task.model]}, LOTS ${percent(task.acc[j])}, all tools ${task.full}%, ${task.count[j]} of ${task.required} required tools retained`;
      svg.setAttribute('aria-label', 'Accuracy at round '+round+'. '+description);
    }
    function point(event) {
      const offset = event.clientX - svg.getBoundingClientRect().left;
      pause();
      seek(Math.max(1,Math.min(total,1 + Math.round((offset-left)/step))));
    }
    svg.onpointerdown = event => {
      svg.setPointerCapture(event.pointerId);
      point(event);
    };
    svg.onpointermove = event => {
      if (svg.hasPointerCapture(event.pointerId)) point(event);
    };
    layout();
    new ResizeObserver(layout).observe(svg);
    return selectRound;
  }

  const charts = [makePlot($('#mean-plot'),means,null,'mean')];
  document.querySelectorAll('.run-plot').forEach((root,i) => {
    charts.push(makePlot(root,[tasks[i].acc],tasks[i],i));
  });
  function seek(n) {
    round = n;
    charts.forEach(draw => draw());
    document.querySelectorAll('#models b').forEach((label,i) => {
      label.textContent = percent(means[i][n-1]);
    });
    document.querySelectorAll('.task-plots figure').forEach((panel,i) => {
      const task = tasks[i];
      panel.querySelector('b').textContent = percent(task.acc[n-1]);
      panel.querySelector('.kept').textContent = `Round ${n} · ${task.count[n-1]} of ${task.required} required tools`;
    });
    slides.forEach(input => {
      input.value = n;
      input.setAttribute('aria-valuetext', 'Round '+n+' of '+total);
      input.closest('.timeline').querySelector('output').value = n;
    });
    playButtons.forEach(button => {
      button.classList.toggle('playing',!!timer);
      button.textContent = timer ? 'Pause' : n === total ? 'Replay' : 'Play';
    });
  }
  function pause() {
    clearInterval(timer);
    timer = null;
  }
  slides.forEach(input => input.oninput = () => {
    pause();
    seek(Number(input.value));
  });
  playButtons.forEach(button => button.onclick = () => {
    if (timer) {
      pause();
      seek(round);
    } else {
      timer = setInterval(() => {
        if (round + 1 === total) pause();
        seek(round + 1);
      },400);
      seek(round === total ? 1 : round);
    }
  });
  seek(total);
})();
