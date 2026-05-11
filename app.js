/* =========================================================
   MEMEMOTIVE — FULL APP JS
========================================================= */



/* =========================================================
   HTML ELEMENTS
========================================================= */

/* TASKS */

const taskInput =
  document.getElementById("taskInput");

const addTaskBtn =
  document.getElementById("addTaskBtn");

const taskList =
  document.getElementById("taskList");



/* STREAK */

const streakNumber =
  document.getElementById("streakNumber");



/* MEME */

const memeText =
  document.getElementById("memeText");

const generateMemeBtn =
  document.getElementById("generateMemeBtn");



/* THEME */

const themeToggleBtn =
  document.getElementById("themeToggleBtn");



/* TIMER */

const timerDisplay =
  document.getElementById("timerDisplay");

const studyTotal =
  document.getElementById("studyTotal");

const startTimerBtn =
  document.getElementById("startTimerBtn");

const pauseTimerBtn =
  document.getElementById("pauseTimerBtn");

const resetTimerBtn =
  document.getElementById("resetTimerBtn");



/* SCREEN BUTTONS */

const enterAppBtn =
  document.getElementById("enterAppBtn");

const focusModeBtn =
  document.getElementById("focusModeBtn");

const backBtn =
  document.getElementById("backBtn");



/* SCREENS */

const introScreen =
  document.getElementById("introScreen");

const dashboardScreen =
  document.getElementById("dashboardScreen");

const focusScreen =
  document.getElementById("focusScreen");



/* =========================================================
   APP STATE
========================================================= */

let tasks = [];

let streak = 0;



/* TIMER */

let timer = null;

let seconds = 0;

let totalStudySeconds = 0;



/* =========================================================
   SCREEN SWITCHING
========================================================= */

function showScreen(screenId){

  const allScreens =
    document.querySelectorAll(".screen");



  allScreens.forEach((screen)=>{

    screen.classList.remove("active-screen");

    screen.classList.add("hidden-screen");

  });



  const selectedScreen =
    document.getElementById(screenId);



  selectedScreen.classList.remove(
    "hidden-screen"
  );

  selectedScreen.classList.add(
    "active-screen"
  );

}



/* ENTER APP */

enterAppBtn.addEventListener(
  "click",
  ()=>{

    showScreen("dashboardScreen");

  }
);



/* FOCUS MODE */

focusModeBtn.addEventListener(
  "click",
  ()=>{

    showScreen("focusScreen");

  }
);



/* BACK BUTTON */

backBtn.addEventListener(
  "click",
  ()=>{

    showScreen("dashboardScreen");

  }
);



/* =========================================================
   LOCAL STORAGE LOAD
========================================================= */

function loadData(){

  const savedTasks =
    localStorage.getItem(
      "mememotiveTasks"
    );



  const savedStreak =
    localStorage.getItem(
      "mememotiveStreak"
    );



  const savedStudyTime =
    localStorage.getItem(
      "mememotiveStudyTime"
    );



  if(savedTasks){

    tasks = JSON.parse(savedTasks);

  }



  if(savedStreak){

    streak = Number(savedStreak);

  }



  if(savedStudyTime){

    totalStudySeconds =
      Number(savedStudyTime);

  }



  streakNumber.textContent =
    streak;



  updateStudyTotal();

  renderTasks();

}



/* =========================================================
   SAVE DATA
========================================================= */

function saveData(){

  localStorage.setItem(
    "mememotiveTasks",
    JSON.stringify(tasks)
  );



  localStorage.setItem(
    "mememotiveStreak",
    streak
  );



  localStorage.setItem(
    "mememotiveStudyTime",
    totalStudySeconds
  );

}



/* =========================================================
   ADD TASK
========================================================= */

addTaskBtn.addEventListener(
  "click",
  addTask
);



taskInput.addEventListener(
  "keypress",
  (event)=>{

    if(event.key === "Enter"){

      addTask();

    }

  }
);



function addTask(){

  const text =
    taskInput.value.trim();



  if(text === ""){

    alert(
      "bro type a task first 😭"
    );

    return;

  }



  const task = {

    id: Date.now(),

    text: text,

    completed: false,

    createdAt: Date.now(),

    completedAt: null,

    postponedCount: 0

  };



  tasks.push(task);



  taskInput.value = "";



  saveData();

  renderTasks();

}



/* =========================================================
   RENDER TASKS
========================================================= */

function renderTasks(){



  if(tasks.length === 0){

    taskList.innerHTML = `

      <p class="empty-text">
        no tasks yet bestie 👀
      </p>

    `;

    return;

  }



  taskList.innerHTML = "";



  tasks.forEach((task)=>{



    const taskCard =
      document.createElement("div");



    taskCard.classList.add(
      "task-card"
    );



    if(task.completed){

      taskCard.classList.add(
        "completed"
      );

    }



    taskCard.innerHTML = `

      <div class="task-left">

        <input
          type="checkbox"
          class="task-check"
          ${task.completed ? "checked" : ""}
        />

        <div class="task-text">
          ${task.text}
        </div>

      </div>



      <div class="task-buttons">

        <button class="secondary-btn done-btn">
          ${
            task.completed
            ? "Undo"
            : "Done"
          }
        </button>



        <button class="secondary-btn postpone-btn">
          Postpone
        </button>



        <button class="danger-btn delete-btn">
          Delete
        </button>

      </div>

    `;



    /* BUTTON REFERENCES */

    const checkbox =
      taskCard.querySelector(".task-check");



    const doneBtn =
      taskCard.querySelector(".done-btn");



    const postponeBtn =
      taskCard.querySelector(".postpone-btn");



    const deleteBtn =
      taskCard.querySelector(".delete-btn");



    /* EVENTS */

    checkbox.addEventListener(
      "change",
      ()=>{

        toggleTask(task.id);

      }
    );



    doneBtn.addEventListener(
      "click",
      ()=>{

        toggleTask(task.id);

      }
    );



    postponeBtn.addEventListener(
      "click",
      ()=>{

        postponeTask(task.id);

      }
    );



    deleteBtn.addEventListener(
      "click",
      ()=>{

        deleteTask(task.id);

      }
    );



    taskList.appendChild(taskCard);

  });

}



/* =========================================================
   TOGGLE TASK
========================================================= */

async function toggleTask(id){

  tasks = tasks.map((task)=>{

    if(task.id === id){

      task.completed =
        !task.completed;



      if(task.completed){

        task.completedAt =
          Date.now();

      }

    }



    return task;

  });



  updateStreak();



  saveData();

  renderTasks();



  await generateAIMeme();

}



/* =========================================================
   DELETE TASK
========================================================= */

function deleteTask(id){

  tasks = tasks.filter((task)=>{

    return task.id !== id;

  });



  updateStreak();



  saveData();

  renderTasks();

}



/* =========================================================
   POSTPONE TASK
========================================================= */

function postponeTask(id){

  tasks = tasks.map((task)=>{

    if(task.id === id){

      task.postponedCount += 1;

    }



    return task;

  });



  saveData();

  renderTasks();



  memeText.textContent =
    "task postponed again 😭 academic comeback loading...";

}



/* =========================================================
   STREAK
========================================================= */

function updateStreak(){

  const completedTasks =
    tasks.filter((task)=>{

      return task.completed;

    });



  streak =
    completedTasks.length;



  streakNumber.textContent =
    streak;

}



/* =========================================================
   TIMER
========================================================= */

startTimerBtn.addEventListener(
  "click",
  startTimer
);



pauseTimerBtn.addEventListener(
  "click",
  pauseTimer
);



resetTimerBtn.addEventListener(
  "click",
  resetTimer
);



function startTimer(){

  if(timer){

    return;

  }



  timer = setInterval(()=>{

    seconds++;

    totalStudySeconds++;



    updateTimerDisplay();

    updateStudyTotal();

    saveData();

  },1000);

}



function pauseTimer(){

  clearInterval(timer);

  timer = null;

}



function resetTimer(){

  clearInterval(timer);

  timer = null;

  seconds = 0;

  updateTimerDisplay();

}



/* =========================================================
   TIME FORMAT
========================================================= */

function formatTime(totalSeconds){

  const hrs =
    String(
      Math.floor(totalSeconds / 3600)
    ).padStart(2,"0");



  const mins =
    String(
      Math.floor(
        (totalSeconds % 3600) / 60
      )
    ).padStart(2,"0");



  const secs =
    String(
      totalSeconds % 60
    ).padStart(2,"0");



  return `${hrs}:${mins}:${secs}`;

}



function updateTimerDisplay(){

  timerDisplay.textContent =
    formatTime(seconds);

}



function updateStudyTotal(){

  studyTotal.textContent =
    formatTime(totalStudySeconds);

}



/* =========================================================
   THEME TOGGLE
========================================================= */

themeToggleBtn.addEventListener(
  "click",
  ()=>{

    document.body.classList.toggle(
      "light-mode"
    );



    if(
      document.body.classList.contains(
        "light-mode"
      )
    ){

      themeToggleBtn.textContent =
        "☀️";

    }

    else{

      themeToggleBtn.textContent =
        "🌙";

    }

  }
);



/* =========================================================
   AI MEME GENERATION
========================================================= */

generateMemeBtn.addEventListener(
  "click",
  generateAIMeme
);



async function generateAIMeme(){



  const completedTasks =
    tasks.filter((task)=>{

      return task.completed;

    });



  if(completedTasks.length === 0){

    memeText.textContent =
      "bro opened productivity app just to vibe 😭";

    return;

  }



  const latestCompletedTask =
    completedTasks[
      completedTasks.length - 1
    ];



  const completedTime =
  latestCompletedTask.completedAt || Date.now();

const createdTime =
  latestCompletedTask.createdAt || Date.now();

const timeTakenMinutes =
  Math.floor(
    (completedTime - createdTime) / 1000 / 60
  );


  const totalPostpones =
    tasks.reduce((total,task)=>{

      return total + task.postponedCount;

    },0);



  const prompt = `

Generate ONE funny Gen Z meme line.

User activity:

- Total tasks: ${tasks.length}

- Completed tasks:
${completedTasks.length}

- Study time:
${Math.floor(totalStudySeconds/60)} minutes

- Latest task completion time:
${timeTakenMinutes} minutes

- Total postpones:
${totalPostpones}

Make it:
- funny
- chaotic
- motivational
- relatable

Do not use quotes.

`;



  try{

    memeText.textContent =
      "AI cooking your meme... 🍳";



  const response = await fetch(
  "https://mememotive.onrender.com/meme",
  {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      prompt: prompt,
    }),
  }
);

if (!response.ok) {
  throw new Error("API request failed");
}

const data = await response.json();

console.log(data);


    if(!response.ok){

      throw new Error(
        "API request failed"
      );

    }




    const aiReply =
      data?.choices?.[0]?.message?.content;



    memeText.textContent =
      aiReply ||
      "AI had a mental breakdown 😭";

  }



  catch(error){

    console.log(error);



    memeText.textContent =
      "bro AI itself got overwhelmed 😭";

  }

}



/* =========================================================
   INITIAL LOAD
========================================================= */

loadData();

updateTimerDisplay();