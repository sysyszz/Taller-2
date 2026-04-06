const reservas = [
  { cliente: "Ana", noches: 6, precioNoche: 100000 },
  { cliente: "Luis", noches: 2, precioNoche: 120000 }
];

const calcularReservas = (cliente, noches, precioNoche) => {
    return new Promise ((resolve,reject) => {
        setTimeout(() => {
            if (noches <=0) {
                return reject (`${cliente} No tiene noches en el hotel`)
            }

            const subtotal = noches*precioNoche
            const impuesto = subtotal*0.10
            const descuento = noches > 5 ? subtotal*0.15 :0;
            const total = (subtotal+impuesto)-descuento

            resolve({
                cliente,
                subtotal,
                impuesto,
                descuento,
                total
            });
        } ,1000);
    })
}

const procesarReservas = async () => {
    const resultados = await Promise.allSettled(
        reservas.map(r => calcularReservas(r.cliente, r.noches, r.precioNoche))
    );

    const reservasProcesadas = resultados
    .filter(r => r.status === "fulfilled")
    .map(r => r.value);

    const ingresosTotales = reservasProcesadas.reduce((acc, reserva) => acc + reserva.total, 0);

    console.log("Reservas Procesadas:", reservasProcesadas)
    console.log("Ingresos Totales:", ingresosTotales)
};

procesarReservas();