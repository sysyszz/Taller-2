const usuarios = [
  { nombre: "Ana", consumo: 120, tarifa: 500 },
  { nombre: "Luis", consumo: 200, tarifa: 500 }
];

const calcularConsumo = (nombre,consumo,tarifa) => {
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if (consumo <=0) {
                return reject (`${nombre} no tiene un consumo`)
            }

            const costo = consumo*tarifa
            const subsidio = consumo < 150 ? costo* 0.10 : 0;
            const total= costo-subsidio

            resolve({
                nombre,
                consumo,
                tarifa,
                costo,
                subsidio,
                total
            });
        } ,1000);
    });
};

const procesarConsumo = async () => {
    const resultados = await Promise.allSettled(
        usuarios.map(p => calcularConsumo(p.nombre, p.consumo, p.tarifa))
    );

    const listaFacturas = resultados
    .filter(r => r.status === "fulfilled")
    .map(r => r.value);

    const totalRecaudado= listaFacturas.reduce((acc, factura) => acc + factura.total, 0);

    console.log("Facturas:", listaFacturas)
    console.log("Total Recaudado:", totalRecaudado)
};

procesarConsumo();