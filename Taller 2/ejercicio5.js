const productos = [
  { nombre: "Laptop", stockActual: 3, stockMinimo: 5, precio: 2000000 },
  { nombre: "Mouse", stockActual: 20, stockMinimo: 10, precio: 50000 }
];

const verificarInventario = (productos) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (productos.length === 0) {
                return reject("No hay productos en el inventario");
            }

            const listaReposicion = productos
                .filter(p => p.stockActual < p.stockMinimo)
                .map(p => ({
                    nombre: p.nombre,
                    cantidadReponer: p.stockMinimo - p.stockActual,
                    costoReposicion: (p.stockMinimo - p.stockActual) * p.precio
                }));

            const costoTotalReposicion = listaReposicion
                .reduce((acc, p) => acc + p.costoReposicion, 0);

            resolve({
                listaReposicion,
                costoTotalReposicion
            });
        }, 1000);
    });
};

verificarInventario(productos)
    .then(res => console.log(res))
    .catch(err => console.error(err));