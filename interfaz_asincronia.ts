import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

// Interface Task creado por David Emanuel Salinas Duran by Funval.
interface Task {
  id: number;
  title: string;
  completed: boolean;
}

// Contador general y lista de tareas

const tasks: Task[] = [];
let idCounter = 1;

const rl = readline.createInterface({ input, output });

// Aqui simula guardar en la base de datos
 
const saveToDB = (task: Task): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`\n [BD] Tarea "${task.title}" guardada exitosamente en el servidor.`);
      resolve();
    }, 2000);
  });
};


 //asíncronía con await y try/catch
 
const addTask = async (title: string): Promise<void> => {
  try {
    const cleanTitle = title.trim();

    
    // Validación con throw new Error
    if (!cleanTitle) {
      throw new Error('El título de la tarea no puede estar vacío.');
    }

    const newTask: Task = {
      id: idCounter++,
      title: cleanTitle,
      completed: false
    };

    console.log('\n Guardando tarea en la base de datos...');
    
    // Espera la simulación de la base de datos
    await saveToDB(newTask);

    tasks.push(newTask);
    console.log(` Tarea "${newTask.title}" añadida con ID: ${newTask.id}`);
  } catch (error) {
    if (error instanceof Error) {
      console.log(`\n Error: ${error.message}`);
    } else {
      console.log('\n Ocurrió un error inesperado al agregar la tarea.');
    }
  }
};

// listTasks con desestructuración, .map() y .forEach()
const listTasks = (taskList: Task[] = tasks): void => {
  if (taskList.length === 0) {
    console.log('\n No hay tareas disponibles.');
    return;
  }

  console.log('\n--- Lista de Tareas ---');

  const formattedTasks = taskList.map((task) => {
    const { id, title, completed } = task;
    const status = completed ? 'completada' : 'pendiente';
    return `[${id}] ${title} - ${status}`;
  });

  formattedTasks.forEach((formattedString) => {
    console.log(formattedString);
  });
};

//Eliminar una tarea por ID enlistado

const removeTaskById = (id: number): void => {
  const index = tasks.findIndex((task) => task.id === id);

  if (index !== -1) {
    const [removedTask] = tasks.splice(index, 1);
    console.log(`\n Tarea eliminada: "${removedTask.title}" (ID: ${removedTask.id})`);
  } else {
    console.log(`\n No se encontró ninguna tarea con el ID: ${id}`);
  }
};

// .find() para localizar la tarea por ID 

const markCompleted = (id: number): void => {
  const task = tasks.find((t) => t.id === id);

  if (task) {
    task.completed = true;
    console.log(`\n ID Tarea ${id} marcado como completado.`);
  } else {
    console.log(`\n Tarea con ID ${id} no encontrada.`);
  }
};

// .filter() para retornar solo tareas pendientes
const filterPending = (): Task[] => {
  return tasks.filter((task) => !task.completed);
};

// .filter() para retornar solo tareas completadas
const filterCompleted = (): Task[] => {
  return tasks.filter((task) => task.completed);
};

// Menú interactivo
const main = async () => {
  let running = true;

  while (running) {
    console.log('\n--- MENÚ DE TAREAS ---');
    console.log('1. Agregar una Tarea');
    console.log('2. Enlistar todas las tareas');
    console.log('3. Marcar Tarea Completada');
    console.log('4. Enlistar Tareas Pendientes');
    console.log('5. Enlistar Tareas Completadas');
    console.log('6. Eliminar Tarea por ID (Reto Extra)');
    console.log('7. Salir');

    const option = await rl.question('Selecciona una opción: ');

    switch (option.trim()) {
      case '1': {
        const title = await rl.question('¿Qué tarea deseas hacer?: ');

        // Nota: Se usa await al llamar a la función async
        await addTask(title);
        break;
      }
      case '2':
        listTasks();
        break;

      case '3': {
        const idInput = await rl.question('Ingresa el ID de la tarea a marcar como completada: ');
        const id = Number(idInput.trim());

        if (!isNaN(id) && id > 0) {
          markCompleted(id);
        } else {
          console.log('\n Por favor, introduce un ID válido.');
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
        console.log('\n--- Tareas Completadas ---');
        listTasks(completedTasks);
        break;
      }

      case '6': {
        const idInput = await rl.question('Ingresa el ID de la tarea que deseas eliminar: ');
        const id = Number(idInput.trim());

        if (!isNaN(id) && id > 0) {
          removeTaskById(id);
        } else {
          console.log('\n Por favor, introduce un ID válido.');
        }
        break;
      }

      case '7':
        running = false;
        console.log('\n Saliendo de la aplicación...');
        break;

      default:
        console.log('\n Opción no válida. Intente nuevamente.');
    }
  }

  rl.close();
};

main();