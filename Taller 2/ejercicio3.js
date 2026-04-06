const estudiantes = [
  { nombre: "Ana", notas: [4.0, 3.5, 5.0] },
  { nombre: "Luis", notas: [] }
]; 
const calcularPromedio = (...notas)=> {
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if (notas.length === 0){
                return reject ("No se proporcionaron notas");
            }

            const sumaTotal = notas.reduce((acc,nota) => acc+nota, 0);
            const promedio = sumaTotal/notas.length

            const aprobados= notas.filter(e => e>= 3);
            const reprobados= notas.filter(e => e < 3);

            resolve({
                listaProcesada: notas.length,
                aprobados,
                reprobados,
                totalAprobados: aprobados.length,
                totalReprobados: reprobados.length
            });
        }, 1000);
    });
};

calcularPromedio(3, 2.5, 2.8, 5, 4.8,3.6)
    .then(res => console.log(res))
    .catch(err => console.error(err));


