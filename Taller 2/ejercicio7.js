const ventas = [
  { vendedor: "Ana", monto: 500000 },
  { vendedor: "Luis", monto: 700000 },
  { vendedor: "Ana", monto: 300000 }
];

const calcularVentas = (vendedor, monto) => {
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if (monto<=0){
                return reject (`${vendedor} no tiene un monto valido`)
            }
            
            const comision= monto * 0.05

            resolve({
                vendedor,
                monto,
                comision
            });
        } ,1000);
    });
};

const procesarVentas = async () => {
    const resultados = await Promise.allSettled(
        ventas.map(v => calcularVentas(v.vendedor,v.monto))
    );

    const ventasOk = resultados
        .filter(r => r.status === "fulfilled")
        .map(r => r.value);

    const ventasError = resultados
        .filter(r => r.status === "rejected")
        .map(r => r.reason);

    const totalVendido = ventasOk.reduce((acc,venta) => acc + venta.monto, 0);

    const vendedorTop = ventasOk.reduce((mejor, venta) =>
        venta.monto > mejor.monto ? venta:mejor
    );

    const totalComision = ventasOk.reduce((acc, venta) => acc + venta.comision, 0);

    console.log("Total Vendido:", totalVendido)
    console.log("Comisión:", totalComision)
    console.log("Vendedor Top:", vendedorTop)
};

procesarVentas();
