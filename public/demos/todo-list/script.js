// Copie de https://github.com/maxence-beauvais/todo-list, affichée sur la page du projet.
// Seule différence : les clés du localStorage sont préfixées par « todo-list- »,
// pour ne pas se mélanger avec celles du portfolio, qui est sur le même domaine.
let tasks=JSON.parse(localStorage.getItem('todo-list-tasks')||'[]');
let filter='all';

function save(){localStorage.setItem('todo-list-tasks',JSON.stringify(tasks));}
function setFilter(f){filter=f;render();}

function addTask(){
 const t=document.getElementById('taskInput').value.trim();
 if(!t)return;
 tasks.push({
  text:t,
  date:document.getElementById('taskDate').value,
  category:document.getElementById('taskCategory').value,
  priority:document.getElementById('taskPriority').value,
  done:false
 });
 document.getElementById('taskInput').value='';
 save();render();
}

function toggleTask(i){tasks[i].done=!tasks[i].done;save();render();}
function delTask(i){tasks.splice(i,1);save();render();}

function editTask(i){
 const n=prompt('Modifier la tâche',tasks[i].text);
 if(n){tasks[i].text=n;save();render();}
}

function render(){
 const q=document.getElementById('search').value.toLowerCase();
 const ul=document.getElementById('taskList');
 ul.innerHTML='';
 const done=tasks.filter(t=>t.done).length;

 tasks.forEach((t,i)=>{
  if(q && !t.text.toLowerCase().includes(q)) return;
  if(filter==='todo' && t.done) return;
  if(filter==='done' && !t.done) return;

  const li=document.createElement('li');
  li.innerHTML=`
  <div>
   <strong class="${t.done?'done':''}"></strong><br>
   📅 ${t.date||'-'} | ${t.category} | ${t.priority}
  </div>
  <div>
   <button onclick="toggleTask(${i})">✓</button>
   <button onclick="editTask(${i})">✏️</button>
   <button onclick="delTask(${i})">🗑️</button>
  </div>`;
  li.querySelector('strong').textContent=t.text;
  ul.appendChild(li);
 });

 const total=tasks.length;
 const pct=total?Math.round(done/total*100):0;
 document.getElementById('stats').innerHTML=
 `Total: ${total} | Terminées: ${done} | Restantes: ${total-done} | ${pct}%`;
}

function toggleTheme(){
 document.body.classList.toggle('dark');
 localStorage.setItem('todo-list-theme',document.body.classList.contains('dark'));
}

if(localStorage.getItem('todo-list-theme')==='true') document.body.classList.add('dark');

function exportJSON(){
 const blob=new Blob([JSON.stringify(tasks,null,2)],{type:'application/json'});
 const a=document.createElement('a');
 a.href=URL.createObjectURL(blob);
 a.download='taches.json';
 a.click();
}

render();
