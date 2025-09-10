document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('venta-form');
  const mensajeExito = document.getElementById('mensaje-exito');

  form.addEventListener('submit', (e) => {
    e.preventDefault();


    document.querySelectorAll('.error-msg').forEach(sm => sm.textContent = '');
    mensajeExito.style.display = 'none';


    const cliente = document.getElementById('cliente').value.trim();
    const producto = document.getElementById('productos').value.trim();
    const cantidad = parseInt(document.getElementById('cantidad').value);
    const metodoPago = document.getElementById('metodo-pago').value;
    const fecha = document.getElementById('fecha').value;

    let valido = true;


    if (!cliente) {
      document.querySelector('#cliente + .error-msg').textContent = 'Ingrese el nombre del cliente';
      valido = false;
    }
    if (!producto) {
      document.querySelector('#productos + .error-msg').textContent = 'Ingrese el producto';
      valido = false;
    }
    if (isNaN(cantidad) || cantidad <= 0) {
      document.querySelector('#cantidad + .error-msg').textContent = 'Cantidad debe ser mayor a 0';
      valido = false;
    }
    if (!metodoPago) {
      document.querySelector('#metodo-pago + .error-msg').textContent = 'Seleccione un método de pago';
      valido = false;
    }
    if (!fecha) {
      document.querySelector('#fecha + .error-msg').textContent = 'Seleccione una fecha válida';
      valido = false;
    }

    if (!valido) return;

    // Construir objeto venta
    const venta = {
      cliente,
      producto,
      cantidad,
      metodoPago,
      fecha
    };


    console.log('Venta registrada:', venta);

    mensajeExito.style.display = 'block';
    form.reset();
  });
});
