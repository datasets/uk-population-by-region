The UK had about 69.5 million people in mid-2025. From 1981 to 2025 the East of England, the South West, London, the South East and the East Midlands each grew by about a third; the North East grew by 5% and Scotland by 7%. In the year to mid-2025 London's population fell by about 27,000, while the North West, the East and the South East kept growing. This dataset gives the population of the UK, Great Britain, England, Wales, Scotland, Northern Ireland and England's nine regions for every year from 1981 (from 1992 for the UK and Northern Ireland), from the Office for National Statistics' mid-year estimates.

## What stands out

- **Growth has gone south and east.** From 1981 to 2025 the East grew 36%, the South West 35%, London 34%, the South East 34% and the East Midlands 32%. The North East grew 5%, Scotland 7%, the North West 12% and Wales 13%.
- **London shrank in the year to mid-2025.** Its population fell from 9.15 million in mid-2024 to 9.12 million in mid-2025, its third fall in six years (it also fell in 2020 and 2021). Wales also fell slightly; every other region and country grew.
- **UK growth slowed sharply.** The UK added about 230,000 people in the year to mid-2025 (0.3%), almost all of them in England, after about 670,000 in the year to mid-2024 and 900,000 the year before.
- **London was shrinking in the 1980s.** It fell to 6.7 million in 1988 and has added about 2.4 million since.

## Data

- `data/population-by-year.csv`: one row per area and year: population at 30 June and the percent change from the year before. Areas are the United Kingdom and Great Britain (`total`), England, Wales, Scotland and Northern Ireland (`country`), and England's nine regions (`region`). Regions add up to England and countries to the UK (to Great Britain before 1992, when Northern Ireland is missing); don't add across types, or the United Kingdom and Great Britain rows together.
- `data/growth.csv`: one row per area: population in its first year and in the latest, the percent change between them, and the change in the latest year.

The United Kingdom and Northern Ireland start in 1992 here; the other areas start in 1981.

## Method

ONS mid-year estimates count the usually resident population on 30 June. ONS revises past years after each census, and this dataset takes the series as ONS currently publishes it. ONS warns that the latest changes for Wales and Scotland are small enough that their direction may be revised.

## Source and licence

Office for National Statistics, mid-year population estimates, from the Nomis API (dataset NM_31_1, [Population estimates - local authority based by five year age band](https://www.nomisweb.co.uk/datasets/pestnew)), all persons, all ages; latest release [Population estimates for the UK, England, Wales, Scotland and Northern Ireland: mid-2025](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/annualmidyearpopulationestimates/latest), 1 October 2026. Retrieved 12 December 2026.

Licence: [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Nomis's [copyright page](https://www.nomisweb.co.uk/home/copyright.asp): "anyone wishing to use or re-use ONS material, whether commercially or privately, may do so freely without a specific application for a licence, subject to the conditions of the OGL". Credit: Source: Office for National Statistics licensed under the Open Government Licence v.3.0.

## Upkeep

Living, updated annually. ONS publishes new mid-year estimates once a year; a GitHub Action (`.github/workflows/update.yml`) checks Nomis every week, rebuilds the CSVs with `scripts/build.mjs` when the figures change, checks them against the published version and commits them. The raw Nomis download is kept in `archive/`.
