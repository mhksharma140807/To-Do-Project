const todolist = [

];

rendorToDo();

document.querySelector('.js-add-todo-btn')
  .addEventListener('click', () => {
    addToDo();
  });

function rendorToDo() {
  let todolistHTML = '';

  todolist.forEach((todoObject, index) => {
    const { name, dueDate, time } = todoObject;
    const html = `
      <div>${name}</div>
      <div>${dueDate}</div>
      <div>${time}</div>
      <button class = "delete-todo-button js-delete-todo-btn"> Delete </button>
    `;
    todolistHTML += html;
  })

  /*
  for (let index = 0; index < todolist.length; index++) {
    const todoObject = todolist[index];

    const { name, dueDate, time } = todoObject;
    const html = `
      <div>${name}</div>
      <div>${dueDate}</div>
      <div>${time}</div>
      <button onclick = "
        todolist.splice(${index}, 1);
        rendorToDo();
      " class = "delete-todo-button"> Delete </button>
    `;
    todolistHTML += html;
  }
  */

  let div = document.querySelector('.to-do-container');
  div.innerHTML = todolistHTML;

  document.querySelectorAll('.js-delete-todo-btn')
    .forEach((deletbtn, index) => {
      deletbtn.addEventListener('click', () => {
        todolist.splice(index, 1);
        rendorToDo();
      })
    })

}
function addToDo() {
  const inputelement = document.querySelector('.name-input');
  const inputdate = document.querySelector('.date-input');
  const inputtime = document.querySelector('.time-input')
  const name = inputelement.value;
  const dueDate = inputdate.value;
  const time = inputtime.value;
  todolist.push(
    {
      name,
      dueDate,
      time
    }
  );

  inputelement.value = '';
  inputdate.value = '';
  inputtime.value = '';
  rendorToDo();
}