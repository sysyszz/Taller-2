const carritos = [
  { cliente: "Ana", ciudad: "Medellín", productos: [{ precio: 50000, cantidad: 2 }] },
  { cliente: "Luis", ciudad: "Bogotá", productos: [] }
];

const calcularFactura = (cliente, ciudad, productos) => {  
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (productos.length === 0) {
                return reject(`${cliente} no tiene productos en el carrito`);
            }

            const subtotal = productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
            const envio = ciudad === "Medellín" ? 10000 : 20000;
            const descuento = subtotal >= 100000 ? subtotal * 0.05 : 0;  
            const total = subtotal - descuento + envio;

            resolve({
                cliente,
                subtotal,
                descuento,
                envio,
                total
            });
        }, 1000);
    });
};

const procesarCarritos = async () => {
    const resultados = await Promise.allSettled(
        carritos.map(c => calcularFactura(c.cliente, c.ciudad, c.productos))
    );

    const ventasOK = resultados          
        .filter(r => r.status === "fulfilled")
        .map(r => r.value);

    const ventasError = resultados
        .filter(r => r.status === "rejected")
        .map(r => r.reason);

    const totalVentas = ventasOK.reduce((acc, venta) => acc + venta.total, 0);

    console.log("Ventas exitosas:", ventasOK);
    console.log("Ventas con error:", ventasError);
    console.log("Total ventas:", totalVentas);
};

procesarCarritos();