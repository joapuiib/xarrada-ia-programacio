# FilmAfinitat

Aplicació de demostració: un llistat de pel·lícules. Angular i Node.js.

```bash
./start.sh     # web en http://localhost:4200, API en http://localhost:3000
```

Els cartells es baixen de la Wikipedia amb `node api/baixa-cartells.js` i no es guarden en git.

Tests: `(cd api && npm test)` i `(cd web && npm test -- --watch=false)`.

## Com s'ha generat

Amb Claude Code (model Claude Sonnet 5.5), al llarg d'una conversa. Estos són els prompts més importants, copiats literalment i en orde.

| # | Prompt | Resultat |
|---|---|---|
| 1 | «anem a fer-la amb angular i nodejs» + «anem a fer un filmaffinity» | Catàleg de pel·lícules amb Angular i Node.js |
| 2 | «no faces massa funcionalitats. pots posar de moment un llistat amb les pelis, sense categories» | API i llistat |
| 3 | «pots clonar la interfície de filmafinity?» | Disseny inspirat, amb marca pròpia |
| 4 | «posa pel·lícules actuals amb la seua imatge» | Pel·lícules del 2025 i 2026, amb cartells |
| 5 | «fes també la pàgina del detall de cada película» | Pàgina de detall |
