const API_URL = "http://localhost:5000/tasks";

async function fetchTasks(){

  const res = await fetch(API_URL);

  const tasks = await res.json();

  const taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach(task => {

    const li = document.createElement("li");

    li.innerHTML = `
      ${task.title}
      <button class="delete-btn"
      onclick="deleteTask('${task._id}')">
      Delete
      </button>
    `;

    taskList.appendChild(li);

  });

}

async function addTask(){

  const input = document.getElementById("taskInput");

  if(input.value === ""){
    alert("Enter Task");
    return;
  }

  await fetch(API_URL,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      title:input.value
    })
  });

  input.value = "";

  fetchTasks();

}

async function deleteTask(id){

  await fetch(`${API_URL}/${id}`,{
    method:"DELETE"
  });

  fetchTasks();

}

fetchTasks();