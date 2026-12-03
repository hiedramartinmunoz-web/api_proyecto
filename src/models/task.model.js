// Array de tareas
const tasks = [];

let nextId = 1;

// Obtener las tareas de un usuario
export const findTasksByUser = async (id_usuario) => {
  return tasks.filter(
    (t) => t.id_usuario === Number(id_usuario)
  );
};

// Buscar una tarea por su ID
export const findTaskById = async (id_task) => {
  return tasks.find(
    (t) => t.id_task === Number(id_task)
  ) || null;
};

// Crear una tarea
export const createTask = async ({
  id_usuario,
  titulo,
  descripcion,
  fecha_limite,
}) => {
  const nueva = {
    id_task: nextId++,
    id_usuario,
    titulo,
    descripcion: descripcion || '',
    fecha_limite: fecha_limite || null,
    completada: false,
    fecha_creacion: new Date().toISOString(),
  };

  tasks.push(nueva);

  return nueva;
};

// Modificar una tarea
export const updateTask = async (id_task, datos) => {
  const task = await findTaskById(id_task);

  if (!task) return null;

  Object.assign(task, datos);

  return task;
};

// Eliminar una tarea
export const deleteTask = async (id_task) => {
  const index = tasks.findIndex(
    (t) => t.id_task === Number(id_task)
  );

  if (index === -1) return false;

  tasks.splice(index, 1);

  return true;
};