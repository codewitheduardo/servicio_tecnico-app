import React, { useEffect } from "react";
import { Modal } from "react-native";

import { useSesion } from "../../hooks/useSesion";
import { sesion } from "../../services/sesion";
import { PantallaEntrar } from "./PantallaEntrar";

/** Deja ver la app solo con sesión. */
export function ControlDeSesion({ children }: { children: React.ReactNode }) {
  const actual = useSesion();

  useEffect(() => {
    if (sesion.actual().estado === "cargando") sesion.recuperar();
  }, []);

  if (actual.estado === "cargando") return null;
  if (actual.estado === "sin") return <PantallaEntrar />;

  return (
    <>
      {children}
      {/* Si la sesión vence, se pide entrar por encima para no perder lo que se estaba escribiendo. */}
      {actual.estado === "vencida" && (
        <Modal visible animationType="fade" onRequestClose={() => {}}>
          <PantallaEntrar
            usuarioInicial={actual.usuario}
            aviso="Tu sesión venció. Volvé a entrar: lo que estabas escribiendo sigue ahí."
          />
        </Modal>
      )}
    </>
  );
}
