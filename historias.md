# Historias de usuario

## Sistema de gestión de pedidos - Pollos liam

---

<!-- ── La forma de una historia ───────────────────────────────────────── -->
## Hu-01 · Registrar un pedido

> **Como** personal encargada del mostrador
> **quiero** registrar cualquier pedido en menos de un minuto, ademas de recibir pedidos por parte de mis clientes 
> **para** no perder, ni afectar  la venta mientras se atiende a otro cliente

**Requerimientos relacionados:** rf-01, rf-02, RNF-01, RNF-02

### Criterios de aceptación

| # | Dado que... | Cuando... | Entonces... |
|---|---|---|---|
| 1 | estoy en la pantalla de registro | completo cliente, producto, cantidad, fecha y confirmo | el pedido queda guardado y se muestra confirmación |
| 2 | dejo vacío el nombre del cliente | intento confirmar | el sistema no guarda y señala el campo faltante |
| 3 | elijo una fecha de entrega que sea a la de hoy o despues de hoy  | intento confirmar | el sistema no guarda y explica por qué |
| 4 | acabo de guardar un pedido | veo la pantalla | está listo para el siguiente pedido |
| 5 | mi cliente acaba de hacer su pedido desde su movil | veo la pantalla | el sistema realiza todo lo anterior automaticamente, esta vez actuando para mi cliente |

---

## Hu-02 · Saber qué preparar hoy

> **Como** propietaria
> **quiero** ver de un vistazo los pedidos comprometidos para hoy 
> **para** decidir la cantidad de platos extras que se debe preparar

**Requerimientos relacionados:** rf-03, rf-04, rf-06

### Criterios de aceptación

| # | Dado que... | Cuando... | Entonces... |
|---|---|---|---|
| 1 | hay pedidos para hoy y para otros días | abro la pantalla de consulta | veo solo los de hoy, ordenados por hora si la tienen |
| 2 | no hay pedidos para hoy | abro la pantalla | veo un mensaje que lo dice, no una pantalla en blanco |
| 3 | quiero ver otro día | elijo una fecha | veo los pedidos de esa fecha |

---

## Hu-03 · Cerrar un pedido entregado

> **Como** personal encargada del mostrador
> **quiero** marcar un pedido como entregado
> **para** que no siga apareciendo en la lista de pendientes

**Requerimientos relacionados:** rf-05, rf-03

### Criterios de aceptación

| # | Dado que... | Cuando... | Entonces... |
|---|---|---|---|
| 1 | un pedido está pendiente | lo marco como entregado | desaparece de la lista de pendientes |
| 2 | marqué un pedido por error | busco ese pedido | puedo encontrarlo y revertir la marca |

---

<!-- ── El mapa de historias ───────────────────────────────────────────── -->
## Mapa de historias

```
   FLUJO →    Recibir pedido      Preparar el día      Entregar

   MÍNIMO     HU-01 registrar     HU-02 ver hoy        HU-03 marcar
              (4 campos)          (lista simple)       entregado
              ─────────────────────────────────────────────────────
   MEJORAS    buscar cliente      total del día        revertir marca
              existente           (RF-06)              (HU-03 crit. 2)
              ─────────────────────────────────────────────────────
   DESPUÉS    productos           historial por        aviso al
              frecuentes          cliente              cliente
```

**La fila mínimo es el sistema que ya resuelve el problema formulado.** Todo lo
de abajo mejora la experiencia, y todo lo de "después" quedó fuera del alcance
en el Día 4.
