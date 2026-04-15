import type { ReactNode } from "react";
import type { TabIconName } from "@/components/icons/TabIcons";

export type CoachingProductId = "feedback" | "classroom" | "mastery";
export type CoachingTabId = "tarifs" | "regles" | "pourquoi" | "pourqui" | "exemples";

export interface CoachingTab {
  id: CoachingTabId;
  label: string;
  iconName: TabIconName;
  render: () => ReactNode;
}

export interface CoachingDetail {
  productId: CoachingProductId;
  title: string;
  tabs: CoachingTab[];
}

function Paragraph({ children }: { children: ReactNode }) {
  return <p className="mb-4 last:mb-0">{children}</p>;
}

function NumberedList({ items }: { items: ReactNode[] }) {
  return (
    <ol className="list-decimal pl-6 space-y-2.5 marker:text-primary marker:font-semibold">
      {items.map((item, i) => (
        <li key={i} className="pl-1">
          {item}
        </li>
      ))}
    </ol>
  );
}

function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2.5 marker:text-primary">
      {items.map((item, i) => (
        <li key={i} className="pl-1">
          {item}
        </li>
      ))}
    </ul>
  );
}

function PlaceholderGallery() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="aspect-square rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200 animate-pulse"
          aria-hidden
        />
      ))}
      <p className="col-span-full mt-2 text-xs text-neutral-500 italic">
        Les travaux des élèves seront bientôt affichés ici.
      </p>
    </div>
  );
}

function TarifLine({ price, details }: { price: string; details: string }) {
  return (
    <div className="rounded-2xl border border-primary/15 bg-primary/5 p-6">
      <div className="flex items-baseline gap-2">
        <span className="font-[family-name:var(--font-zodiak)] text-5xl text-primary leading-none">
          {price}
        </span>
        <span className="text-sm text-neutral-500">/ mois</span>
      </div>
      <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{details}</p>
    </div>
  );
}

export const COACHING_DETAILS: Record<CoachingProductId, CoachingDetail> = {
  feedback: {
    productId: "feedback",
    title: "Feedback",
    tabs: [
      {
        id: "tarifs",
        label: "Tarifs",
        iconName: "euro",
        render: () => (
          <TarifLine
            price="29 €"
            details="La formule Feedback est à 29 € par mois avec possibilité d'annuler à tout moment."
          />
        ),
      },
      {
        id: "regles",
        label: "Règle & Condition",
        iconName: "list",
        render: () => (
          // TODO: confirm copy
          <NumberedList
            items={[
              'Les feedbacks se font sur le salon Discord dédié "Feedback".',
              "Vous envoyez 2 œuvres maximum par semaine pour paintover.",
              "Les feedbacks sont rendus sous format image + explications écrites.",
              "Les œuvres doivent être vos propres créations (pas d'IA, pas de copies).",
              "Le logiciel de painting importe peu (PS, CSP, Krita, Procreate).",
              "En souscrivant vous acceptez les CGV et les règles ci-dessus.",
            ]}
          />
        ),
      },
      {
        id: "pourquoi",
        label: "Pourquoi ?",
        iconName: "bulb",
        render: () => (
          // TODO: confirm copy
          <>
            <Paragraph>
              La formule Feedback est pensée pour les artistes qui veulent des retours
              professionnels, précis et personnalisés sur leurs paintings. Vous recevez des
              paintovers détaillés et des explications claires pour comprendre précisément vos
              points de blocage et franchir un cap dans vos réalisations.
            </Paragraph>
            <Paragraph>
              Progressez efficacement, affinez votre propre style et corrigez vos erreurs avec
              un regard professionnel posé sur votre travail.
            </Paragraph>
          </>
        ),
      },
      {
        id: "pourqui",
        label: "Pour qui ?",
        iconName: "users",
        render: () => (
          // TODO: confirm copy
          <BulletList
            items={[
              "Si vous avez besoin de retours concrets sur vos paintings.",
              "Si vous voulez comprendre pourquoi une illustration ne fonctionne pas.",
              "Si vous souhaitez un regard professionnel sans cours en direct.",
              "Si vous voulez progresser à votre rythme, en autonomie.",
            ]}
          />
        ),
      },
      {
        id: "exemples",
        label: "Exemples travaux",
        iconName: "gallery",
        render: () => <PlaceholderGallery />,
      },
    ],
  },

  classroom: {
    productId: "classroom",
    title: "Classroom",
    tabs: [
      {
        id: "tarifs",
        label: "Tarifs",
        iconName: "euro",
        render: () => (
          <TarifLine
            price="42 €"
            details="La formule Classroom est à 42 € par mois avec possibilité d'annuler à tout moment."
          />
        ),
      },
      {
        id: "regles",
        label: "Règle & Condition",
        iconName: "list",
        render: () => (
          <NumberedList
            items={[
              "Les cours se déroulent de 18 h à 20 h les dimanches.",
              'Les cours ont lieu sur Discord BOBE, salon "Classroom".',
              "La présence hebdomadaire n'est pas obligatoire.",
              "Les exercices sont facultatifs, mais recommandés.",
              "Assurez-vous d'avoir un micro clair et audible.",
              "Le partage d'écran est librement encouragé.",
              "Le logiciel de painting importe peu (PS, CSP, Krita, Procreate).",
              "En souscrivant vous acceptez les CGV et les règles ci-dessus.",
            ]}
          />
        ),
      },
      {
        id: "pourquoi",
        label: "Pourquoi ?",
        iconName: "bulb",
        render: () => (
          <>
            <Paragraph>
              La formule Classroom est un abonnement mensuel où vous serez coaché et suivi dans
              une classe en petit comité chaque dimanche soir. Vous y découvrirez mes
              techniques, mon workflow, ainsi que mes astuces, réflexions et méthodes
              d'entraînement.
            </Paragraph>
            <Paragraph>
              Chaque mois est dédié à un programme spécifique lié à l'illustration. Et des
              exercices hebdomadaires sont présents pour continuer à progresser.
            </Paragraph>
          </>
        ),
      },
      {
        id: "pourqui",
        label: "Pour qui ?",
        iconName: "users",
        render: () => (
          <BulletList
            items={[
              "Si vous stagnez dans votre niveau.",
              "Si vous souhaitez approfondir des techniques pro.",
              "Si vous n'arrivez plus à avoir du recul sur vos dessins.",
              "Si vous voulez connaître les techniques avancées.",
              "Si vous voulez vous améliorer vite et sans détour.",
            ]}
          />
        ),
      },
      {
        id: "exemples",
        label: "Exemples travaux",
        iconName: "gallery",
        render: () => <PlaceholderGallery />,
      },
    ],
  },

  mastery: {
    productId: "mastery",
    title: "Mastery",
    tabs: [
      {
        id: "tarifs",
        label: "Tarifs",
        iconName: "euro",
        render: () => (
          <TarifLine
            price="à partir de 100 €"
            details="La formule Mastery démarre à 100 € par mois, ajustée selon le programme sur-mesure défini ensemble. Annulation possible à tout moment."
          />
        ),
      },
      {
        id: "regles",
        label: "Règle & Condition",
        iconName: "list",
        render: () => (
          // TODO: confirm copy
          <NumberedList
            items={[
              "Un entretien préalable définit ensemble vos objectifs et votre programme.",
              "Les sessions hebdomadaires durent de 1 à 4 h selon la formule.",
              "Les sessions ont lieu sur Discord BOBE en salon privé.",
              "Le feedback est illimité entre les sessions.",
              "Un compte-rendu mensuel écrit est fourni.",
              "Les sessions peuvent être enregistrées sur demande.",
              "En souscrivant vous acceptez les CGV et les règles ci-dessus.",
            ]}
          />
        ),
      },
      {
        id: "pourquoi",
        label: "Pourquoi ?",
        iconName: "bulb",
        render: () => (
          // TODO: confirm copy
          <>
            <Paragraph>
              La formule Mastery est un accompagnement exclusif conçu pour votre offre. Après
              une analyse précise de votre profil et de vos objectifs, nous définirons ensemble
              un programme sur-mesure et un suivi hebdomadaire adapté pour maximiser vos chances
              de réussite.
            </Paragraph>
            <Paragraph>
              C'est la voie la plus directe pour devenir pro, freelance ou concrétiser votre
              projet de cœur.
            </Paragraph>
          </>
        ),
      },
      {
        id: "pourqui",
        label: "Pour qui ?",
        iconName: "users",
        render: () => (
          // TODO: confirm copy
          <BulletList
            items={[
              "Si vous souhaitez devenir illustrateur professionnel ou freelance.",
              "Si vous avez un projet personnel ambitieux à concrétiser.",
              "Si vous voulez un accompagnement sur-mesure, adapté à votre profil.",
              "Si vous êtes prêt à investir pleinement dans votre progression.",
            ]}
          />
        ),
      },
      {
        id: "exemples",
        label: "Exemples travaux",
        iconName: "gallery",
        render: () => <PlaceholderGallery />,
      },
    ],
  },
};
