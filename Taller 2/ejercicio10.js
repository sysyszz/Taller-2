const proyectos = [
  { nombre: "Proyecto A", presupuesto: 10000000, gastos: [2000000, 3000000] },
  { nombre: "Proyecto B", presupuesto: 5000000, gastos: [4000000, 2000000] }
];

const calcularProyectos = (nombre, presupuesto, gastos) => {
    return new Promise ((resolve, reject) => {
        setTimeout (() => {
            
            const gastoTotal= gastos.reduce((acc, g) => acc + g ,0)
            const estado = gastoTotal >= presupuesto ? "Excedido" : "Dentro del presupuesto";
            const porcentajeEjecucion = parseFloat(((gastoTotal / presupuesto) * 100).toFixed(2));

            resolve({
                nombre, 
                gastoTotal,
                estado,
                porcentajeEjecucion
            });
        }, 1000);
    });
};

const procesarProyectos = async () => {
    const resultados = await Promise.allSettled(
        proyectos.map(p => calcularProyectos(p.nombre, p.presupuesto, p.gastos))
    );

    const proyectosProcesados = resultados
        .filter(r => r.status === "fulfilled")
        .map(r => r.value);

    const proyectosEnRiesgo = proyectosProcesados
    .filter(p => p.estado === "Excedido");

    const porcentajeEjecucionGeneral = proyectosProcesados
    .reduce((acc, p) => acc + p.porcentajeEjecucion, 0) / proyectosProcesados.length;

    console.log("Proyectos en riesgo:", proyectosEnRiesgo)
    console.log("Porcentaje Ejecución General:", porcentajeEjecucionGeneral)
};

procesarProyectos();