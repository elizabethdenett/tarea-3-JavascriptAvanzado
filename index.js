class Tarea {
  constructor(id, titulo, completada = false) {
    this.id = id;
    this.titulo = titulo;
    this.completada = completada;
  }

  toggleEstado() {
    this.completada = !this.completada;
  }
}

class GestorTareas {
  constructor() {
    this.tareas = [];
  }

  agregarTarea(titulo) {
    const id = this.tareas.length + 1;
    const nuevaTarea = new Tarea(id, titulo);
    this.tareas.push(nuevaTarea);
    console.log(`✅ Tarea agregada: "${titulo}"`);
  }

  listarTareas() {
    console.log("\n📋 Lista de tareas:");
    this.tareas.forEach((tarea) => {
      const estado = tarea.completada ? "✔️  Completada" : "⏳ Pendiente";
      console.log(`  [${tarea.id}] ${tarea.titulo} — ${estado}`);
    });
  }

  buscarPorTitulo(titulo) {
    const encontrada = this.tareas.find(
      (t) => t.titulo.toLowerCase() === titulo.toLowerCase()
    );
    if (encontrada) {
      console.log(`\n🔍 Tarea encontrada: "${encontrada.titulo}" (ID: ${encontrada.id})`);
    } else {
      console.log(`\n🔍 No se encontró ninguna tarea con el título "${titulo}"`);
    }
    return encontrada;
  }

  listarCompletadas() {
    const completadas = this.tareas.filter((t) => t.completada);
    console.log("\n✔️  Tareas completadas:");
    if (completadas.length === 0) {
      console.log("  (ninguna tarea completada aún)");
    } else {
      completadas.forEach((t) => console.log(`  [${t.id}] ${t.titulo}`));
    }
    return completadas;
  }
}

function cargarTareas() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        new Tarea(1, "Aprender clases en JavaScript", true),
        new Tarea(2, "Practicar map, filter y find", false),
        new Tarea(3, "Entender async/await", true),
      ]);
    }, 2000);
  });
}

function cargarUsuarios() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, nombre: "Elizabeth" },
        { id: 2, nombre: "Ana" },
      ]);
    }, 1500);
  });
}

async function main() {
  console.log("⏳ Cargando datos...\n");

  const [tareasIniciales, usuarios] = await Promise.all([
    cargarTareas(),
    cargarUsuarios(),
  ]);

  console.log("Tareas cargadas correctamente");
  console.log("Usuarios cargados:", usuarios.map((u) => u.nombre).join(", "));

  const gestor = new GestorTareas();
  gestor.tareas = tareasIniciales;

  gestor.listarTareas();

  console.log("\n➕ Agregando nueva tarea...");
  gestor.agregarTarea("Completar la tarea de UTN");

  gestor.listarTareas();

  gestor.buscarPorTitulo("Practicar map, filter y find");

  gestor.listarCompletadas();

  const titulos = gestor.tareas.map((t) => t.titulo);
  console.log("\n🗂️  Títulos de todas las tareas (map):", titulos);
}

main();