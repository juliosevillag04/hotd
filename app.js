/* =========================================================================
   LINAJE TARGARYEN · SIMULADOR INTERACTIVO — app.js
   Módulos: Portraits · Data · State · Graph · Camera · Renderer · Focus
            Dossier · Kinship · Panels · Search · Guide · Input · init
   Contenido: hasta el final de la Temporada 2 de House of the Dragon.
   ========================================================================= */
(() => {
  "use strict";

  /* =======================================================================
     1. PORTRAITS — generador de retratos ilustrados SVG (100 % offline)
     ======================================================================= */
  const Portraits = (() => {
    function build(cid, o = {}) {
      const bg1 = o.bg1 || "#5a1414", bg2 = o.bg2 || "#1b0606", rim = o.rim || "#9e2d2d";
      const skin = o.skin || "#dfb999", skinSh = o.skinSh || "#b68866", skinHi = o.skinHi || "#f2d4b8";
      const hair = o.hair || "#e4dfd2", hairSh = o.hairSh || "#a69e8c", hairHi = o.hairHi || "#faf7ef";
      const style = o.style || "long_wavy", gender = o.gender || "M", age = o.age || "adult";
      const beard = o.beard || "none", crown = o.crown || "none", expr = o.expr || "stern";
      const outfit1 = o.outfit1 || "#1b181d", outfit2 = o.outfit2 || "#7d1c1c", trim = o.trim || "#cfa654";
      const eyePatch = !!o.eyePatch;
      const eyeL = o.eye === "hetero" ? "#7b5cc4" : (o.eye || "#6a5acd");
      const eyeR = o.eye === "hetero" ? "#3d8b55" : (o.eye || "#6a5acd");

      const jaw = age === "child"
        ? "M 64 96 C 64 130, 80 150, 100 150 C 120 150, 136 130, 136 96 C 136 68, 122 54, 100 54 C 78 54, 64 68, 64 96 Z"
        : (gender === "F"
            ? "M 66 94 C 66 124, 80 148, 100 150 C 120 148, 134 124, 134 94 C 134 62, 120 48, 100 48 C 80 48, 66 62, 66 94 Z"
            : "M 62 92 C 62 125, 76 147, 90 152 L 110 152 C 124 147, 138 125, 138 92 C 138 59, 123 45, 100 45 C 77 45, 62 59, 62 92 Z");
      const nw = (gender === "F" || age === "child") ? 13 : 17;

      let backHair = "";
      if (style === "locs") {
        backHair = `<path d="M 42 82 C 36 128, 34 170, 40 200 L 160 200 C 166 170, 164 128, 158 82 C 154 40, 132 24, 100 24 C 68 24, 46 40, 42 82 Z" fill="url(#hg_${cid})"/>
          <path d="M 48 80 L 42 195 M 57 82 L 53 196 M 66 86 L 64 196 M 152 80 L 158 195 M 143 82 L 147 196 M 134 86 L 136 196" stroke="${hairSh}" stroke-width="3.2" opacity="0.72"/>`;
      } else if (["long_wavy", "warrior_braid", "royal_updo"].includes(style)) {
        backHair = `<path d="M 46 86 C 42 128, 36 168, 44 198 L 156 198 C 164 168, 158 128, 154 86 C 150 42, 132 28, 100 28 C 68 28, 50 42, 46 86 Z" fill="url(#hg_${cid})"/>
          <path d="M 54 110 C 48 144, 46 174, 52 195 M 146 110 C 152 144, 154 174, 148 195" stroke="${hairSh}" stroke-width="2.2" fill="none" opacity="0.6"/>`;
      } else if (style === "septa_veil") {
        backHair = `<path d="M 40 94 C 34 136, 30 172, 36 200 L 164 200 C 170 172, 166 136, 160 94 C 156 44, 134 26, 100 26 C 66 26, 44 44, 40 94 Z" fill="#dcd9d0" stroke="#9d998d" stroke-width="2"/>`;
      } else if (style === "maester_hood") {
        backHair = `<path d="M 44 92 C 38 136, 36 174, 42 200 L 158 200 C 164 174, 162 136, 156 92 C 152 46, 132 28, 100 28 C 68 28, 48 46, 44 92 Z" fill="#4e4b47" stroke="#2c2a27" stroke-width="2"/>`;
      } else if (["medium_waves", "swept_back", "sleek_long"].includes(style)) {
        backHair = `<path d="M 49 86 C 45 124, 47 156, 55 184 L 145 184 C 153 156, 155 124, 151 86 C 148 44, 130 30, 100 30 C 70 30, 52 44, 49 86 Z" fill="url(#hg_${cid})"/>`;
      } else {
        backHair = `<path d="M 55 86 C 53 108, 56 126, 62 138 L 138 138 C 144 126, 147 108, 145 86 C 144 46, 126 32, 100 32 C 74 32, 56 46, 55 86 Z" fill="url(#hg_${cid})"/>`;
      }

      let frontHair = "";
      if (style === "locs") {
        frontHair = `<path d="M 54 90 C 52 50, 72 32, 100 32 C 128 32, 148 50, 146 90 C 140 68, 126 56, 100 56 C 74 56, 60 68, 54 90 Z" fill="url(#hg_${cid})"/>
          <path d="M 64 46 Q 74 40 82 54 M 84 40 Q 94 36 98 54 M 116 40 Q 106 36 102 54 M 136 46 Q 126 40 118 54" stroke="${hairSh}" stroke-width="2.4" fill="none" opacity="0.65"/>`;
      } else if (style === "warrior_braid") {
        frontHair = `<path d="M 58 88 C 58 56, 74 38, 100 38 C 126 38, 142 56, 142 88 C 138 72, 126 60, 100 58 C 74 60, 62 72, 58 88 Z" fill="url(#hg_${cid})"/>
          <path d="M 60 80 C 54 108, 52 138, 58 172 M 140 80 C 146 108, 148 138, 142 172" stroke="${hair}" stroke-width="11" stroke-linecap="round" fill="none"/>`;
      } else if (style === "septa_veil") {
        frontHair = `<path d="M 54 96 C 54 58, 72 40, 100 40 C 128 40, 146 58, 146 96 C 146 114, 140 132, 134 148 L 146 154 C 152 132, 156 110, 156 88 C 156 46, 134 28, 100 28 C 66 28, 44 46, 44 88 C 44 110, 48 132, 54 154 L 66 148 C 60 132, 54 114, 54 96 Z" fill="#ebe7dc" stroke="#a6a091" stroke-width="1.5"/>`;
      } else if (style === "curls_short") {
        frontHair = `<path d="M 56 88 C 54 54, 72 34, 100 34 C 128 34, 146 54, 144 88 C 138 74, 130 62, 116 62 C 106 62, 102 68, 96 64 C 86 58, 70 64, 56 88 Z" fill="url(#hg_${cid})"/>`;
      } else if (style === "child_soft") {
        frontHair = `<path d="M 60 92 C 60 58, 76 42, 100 42 C 124 42, 140 58, 140 92 C 134 76, 122 66, 100 66 C 78 66, 66 76, 60 92 Z" fill="url(#hg_${cid})"/>`;
      } else {
        frontHair = `<path d="M 56 92 C 56 54, 74 36, 100 36 C 126 36, 144 54, 144 92 C 138 72, 126 60, 100 58 C 74 60, 62 72, 56 92 Z" fill="url(#hg_${cid})"/>
          <path d="M 64 76 C 58 98, 56 122, 60 144 M 136 76 C 142 98, 144 122, 140 144" stroke="${hairHi}" stroke-width="2.6" fill="none" opacity="0.45"/>`;
      }

      const brows = expr === "fierce"
        ? `<path d="M 73 86 Q 83 84 93 90 M 127 86 Q 117 84 107 90" stroke="${hairSh}" stroke-width="3.1" stroke-linecap="round" fill="none"/>`
        : `<path d="M 74 87 Q 84 82 93 86 M 126 87 Q 116 82 107 86" stroke="${hairSh}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
      const mouth = expr === "fierce"
        ? `<path d="M 88 128 Q 100 125 112 128" stroke="#6d3a34" stroke-width="2.3" stroke-linecap="round" fill="none"/>`
        : `<path d="M 88 127 Q 100 131 112 127" stroke="#85453d" stroke-width="2.1" stroke-linecap="round" fill="none"/>`;

      let beardSvg = "";
      if (beard === "full_long") {
        beardSvg = `<path d="M 65 112 C 64 148, 76 184, 100 192 C 124 184, 136 148, 135 112 C 128 134, 118 142, 100 142 C 82 142, 72 134, 65 112 Z" fill="url(#hg_${cid})"/>
          <path d="M 82 124 Q 100 116 118 124 Q 108 132 100 128 Q 92 132 82 124 Z" fill="${hairHi}"/>`;
      } else if (beard === "royal_trim" || beard === "heavy") {
        beardSvg = `<path d="M 65 112 C 66 142, 80 157, 100 158 C 120 157, 134 142, 135 112 C 128 132, 116 142, 100 142 C 84 142, 72 132, 65 112 Z" fill="url(#hg_${cid})" opacity="0.93"/>
          <path d="M 84 123 Q 100 118 116 123 Q 107 129 100 126 Q 93 129 84 123 Z" fill="${hairSh}"/>`;
      } else if (beard === "short" || beard === "stubble") {
        beardSvg = `<path d="M 68 121 C 72 144, 84 154, 100 155 C 116 154, 128 144, 132 121 C 124 138, 114 145, 100 145 C 86 145, 76 138, 68 121 Z" fill="${hairSh}" opacity="${beard === 'short' ? 0.65 : 0.28}"/>`;
      }

      let crownSvg = "";
      if (crown === "conqueror") {
        crownSvg = `<path d="M 59 64 L 64 46 L 76 54 L 88 42 L 100 50 L 112 42 L 124 54 L 136 46 L 141 64 Q 100 70 59 64 Z" fill="#3a3d42" stroke="#181a1d" stroke-width="2"/>
          <rect x="95" y="52" width="10" height="10" rx="1" fill="#b81424" stroke="#f0a0a8" stroke-width="0.9"/>`;
      } else if (crown === "seven_point") {
        crownSvg = `<path d="M 60 64 L 64 44 L 74 54 L 82 40 L 92 52 L 100 36 L 108 52 L 118 40 L 126 54 L 136 44 L 140 64 Q 100 69 60 64 Z" fill="#d4af52" stroke="#6e5418" stroke-width="1.8"/>
          <circle cx="100" cy="56" r="3.4" fill="#c92434"/><circle cx="83" cy="57" r="2.5" fill="#2e72b8"/><circle cx="117" cy="57" r="2.5" fill="#2d9454"/>`;
      } else if (crown === "gold_king" || crown === "queen_gold") {
        crownSvg = `<path d="M 61 63 L 67 46 L 83 54 L 100 40 L 117 54 L 133 46 L 139 63 Q 100 68 61 63 Z" fill="#dfb758" stroke="#705519" stroke-width="1.6"/>
          <circle cx="100" cy="54" r="3.2" fill="#b81b2c"/>`;
      } else if (crown === "circlet_silver" || crown === "circlet_gold") {
        const cc = crown === "circlet_silver" ? "#d4d8df" : "#e0ba60";
        crownSvg = `<path d="M 64 64 Q 100 56 136 64 Q 100 61 64 64 Z" fill="${cc}" stroke="#595959" stroke-width="1.4"/>
          <circle cx="100" cy="59" r="3" fill="#b81d2c"/>`;
      } else if (crown === "maester_chain") {
        crownSvg = `<path d="M 64 166 Q 100 184 136 166" stroke="#b5a689" stroke-width="5.5" stroke-dasharray="6 3" fill="none"/>`;
      }

      const patchSvg = eyePatch
        ? `<path d="M 62 78 L 136 104" stroke="#141214" stroke-width="4.5"/><ellipse cx="117" cy="98" rx="13" ry="10.5" fill="#18151a" stroke="#474047" stroke-width="1.5"/>`
        : "";

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <defs>
          <radialGradient id="bg_${cid}" cx="50%" cy="38%" r="65%"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></radialGradient>
          <linearGradient id="sk_${cid}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${skinHi}"/><stop offset="55%" stop-color="${skin}"/><stop offset="100%" stop-color="${skinSh}"/></linearGradient>
          <linearGradient id="hg_${cid}" x1="20%" y1="0%" x2="80%" y2="100%"><stop offset="0%" stop-color="${hairHi}"/><stop offset="55%" stop-color="${hair}"/><stop offset="100%" stop-color="${hairSh}"/></linearGradient>
          <clipPath id="cp_${cid}"><circle cx="100" cy="100" r="98"/></clipPath>
        </defs>
        <g clip-path="url(#cp_${cid})">
          <rect width="200" height="200" fill="url(#bg_${cid})"/>
          ${backHair}
          <path d="M 24 202 C 28 166, 56 152, 82 148 L 118 148 C 144 152, 172 166, 176 202 Z" fill="${outfit1}" stroke="#0e0c0d" stroke-width="2"/>
          <path d="M 74 150 L 100 186 L 126 150 L 116 148 L 100 172 L 84 148 Z" fill="${outfit2}"/>
          <path d="M 72 151 L 100 188 L 128 151" fill="none" stroke="${trim}" stroke-width="2.4"/>
          <path d="M ${100 - nw} 134 L ${100 - nw - 2} 158 Q 100 168 ${100 + nw + 2} 158 L ${100 + nw} 134 Z" fill="url(#sk_${cid})"/>
          <ellipse cx="64" cy="103" rx="5.5" ry="10" fill="${skin}"/><ellipse cx="136" cy="103" rx="5.5" ry="10" fill="${skinSh}"/>
          <path d="${jaw}" fill="url(#sk_${cid})" stroke="${skinSh}" stroke-width="1.2"/>
          <ellipse cx="83" cy="98" rx="9" ry="5" fill="#f7f4ee"/><ellipse cx="117" cy="98" rx="9" ry="5" fill="#f7f4ee"/>
          <circle cx="83.5" cy="98" r="4" fill="${eyeL}"/><circle cx="116.5" cy="98" r="4" fill="${eyeR}"/>
          <circle cx="83.5" cy="98" r="2" fill="#141114"/><circle cx="116.5" cy="98" r="2" fill="#141114"/>
          <circle cx="85" cy="96.5" r="1.2" fill="#fff"/><circle cx="118" cy="96.5" r="1.2" fill="#fff"/>
          <path d="M 73 97 Q 83 91 93 97 M 107 97 Q 117 91 127 97" stroke="#2c201b" stroke-width="1.9" fill="none"/>
          ${brows}
          <path d="M 100 95 L 97.5 113 Q 100 116 103 113" stroke="${skinSh}" stroke-width="1.8" fill="none"/>
          ${mouth}
          ${beardSvg}
          ${frontHair}
          ${patchSvg}
          ${crownSvg}
        </g>
        <circle cx="100" cy="100" r="97.5" fill="none" stroke="${rim}" stroke-width="3.5"/>
      </svg>`;
      return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }
    return { build };
  })();

  /* =======================================================================
     2. DATA — 51 personajes · uniones · generaciones (sin spoilers post-T2)
     ======================================================================= */
  const Data = (() => {
    const Y = { 1: 150, 2: 410, 3: 680, 4: 980, 5: 1300, 6: 1650, 7: 2010 };
    const VEL_SKIN = { skin: "#9e6b4b", skinSh: "#6e462d", skinHi: "#bd8866" };

    const PEOPLE = [
      // GEN 1
      { id:"visenya", name:"Visenya Targaryen", short:"Visenya", title:"Reina Conquistadora", house:"Targaryen", gen:1, faction:"historic", gender:"F", king:false, dragon:"Vhagar", x:1000, y:Y[1],
        bio:"Hermana mayor y esposa de Aegon I. Guerrera formidable, portadora de Hermana Oscura y primera jinete de Vhagar. Madre de Maegor I.",
        art:{ style:"warrior_braid", gender:"F", crown:"circlet_silver", expr:"fierce", outfit2:"#781720" } },
      { id:"aegon1", name:"Aegon I Targaryen", short:"Aegon I", title:"El Conquistador · 1.º Rey", house:"Targaryen", gen:1, faction:"historic", gender:"M", king:true, dragon:"Balerion", x:1240, y:Y[1],
        bio:"Fundador de la dinastía en Poniente y forjador del Trono de Hierro. Conquistó seis de los Siete Reinos junto a Visenya y Rhaenys montando a Balerion.",
        art:{ bg1:"#6e1616", style:"medium_waves", beard:"stubble", crown:"conqueror", expr:"fierce" } },
      { id:"rhaenys1", name:"Rhaenys Targaryen", short:"Rhaenys (Conq.)", title:"Reina Conquistadora", house:"Targaryen", gen:1, faction:"historic", gender:"F", king:false, dragon:"Meraxes", x:1480, y:Y[1],
        bio:"Hermana menor y esposa de Aegon I. Jinete de Meraxes y madre de Aenys I, de quien desciende toda la rama posterior de la dinastía.",
        art:{ bg1:"#6e1a24", style:"long_wavy", gender:"F", crown:"circlet_gold", expr:"warm", outfit2:"#9c2230" } },

      // GEN 2
      { id:"maegor1", name:"Maegor I Targaryen", short:"Maegor I", title:"El Cruel · 3.º Rey (Sin hijos)", house:"Targaryen", gen:2, faction:"historic", gender:"M", king:true, dragon:"Balerion", x:1080, y:Y[2],
        bio:"Hijo de Aegon I y Visenya. Reinó tras Aenys I con mano de hierro y ordenó construir la Fortaleza Roja. Murió sin descendencia.",
        art:{ bg1:"#4a0b0b", style:"short_king", beard:"heavy", crown:"conqueror", expr:"fierce" } },
      { id:"aenys1", name:"Aenys I Targaryen", short:"Aenys I", title:"2.º Rey de los Siete Reinos", house:"Targaryen", gen:2, faction:"historic", gender:"M", king:true, dragon:"Azogue (Quicksilver)", x:1360, y:Y[2],
        bio:"Hijo de Aegon I y Rhaenys. De carácter amable, enfrentó revueltas de la Fe Militante. Padre de Jaehaerys I y Alysanne.",
        art:{ bg1:"#631b18", style:"curls_short", beard:"royal_trim", crown:"gold_king", expr:"warm" } },
      { id:"alyssa_velaryon", name:"Alyssa Velaryon", short:"Alyssa Velaryon", title:"Reina Consorte", house:"Velaryon", gen:2, faction:"velaryon", gender:"F", king:false, dragon:null, x:1600, y:Y[2],
        bio:"Noble de Casa Velaryon y esposa del rey Aenys I. Protegió a sus hijos durante el reinado de Maegor y fue regente al inicio del gobierno de Jaehaerys I.",
        art:{ bg1:"#174957", bg2:"#071920", rim:"#2c758a", style:"royal_updo", gender:"F", eye:"#4b89a8", crown:"circlet_silver", outfit1:"#12303b", outfit2:"#1e596b" } },

      // GEN 3
      { id:"rhaena_g2", name:"Rhaena Targaryen", short:"Rhaena", title:"Princesa · Hija de Aenys I", house:"Targaryen", gen:3, faction:"historic", gender:"F", king:false, dragon:"Sueñafuego (Dreamfyre)", x:840, y:Y[3],
        bio:"Primogénita de Aenys I y Alyssa Velaryon. Primera jinete de Sueñafuego (Dreamfyre).",
        art:{ style:"long_wavy", gender:"F", crown:"circlet_gold" } },
      { id:"aegon_uncrowned", name:"Aegon Targaryen", short:"Aegon (Sin Corona)", title:"Heredero de Aenys I", house:"Targaryen", gen:3, faction:"historic", gender:"M", king:false, dragon:"Azogue (Quicksilver)", x:1060, y:Y[3],
        bio:"Hijo mayor varón de Aenys I, llamado 'el Sin Corona' por no llegar a gobernar tras la usurpación de su tío Maegor I.",
        art:{ style:"short_king", age:"young" } },
      { id:"viserys_g2", name:"Viserys Targaryen", short:"Viserys (h. Aenys)", title:"Príncipe · Hijo de Aenys I", house:"Targaryen", gen:3, faction:"historic", gender:"M", king:false, dragon:null, x:1270, y:Y[3],
        bio:"Segundo hijo varón de Aenys I y Alyssa Velaryon. Falleció joven durante el conflicto contra Maegor I.",
        art:{ style:"curls_short", age:"young" } },
      { id:"jaehaerys1", name:"Jaehaerys I Targaryen", short:"Jaehaerys I", title:"El Viejo Rey · 4.º Rey", house:"Targaryen", gen:3, faction:"historic", gender:"M", king:true, dragon:"Vermithor", x:1500, y:Y[3],
        bio:"El rey más longevo y pacífico de la dinastía. Convocó el Gran Consejo del 101 d.C. (visto en el episodio 1 de HOTD) donde los señores eligieron a Viserys I sobre Rhaenys.",
        art:{ bg1:"#6e2814", rim:"#c99b3c", hair:"#f2f0e8", hairSh:"#b8b4a8", style:"long_wavy", beard:"full_long", crown:"seven_point" } },
      { id:"alysanne", name:"Alysanne Targaryen", short:"Reina Alysanne", title:"La Bondadosa Reina", house:"Targaryen", gen:3, faction:"historic", gender:"F", king:false, dragon:"Ala de Plata (Silverwing)", x:1740, y:Y[3],
        bio:"Hermana y esposa de Jaehaerys I. Muy querida por el pueblo y madre de trece hijos, incluidos Aemon, Baelon y Daella.",
        art:{ bg1:"#692a1e", rim:"#c79e46", hair:"#efeae0", style:"royal_updo", gender:"F", eye:"#4678b5", crown:"queen_gold" } },
      { id:"vaella_g2", name:"Vaella Targaryen", short:"Vaella", title:"Princesa · Hija de Aenys I", house:"Targaryen", gen:3, faction:"historic", gender:"F", king:false, dragon:null, x:1970, y:Y[3],
        bio:"Hija menor de Aenys I y Alyssa Velaryon. Falleció siendo bebé.",
        art:{ style:"child_soft", gender:"F", age:"child" } },

      // GEN 4 (Hijos de Jaehaerys I)
      { id:"jocelyn_baratheon", name:"Lady Jocelyn Baratheon", short:"Jocelyn Baratheon", title:"Esposa de Aemon", house:"Baratheon", gen:4, faction:"historic", gender:"F", king:false, dragon:null, x:260, y:Y[4],
        bio:"Noble de la Casa Baratheon de Bastión de Tormentas. Esposa del príncipe Aemon Targaryen y madre de la princesa Rhaenys.",
        art:{ bg1:"#5e4612", bg2:"#1c1404", rim:"#b88c28", hair:"#1f1d1d", hairSh:"#0d0c0c", hairHi:"#474343", style:"long_wavy", gender:"F", eye:"#2e67a6", crown:"circlet_gold", outfit2:"#946f18" } },
      { id:"aemon", name:"Príncipe Aemon Targaryen", short:"Príncipe Aemon", title:"Heredero de Jaehaerys I", house:"Targaryen", gen:4, faction:"historic", gender:"M", king:false, dragon:"Caraxes", x:480, y:Y[4],
        bio:"Hijo mayor superviviente de Jaehaerys I y Alysanne. Padre de la princesa Rhaenys y primer jinete de Caraxes.",
        art:{ style:"swept_back", beard:"stubble", crown:"circlet_gold" } },
      { id:"baelon", name:"Príncipe Baelon Targaryen", short:"Príncipe Baelon", title:"Padre de Viserys y Daemon", house:"Targaryen", gen:4, faction:"historic", gender:"M", king:false, dragon:"Vhagar", x:920, y:Y[4],
        bio:"Segundo hijo varón adulto de Jaehaerys I y Alysanne. Padre de Viserys I y Daemon.",
        art:{ style:"medium_waves", beard:"short", expr:"fierce" } },
      { id:"alyssa_targaryen", name:"Princesa Alyssa Targaryen", short:"Alyssa Targaryen", title:"Esposa de Baelon", house:"Targaryen", gen:4, faction:"historic", gender:"F", king:false, dragon:"Meleys", x:1150, y:Y[4],
        bio:"Hija de Jaehaerys I y Alysanne, casada con su hermano Baelon. Famosa por tener un ojo violeta y otro verde. Madre de Viserys I y Daemon.",
        art:{ hair:"#d9cda8", hairSh:"#9e9069", style:"medium_waves", gender:"F", eye:"hetero" } },
      { id:"daella", name:"Princesa Daella Targaryen", short:"Princesa Daella", title:"Madre de Aemma Arryn", house:"Targaryen", gen:4, faction:"arryn", gender:"F", king:false, dragon:null, x:1460, y:Y[4],
        bio:"Hija de Jaehaerys I y Alysanne. Se casó con Lord Rodrik Arryn del Valle y dio a luz a Aemma Arryn, explicando la sangre Targaryen de la primera esposa de Viserys I.",
        art:{ bg1:"#2b4263", bg2:"#0c1524", rim:"#4c73ab", style:"long_wavy", gender:"F", outfit1:"#1c2a40", outfit2:"#3b5e8c" } },
      { id:"rodrik_arryn", name:"Lord Rodrik Arryn", short:"Rodrik Arryn", title:"Señor del Nido de Águilas", house:"Arryn", gen:4, faction:"arryn", gender:"M", king:false, dragon:null, x:1690, y:Y[4],
        bio:"Señor del Valle y esposo de la princesa Daella Targaryen. Padre de la reina Aemma Arryn y abuelo materno de Rhaenyra.",
        art:{ bg1:"#1f3f66", bg2:"#081424", rim:"#3d73b3", hair:"#695c50", hairSh:"#3d352e", style:"short_king", eye:"#386494", beard:"royal_trim", outfit1:"#142740", outfit2:"#2b5587" } },

      // Otros 9 hijos de Jaehaerys I (opcionales)
      { id:"aegon_g3", name:"Aegon Targaryen", short:"Aegon (h. Jaeh.)", title:"1.º hijo de Jaehaerys I", house:"Targaryen", gen:4, faction:"historic", gender:"M", king:false, dragon:null, x:2000, y:Y[4], optional:"jaehaerys_all", bio:"Primogénito de Jaehaerys I y Alysanne. Falleció bebé.", art:{ style:"child_soft", age:"child" } },
      { id:"daenerys_g3", name:"Daenerys Targaryen", short:"Daenerys (h. Jaeh.)", title:"Hija de Jaehaerys I", house:"Targaryen", gen:4, faction:"historic", gender:"F", king:false, dragon:null, x:2190, y:Y[4], optional:"jaehaerys_all", bio:"Hija mayor de Jaehaerys I y Alysanne. Murió de niña.", art:{ style:"child_soft", gender:"F", age:"child" } },
      { id:"maegelle", name:"Septa Maegelle", short:"Maegelle", title:"Septa de la Fe", house:"Targaryen", gen:4, faction:"historic", gender:"F", king:false, dragon:null, x:2380, y:Y[4], optional:"jaehaerys_all", bio:"Hija de Jaehaerys I dedicada a la Fe de los Siete.", art:{ bg1:"#3c3a36", rim:"#8a8579", style:"septa_veil", gender:"F", outfit1:"#d9d4c7", outfit2:"#a8a294" } },
      { id:"vaegon", name:"Archimaestre Vaegon", short:"Vaegon", title:"Archimaestre · Ciudadela", house:"Targaryen", gen:4, faction:"historic", gender:"M", king:false, dragon:null, x:2570, y:Y[4], optional:"jaehaerys_all", bio:"Hijo estudioso de Jaehaerys I que rechazó el trono para ser archimaestre. Sugirió el Gran Consejo del 101.", art:{ bg1:"#383530", rim:"#7d7668", style:"maester_hood", crown:"maester_chain", outfit1:"#423f3b", outfit2:"#2b2926" } },
      { id:"saera", name:"Saera Targaryen", short:"Saera", title:"Exiliada en Essos", house:"Targaryen", gen:4, faction:"historic", gender:"F", king:false, dragon:null, x:2760, y:Y[4], optional:"jaehaerys_all", bio:"Hija rebelde de Jaehaerys I y Alysanne que huyó a las Ciudades Libres.", art:{ bg1:"#661831", style:"long_wavy", gender:"F", expr:"fierce" } },
      { id:"viserra", name:"Viserra Targaryen", short:"Viserra", title:"Hija de Jaehaerys I", house:"Targaryen", gen:4, faction:"historic", gender:"F", king:false, dragon:null, x:2950, y:Y[4], optional:"jaehaerys_all", bio:"Hija de Jaehaerys I que murió joven en Desembarco del Rey.", art:{ style:"royal_updo", gender:"F", crown:"circlet_silver" } },
      { id:"gaemon_g3", name:"Gaemon Targaryen", short:"Gaemon", title:"Hijo de Jaehaerys I", house:"Targaryen", gen:4, faction:"historic", gender:"M", king:false, dragon:null, x:3140, y:Y[4], optional:"jaehaerys_all", bio:"Hijo de Jaehaerys I que falleció en la infancia.", art:{ style:"child_soft", age:"child" } },
      { id:"valerion_g3", name:"Valerion Targaryen", short:"Valerion", title:"Hijo de Jaehaerys I", house:"Targaryen", gen:4, faction:"historic", gender:"M", king:false, dragon:null, x:3330, y:Y[4], optional:"jaehaerys_all", bio:"Hijo de Jaehaerys I que falleció bebé.", art:{ style:"child_soft", age:"child" } },
      { id:"gael", name:"Gael Targaryen", short:"Gael", title:"La Hija del Invierno", house:"Targaryen", gen:4, faction:"historic", gender:"F", king:false, dragon:null, x:3520, y:Y[4], optional:"jaehaerys_all", bio:"La menor de los trece hijos de Jaehaerys I y Alysanne.", art:{ style:"long_wavy", gender:"F" } },

      // GEN 5 (Era de Viserys I)
      { id:"corlys", name:"Lord Corlys Velaryon", short:"Corlys Velaryon", title:"La Serpiente Marina · Mano de Rhaenyra", house:"Velaryon", gen:5, faction:"black", gender:"M", king:false, dragon:null, x:260, y:Y[5],
        bio:"Señor de Marcaderiva y comandante de la flota Velaryon. Esposo de Rhaenys y padre de Laena y Laenor. Al final de la T2 sirve como Mano de la Reina Rhaenyra.",
        art:{ ...VEL_SKIN, bg1:"#134654", bg2:"#06171d", rim:"#34a2bd", hair:"#ecebe4", style:"locs", beard:"royal_trim", eye:"#4a3b31", outfit1:"#0e2a33", outfit2:"#1d5a6e" } },
      { id:"rhaenys_tqwn", name:"Princesa Rhaenys Targaryen", short:"Princesa Rhaenys", title:"La Reina que Nunca Fue", house:"Targaryen", gen:5, faction:"black", gender:"F", king:false, dragon:"Meleys", x:480, y:Y[5],
        bio:"Hija única de Aemon y Jocelyn Baratheon. Descartada en el Gran Consejo del 101. Fiel defensora del Bando Negro; cayó junto a Meleys en Reposo del Grajo (T2).",
        art:{ bg1:"#69171e", style:"royal_updo", gender:"F", crown:"circlet_gold", outfit1:"#241f24", outfit2:"#8a1e28" } },
      { id:"rhea_royce", name:"Lady Rhea Royce", short:"Rhea Royce", title:"1.ª esposa de Daemon (Sin hijos)", house:"Royce", gen:5, faction:"historic", gender:"F", king:false, dragon:null, x:700, y:Y[5], optional:"rhea_royce",
        bio:"Señora de Piedra de las Runas en el Valle y primera esposa de Daemon Targaryen. Matrimonio sin hijos; murió en la T1.",
        art:{ bg1:"#4a3119", bg2:"#170e07", rim:"#9c6b35", hair:"#362218", hairSh:"#1c100b", style:"medium_waves", gender:"F", eye:"#4d3a28", expr:"fierce", outfit2:"#784f26" } },
      { id:"daemon", name:"Príncipe Daemon Targaryen", short:"Príncipe Daemon", title:"Príncipe Consorte · Bando Negro", house:"Targaryen", gen:5, faction:"black", gender:"M", king:false, dragon:"Caraxes", x:960, y:Y[5],
        bio:"Hermano menor de Viserys I y jinete de Caraxes. Casado con Rhea Royce, luego Laena Velaryon (Baela y Rhaena) y después su sobrina Rhaenyra (Aegon el Joven y Viserys). Al final de la T2 reúne un ejército en Harrenhal.",
        art:{ bg1:"#6e141b", rim:"#d93848", style:"sleek_long", expr:"fierce", outfit1:"#141316", outfit2:"#7a141d" } },
      { id:"aemma", name:"Reina Aemma Arryn", short:"Aemma Arryn", title:"1.ª esposa de Viserys I", house:"Arryn", gen:5, faction:"arryn", gender:"F", king:false, dragon:null, x:1460, y:Y[5],
        bio:"Hija de Daella Targaryen y Rodrik Arryn, prima hermana y primera esposa de Viserys I. Madre de Rhaenyra; murió en el parto en el episodio 1.",
        art:{ bg1:"#253d5c", bg2:"#0a1320", rim:"#5b9bd5", style:"royal_updo", gender:"F", eye:"#5a7da8", outfit1:"#1a2b40", outfit2:"#375a85" } },
      { id:"viserys1", name:"Rey Viserys I Targaryen", short:"Rey Viserys I", title:"5.º Rey de los Siete Reinos", house:"Targaryen", gen:5, faction:"historic", gender:"M", king:true, dragon:"Balerion (antiguo)", x:1690, y:Y[5],
        bio:"Elegido en el Gran Consejo del 101. Nombró heredera a su hija Rhaenyra y mantuvo esa decisión tras casarse con Alicent. Su muerte al final de la T1 desató la guerra civil.",
        art:{ bg1:"#661a1a", rim:"#d9b15f", style:"medium_waves", beard:"short", crown:"gold_king" } },
      { id:"alicent", name:"Reina Alicent Hightower", short:"Alicent Hightower", title:"2.ª esposa de Viserys I · Reina Viuda", house:"Hightower", gen:5, faction:"green", gender:"F", king:false, dragon:null, x:1920, y:Y[5],
        bio:"Hija de Otto Hightower y segunda esposa de Viserys I. Madre de Aegon II, Helaena, Aemond y Daeron. Al final de la T2 busca una salida desesperada en Rocadragón.",
        art:{ bg1:"#184a2d", bg2:"#071a0f", rim:"#38a86b", hair:"#6e311f", hairSh:"#3d170d", hairHi:"#994932", style:"long_wavy", gender:"F", eye:"#523a29", outfit1:"#12301e", outfit2:"#256b42" } },

      // GEN 6 (Protagonistas de la Danza)
      { id:"laena", name:"Lady Laena Velaryon", short:"Laena Velaryon", title:"2.ª esposa de Daemon", house:"Velaryon", gen:6, faction:"black", gender:"F", king:false, dragon:"Vhagar (antes de Aemond)", x:620, y:Y[6],
        bio:"Hija de Rhaenys y Corlys Velaryon. Reclamó a Vhagar y se casó con Daemon Targaryen, con quien tuvo a las gemelas Baela y Rhaena. Falleció en Pentos en la T1.",
        art:{ ...VEL_SKIN, bg1:"#163e4d", bg2:"#07161c", rim:"#34a2bd", style:"locs", gender:"F", eye:"#4a3b31", outfit1:"#122c36", outfit2:"#1f566b" } },
      { id:"rhaenyra", name:"Reina Rhaenyra Targaryen", short:"Reina Rhaenyra", title:"Heredera de Viserys I · Bando Negro", house:"Targaryen", gen:6, faction:"black", gender:"F", king:true, dragon:"Syrax", x:1260, y:Y[6],
        bio:"Hija de Viserys I y Aemma Arryn, designada heredera al Trono de Hierro. Casada primero con Laenor Velaryon (Jace, Luke y Joffrey) y luego con Daemon (Aegon el Joven y Viserys). Lidera el Bando Negro desde Rocadragón al final de la T2.",
        art:{ bg1:"#70161e", rim:"#d93848", style:"long_wavy", gender:"F", crown:"queen_gold", outfit1:"#1c1215", outfit2:"#8f1c26" } },
      { id:"laenor", name:"Ser Laenor Velaryon", short:"Laenor Velaryon", title:"1.º esposo oficial de Rhaenyra", house:"Velaryon", gen:6, faction:"velaryon", gender:"M", king:false, dragon:"Bruma (Seasmoke)", x:1560, y:Y[6],
        bio:"Hijo de Rhaenys y Corlys, primer esposo de Rhaenyra y padre legal de Jacaerys, Lucerys y Joffrey. En la T1 fingió su muerte para escapar a Essos.",
        art:{ ...VEL_SKIN, bg1:"#134654", bg2:"#06171d", rim:"#34a2bd", style:"locs", eye:"#4a3b31", outfit1:"#102b33", outfit2:"#1c5466" } },
      { id:"harwin_strong", name:"Ser Harwin Strong", short:"Harwin Strong", title:"Padre biológico de Jace, Luke y Joffrey", house:"Strong", gen:6, faction:"black", gender:"M", king:false, dragon:null, x:1790, y:Y[6], optional:"harwin",
        bio:"Comandante de la Guardia de la Ciudad y fiel protector de Rhaenyra. Padre biológico de Jacaerys, Lucerys y Joffrey Velaryon. Falleció en Harrenhal en la T1.",
        art:{ bg1:"#3b2f20", bg2:"#140f09", rim:"#e5a93c", hair:"#3b2618", hairSh:"#1f130b", hairHi:"#63432c", style:"curls_short", eye:"#5c3b22", beard:"royal_trim", outfit1:"#241c14", outfit2:"#5c4428" } },
      { id:"aegon2", name:"Rey Aegon II Targaryen", short:"Rey Aegon II", title:"Rey del Bando Verde", house:"Targaryen", gen:6, faction:"green", gender:"M", king:true, dragon:"Fuegosol (Sunfyre)", x:2100, y:Y[6],
        bio:"Hijo mayor de Viserys I y Alicent Hightower, coronado en Desembarco del Rey. Casado con su hermana Helaena. Gravemente herido en Reposo del Grajo, abandona la capital con Larys al final de la T2.",
        art:{ bg1:"#174a2c", bg2:"#061a0e", rim:"#38a86b", style:"medium_waves", crown:"conqueror", outfit1:"#142419", outfit2:"#24633e" } },
      { id:"helaena", name:"Reina Helaena Targaryen", short:"Reina Helaena", title:"Reina Consorte · Bando Verde", house:"Targaryen", gen:6, faction:"green", gender:"F", king:false, dragon:"Sueñafuego (Dreamfyre)", x:2340, y:Y[6],
        bio:"Hija de Viserys I y Alicent, casada con su hermano Aegon II. Madre de los mellizos Jaehaerys y Jaehaera. Posee misteriosas visiones proféticas.",
        art:{ bg1:"#1b5232", bg2:"#071c10", rim:"#38a86b", style:"long_wavy", gender:"F", crown:"circlet_gold", outfit1:"#162b1f", outfit2:"#2c7049" } },
      { id:"aemond", name:"Príncipe Aemond Targaryen", short:"Príncipe Aemond", title:"Príncipe Regente · Bando Verde", house:"Targaryen", gen:6, faction:"green", gender:"M", king:false, dragon:"Vhagar", x:2570, y:Y[6],
        bio:"Segundo hijo varón de Viserys I y Alicent. Reclamó a Vhagar tras la muerte de Laena y perdió un ojo de niño. Al final de la T2 gobierna como Príncipe Regente.",
        art:{ bg1:"#16452a", bg2:"#06170d", rim:"#38a86b", style:"sleek_long", eyePatch:true, expr:"fierce", outfit1:"#111a14", outfit2:"#1f5436" } },
      { id:"daeron", name:"Príncipe Daeron Targaryen", short:"Príncipe Daeron", title:"Hijo menor · Criado en Antigua", house:"Targaryen", gen:6, faction:"green", gender:"M", king:false, dragon:"Tessarion", x:2780, y:Y[6],
        bio:"Hijo menor de Viserys I y Alicent, criado en Antigua. Al final de la T2 se observa a su dragón Tessarion volando junto al ejército Hightower hacia la guerra.",
        art:{ bg1:"#194d30", bg2:"#071a0f", rim:"#38a86b", style:"curls_short", age:"young", outfit1:"#14261c", outfit2:"#296b45" } },

      // GEN 7 (Los Niños — Final T2)
      { id:"baela", name:"Lady Baela Targaryen", short:"Baela", title:"Hija de Daemon y Laena", house:"Targaryen", gen:7, faction:"black", gender:"F", king:false, dragon:"Danzarina Lunar", x:540, y:Y[7],
        bio:"Gemela de Rhaena, hija de Daemon y Laena Velaryon. Comprometida con Jacaerys y jinete activa de Danzarina Lunar en la T2.",
        art:{ ...VEL_SKIN, bg1:"#63161e", rim:"#d93848", style:"locs", gender:"F", eye:"#4a3b31", outfit2:"#801c26" } },
      { id:"rhaena_d", name:"Lady Rhaena Targaryen", short:"Rhaena", title:"Hija de Daemon y Laena", house:"Targaryen", gen:7, faction:"black", gender:"F", king:false, dragon:"Sin dragón aún (fin T2)", x:740, y:Y[7],
        bio:"Gemela de Baela, hija de Daemon y Laena Velaryon. Escolta a los niños de Rhaenyra al Valle y al final de la T2 encuentra un dragón salvaje en las montañas.",
        art:{ ...VEL_SKIN, bg1:"#63161e", rim:"#d93848", style:"locs", gender:"F", eye:"#4a3b31", outfit2:"#701a24" } },
      { id:"aegon_younger", name:"Príncipe Aegon Targaryen", short:"Aegon 'el Joven'", title:"Hijo de Rhaenyra y Daemon", house:"Targaryen", gen:7, faction:"black", gender:"M", king:false, dragon:"Borrasca (Stormcloud)", x:990, y:Y[7],
        bio:"Primer hijo de Rhaenyra y Daemon. Enviado rumbo a Pentos al final de la T2 junto a su hermano Viserys para mantenerlo a salvo.",
        art:{ bg1:"#63171e", rim:"#d93848", style:"child_soft", age:"child" } },
      { id:"viserys_younger", name:"Príncipe Viserys Targaryen", short:"Viserys (niño)", title:"Hijo de Rhaenyra y Daemon", house:"Targaryen", gen:7, faction:"black", gender:"M", king:false, dragon:"Huevo de dragón", x:1190, y:Y[7],
        bio:"Hijo menor de Rhaenyra y Daemon, nombrado en honor a su abuelo Viserys I. Viaja hacia Essos con su hermano Aegon al final de la T2.",
        art:{ bg1:"#63171e", rim:"#d93848", style:"child_soft", age:"child" } },
      { id:"jacaerys", name:"Príncipe Jacaerys Velaryon", short:"Jacaerys 'Jace'", title:"Heredero de Rhaenyra", house:"Velaryon", gen:7, faction:"black", gender:"M", king:false, dragon:"Vermax", x:1440, y:Y[7],
        bio:"Primogénito de Rhaenyra (legalmente Velaryon, biológicamente Strong). Comprometido con Baela y principal diplomático del Bando Negro en la T2.",
        art:{ bg1:"#59161d", rim:"#d93848", hair:"#362318", hairSh:"#1c100a", hairHi:"#593b2a", style:"curls_short", eye:"#4d3524", outfit2:"#7a1b24" } },
      { id:"lucerys", name:"Príncipe Lucerys Velaryon", short:"Lucerys 'Luke'", title:"Hijo de Rhaenyra", house:"Velaryon", gen:7, faction:"black", gender:"M", king:false, dragon:"Arrax", x:1640, y:Y[7],
        bio:"Segundo hijo de Rhaenyra (legalmente Velaryon, biológicamente Strong). Murió junto a su dragón Arrax sobre Bastión de Tormentas al final de la T1.",
        art:{ bg1:"#59161d", rim:"#d93848", hair:"#3b2619", hairSh:"#1f130c", hairHi:"#61402c", style:"curls_short", age:"young", eye:"#4d3524", outfit2:"#701a22" } },
      { id:"joffrey", name:"Príncipe Joffrey Velaryon", short:"Joffrey", title:"Hijo de Rhaenyra", house:"Velaryon", gen:7, faction:"black", gender:"M", king:false, dragon:"Tyraxes", x:1840, y:Y[7],
        bio:"Tercer hijo de Rhaenyra (legalmente Velaryon, biológicamente Strong). En la T2 es enviado al Nido de Águilas bajo el cuidado de Lady Jeyne Arryn.",
        art:{ bg1:"#59161d", rim:"#d93848", hair:"#4f3320", hairSh:"#2b1a0f", hairHi:"#785035", style:"child_soft", age:"child", eye:"#4d3524" } },
      { id:"jaehaerys_kid", name:"Príncipe Jaehaerys Targaryen", short:"Jaehaerys (niño)", title:"Hijo de Aegon II y Helaena", house:"Targaryen", gen:7, faction:"green", gender:"M", king:false, dragon:null, x:2120, y:Y[7],
        bio:"Hijo mellizo y heredero de Aegon II y Helaena. Asesinado en la Fortaleza Roja al inicio de la T2 en el ataque de Sangre y Queso.",
        art:{ bg1:"#194d30", bg2:"#071a0f", rim:"#38a86b", style:"child_soft", age:"child", outfit2:"#296b45" } },
      { id:"jaehaera_kid", name:"Princesa Jaehaera Targaryen", short:"Jaehaera", title:"Hija de Aegon II y Helaena", house:"Targaryen", gen:7, faction:"green", gender:"F", king:false, dragon:null, x:2320, y:Y[7],
        bio:"Hija melliza de Aegon II y Helaena. Única hija sobreviviente de los reyes Verdes al finalizar la Temporada 2.",
        art:{ bg1:"#194d30", bg2:"#071a0f", rim:"#38a86b", style:"child_soft", gender:"F", age:"child", outfit2:"#296b45" } }
    ];

    PEOPLE.forEach(p => { p.portrait = Portraits.build(p.id, p.art); });

    // La unión biológica de Harwin baja por el costado derecho de su tarjeta (ux) para no cruzar el bus oficial.
    const UNIONS = [
      { id:"u_aegon_visenya", partners:["visenya","aegon1"], label:"Matrimonio: Aegon I + Visenya", badge:"💍", kind:"marriage", ux:1120, uy:Y[1], busY:270, color:"#d4a24c", children:["maegor1"] },
      { id:"u_aegon_rhaenys", partners:["aegon1","rhaenys1"], label:"Matrimonio: Aegon I + Rhaenys", badge:"💍", kind:"marriage", ux:1360, uy:Y[1], busY:270, color:"#d4a24c", children:["aenys1"] },
      { id:"u_aenys_alyssa", partners:["aenys1","alyssa_velaryon"], label:"Matrimonio: Aenys I + Alyssa Velaryon", badge:"💍", kind:"marriage", ux:1480, uy:Y[2], busY:540, color:"#d4a24c", children:["rhaena_g2","aegon_uncrowned","viserys_g2","jaehaerys1","alysanne","vaella_g2"] },
      { id:"u_jaehaerys_alysanne", partners:["jaehaerys1","alysanne"], label:"Matrimonio: Jaehaerys I + Alysanne (13 hijos)", badge:"💍", kind:"marriage", ux:1620, uy:Y[3], busY:825, color:"#e0b85c",
        children:["aemon","baelon","alyssa_targaryen","daella","aegon_g3","daenerys_g3","maegelle","vaegon","saera","viserra","gaemon_g3","valerion_g3","gael"] },
      { id:"u_aemon_jocelyn", partners:["jocelyn_baratheon","aemon"], label:"Matrimonio: Aemon + Jocelyn Baratheon", badge:"💍", kind:"marriage", ux:370, uy:Y[4], busY:1135, color:"#d4a24c", children:["rhaenys_tqwn"] },
      { id:"u_baelon_alyssa", partners:["baelon","alyssa_targaryen"], label:"Matrimonio: Baelon + Alyssa Targaryen", badge:"💍", kind:"marriage", ux:1035, uy:Y[4], busY:1135, color:"#e06d53", children:["daemon","viserys1"] },
      { id:"u_daella_rodrik", partners:["daella","rodrik_arryn"], label:"Matrimonio: Daella Targaryen + Rodrik Arryn", badge:"💍", kind:"marriage", ux:1575, uy:Y[4], busY:1168, color:"#5b9bd5", children:["aemma"] },
      { id:"u_corlys_rhaenys", partners:["corlys","rhaenys_tqwn"], label:"Matrimonio: Corlys Velaryon + Rhaenys", badge:"💍", kind:"marriage", ux:370, uy:Y[5], busY:1470, color:"#38a3bd", children:["laena","laenor"] },
      { id:"u_daemon_rhea", partners:["rhea_royce","daemon"], label:"1.º Matrimonio de Daemon: Rhea Royce (sin hijos)", badge:"1.º", kind:"marriage", ux:830, uy:Y[5], busY:null, color:"#a87948", optional:"rhea_royce", children:[] },
      { id:"u_aemma_viserys", partners:["aemma","viserys1"], label:"1.º Matrimonio de Viserys I: Aemma Arryn", badge:"1.º", kind:"marriage", ux:1575, uy:Y[5], busY:1502, color:"#6cb2eb", children:["rhaenyra"] },
      { id:"u_viserys_alicent", partners:["viserys1","alicent"], label:"2.º Matrimonio de Viserys I: Alicent Hightower", badge:"2.º", kind:"marriage", ux:1805, uy:Y[5], busY:1480, color:"#3ca86a", children:["aegon2","helaena","aemond","daeron"] },
      { id:"u_daemon_laena", partners:["daemon","laena"], label:"2.º Matrimonio de Daemon: Laena Velaryon", badge:"2.º", kind:"cross_marriage", ux:790, uy:Y[6], busY:1835, color:"#d94f5c", children:["baela","rhaena_d"] },
      { id:"u_daemon_rhaenyra", partners:["daemon","rhaenyra"], label:"3.º de Daemon / 2.º de Rhaenyra", badge:"💍", kind:"cross_marriage", ux:1110, uy:Y[6], busY:1835, color:"#e63946", children:["aegon_younger","viserys_younger"] },
      { id:"u_rhaenyra_laenor", partners:["rhaenyra","laenor"], label:"1.º Matrimonio oficial de Rhaenyra: Laenor Velaryon", badge:"1.º", kind:"marriage", ux:1410, uy:Y[6], busY:1835, color:"#38a3bd", children:["jacaerys","lucerys","joffrey"] },
      { id:"u_harwin_rhaenyra", partners:["rhaenyra","harwin_strong"], label:"Paternidad biológica: Rhaenyra + Ser Harwin Strong", badge:"DNA", kind:"bio", ux:1856, uy:1800, busY:1865, color:"#e5a93c", optional:"harwin", children:["jacaerys","lucerys","joffrey"] },
      { id:"u_aegon2_helaena", partners:["aegon2","helaena"], label:"Matrimonio: Rey Aegon II + Reina Helaena", badge:"💍", kind:"marriage", ux:2220, uy:Y[6], busY:1835, color:"#3ca86a", children:["jaehaerys_kid","jaehaera_kid"] }
    ];

    const ERAS = [
      { gen:1, y:Y[1], title:"GEN I", sub:"La Conquista" },
      { gen:2, y:Y[2], title:"GEN II", sub:"Hijos de Aegon I" },
      { gen:3, y:Y[3], title:"GEN III", sub:"El Viejo Rey" },
      { gen:4, y:Y[4], title:"GEN IV", sub:"Hijos de Jaehaerys I" },
      { gen:5, y:Y[5], title:"GEN V", sub:"Era de Viserys I" },
      { gen:6, y:Y[6], title:"GEN VI", sub:"Danza de Dragones" },
      { gen:7, y:Y[7], title:"GEN VII", sub:"Los Niños (Fin T2)" }
    ];

    const byId = Object.fromEntries(PEOPLE.map(p => [p.id, p]));
    return { Y, PEOPLE, UNIONS, ERAS, byId };
  })();

  const { PEOPLE, UNIONS, ERAS, byId } = Data;

  /* =======================================================================
     3. STATE + DOM
     ======================================================================= */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const state = {
    showHarwin: true, showRhea: false, showJaehaerysAll: false,
    factionFilter: "all",
    selectedId: null,
    path: null            // { kind: "kinship" | "union", nodes, unions, title }
  };

  const el = {
    viewport: $("#viewport"), world: $("#world"),
    eraBands: $("#eraBands"), factionZones: $("#factionZones"),
    svg: $("#connectorsSvg"), badges: $("#unionBadges"), cards: $("#cardsLayer"),
    dossier: $("#dossier"), dossierHeader: $("#dossierHeader"), dossierBody: $("#dossierBody"),
    controlsPanel: $("#controlsPanel"), kinshipPanel: $("#kinshipPanel"), backdrop: $("#backdrop"),
    kinSelectA: $("#kinSelectA"), kinSelectB: $("#kinSelectB"), kinshipResult: $("#kinshipResult"),
    statusBar: $("#statusBar"), statusTitle: $("#statusTitle"), statusKeys: $("#statusKeys"),
    zoomPct: $("#zoomPct"), tooltip: $("#tooltip"),
    openControlsBtn: $("#openControlsBtn"), openKinshipBtn: $("#openKinshipBtn"),
    searchInput: $("#searchInput"), searchResults: $("#searchResults"), searchClear: $("#searchClear"),
    guideOverlay: $("#guideOverlay"), guideDontShow: $("#guideDontShow")
  };

  const Vis = {
    person(p) {
      if (!p.optional) return true;
      if (p.optional === "harwin") return state.showHarwin;
      if (p.optional === "rhea_royce") return state.showRhea;
      if (p.optional === "jaehaerys_all") return state.showJaehaerysAll;
      return true;
    },
    union(u) {
      if (u.optional === "harwin") return state.showHarwin;
      if (u.optional === "rhea_royce") return state.showRhea;
      return true;
    }
  };

  const FACTION_LABEL = { black: "Bando Negro", green: "Bando Verde", velaryon: "Casa Velaryon", arryn: "Casa Arryn", historic: "Dinastía Histórica" };
  const gw = (p, m, f) => (p.gender === "F" ? f : m);

  /* =======================================================================
     4. GRAPH — relaciones familiares
     ======================================================================= */
  const Graph = (() => {
    function parents(id, includeBio = true) {
      const res = [];
      UNIONS.forEach(u => {
        if (!includeBio && u.kind === "bio") return;
        if (u.children.includes(id)) u.partners.forEach(pid => { if (!res.some(r => r.id === pid)) res.push({ id: pid, bio: u.kind === "bio" }); });
      });
      return res;
    }
    function spouses(id) {
      const res = [];
      UNIONS.forEach(u => {
        if (u.kind === "bio") return;
        if (u.partners.includes(id)) res.push({ id: u.partners.find(x => x !== id), union: u });
      });
      return res;
    }
    function children(id, includeBio = true) {
      const res = [];
      UNIONS.forEach(u => {
        if (!includeBio && u.kind === "bio") return;
        if (u.partners.includes(id)) {
          const other = u.partners.find(x => x !== id);
          u.children.forEach(cid => res.push({ id: cid, withId: other, bio: u.kind === "bio" }));
        }
      });
      return res;
    }
    function ancestors(id) {
      const set = new Set(), stack = [id];
      while (stack.length) {
        const cur = stack.pop();
        parents(cur, state.showHarwin).forEach(p => { if (!set.has(p.id)) { set.add(p.id); stack.push(p.id); } });
      }
      return set;
    }
    function descendants(id) {
      const set = new Set(), stack = [id];
      while (stack.length) {
        const cur = stack.pop();
        children(cur, state.showHarwin).forEach(c => { if (!set.has(c.id)) { set.add(c.id); stack.push(c.id); } });
      }
      return set;
    }
    function siblings(id) {
      const mine = new Set(parents(id, false).map(x => x.id));
      if (!mine.size) return [];
      const out = [];
      PEOPLE.forEach(o => {
        if (o.id === id) return;
        const op = parents(o.id, false).map(x => x.id);
        const shared = op.filter(x => mine.has(x));
        if (shared.length > 0) out.push({ id: o.id, half: shared.length < Math.max(mine.size, op.length) });
      });
      return out;
    }
    function adjacency() {
      const adj = {};
      PEOPLE.forEach(p => { adj[p.id] = []; });
      UNIONS.forEach(u => {
        if (!Vis.union(u)) return;
        const [p1, p2] = u.partners;
        if (u.kind !== "bio") {
          adj[p1].push({ to: p2, rel: "esposo/a de", union: u.id });
          adj[p2].push({ to: p1, rel: "esposo/a de", union: u.id });
        }
        u.children.forEach(cid => {
          if (!Vis.person(byId[cid])) return;
          u.partners.forEach(pid => {
            adj[pid].push({ to: cid, rel: u.kind === "bio" ? "padre biológico de" : "progenitor de", union: u.id });
            adj[cid].push({ to: pid, rel: u.kind === "bio" ? "hijo biológico de" : "hijo/a de", union: u.id });
          });
        });
      });
      return adj;
    }
    return { parents, spouses, children, ancestors, descendants, siblings, adjacency };
  })();

  /* =======================================================================
     5. CAMERA — pan, zoom, encuadre con paneles abiertos
     ======================================================================= */
  const Camera = (() => {
    const MIN = 0.12, MAX = 1.6;
    let scale = 0.5, tx = 0, ty = 0, animTimer = null, onUser = null;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

    function apply() {
      el.world.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      el.zoomPct.textContent = Math.round(scale * 100) + "%";
    }
    function animate(on) {
      clearTimeout(animTimer);
      el.world.classList.toggle("animating", on);
      if (on) animTimer = setTimeout(() => el.world.classList.remove("animating"), 460);
    }
    function insets() {
      let l = 0, r = 0, t = 0, b = 0;
      const open = p => p.classList.contains("open");
      if (Panels.isMobile()) {
        [el.dossier, el.kinshipPanel, el.controlsPanel].forEach(p => { if (open(p)) b = Math.max(b, p.offsetHeight); });
        if (!el.statusBar.hidden) t = el.statusBar.offsetHeight + 20;
      } else {
        if (open(el.dossier)) r = el.dossier.offsetWidth;
        [el.kinshipPanel, el.controlsPanel].forEach(p => { if (open(p)) l = Math.max(l, p.offsetWidth + 28); });
        b = 72 + (el.statusBar.hidden ? 0 : 64);
      }
      return { l, r, t, b };
    }
    function area() {
      const vw = el.viewport.clientWidth, vh = el.viewport.clientHeight, i = insets();
      const w = Math.max(120, vw - i.l - i.r), h = Math.max(120, vh - i.t - i.b);
      return { vw, vh, i, w, h, cx: i.l + w / 2, cy: i.t + h / 2 };
    }
    function fit(x1, y1, x2, y2, anim = true) {
      const a = area(), pad = 24;
      const bw = Math.max(400, x2 - x1), bh = Math.max(300, y2 - y1);
      scale = clamp(Math.min((a.w - pad * 2) / bw, (a.h - pad * 2) / bh), MIN, 1.05);
      tx = a.cx - ((x1 + x2) / 2) * scale;
      ty = a.cy - ((y1 + y2) / 2) * scale;
      animate(anim); apply();
    }
    function panTo(x, y, s = scale, anim = true) {
      const a = area();
      scale = clamp(s, MIN, MAX);
      tx = a.cx - x * scale;
      ty = a.cy - y * scale;
      animate(anim); apply();
    }
    function ensureVisible(x, y) {
      const a = area(), m = 110;
      const sx = x * scale + tx, sy = y * scale + ty;
      const inside = sx > a.i.l + m && sx < a.vw - a.i.r - m && sy > a.i.t + m && sy < a.vh - a.i.b - m;
      if (!inside) panTo(x, y, scale);
    }
    function zoomAt(cx, cy, factor, anim = false) {
      const next = clamp(scale * factor, MIN, MAX);
      tx = cx - (cx - tx) * (next / scale);
      ty = cy - (cy - ty) * (next / scale);
      scale = next;
      animate(anim); apply();
    }
    function zoomCenter(factor) { const a = area(); zoomAt(a.cx, a.cy, factor, true); if (onUser) onUser(); }
    function set(s, nx, ny) { scale = clamp(s, MIN, MAX); tx = nx; ty = ny; apply(); }
    function userStart() { animate(false); if (onUser) onUser(); }

    return {
      apply, fit, panTo, ensureVisible, zoomAt, zoomCenter, set, userStart, animate,
      get: () => ({ scale, tx, ty }),
      setUserCallback: fn => { onUser = fn; }
    };
  })();

  /* =======================================================================
     6. RENDERER — bandas, zonas, conectores, uniones y tarjetas
     ======================================================================= */
  const Renderer = (() => {
    const CARD_TOP = 78;
    const svgEl = (tag, attrs = {}) => {
      const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
      Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
      return n;
    };
    const orth = (group, d, color, cls) => {
      group.appendChild(svgEl("path", { d, class: "edge-halo" }));
      group.appendChild(svgEl("path", { d, class: `edge-line ${cls}`, stroke: color }));
    };
    function drawBus(g, u, kids, dx = 0) {
      const cls = u.kind === "bio" ? "bio-line" : "descent";
      const xs = kids.map(cid => byId[cid].x + dx);
      orth(g, `M ${Math.min(...xs, u.ux)} ${u.busY} L ${Math.max(...xs, u.ux)} ${u.busY}`, u.color, cls);
      kids.forEach(cid => {
        const c = byId[cid];
        orth(g, `M ${c.x + dx} ${u.busY} L ${c.x + dx} ${c.y - CARD_TOP}`, u.color, cls);
      });
    }

    function render() {
      const worldW = state.showJaehaerysAll ? 3720 : 2980, worldH = 2240;
      el.world.style.width = worldW + "px";
      el.world.style.height = worldH + "px";
      el.svg.setAttribute("width", worldW);
      el.svg.setAttribute("height", worldH);

      el.eraBands.innerHTML = ERAS.map((e, i) => {
        const prev = ERAS[i - 1], next = ERAS[i + 1];
        const top = prev ? (prev.y + e.y) / 2 : e.y - 130;
        const bottom = next ? (e.y + next.y) / 2 : e.y + 140;
        return `<div class="era-band" style="top:${top}px;height:${bottom - top}px;width:${worldW}px;">
          <div class="era-label"><strong>${e.title}</strong><span>${e.sub}</span></div></div>`;
      }).join("");

      el.factionZones.innerHTML = `
        <div class="faction-zone zone-black" style="left:430px;top:1545px;width:1520px;height:605px;"><span class="faction-zone-tag">EL BANDO NEGRO · RHAENYRA Y DAEMON</span></div>
        <div class="faction-zone zone-green" style="left:1990px;top:1545px;width:900px;height:605px;"><span class="faction-zone-tag">EL BANDO VERDE · AEGON II Y ALICENT</span></div>`;

      el.svg.innerHTML = "";
      el.badges.innerHTML = "";

      UNIONS.filter(Vis.union).forEach(u => {
        const g = svgEl("g", { class: "edge-group", "data-union": u.id });
        const kids = u.children.filter(cid => Vis.person(byId[cid]));

        if (u.kind === "marriage") {
          const p1 = byId[u.partners[0]], p2 = byId[u.partners[1]];
          orth(g, `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`, u.color, "marriage-bar");
          if (kids.length && u.busY) {
            orth(g, `M ${u.ux} ${u.uy} L ${u.ux} ${u.busY}`, u.color, "descent");
            drawBus(g, u, kids);
          }
        } else if (u.kind === "cross_marriage") {
          const d = byId[u.partners[0]], sp = byId[u.partners[1]];
          orth(g, `M ${d.x} ${d.y + CARD_TOP} L ${d.x} ${u.uy} L ${sp.x} ${u.uy}`, u.color, "marriage-bar");
          if (kids.length && u.busY) {
            orth(g, `M ${u.ux} ${u.uy} L ${u.ux} ${u.busY}`, u.color, "descent");
            drawBus(g, u, kids);
          }
        } else if (u.kind === "bio") {
          const hw = byId.harwin_strong;
          orth(g, `M ${u.ux} ${hw.y + CARD_TOP - 10} L ${u.ux} ${u.busY}`, u.color, "bio-line");
          drawBus(g, u, kids, 14);
        }
        el.svg.appendChild(g);

        const badge = document.createElement("button");
        badge.type = "button";
        badge.className = "union-badge" + (u.kind === "bio" ? " bio-badge" : "");
        badge.style.left = u.ux + "px";
        badge.style.top = u.uy + "px";
        badge.dataset.union = u.id;
        badge.textContent = u.badge;
        badge.setAttribute("aria-label", u.label);
        badge.addEventListener("pointerenter", ev => { if (ev.pointerType === "mouse") Tooltip.show(ev, u.label); });
        badge.addEventListener("pointermove", ev => { if (ev.pointerType === "mouse") Tooltip.move(ev); });
        badge.addEventListener("pointerleave", Tooltip.hide);
        badge.addEventListener("click", ev => { ev.stopPropagation(); Tooltip.hide(); Focus.union(u); });
        el.badges.appendChild(badge);
      });

      el.cards.innerHTML = "";
      PEOPLE.filter(Vis.person).forEach(p => {
        const card = document.createElement("div");
        card.className = `person-card faction-${p.faction}` + (p.king ? " is-king" : "");
        card.style.left = p.x + "px";
        card.style.top = p.y + "px";
        card.dataset.id = p.id;
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `${p.name}. ${p.title}. Abrir ficha.`);
        card.innerHTML = `
          <div class="portrait-ring"><img src="${p.portrait}" alt="" draggable="false" /></div>
          <div class="card-name">${p.short}</div>
          <div class="card-title">${p.title}</div>
          ${p.dragon ? `<div class="card-dragon">🐉 ${p.dragon}</div>` : ""}`;
        card.addEventListener("click", ev => { ev.stopPropagation(); Focus.person(p.id); });
        card.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); Focus.person(p.id); } });
        el.cards.appendChild(card);
      });

      if (state.selectedId && !Vis.person(byId[state.selectedId])) state.selectedId = null;
      Focus.refresh();
    }

    return { render };
  })();

  const Tooltip = {
    show(ev, text) { el.tooltip.textContent = text; el.tooltip.classList.add("visible"); Tooltip.move(ev); },
    move(ev) {
      el.tooltip.style.left = Math.max(8, Math.min(window.innerWidth - 290, ev.clientX + 14)) + "px";
      el.tooltip.style.top = Math.max(8, ev.clientY - 40) + "px";
    },
    hide() { el.tooltip.classList.remove("visible"); }
  };

  /* =======================================================================
     7. FOCUS — resaltado de linaje, filtros, uniones y banner de estado
     ======================================================================= */
  const Focus = (() => {
    function matchesFaction(p) {
      const f = state.factionFilter;
      if (f === "all") return true;
      if (f === "kings") return p.king;
      if (f === "velaryon") return p.house === "Velaryon" || p.id === "rhaenys_tqwn";
      return p.faction === f;
    }

    function refresh() {
      const cards = $$(".person-card", el.cards);
      const edges = $$(".edge-group", el.svg);
      const badges = $$(".union-badge", el.badges);
      cards.forEach(c => { c.classList.remove("dimmed", "selected", "hl-ancestor", "hl-spouse", "hl-descendant", "hl-kinship"); c.removeAttribute("aria-pressed"); });
      edges.forEach(e => e.classList.remove("dimmed", "highlighted", "kinship-path"));
      badges.forEach(b => b.classList.remove("dimmed"));

      let status = null;

      if (state.path && state.path.nodes.length) {
        const nodeSet = new Set(state.path.nodes), unionSet = new Set(state.path.unions);
        cards.forEach(c => c.classList.add(nodeSet.has(c.dataset.id) ? "hl-kinship" : "dimmed"));
        edges.forEach(e => e.classList.add(unionSet.has(e.dataset.union) ? "kinship-path" : "dimmed"));
        badges.forEach(b => { if (!unionSet.has(b.dataset.union)) b.classList.add("dimmed"); });
        status = { title: state.path.title, keys: `<span><i style="background:#ffd86b"></i>Ruta resaltada</span>` };
      } else if (state.selectedId) {
        const id = state.selectedId;
        const anc = Graph.ancestors(id), desc = Graph.descendants(id);
        const sp = new Set(Graph.spouses(id).map(s => s.id));
        const active = new Set([id, ...anc, ...desc, ...sp]);
        cards.forEach(c => {
          const cid = c.dataset.id;
          if (cid === id) { c.classList.add("selected"); c.setAttribute("aria-pressed", "true"); }
          else if (anc.has(cid)) c.classList.add("hl-ancestor");
          else if (sp.has(cid)) c.classList.add("hl-spouse");
          else if (desc.has(cid)) c.classList.add("hl-descendant");
          else c.classList.add("dimmed");
        });
        UNIONS.forEach(u => {
          const g = els_svg(u.id), bg = els_badge(u.id);
          if (!g) return;
          const related = u.partners.some(x => active.has(x)) && (u.partners.every(x => active.has(x)) || u.children.some(x => active.has(x)));
          g.classList.add(related ? "highlighted" : "dimmed");
          if (bg && !related) bg.classList.add("dimmed");
        });
        status = {
          title: `Linaje de ${byId[id].short}`,
          keys: `<span><i style="background:var(--anc)"></i>Ancestros</span><span><i style="background:var(--spouse)"></i>Cónyuges</span><span><i style="background:var(--desc)"></i>Descendientes</span>`
        };
      } else if (state.factionFilter !== "all") {
        const labels = { black: "Bando Negro", green: "Bando Verde", velaryon: "Casa Velaryon", kings: "Reyes y reinas" };
        cards.forEach(c => { if (!matchesFaction(byId[c.dataset.id])) c.classList.add("dimmed"); });
        UNIONS.forEach(u => {
          const g = els_svg(u.id), bg = els_badge(u.id);
          if (!g) return;
          const kids = u.children.filter(cid => Vis.person(byId[cid]));
          const related = u.partners.every(x => matchesFaction(byId[x])) || (u.partners.some(x => matchesFaction(byId[x])) && kids.some(cid => matchesFaction(byId[cid])));
          g.classList.add(related ? "highlighted" : "dimmed");
          if (bg && !related) bg.classList.add("dimmed");
        });
        status = { title: `Resaltando: ${labels[state.factionFilter]}`, keys: "" };
      }

      if (status) {
        el.statusTitle.textContent = status.title;
        el.statusKeys.innerHTML = status.keys;
        el.statusBar.hidden = false;
      } else {
        el.statusBar.hidden = true;
      }
    }
    const els_svg = id => el.svg.querySelector(`[data-union="${id}"]`);
    const els_badge = id => el.badges.querySelector(`[data-union="${id}"]`);

    function person(id, pan = false) {
      const p = byId[id];
      if (!p) return;
      Layers.reveal(p);
      state.path = null;
      state.selectedId = id;
      Dossier.open(p);
      refresh();
      if (pan) Camera.panTo(p.x, p.y, Math.max(Camera.get().scale, 0.7));
      else Camera.ensureVisible(p.x, p.y);
      Input.clearEra();
    }

    function union(u) {
      state.selectedId = null;
      state.path = {
        kind: "union", unions: [u.id], title: u.label,
        nodes: [...u.partners, ...u.children.filter(cid => Vis.person(byId[cid]))]
      };
      Dossier.close(false);
      refresh();
    }

    function setFilter(f) {
      state.factionFilter = f;
      state.selectedId = null;
      state.path = null;
      Dossier.close(false);
      $$("#factionFilters .chip").forEach(c => c.classList.toggle("active", c.dataset.filter === f));
      refresh();
    }

    function clear() {
      state.selectedId = null;
      state.path = null;
      state.factionFilter = "all";
      $$("#factionFilters .chip").forEach(c => c.classList.toggle("active", c.dataset.filter === "all"));
      Dossier.close(false);
      refresh();
    }

    function showAll() { clear(); Panels.closeAll(); Input.jumpEra("all"); }

    return { refresh, person, union, setFilter, clear, showAll };
  })();

  /* Capas opcionales (Harwin / Rhea / 13 hijos) */
  const Layers = {
    reveal(p) {
      const map = { harwin: ["showHarwin", "#toggleHarwin"], rhea_royce: ["showRhea", "#toggleRhea"], jaehaerys_all: ["showJaehaerysAll", "#toggleJaehaerysAll"] };
      const m = p.optional && map[p.optional];
      if (m && !state[m[0]]) { state[m[0]] = true; $(m[1]).checked = true; Renderer.render(); }
    }
  };

  /* =======================================================================
     8. DOSSIER — ficha del personaje
     ======================================================================= */
  const Dossier = (() => {
    function open(p) {
      const fClass = ["black", "green", "velaryon"].includes(p.faction) ? p.faction : "";
      el.dossierHeader.innerHTML = `
        <div class="dossier-avatar"><img src="${p.portrait}" alt="Retrato de ${p.name}" /></div>
        <div class="dossier-head-info">
          <h2>${p.name}</h2>
          <div class="dossier-subtitle">${p.title}</div>
          <div class="dossier-badges">
            <span class="d-badge ${fClass}">${FACTION_LABEL[p.faction] || p.house}</span>
            <span class="d-badge">Gen ${p.gen}</span>
            ${p.dragon ? `<span class="d-badge dragon">🐉 ${p.dragon}</span>` : ""}
          </div>
        </div>
        <button class="icon-btn dossier-close" id="closeDossierBtn" type="button" aria-label="Cerrar ficha">×</button>`;
      $("#closeDossierBtn").onclick = () => close(true);

      const parents = Graph.parents(p.id, true), spouses = Graph.spouses(p.id);
      const kids = Graph.children(p.id, true), sibs = Graph.siblings(p.id);
      const list = (items, note) => items.map(it => {
        const rp = byId[it.id];
        return `<button class="rel-pill" type="button" data-jump="${rp.id}">
          <img src="${rp.portrait}" alt="" />
          <span><span class="rel-pill-name">${rp.name}</span><span class="rel-pill-note">${note(it)}</span></span></button>`;
      }).join("");

      el.dossierBody.innerHTML = `
        <div class="dossier-actions">
          <button class="btn" id="centerPersonBtn" type="button">🎯 Centrar</button>
          <button class="btn btn-accent" id="compareBtn" type="button">⚡ Comparar con…</button>
        </div>
        <div class="dossier-bio">${p.bio}</div>
        ${parents.length ? `<div class="rel-group"><h3>Padres</h3><div class="rel-list">${list(parents, it => it.bio ? "Padre biológico" : "Progenitor oficial")}</div></div>` : ""}
        ${spouses.length ? `<div class="rel-group"><h3>Matrimonios / Cónyuges</h3><div class="rel-list">${list(spouses, it => it.union.label)}</div></div>` : ""}
        ${kids.length ? `<div class="rel-group"><h3>Hijos (${kids.length})</h3><div class="rel-list">${list(kids, it => (it.bio ? "Hijo biológico (con " : "Con ") + byId[it.withId].short + (it.bio ? ")" : ""))}</div></div>` : ""}
        ${sibs.length ? `<div class="rel-group"><h3>Hermanos / Medio hermanos</h3><div class="rel-list">${list(sibs, it => it.half ? "Medio hermano/a" : "Hermano/a")}</div></div>` : ""}`;

      $("#centerPersonBtn").onclick = () => Camera.panTo(p.x, p.y, Math.max(Camera.get().scale, 0.8));
      $("#compareBtn").onclick = () => { el.kinSelectA.value = p.id; Kinship.open(); };
      $$("[data-jump]", el.dossierBody).forEach(b => { b.onclick = () => Focus.person(b.dataset.jump, true); });
      el.dossierBody.scrollTop = 0;
      Panels.open("dossier");
    }
    function close(deselect = true) {
      Panels.set(el.dossier, false);
      if (deselect && state.selectedId) { state.selectedId = null; Focus.refresh(); }
    }
    return { open, close };
  })();

  /* =======================================================================
     9. KINSHIP — calculadora de parentesco (BFS + relaciones dobles)
     ======================================================================= */
  const Kinship = (() => {
    function populate() {
      const dup = new Set();
      const seen = new Set();
      PEOPLE.forEach(p => { if (seen.has(p.name)) dup.add(p.name); seen.add(p.name); });
      const html = ERAS.map(e =>
        `<optgroup label="${e.title} · ${e.sub}">` +
        PEOPLE.filter(p => p.gen === e.gen).map(p => `<option value="${p.id}">${p.name}${dup.has(p.name) ? ` (${p.short})` : ""}</option>`).join("") +
        `</optgroup>`).join("");
      el.kinSelectA.innerHTML = html;
      el.kinSelectB.innerHTML = html;
      el.kinSelectA.value = "daemon";
      el.kinSelectB.value = "rhaenyra";
    }

    function compute(idA, idB, fit = true) {
      if (idA === idB) {
        el.kinshipResult.innerHTML = `<div class="kinship-headline">Es la misma persona (${byId[idA].name}).</div>`;
        state.path = null; Focus.refresh();
        return;
      }
      const A = byId[idA], B = byId[idB];
      Layers.reveal(A); Layers.reveal(B);

      const tags = [];
      if (Graph.spouses(idA).some(s => s.id === idB)) tags.push("Cónyuges (matrimonio)");
      if (Graph.parents(idB, true).some(x => x.id === idA)) tags.push(`${A.short} es ${gw(A, "padre", "madre")} de ${B.short}`);
      if (Graph.parents(idA, true).some(x => x.id === idB)) tags.push(`${B.short} es ${gw(B, "padre", "madre")} de ${A.short}`);
      const sib = Graph.siblings(idA).find(s => s.id === idB);
      if (sib) tags.push(sib.half ? "Medio hermanos" : "Hermanos");

      const pA = Graph.parents(idA, false).map(x => x.id), pB = Graph.parents(idB, false).map(x => x.id);
      if (pB.some(pb => Graph.siblings(pb).some(s => s.id === idA))) tags.push(`${A.short} es ${gw(A, "tío", "tía")} de ${B.short}`);
      if (pA.some(pa => Graph.siblings(pa).some(s => s.id === idB))) tags.push(`${B.short} es ${gw(B, "tío", "tía")} de ${A.short}`);
      if (!sib && pA.some(pa => pB.some(pb => Graph.siblings(pa).some(s => s.id === pb)))) tags.push("Primos hermanos");

      const directParent = Graph.parents(idB, true).some(x => x.id === idA) || Graph.parents(idA, true).some(x => x.id === idB);
      if (!directParent) {
        if (Graph.ancestors(idB).has(idA)) tags.push(`${A.short} es ${gw(A, "ancestro", "ancestra")} directo de ${B.short}`);
        else if (Graph.ancestors(idA).has(idB)) tags.push(`${B.short} es ${gw(B, "ancestro", "ancestra")} directo de ${A.short}`);
      }

      const adj = Graph.adjacency();
      const queue = [[idA]], visited = new Set([idA]), edgeMap = {};
      let path = null;
      while (queue.length) {
        const cur = queue.shift(), last = cur[cur.length - 1];
        if (last === idB) { path = cur; break; }
        for (const e of (adj[last] || [])) {
          if (!visited.has(e.to)) { visited.add(e.to); edgeMap[`${last}->${e.to}`] = e; queue.push([...cur, e.to]); }
        }
      }

      const genDiff = Math.abs(A.gen - B.gen);
      const headline = tags.length ? tags.join(" · ")
        : (genDiff === 0 ? "Misma generación (parientes colaterales)" : `Separados por ${genDiff} generación${genDiff > 1 ? "es" : ""}`);

      if (!path) {
        el.kinshipResult.innerHTML = `<div class="kinship-headline">${headline}</div><div class="kin-degree">No hay una ruta visible entre ambos con las capas actuales.</div>`;
        state.path = null; Focus.refresh();
        return;
      }

      const unions = [], chain = [];
      for (let i = 0; i < path.length - 1; i++) {
        const e = edgeMap[`${path[i]}->${path[i + 1]}`];
        unions.push(e.union);
        chain.push(`<span class="step-node">${byId[path[i]].short}</span><span class="step-rel">${e.rel}</span>`);
      }
      chain.push(`<span class="step-node">${byId[path[path.length - 1]].short}</span>`);

      el.kinshipResult.innerHTML = `
        <div class="kinship-headline">${headline}</div>
        <div class="kin-degree">Grados de separación en el árbol: <strong>${path.length - 1}</strong></div>
        <div class="kin-chain">${chain.join("")}</div>`;

      state.selectedId = null;
      Dossier.close(false);
      state.path = { kind: "kinship", nodes: path, unions, title: `Ruta: ${A.short} ↔ ${B.short}` };
      Focus.refresh();

      if (fit) {
        const xs = path.map(id => byId[id].x), ys = path.map(id => byId[id].y);
        Camera.fit(Math.min(...xs) - 180, Math.min(...ys) - 140, Math.max(...xs) + 180, Math.max(...ys) + 140);
        Input.clearEra();
      }
    }

    const run = () => compute(el.kinSelectA.value, el.kinSelectB.value);
    function open() { Panels.open("kinship"); run(); }

    function bind() {
      populate();
      el.kinSelectA.onchange = run;
      el.kinSelectB.onchange = run;
      $("#swapKinBtn").onclick = () => { const t = el.kinSelectA.value; el.kinSelectA.value = el.kinSelectB.value; el.kinSelectB.value = t; run(); };
      $$(".kin-presets .chip").forEach(c => {
        c.onclick = () => { const [a, b] = c.dataset.pair.split(","); el.kinSelectA.value = a; el.kinSelectB.value = b; run(); };
      });
      $("#kinClearBtn").onclick = () => { state.path = null; Focus.refresh(); };
      $("#kinAllBtn").onclick = () => Focus.showAll();
    }
    return { bind, open, compute };
  })();

  /* =======================================================================
     10. PANELS — paneles laterales (escritorio) y bottom sheets (móvil)
     ======================================================================= */
  const Panels = (() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const isMobile = () => mq.matches;
    const all = () => [el.controlsPanel, el.kinshipPanel, el.dossier];

    function set(panel, open) {
      panel.classList.toggle("open", open);
      panel.setAttribute("aria-hidden", String(!open));
      panel.inert = !open;
      panel.style.transform = "";
      sync();
    }
    function sync() {
      const c = el.controlsPanel.classList.contains("open");
      const k = el.kinshipPanel.classList.contains("open");
      el.openControlsBtn.setAttribute("aria-expanded", String(c));
      el.openKinshipBtn.setAttribute("aria-expanded", String(k));
      document.body.classList.toggle("dossier-open", el.dossier.classList.contains("open") && !isMobile());
      const showBackdrop = isMobile() && c;
      if (showBackdrop) { el.backdrop.hidden = false; requestAnimationFrame(() => el.backdrop.classList.add("show")); }
      else { el.backdrop.classList.remove("show"); el.backdrop.hidden = true; }
    }
    function open(name) {
      if (name === "controls") {
        set(el.kinshipPanel, false);
        if (isMobile()) Dossier.close(true);
        set(el.controlsPanel, true);
      } else if (name === "kinship") {
        set(el.controlsPanel, false);
        if (isMobile()) Dossier.close(true);
        set(el.kinshipPanel, true);
      } else if (name === "dossier") {
        set(el.controlsPanel, false);
        if (isMobile()) set(el.kinshipPanel, false);
        set(el.dossier, true);
      }
    }
    function toggle(name) {
      const map = { controls: el.controlsPanel, kinship: el.kinshipPanel };
      if (map[name].classList.contains("open")) set(map[name], false); else open(name);
    }
    function anyOpen() { return all().some(p => p.classList.contains("open")); }
    function closeAll() {
      set(el.controlsPanel, false);
      set(el.kinshipPanel, false);
      Dossier.close(true);
    }

    function bindSwipe(panel, onClose) {
      const grab = $("[data-grab]", panel);
      if (!grab) return;
      let startY = null, dy = 0;
      grab.addEventListener("pointerdown", e => {
        if (!isMobile()) return;
        startY = e.clientY; dy = 0;
        panel.classList.add("swiping");
        try { grab.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
      });
      grab.addEventListener("pointermove", e => {
        if (startY === null) return;
        dy = Math.max(0, e.clientY - startY);
        panel.style.transform = `translateY(${dy}px)`;
      });
      const end = () => {
        if (startY === null) return;
        panel.classList.remove("swiping");
        panel.style.transform = "";
        if (dy > 80) onClose();
        startY = null; dy = 0;
      };
      grab.addEventListener("pointerup", end);
      grab.addEventListener("pointercancel", end);
    }

    function bind() {
      all().forEach(p => { p.inert = true; });
      el.openControlsBtn.onclick = () => toggle("controls");
      el.openKinshipBtn.onclick = () => { if (el.kinshipPanel.classList.contains("open")) set(el.kinshipPanel, false); else Kinship.open(); };
      $("#closeControlsBtn").onclick = () => set(el.controlsPanel, false);
      $("#closeKinshipBtn").onclick = () => set(el.kinshipPanel, false);
      el.backdrop.onclick = () => set(el.controlsPanel, false);
      bindSwipe(el.controlsPanel, () => set(el.controlsPanel, false));
      bindSwipe(el.kinshipPanel, () => set(el.kinshipPanel, false));
      bindSwipe(el.dossier, () => Dossier.close(true));
      mq.addEventListener("change", sync);
    }
    return { bind, open, set, toggle, closeAll, anyOpen, isMobile };
  })();

  /* =======================================================================
     11. SEARCH — buscador con navegación por teclado
     ======================================================================= */
  const Search = (() => {
    const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    let hits = [], active = -1;

    function close() {
      el.searchResults.classList.remove("open");
      el.searchInput.setAttribute("aria-expanded", "false");
      el.searchInput.removeAttribute("aria-activedescendant");
      active = -1;
    }
    function setActive(i) {
      active = i;
      $$(".search-item", el.searchResults).forEach((n, idx) => n.setAttribute("aria-selected", String(idx === i)));
      if (i >= 0 && hits[i]) {
        el.searchInput.setAttribute("aria-activedescendant", `sr-${hits[i].id}`);
        const node = $(`#sr-${hits[i].id}`, el.searchResults);
        if (node) node.scrollIntoView({ block: "nearest" });
      }
    }
    function choose(id) {
      close();
      el.searchInput.blur();
      Focus.person(id, true);
    }
    function update() {
      const q = norm(el.searchInput.value.trim());
      el.searchClear.classList.toggle("visible", q.length > 0);
      if (!q) { close(); return; }
      hits = PEOPLE.filter(p => norm(`${p.name} ${p.short} ${p.title} ${p.dragon || ""}`).includes(q)).slice(0, 10);
      el.searchResults.innerHTML = hits.length
        ? hits.map(p => `<div class="search-item" role="option" id="sr-${p.id}" data-id="${p.id}" aria-selected="false">
            <img src="${p.portrait}" alt="" />
            <div><div class="search-item-name">${p.name}</div><div class="search-item-meta">Gen ${p.gen} · ${p.title}</div></div></div>`).join("")
        : `<div class="search-empty">Sin resultados</div>`;
      el.searchResults.classList.add("open");
      el.searchInput.setAttribute("aria-expanded", "true");
      active = -1;
      $$(".search-item", el.searchResults).forEach(n => { n.onclick = () => choose(n.dataset.id); });
    }
    function bind() {
      el.searchInput.addEventListener("input", update);
      el.searchInput.addEventListener("focus", () => { if (el.searchInput.value.trim()) update(); });
      el.searchInput.addEventListener("keydown", e => {
        if (e.key === "ArrowDown") { e.preventDefault(); if (hits.length) setActive((active + 1) % hits.length); }
        else if (e.key === "ArrowUp") { e.preventDefault(); if (hits.length) setActive((active - 1 + hits.length) % hits.length); }
        else if (e.key === "Enter") { e.preventDefault(); const h = hits[active >= 0 ? active : 0]; if (h) choose(h.id); }
      });
      el.searchClear.onclick = () => { el.searchInput.value = ""; update(); el.searchInput.focus(); };
      document.addEventListener("pointerdown", e => { if (!e.target.closest(".search")) close(); });
    }
    return { bind, close, isOpen: () => el.searchResults.classList.contains("open") };
  })();

  /* =======================================================================
     12. GUIDE — mini-guía de primera visita
     ======================================================================= */
  const Guide = (() => {
    const KEY = "targaryen-tree-guide-v2";
    const read = () => { try { return localStorage.getItem(KEY) === "hidden"; } catch (_) { return false; } };
    const write = v => { try { if (v) localStorage.setItem(KEY, "hidden"); else localStorage.removeItem(KEY); } catch (_) { /* noop */ } };
    let lastFocus = null;

    function show() {
      lastFocus = document.activeElement;
      el.guideDontShow.checked = read();
      el.guideOverlay.hidden = false;
      $("#guideCloseBtn").focus();
    }
    function close() {
      write(el.guideDontShow.checked);
      el.guideOverlay.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function bind() {
      $("#guideCloseBtn").onclick = close;
      $("#openGuideBtn").onclick = show;
      $("#controlsGuideBtn").onclick = () => { Panels.set(el.controlsPanel, false); show(); };
      el.guideOverlay.addEventListener("pointerdown", e => { if (e.target === el.guideOverlay) close(); });
      el.guideOverlay.addEventListener("keydown", e => {
        if (e.key !== "Tab") return;
        const f = $$("button, input", el.guideOverlay);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
    }
    return { bind, show, close, isOpen: () => !el.guideOverlay.hidden, shouldShow: () => !read() };
  })();

  /* =======================================================================
     13. INPUT — mouse, táctil (pan + pinch), rueda, teclado y eras
     ======================================================================= */
  const Input = (() => {
    const ptrs = new Map();
    let pan = null, pinch = null, moved = false;

    function startPinch() {
      const [a, b] = Array.from(ptrs.values());
      const rect = el.viewport.getBoundingClientRect(), cam = Camera.get();
      const cx = (a.x + b.x) / 2 - rect.left, cy = (a.y + b.y) / 2 - rect.top;
      pinch = { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, wx: (cx - cam.tx) / cam.scale, wy: (cy - cam.ty) / cam.scale, s0: cam.scale };
    }

    function bindPointer() {
      const vp = el.viewport;

      vp.addEventListener("pointerdown", e => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
        Camera.userStart();
        if (ptrs.size === 1) {
          moved = false;
          pan = { sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY, active: false };
        } else if (ptrs.size === 2) {
          moved = true; pan = null;
          ptrs.forEach((_, id) => { try { vp.setPointerCapture(id); } catch (_) { /* noop */ } });
          startPinch();
        }
      });

      vp.addEventListener("pointermove", e => {
        const p = ptrs.get(e.pointerId);
        if (!p) return;
        p.x = e.clientX; p.y = e.clientY;

        if (pinch && ptrs.size >= 2) {
          const [a, b] = Array.from(ptrs.values());
          const rect = vp.getBoundingClientRect();
          const cx = (a.x + b.x) / 2 - rect.left, cy = (a.y + b.y) / 2 - rect.top;
          const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
          const ns = pinch.s0 * (dist / pinch.dist);
          Camera.set(ns, 0, 0);
          const s = Camera.get().scale;
          Camera.set(s, cx - pinch.wx * s, cy - pinch.wy * s);
          return;
        }
        if (pan) {
          if (!pan.active) {
            if (Math.hypot(e.clientX - pan.sx, e.clientY - pan.sy) < 6) return;
            pan.active = true; moved = true;
            try { vp.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
            vp.classList.add("dragging");
            Tooltip.hide();
          }
          const cam = Camera.get();
          Camera.set(cam.scale, cam.tx + (e.clientX - pan.lx), cam.ty + (e.clientY - pan.ly));
          pan.lx = e.clientX; pan.ly = e.clientY;
        }
      });

      const end = e => {
        if (!ptrs.has(e.pointerId)) return;
        ptrs.delete(e.pointerId);
        try { vp.releasePointerCapture(e.pointerId); } catch (_) { /* noop */ }
        if (pinch) {
          pinch = null;
          const rest = Array.from(ptrs.values())[0];
          pan = rest ? { sx: rest.x, sy: rest.y, lx: rest.x, ly: rest.y, active: true } : null;
        }
        if (ptrs.size === 0) { pan = null; vp.classList.remove("dragging"); }
      };
      vp.addEventListener("pointerup", end);
      vp.addEventListener("pointercancel", end);
      vp.addEventListener("lostpointercapture", e => { if (ptrs.size === 0) vp.classList.remove("dragging"); });

      // Evita que un arrastre dispare un "click" sobre tarjetas, uniones o fondo
      vp.addEventListener("click", e => {
        if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; return; }
        if (e.target.closest(".person-card") || e.target.closest(".union-badge")) return;
        if (state.selectedId || state.path) Focus.clear();
      }, true);

      vp.addEventListener("wheel", e => {
        e.preventDefault();
        Camera.userStart();
        const rect = vp.getBoundingClientRect();
        const delta = Math.max(-120, Math.min(120, e.deltaY)) * (e.deltaMode === 1 ? 16 : 1);
        Camera.zoomAt(e.clientX - rect.left, e.clientY - rect.top, Math.exp(-delta * 0.0016));
      }, { passive: false });
    }

    function jumpEra(era, anim = true) {
      $$("[data-era]").forEach(b => b.classList.toggle("active", b.dataset.era === era));
      if (era === "all") Camera.fit(120, 40, state.showJaehaerysAll ? 3640 : 2890, 2140, anim);
      else if (era === "conquest") Camera.fit(700, 40, 2100, 810, anim);
      else if (era === "jaehaerys") Camera.fit(140, 560, 2060, 1440, anim);
      else if (era === "dance") Camera.fit(140, 1180, 2900, 2140, anim);
    }
    function clearEra() { $$("[data-era]").forEach(b => b.classList.remove("active")); }

    function bindKeys() {
      document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
          if (Guide.isOpen()) { Guide.close(); return; }
          if (Search.isOpen()) { Search.close(); return; }
          if (Panels.anyOpen()) { Panels.closeAll(); return; }
          if (state.selectedId || state.path || state.factionFilter !== "all") Focus.clear();
          return;
        }
        if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || Guide.isOpen()) return;
        if (e.key === "+" || e.key === "=") Camera.zoomCenter(1.2);
        else if (e.key === "-" || e.key === "_") Camera.zoomCenter(1 / 1.2);
        else if (e.key === "0") jumpEra("all");
        else if (e.key === "/") { e.preventDefault(); el.searchInput.focus(); }
      });
    }

    function bindControls() {
      $("#zoomInBtn").onclick = () => Camera.zoomCenter(1.25);
      $("#zoomOutBtn").onclick = () => Camera.zoomCenter(0.8);
      $("#fitBtn").onclick = () => jumpEra("all");
      $("#brandBtn").onclick = () => Focus.showAll();
      $("#statusClearBtn").onclick = () => Focus.clear();
      $("#statusAllBtn").onclick = () => Focus.showAll();
      $$("[data-era]").forEach(b => { b.onclick = () => { jumpEra(b.dataset.era); if (Panels.isMobile()) Panels.set(el.controlsPanel, false); }; });
      $$("#factionFilters .chip").forEach(c => { c.onclick = () => Focus.setFilter(c.dataset.filter); });

      $("#toggleFaces").onchange = e => document.body.classList.toggle("hide-faces", !e.target.checked);
      $("#toggleDragons").onchange = e => document.body.classList.toggle("hide-dragons", !e.target.checked);
      $("#toggleHarwin").onchange = e => { state.showHarwin = e.target.checked; Renderer.render(); };
      $("#toggleRhea").onchange = e => { state.showRhea = e.target.checked; Renderer.render(); };
      $("#toggleJaehaerysAll").onchange = e => { state.showJaehaerysAll = e.target.checked; Renderer.render(); };
    }

    function bind() {
      bindPointer();
      bindKeys();
      bindControls();
      Camera.setUserCallback(clearEra);
    }
    return { bind, jumpEra, clearEra };
  })();

  /* =======================================================================
     14. INIT
     ======================================================================= */
  function init() {
    Renderer.render();
    Kinship.bind();
    Panels.bind();
    Search.bind();
    Guide.bind();
    Input.bind();

    if (Panels.isMobile()) {
      const r = byId.rhaenyra;
      Camera.panTo(r.x, r.y, 0.5, false);
    } else {
      Input.jumpEra("dance", false);
    }
    Camera.apply();

    if (Guide.shouldShow()) setTimeout(Guide.show, 350);
  }

  init();
})();
