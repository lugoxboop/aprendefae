/*
 * LOGÍSTICA · EL ÍNDICE DE TEMAS (la misma plantilla que Macroeconomía y
 * Gestión de Proyectos: TopicIndexView, una tarjeta por tema partida en
 * Aprender y Hacer, y debajo la liga y el ranking de la materia).
 * Los temas salen de SUBJECTS.logistica (= materiaParaRegistro de catalogo.js).
 */
import { FAE } from "../theme.js";
import { SUBJECTS } from "../data/subjects.js";
import TopicIndexView from "../components/TopicIndexView.jsx";
import { CapaFondoGP } from "../gestion-proyectos/comun/FondoGP.jsx";
import { Truck } from "lucide-react";

export default function IndiceLogistica({ onOpenTopic }) {
  const materia = SUBJECTS.logistica;
  return (
    <div data-indice-log>
      <TopicIndexView
        subjectId={materia.id}
        name={materia.name}
        accent={FAE.teal}
        hoverBg="rgba(42,157,143,0.12)"
        hoverBorder="rgba(42,157,143,0.7)"
        background={<CapaFondoGP />}
        topics={materia.topics}
        renderTopicIcon={() => <Truck size={26} strokeWidth={2} aria-hidden="true" />}
        onOpenTopic={onOpenTopic}
      />
    </div>
  );
}
