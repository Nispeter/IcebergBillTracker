/** Alta manual de un movimiento. */

import { crearMovimiento } from '@iceberg/db';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { FormularioMovimiento, type ValoresDelFormulario } from '../components/FormularioMovimiento';
import { PantallaModal } from '../components/PantallaModal';
import { useAvisar } from '../datos/aviso';
import { useDatos } from '../datos/BaseDeDatos';
import { volver } from '../datos/navegacion';

export default function NuevoMovimiento() {
  const { db, contexto } = useDatos();
  const avisar = useAvisar();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  // Si la app está ocupada, los toques se acumulan y llegan todos juntos: sin
  // esto, cada toque extra a Guardar era un movimiento repetido.
  const guardado = useRef(false);

  function guardar(valores: ValoresDelFormulario) {
    if (guardado.current) return;
    try {
      const { cuentaId, ...resto } = valores;
      if (cuentaId === null) {
        setError('No hay ninguna cuenta creada todavía.');
        return;
      }
      crearMovimiento(db, contexto, { cuentaId, ...resto });
      guardado.current = true;
      avisar('Movimiento guardado');
      volver(router);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <PantallaModal>
      <FormularioMovimiento
        titulo="Nuevo movimiento"
        onGuardar={guardar}
        onCancelar={() => volver(router)}
        error={error}
      />
    </PantallaModal>
  );
}
