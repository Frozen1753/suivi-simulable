import { defineReport } from "@report-maker";
import SimulableIcon from "@report/assets/SimuLABle_icon_dark.svg?react";
import SimulableLogo from "@report/assets/SimuLABle_logo.svg?react";

/*
 * Priority order:
 * - frontmatter (yaml head of a .page.mdx)
 * - report.config.tsx
 * - components default values
 */
export default defineReport({
  title: "Document de suivi SimuLABle", /* act as the project title */

  header: {
    title: undefined, /* takes page title instead */
    logo: <SimulableLogo className="svg-shadow" />,
    logoAlt: "Logo de SimuLABle"
  },

  cover: {
    title: undefined, /* takes page title instead */
    date: "Mercredi 11 Novembre 2026",
    media: {
      content: <SimulableIcon />,
      href: "https://github.com/ElPotatoCorp/SimuLABle/",
      ariaLabel: "Icon de SimuLABle",
    },
    authors: [
      { firstName: "Eliot", lastName: "NADOUCE BOUORTTE", alias: "Frozen1753", href: "https://github.com/Frozen1753" },
      { firstName: "Noah", lastName: "GAUCHE PEREIRA", alias: "ElPotatoCorp", href: "https://github.com/ElPotatoCorp" },
      { firstName: "Grigor", lastName: "Gasparyan", alias: "GG-003", href: "https://github.com/GG-003" }
    ],
    affiliations: ["IUT Dijon-Auxerre-Nevers — Département Informatique, site de Nevers"],
  },

  toc: {
    title: "Sommaire"
  },

  lof: {
    title: "Liste des figures"
  }

  /*
  You can disable the toc and lof by default:

  toc: false,
  lof: false

  */
});

/* Here is the exact same config as a frontmatter:

  ---
  title: "How to use Report Maker ?" # act as the page title (completes the project title if it exists : "<PageTitle> - <Project Title>")
  header:
    title: "How to use Report Maker ?"
    logo: "./assets/report-maker_logo.svg?react"
    logoAlt: "Logo de Report Maker"
  },
  cover:
      title: "How to use Report Maker ?",
      date: "2026-11-25"
      media:
          href: "https://github.com/Frozen1753/report-maker"
          img: "./assets/report-maker_icon.svg?react"
          alt: "Report Maker Icon"
      authors: 
      -   firstName: "Frozen1753"
          href: "https://github.com/Frozen1753"
      -   firstName: "ElPotatoCorp"
          href: "https://github.com/ElPotatoCorp"
      affiliations:
      -   "Programmers, deadline rushers and over-optimizers"

  toc:
    title: "Table of Content"
  lof:
    title: "List of Figures"
  ---

  You can also disable toc and lof :

  ---
  toc: false
  lof: false
  ---

*/