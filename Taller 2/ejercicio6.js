const prestamos = [
  { cliente: "Ana", monto: 10000000, tasa: 0.02, plazo: 12 },
  { cliente: "Luis", monto: 0, tasa: 0.03, plazo: 24 }
];

const calcularPrestamo = (cliente,monto,tasa,plazo) => {
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if (monto<= 0) {
                return reject (`${cliente} no tiene un  valido`);
            }

            const interes = monto*tasa*plazo;
            const cuotaMensual = (monto+interes) /plazo;

            resolve({
                cliente,
                monto,
                interes : interes.toFixed(2),
                cuotaMensual: interes.toFixed(2)
            });
        },1000);
    });
};

const procesarPrestamos = async () => {
    const resultados = await Promise.allSettled(
        prestamos.map(p => calcularPrestamo(p.cliente, p.monto, p.tasa,p.plazo))
    );

    const prestamosOk = resultados
        .filter(r => r.status === "fulfilled")
        .map(r => r.value);

    const prestamosError = resultados
        .filter(r => r.status === "rejected")
        .map(r => r.reason);

    const totalPrestado = prestamosOk.reduce((acc,prestamo) => acc + prestamo.monto);

    console.log("Prestamo Exitoso:", prestamosOk)
    console.log("Prestamo Denegado:", prestamosError)
    console.log("Total Prestado:", totalPrestado)
};

procesarPrestamos();