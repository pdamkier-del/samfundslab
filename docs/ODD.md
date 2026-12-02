# ODD – version 0.1 (design, ikke empirisk kalibreret)
## Overview
Formål: kontrollerede institutionelle kontrafaktiske forsøg, ikke prognoser. Entiteter: agenter (id, færdighed, interesse, formue), samfund (kapital, institutioner, forskningsstatus), fælles verden (opdagelses-DAG). Et trin = et modelår; tid pr. agent = 1 normaliseret enhed. Faste institutioner.
## Design concepts
Emergens: produktion, ulighed, faglig front og teknologi; ingen ideologisk bonus. Heterogenitet og begrænset information. Stokastiske begivenheder nøgles, aldrig global mutable RNG. Samme initialpopulation og verden i parrede forsøg. Ingen faktisk demografi, politiske grupper eller moralsk score i første slice.
## Details
Initialisering: fælles seed, populations- og verdensnøgler. Årlig rækkefølge: arbejd/forskning → produktion → fordeling/skat → forbrug, investering og forskningsbudget → forskningshændelser → verificering → adoption → næste års produktivitet. Tilstande og input i MODEL.md; antagelser i ASSUMPTIONS.md. Faser 1–2 konkretiserer skema og numeriske valg; denne version angiver kontrakten.