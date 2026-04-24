
// let resultsStore = {
//   fifo: null,
//   lru: null,
//   optimal: null
// };

// function simulate() {
//   const ref = document.getElementById("refString").value.split(",").map(Number);
//   const frames = parseInt(document.getElementById("frames").value);
//   const algo = document.getElementById("algo").value;

//   let result;

//   if (algo === "fifo") {
//     result = fifo(ref, frames);
//     resultsStore.fifo = result.faults;
//   } 
//   else if (algo === "lru") {
//     result = lru(ref, frames);
//     resultsStore.lru = result.faults;
//   } 
//   else {
//     result = optimal(ref, frames);
//     resultsStore.optimal = result.faults;
//   }

//   display(result, ref);
//   showStoredComparison();
// }

// // 📊 DISPLAY STEP-BY-STEP
// function display(data, ref) {
//   let html = "<table>";
//   html += "<tr><th>Step</th><th>Page</th><th>Frames</th><th>Status</th></tr>";

//   for (let i = 0; i < ref.length; i++) {
//     let frameDisplay = data.frames[i]
//       .map(f => (f !== undefined ? f : "-"))
//       .join(" ");

//     html += `
//       <tr>
//         <td>${i + 1}</td>
//         <td>${ref[i]}</td>
//         <td>[ ${frameDisplay} ]</td>
//         <td class="${data.status[i]}">${data.status[i]}</td>
//       </tr>
//     `;
//   }

//   html += "</table>";
//   html += `<h3>Total Page Faults: ${data.faults}</h3>`;

//   document.getElementById("result").innerHTML = html;
// }

// // FIFO
// function fifo(ref, frames) {
//   let memory = [];
//   let queue = [];
//   let faults = 0;
//   let status = [];
//   let frameStates = [];

//   ref.forEach(page => {
//     if (!memory.includes(page)) {
//       if (memory.length < frames) {
//         memory.push(page);
//         queue.push(page);
//       } else {
//         let removed = queue.shift();
//         let index = memory.indexOf(removed);
//         memory[index] = page;
//         queue.push(page);
//       }
//       faults++;
//       status.push("fault");
//     } else {
//       status.push("hit");
//     }
//     frameStates.push([...memory]);
//   });

//   return { frames: frameStates, faults, status };
// }

// // LRU
// function lru(ref, frames) {
//   let memory = [];
//   let faults = 0;
//   let status = [];
//   let frameStates = [];

//   ref.forEach((page, i) => {
//     if (!memory.includes(page)) {
//       if (memory.length < frames) {
//         memory.push(page);
//       } else {
//         let lruIndex = 0;
//         let leastUsed = Infinity;

//         memory.forEach((p, j) => {
//           let lastUse = ref.lastIndexOf(p, i - 1);
//           if (lastUse < leastUsed) {
//             leastUsed = lastUse;
//             lruIndex = j;
//           }
//         });

//         memory[lruIndex] = page;
//       }
//       faults++;
//       status.push("fault");
//     } else {
//       status.push("hit");
//     }
//     frameStates.push([...memory]);
//   });

//   return { frames: frameStates, faults, status };
// }

// // OPTIMAL
// function optimal(ref, frames) {
//   let memory = [];
//   let faults = 0;
//   let status = [];
//   let frameStates = [];

//   ref.forEach((page, i) => {
//     if (!memory.includes(page)) {
//       if (memory.length < frames) {
//         memory.push(page);
//       } else {
//         let index = -1, farthest = -1;

//         memory.forEach((p, j) => {
//           let nextUse = ref.slice(i + 1).indexOf(p);
//           if (nextUse === -1) {
//             index = j;
//           } else if (nextUse > farthest) {
//             farthest = nextUse;
//             index = j;
//           }
//         });

//         memory[index] = page;
//       }
//       faults++;
//       status.push("fault");
//     } else {
//       status.push("hit");
//     }
//     frameStates.push([...memory]);
//   });

//   return { frames: frameStates, faults, status };
// }

// // 📊 COMPARISON TABLE (STORED VALUES)
// function showStoredComparison() {
//   let html = "<h2>Algorithm Comparison</h2>";
//   html += "<table>";
//   html += "<tr><th>Algorithm</th><th>Page Faults</th><th>Status</th></tr>";

//   const values = [
//     resultsStore.fifo,
//     resultsStore.lru,
//     resultsStore.optimal
//   ].filter(v => v !== null);

//   let min = values.length ? Math.min(...values) : null;

//   function getStatus(value) {
//     if (value === null) return "Not Run";
//     if (value === min) return "✅ Best";
//     return "";
//   }

//   html += `
//     <tr>
//       <td>FIFO</td>
//       <td>${resultsStore.fifo ?? "-"}</td>
//       <td>${getStatus(resultsStore.fifo)}</td>
//     </tr>
//     <tr>
//       <td>LRU</td>
//       <td>${resultsStore.lru ?? "-"}</td>
//       <td>${getStatus(resultsStore.lru)}</td>
//     </tr>
//     <tr>
//       <td>Optimal</td>
//       <td>${resultsStore.optimal ?? "-"}</td>
//       <td>${getStatus(resultsStore.optimal)}</td>
//     </tr>
//   `;

//   html += "</table>";

//   document.getElementById("result").innerHTML += html;
// }

// // 🔄 RESET
// function resetResults() {
//   resultsStore = { fifo: null, lru: null, optimal: null };
//   document.getElementById("result").innerHTML = "";
// }


// let chartInstance = null;

// // INPUT
// function getRef() {
//   return document.getElementById("refString").value
//     .split(",")
//     .map(x => Number(x.trim()))
//     .filter(x => !isNaN(x));
// }

// function getFrames() {
//   return parseInt(document.getElementById("frames").value);
// }

// // RUN SELECTED
// function runSelected() {
//   const ref = getRef();
//   const frames = getFrames();
//   const algo = document.getElementById("algo").value;

//   let result;

//   if (algo === "fifo") result = fifo(ref, frames);
//   else if (algo === "lru") result = lru(ref, frames);
//   else result = optimal(ref, frames);

//   display(result, ref);
// }

// // COMPARE ALL + GRAPH
// function compareAll() {
//   const ref = getRef();
//   const frames = getFrames();

//   const fifoRes = fifo(ref, frames);
//   const lruRes = lru(ref, frames);
//   const optRes = optimal(ref, frames);

//   let min = Math.min(fifoRes.faults, lruRes.faults, optRes.faults);

//   let html = "<h2>Comparison</h2><table>";
//   html += "<tr><th>Algorithm</th><th>Faults</th><th>Best</th></tr>";

//   function best(val) {
//     return val === min ? "✅ Best" : "";
//   }

//   html += `
//     <tr><td>FIFO</td><td>${fifoRes.faults}</td><td>${best(fifoRes.faults)}</td></tr>
//     <tr><td>LRU</td><td>${lruRes.faults}</td><td>${best(lruRes.faults)}</td></tr>
//     <tr><td>Optimal</td><td>${optRes.faults}</td><td>${best(optRes.faults)}</td></tr>
//   `;

//   html += "</table>";

//   document.getElementById("result").innerHTML = html;

//   drawChart([fifoRes.faults, lruRes.faults, optRes.faults]);
// }

// // GRAPH
// function drawChart(data) {
//   const ctx = document.getElementById("chart");

//   if (chartInstance) chartInstance.destroy();

//   chartInstance = new Chart(ctx, {
//     type: 'bar',
//     data: {
//       labels: ['FIFO', 'LRU', 'Optimal'],
//       datasets: [{
//         label: 'Page Faults',
//         data: data
//       }]
//     }
//   });
// }

// // DISPLAY TABLE
// function display(data, ref) {
//   let html = "<table>";
//   html += "<tr><th>Step</th><th>Page</th><th>Frames</th><th>Status</th></tr>";

//   for (let i = 0; i < ref.length; i++) {
//     let frameDisplay = data.frames[i]
//       .map(f => (f !== undefined ? f : "-"))
//       .join(" ");

//     html += `
//       <tr>
//         <td>${i+1}</td>
//         <td>${ref[i]}</td>
//         <td>[ ${frameDisplay} ]</td>
//         <td class="${data.status[i]}">${data.status[i]}</td>
//       </tr>
//     `;
//   }

//   html += "</table>";
//   html += `<h3>Total Page Faults: ${data.faults}</h3>`;

//   document.getElementById("result").innerHTML = html;
// }

// // FIFO
// function fifo(ref, frames) {
//   let memory=[], queue=[], faults=0;
//   let status=[], states=[];

//   ref.forEach(page=>{
//     if(!memory.includes(page)){
//       if(memory.length<frames){
//         memory.push(page); queue.push(page);
//       } else {
//         let removed=queue.shift();
//         memory[memory.indexOf(removed)]=page;
//         queue.push(page);
//       }
//       faults++; status.push("fault");
//     } else status.push("hit");

//     states.push([...memory]);
//   });

//   return {frames:states,faults,status};
// }

// // LRU
// function lru(ref, frames){
//   let memory=[],faults=0,status=[],states=[];

//   ref.forEach((page,i)=>{
//     if(!memory.includes(page)){
//       if(memory.length<frames) memory.push(page);
//       else{
//         let idx=0,least=Infinity;
//         memory.forEach((p,j)=>{
//           let last=ref.lastIndexOf(p,i-1);
//           if(last<least){least=last;idx=j;}
//         });
//         memory[idx]=page;
//       }
//       faults++; status.push("fault");
//     } else status.push("hit");

//     states.push([...memory]);
//   });

//   return {frames:states,faults,status};
// }

// // OPTIMAL
// function optimal(ref, frames){
//   let memory=[],faults=0,status=[],states=[];

//   ref.forEach((page,i)=>{
//     if(!memory.includes(page)){
//       if(memory.length<frames) memory.push(page);
//       else{
//         let idx=-1,far=-1;
//         memory.forEach((p,j)=>{
//           let next=ref.slice(i+1).indexOf(p);
//           if(next===-1) idx=j;
//           else if(next>far){far=next;idx=j;}
//         });
//         memory[idx]=page;
//       }
//       faults++; status.push("fault");
//     } else status.push("hit");

//     states.push([...memory]);
//   });

//   return {frames:states,faults,status};
// }

// ================= INPUT =================
function getInput() {
  let ref = document.getElementById("ref").value
    .split(",")
    .map(x => parseInt(x.trim()))
    .filter(x => !isNaN(x));

  let frames = parseInt(document.getElementById("frames").value);

  return { ref, frames };
}

// ================= FIFO =================
function fifo(ref, f) {
  let mem = [], queue = [], faults = 0;
  let states = [], status = [];

  ref.forEach(p => {
    if (!mem.includes(p)) {
      if (mem.length < f) {
        mem.push(p);
        queue.push(p);
      } else {
        let removed = queue.shift();
        mem[mem.indexOf(removed)] = p;
        queue.push(p);
      }
      faults++;
      status.push("fault");
    } else {
      status.push("hit");
    }
    states.push([...mem]);
  });

  return { states, faults, status };
}

// ================= LRU =================
function lru(ref, f) {
  let mem = [], faults = 0;
  let states = [], status = [];

  ref.forEach((p, i) => {
    if (!mem.includes(p)) {
      if (mem.length < f) {
        mem.push(p);
      } else {
        let idx = 0, least = Infinity;
        mem.forEach((x, j) => {
          let last = ref.lastIndexOf(x, i - 1);
          if (last < least) {
            least = last;
            idx = j;
          }
        });
        mem[idx] = p;
      }
      faults++;
      status.push("fault");
    } else {
      status.push("hit");
    }
    states.push([...mem]);
  });

  return { states, faults, status };
}

// ================= OPTIMAL =================
function optimal(ref, f) {
  let mem = [], faults = 0;
  let states = [], status = [];

  ref.forEach((p, i) => {
    if (!mem.includes(p)) {
      if (mem.length < f) {
        mem.push(p);
      } else {
        let idx = -1, farthest = -1;

        mem.forEach((x, j) => {
          let next = ref.slice(i + 1).indexOf(x);

          if (next === -1) {
            idx = j;
          } else if (next > farthest) {
            farthest = next;
            idx = j;
          }
        });

        mem[idx] = p;
      }
      faults++;
      status.push("fault");
    } else {
      status.push("hit");
    }
    states.push([...mem]);
  });

  return { states, faults, status };
}

// ================= RUN =================
function run() {
  let { ref, frames } = getInput();
  let algo = document.getElementById("algo").value;

  let res;
  if (algo === "fifo") res = fifo(ref, frames);
  else if (algo === "lru") res = lru(ref, frames);
  else res = optimal(ref, frames);

  display(res, ref);
}

// ================= TABLE =================
function display(res, ref) {
  let html = "<table>";
  html += "<tr><th>Step</th><th>Page</th><th>Frames</th><th>Status</th></tr>";

  for (let i = 0; i < ref.length; i++) {
    html += `
      <tr>
        <td>${i + 1}</td>
        <td>${ref[i]}</td>
        <td>${res.states[i].join(" ")}</td>
        <td class="${res.status[i]}">${res.status[i]}</td>
      </tr>
    `;
  }

  html += "</table>";
  html += `<h3>Faults: ${res.faults}</h3>`;

  document.getElementById("table").innerHTML = html;
}

// ================= COMPARE =================
function compare() {
  let { ref, frames } = getInput();

  let f = fifo(ref, frames);
  let l = lru(ref, frames);
  let o = optimal(ref, frames);

  let min = Math.min(f.faults, l.faults, o.faults);

  function best(val) {
    return val === min ? "✅ Best" : "";
  }

  let html = `
    <h3>Results</h3>
    FIFO: ${f.faults} ${best(f.faults)}<br>
    LRU: ${l.faults} ${best(l.faults)}<br>
    Optimal: ${o.faults} ${best(o.faults)}
  `;

  document.getElementById("summary").innerHTML = html;

  drawGraph([f.faults, l.faults, o.faults]);
}

// ================= GRAPH FIXED =================
function drawGraph(data) {
  let c = document.getElementById("graph");
  let ctx = c.getContext("2d");

  // FIX: set proper canvas size
  c.width = 400;
  c.height = 300;

  ctx.clearRect(0, 0, c.width, c.height);

  let labels = ["FIFO", "LRU", "OPT"];
  let max = Math.max(...data);

  let barWidth = 60;
  let gap = 40;
  let startX = 50;

  data.forEach((val, i) => {
    let height = (val / max) * 200;

    let x = startX + i * (barWidth + gap);
    let y = 250 - height;

    // Bar
    ctx.fillStyle = "#3b82f6";
    ctx.fillRect(x, y, barWidth, height);

    // Value
    ctx.fillStyle = "white";
    ctx.fillText(val, x + 20, y - 5);

    // Label
    ctx.fillText(labels[i], x + 10, 270);
  });
}