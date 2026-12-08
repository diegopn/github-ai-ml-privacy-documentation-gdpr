# Project Blueprint

## Purpose and scope
This R project assembles a reproducible experiment on privacy documentation in public open-source AI/ML repositories. It collects historical repository evidence, applies documented classifications, and prepares analysis and a Quarto publication. The experiment measures documented evidence and does not establish legal compliance.

## Pipeline structure
- main.R is the procedural entry point and composes the requested run.
- config/settings.yml defines parameters and project paths.
- src/app/ coordinates execution; src/config/ reads and validates settings.
- src/clients/ accesses repository APIs; src/selection/ defines the sample.
- src/collection/ obtains historical snapshots and documents.
- src/domain/ contains classification rules; src/data/ shapes analysis records.
- src/analysis/ and src/reporting/ produce statistics, tables, figures, and reports.
- src/storage/ manages inputs and outputs; src/shared/ contains scalar helpers.
- inputs/ contains sample material, checkpoints, and references; outputs/ contains derived artifacts.
- index.qmd and site/ provide the Quarto publication; tests/ contains pipeline and calculation contracts.

## Reproducibility and interpretation
Keep collection cutoffs, the sample manifest, evidence sources, and generated outputs traceable. Secrets remain in local environment configuration. Interpret a missing document as missing collected evidence under the protocol, not as proof that a repository failed a legal obligation.
