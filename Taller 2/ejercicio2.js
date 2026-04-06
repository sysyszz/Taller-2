const facturas = [
  { id: 1, productos: [{ precio: 20000, cantidad: 2 }, { precio: 10000, cantidad: 1 }] },
  { id: 2, productos: [] }
];

const calcularFactura = (id,productos) => {
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if (productos.length === 0){
                return reject ("Error: No se proporcionaron productos")
            }

            const subtotal= productos.reduce ((acc, p) => acc + p.precio * p.cantidad, 0);
            const iva= subtotal*0.19;
            const total = subtotal + iva;
            
            resolve({
                id,
                productos,
                subtotal,
                iva,
                total
            });
        }, 1000);
    });
};

const procesarFacturas = async () => {
    const resultados = await Promise.allSettled(
        facturas.map(f => calcularFactura(f.id,f.productos))
    );

    const facturasOk = resultados
    .filter(r => r.status === "fulfilled")
    .map(r => r.value);

    const facturasError = resultados
    .filter(r => r.status === "rejected")
    .map(r => r.reason);

    const totalFacturado = facturasOk.reduce((acc, factura) => acc + factura.total, 0);

    console.log("Facturas Exitosas:", facturasOk);
    console.log("Facturas con error:", facturasError);
    console.log("Total Facturado:", totalFacturado);
};

procesarFacturas();