# Sistema de diseño — MichiLog

## Dirección de marca

Diario editorial cálido y sereno. La interfaz prioriza fotografías y recuerdos, con una voz cercana y adulta. El isotipo es una huella geométrica simplificada; evitar ilustración caricaturesca.

## Colores

| Token         | Hex       | Uso                       |
| ------------- | --------- | ------------------------- |
| Canvas        | `#FAF6F0` | Fondo general             |
| Surface       | `#FFFDF9` | Tarjetas y superficies    |
| Ink           | `#2A2320` | Texto principal           |
| Muted         | `#746A63` | Texto secundario          |
| Primary       | `#D97757` | Acción principal          |
| Primary hover | `#BF6043` | Hover de acción           |
| Sage          | `#7A8B6F` | Estados positivos y apoyo |
| Mustard       | `#C5A45D` | Acento secundario         |
| Blush         | `#F1DFD7` | Selección y fondos suaves |
| Border        | `#E9DFD5` | Bordes                    |

Modo oscuro: fondo `#1A1614`, superficies `#25201D`, texto `#FAF6F0`, acento terracota desaturado `#E9A187`, salvia `#A0AE96`. Antes de habilitarlo globalmente se validará contraste AA en todos los estados.

## Tipografía

- Display: Fraunces, peso 500–700. Uso en titulares y momentos editoriales.
- UI/cuerpo: Inter, 400–700. Legible, neutral y con métricas compactas.
- Fallbacks: Georgia y system-ui. Mantener `font-display` y `font-sans` como tokens.

## Escala

Sistema base de 4 px: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80. Márgenes generosos; en móvil reducir espacios sin comprimir controles.

## Radios y sombras

- Control: 10 px.
- Tarjeta: 20 px.
- Superficie destacada: 24 px.
- Sombra cálida y difusa: `0 12px 36px rgb(42 35 32 / 7%)`.

## Motion

Transiciones de 150–300 ms; entrada base 240 ms con desplazamiento máximo de 6 px. Respetar `prefers-reduced-motion`; no usar movimiento para comunicar información esencial.

## Estados de interfaz

Diseñar explícitamente: default, hover, focus-visible, active, disabled, loading, error, empty y success. Foco visible de 3 px; mensajes de error accionables; estados vacíos invitan a una acción concreta.

## Accesibilidad y responsive

Objetivo WCAG 2.2 AA. Contraste mínimo AA, teclado completo, etiquetas y nombres accesibles, objetivos táctiles cómodos. Mobile-first y pruebas a 360, 768, 1024 y 1440 px. Los textos deben tolerar expansión de traducción sin truncar acciones importantes.

## Marca

Archivos SVG en `public/brand/`: isotipo, logotipo horizontal, monocromo y variante dark mode. El diseño actual es una primera propuesta de Fase 0 y se puede refinar antes de congelar la marca.
