import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

// Interface Task

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

// contador general para Ids

const tasks: Task[] = [];
let idCounter = 1;

const rl = readline.createInterface({ input, output });


// Arrow functions para el menú

const addTask = (title: string): void => {
  const newTask: Task = {
    id: idCounter++,
    title: title.trim(),
    completed: false
  };
  tasks.push(newTask);
  console.log(`\n Tareas "${newTask.title}" añadido con ID: ${newTask.id}`);
};

// listTasks actualizada con desestructuración, .map() y .forEach()

const listTasks = (taskList: Task[] = tasks): void => {
  if (taskList.length === 0) {
    console.log('\n No hay tareas disponibles.');
    return;
  }

  console.log('\n--- Lista de Tareas ---');


  // .map() para transformar el arreglo de objetos Task a un arreglo de strings

  const formattedTasks = taskList.map((task) => {

    // Desestructuración

    const { id, title, completed } = task;
    const status = completed ? 'completed' : 'pending';
    return `[${id}] ${title} - ${status}`;
  });

  // .forEach() para la impresión de cada string formateado

  formattedTasks.forEach((formattedString) => {
    console.log(formattedString);
  });
};

const removeTask = (): void => {
  const removedTask = tasks.pop();
  if (removedTask) {
    console.log(`\n Tarea Eliminada: "${removedTask.title}" (ID: ${removedTask.id})`);
  } else {
    console.log('\nNo hay tareas que eliminar.');
  }
};



// .find() para localizar la tarea por ID y cambiar completed a true

const markCompleted = (id: number): void => {
  const task = tasks.find((t) => t.id === id);

  if (task) {
    task.completed = true;
    console.log(`\nID Tarea ${id} marcado como completado.`);
  } else {
    console.log(`\nTarea con ID ${id} No encontrado!.`);
  }
};

// .filter() para retornar solo las tareas con completed: false

const filterPending = (): Task[] => {
  return tasks.filter((task) => task.completed === false);
};


// .filter() para retornar solo las tareas con completed: true

const filterCompleted = (): Task[] => {
  return tasks.filter((task) => task.completed === true);
};

// menú actualizado

const main = async () => {
  let running = true;

  while (running) {
    console.log('\n--- MENU DE TAREAS ---');
    console.log('1. -Agrega una Tarea-');
    console.log('2. -Enlista todas las tareas-');
    console.log('3. -Marcar Tarea Completada-');
    console.log('4. -Enlistar Tareas Pendientes-');
    console.log('5. -Enlistar Tareas Completadas-');
    console.log('6. -Eliminar la Última Tarea-');
    console.log('7. -Salir-');

    const option = await rl.question('Selecciona una opción: ');

    switch (option.trim()) {
      case '1': {
        const title = await rl.question('Que Tarea Deseas Hacer: ');
        if (title.trim()) {
          addTask(title);
        } else {
          console.log('\nEl título de la tarea no puede estar vacío.');
        }
        break;
      }
      case '2':
        listTasks();
        break;

      case '3': {
        const idInput = await rl.question('Enter task ID to mark as completed: ');
        const id = Number(idInput.trim());

        if (!isNaN(id) && id > 0) {
          markCompleted(id);
        } else {
          console.log('\n Introduzca un ID válido..');
        }
        break;
      }

      case '4': {
        const pendingTasks = filterPending();
        console.log('\n--- Tareas Pendientes ---');
        listTasks(pendingTasks);
        break;
      }

      case '5': {
        const completedTasks = filterCompleted();
        console.log('\n--- Tarea Completada !! ---');
        listTasks(completedTasks);
        break;
      }

      case '6':
        removeTask();
        break;

      case '7':
        running = false;
        console.log('\n Salir de la Aplicación..');
        break;

      default:
        console.log('\n Opción no válida intente Nuevamente ');
    }
  }

  rl.close();
};

main();