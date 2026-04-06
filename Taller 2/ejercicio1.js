const empleados = [
  { id: 1, nombre: "Ana", salarioBase: 2000000, horasExtra: 10 },
  { id: 2, nombre: "Luis", salarioBase: 1800000, horasExtra: 5 },
  { id: 3, nombre: "Carlos", salarioBase: 0, horasExtra: 8 }
];

function calcularSalario(lista) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(lista) || lista.length === 0) {
      return reject(new Error("La lista está vacía o no es válida"));
    }

    const resultados = lista.map(emp => {
      const salarioBase = emp.salarioBase > 0 ? emp.salarioBase : 0;
      const valorHora = salarioBase / 240;
      const pagoHorasExtra = valorHora * 1.25 * emp.horasExtra;
      const salarioBruto = salarioBase + pagoHorasExtra;
      const descuentoSalud = salarioBruto * 0.04;
      const salarioNeto = salarioBruto - descuentoSalud;

      return {
        nombre: emp.nombre,
        salarioBase,
        salarioBruto,
        salarioNeto,
        error: emp.salarioBase === 0
      };
    });

    const empError = resultados.filter(emp => emp.error);
    const totalNetoNomina = resultados.reduce((acc, emp) => acc + emp.salarioNeto, 0);

    resolve({
      detalles: resultados,
      empleadosConError: empError.length,
      totalNomina: totalNetoNomina,
      cantidad: lista.length
    });
  });
}

calcularSalario(empleados)
  .then(resultado => console.log(resultado))
  .catch(error => console.error(error.message));