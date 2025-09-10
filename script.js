// script.js (versión Integrante 1)
document.addEventListener('DOMContentLoaded', () => {
  const tbody = document.querySelector('.ventas-table tbody');
  if (!tbody) return; // nada que hacer si no existe la tabla

  // Delegación: un solo listener en el tbody para manejar toggles y botones de acción
  tbody.addEventListener('click', (event) => {
    // 1) Toggle detalle (flecha)
    const toggle = event.target.closest('.toggle-detalle');
    if (toggle) {
      event.preventDefault();

      const filaVenta = toggle.closest('tr');
      if (!filaVenta) return;

      const filaDetalle = filaVenta.nextElementSibling;
      if (!filaDetalle || !filaDetalle.classList.contains('detalle-row')) return;

      const ahoraVisible = filaDetalle.classList.toggle('visible');
      filaDetalle.style.display = ahoraVisible ? 'table-row' : 'none';

      toggle.textContent = ahoraVisible ? '˅' : '˄';
      toggle.setAttribute('aria-expanded', ahoraVisible ? 'true' : 'false');
      return;
    }

    // 2) Botones de acción (registrar / editar / borrar)
    const accionBtn = event.target.closest('.accion-btn');
    if (accionBtn) {
      event.preventDefault();
      const accion = accionBtn.dataset.action;

      if (accion === 'archivar') {
        alert('Archivar venta seleccionada (UI solo).');
      } else if (accion === 'editar') {
        alert('Editar venta seleccionada (UI solo).');
      } else if (accion === 'borrar') {
        if (!confirm('¿Seguro que deseas borrar esta venta?')) return;
        const fila = accionBtn.closest('tr');
        if (!fila) return;
        const siguiente = fila.nextElementSibling;
        fila.remove();
        if (siguiente && siguiente.classList.contains('detalle-row')) siguiente.remove();
      }
      return;
    }
  });
})
 /*
  const ventaForm = document.getElementById('venta-form');
  if (ventaForm) {
    let contadorVentas = 100;
    ventaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contadorVentas++;

      const cliente = document.getElementById('cliente')?.value || 'Cliente';
      const fecha = document.getElementById('fecha')?.value || '';
      const hora = document.getElementById('hora')?.value || '';
      const total = document.getElementById('total')?.value || '0';
      const productoNombre = document.getElementById('productos')?.value || 'Producto';

      const filaPrincipal = `
        <tr>
          <td><a href="#">#${contadorVentas}</a></td>
          <td>${fecha} <br><small>${hora}</small></td>
          <td>${cliente}</td>
          <td>
            <img src="Images/placeholder.jpg" alt="${productoNombre}" class="producto-img">
            <button type="button" class="toggle-detalle">></button>
          </td>
          <td>$ ${parseFloat(total).toLocaleString('es-AR')}</td>
          <td>--</td>
          <td><span class="estado pago">Pendiente</span></td>
          <td><span class="estado envio">Pendiente</span></td>
          <td class="acciones">
            <button type="button" class="accion-btn" data-action="registrar">📝</button>
            <button type="button" class="accion-btn" data-action="editar">✏️</button>
            <button type="button" class="accion-btn" data-action="borrar">🗑️</button>
          </td>
        </tr>
      `;
      const filaDetalle = `
        <tr class="detalle-row">
          <td colspan="9">
            <div class="detalle-contenido">
              <p><strong>Nombre:</strong> ${productoNombre}</p>
              <p><strong>Precio:</strong> $ ${parseFloat(total).toLocaleString('es-AR')}</p>
              <p><strong>Color:</strong> --</p>
            </div>
          </td>
        </tr>
      `;
      tbody.insertAdjacentHTML('beforeend', filaPrincipal + filaDetalle);
      ventaForm.reset();
    });
  }
});
*/
