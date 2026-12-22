// ---------- CIUDADES (centro aproximado, nivel ciudad) ----------
const CITY = {
 'Madrid':[40.42,-3.70],'Pozuelo de Alarcón':[40.43,-3.81],'Torrejón de Ardoz':[40.46,-3.48],'Colmenar Viejo':[40.66,-3.77],'Paracuellos de Jarama':[40.50,-3.53],
 'Valencia':[39.47,-0.38],'Bétera':[39.59,-0.46],'Paterna':[39.50,-0.44],'Marines':[39.74,-0.53],
 'Sevilla':[37.39,-5.99],'Dos Hermanas':[37.28,-5.92],'Morón de la Frontera':[37.12,-5.45],
 'Huesca':[42.14,-0.41],'Jaca':[42.57,-0.55],'Zaragoza':[41.65,-0.89],
 'Sant Climent Sescebes':[42.37,2.98],'Barcelona':[41.39,2.17],
 'Viator':[36.89,-2.42],'Ronda':[36.74,-5.17],'Granada':[37.18,-3.60],
 'Pontevedra':[42.43,-8.64],'A Coruña':[43.36,-8.41],'Ferrol':[43.48,-8.24],'Siero':[43.39,-5.66],
 'Santovenia de Pisuerga':[41.69,-4.69],'Burgos':[42.34,-3.70],'Castrillo del Val':[42.31,-3.58],
 'San Andrés del Rabanedo':[42.61,-5.61],'Astorga':[42.46,-6.06],'Salamanca':[40.97,-5.66],
 'Cerro Muriano':[37.99,-4.77],'Badajoz':[38.88,-6.97],'Almagro':[38.89,-3.71],'Albacete':[38.99,-1.86],
 'Mungia':[43.35,-2.85],'San Sebastián':[43.32,-1.98],'Pamplona':[42.81,-1.64],'Berrioplano':[42.85,-1.68],'Agoncillo':[42.45,-2.29],
 'Alicante':[38.35,-0.48],'Alcantarilla':[37.97,-1.21],'Cartagena':[37.60,-0.98],
 'Rota':[36.62,-6.35],'San Fernando':[36.46,-6.20],'Cádiz':[36.53,-6.29],'San Roque':[36.21,-5.38],
 'Ceuta':[35.89,-5.32],'Melilla':[35.29,-2.94],'Palma':[39.57,2.65],
 'Santa Cruz de Tenerife':[28.47,-16.25],'San Cristóbal de La Laguna':[28.49,-16.32],'Las Palmas de Gran Canaria':[28.12,-15.43],'Puerto del Rosario':[28.50,-13.86],'Gando':[27.93,-15.39],
 'Talavera la Real':[38.88,-6.77],'Getafe':[40.31,-3.73],'Villanubla':[41.71,-4.84],'Armilla':[37.13,-3.62],'San Javier':[37.80,-0.84],'León':[42.60,-5.57],'Matacán':[40.95,-5.50],
 'El Frasno':[41.42,-1.50],'Villatobas':[39.90,-3.32],'Constantina':[37.87,-5.62],'Roses':[42.26,3.18],'Aitana':[38.65,-0.27],'Puig Major':[39.81,2.80],'Motril':[36.75,-3.52],'Barbanza':[42.65,-8.95],'Alcalá de los Gazules':[36.46,-5.72],'Espinosa de los Monteros':[43.08,-3.55],'Sierra Espuña':[37.86,-1.55],
 'Pozo de las Nieves':[27.96,-15.57],'Peñas del Chache':[29.21,-13.47],
};

// ---------- ORBAT ----------
// Una línea por unidad; la sangría (2 espacios) marca la dependencia.
// Campos separados por ";": nombre ; abreviatura ; tipo ; escalón ; ciudad ; fuentes ; nota ; dotación (separada por |)
// Estado: nota que empieza por "!" = dudoso; fuentes con "✓" = verificado; resto = a verificar.
// "#rama" cambia la rama (conj, et, arm, ea, ume) para las líneas siguientes.
const ORBAT = `
#conj
Fuerzas Armadas;FAS;hq;-;Madrid;F1;;
  Estado Mayor de la Defensa;EMAD;hq;-;Madrid;F1;;
    Mando de Operaciones;MOPS;hq;-;Pozuelo de Alarcón;F1;;
    Mando Conjunto del Ciberespacio;MCCE;ge;-;Pozuelo de Alarcón;;;
#ume
  Unidad Militar de Emergencias;UME;hq;-;Torrejón de Ardoz;;Dependencia orgánica y operativa por confirmar;
#et
  Ejército de Tierra;ET;hq;-;Madrid;F4, F2;;
    Regimiento de Infantería «Inmemorial del Rey» n.º 1;RI 1;inf;G;Madrid;F4, F2, F17 ✓;;
    Cuartel General Terrestre de Alta Disponibilidad;CGTAD;hq;-;Valencia;F4, F2, F17 ✓;;
      Batallón del Cuartel General del CGTAD;BCG;hq;F;Bétera;F4, F17 ✓;;
      Batallón de Policía Militar;BPM;pm;F;Bétera;F4, F17 ✓;;
    Jefatura del Ciberespacio y Servicios de Asistencia Técnica;JCISAT;trans;-;Pozuelo de Alarcón;F4, F2;F2 la llama Jefatura de Sistemas de Información, Telecomunicaciones y Asistencia Técnica;
      Regimiento de Transmisiones n.º 22;RT 22;trans;G;Pozuelo de Alarcón;F4, F2, F17 ✓;Batallones en Pozuelo, Sevilla, Barcelona, A Coruña y Santa Cruz de Tenerife;
      Regimiento de Transmisiones n.º 32;RT 32;ge;G;Dos Hermanas;F4, F2, F17 ✓;Antes Regimiento de Guerra Electrónica n.º 32, la web oficial ya lo llama de Transmisiones;
    Fuerza Terrestre;FUTER;hq;-;Sevilla;F4, F2, F17 ✓;;
      División «Castillejos»;DIV CAS;hq;I;Huesca;F4, F17 ✓;Cuartel General en Huesca, confirmado en la web del Ejército;
        Brigada «Aragón» I;BRI I;mec;H;Zaragoza;F4, F2, F17 ✓;;
          Regimiento Acorazado «Pavía» n.º 4;RAC 4;acor;G;Zaragoza;F4, F17 ✓;;
          Regimiento de Infantería «Arapiles» n.º 62;RI 62;inf;G;Sant Climent Sescebes;F4, F17 ✓;;
          Regimiento de Infantería «Barcelona» n.º 63;RI 63;inf;G;Barcelona;F4, F17 ✓;;
          Regimiento de Artillería de Campaña n.º 20;RACA 20;art;G;Zaragoza;F4, F17 ✓;;
          Batallón de Ingenieros I;BING I;ing;F;Zaragoza;F4;;
          Grupo Logístico I;GL I;log;F;Zaragoza;F4;;
        Brigada «Rey Alfonso XIII» II de la Legión;BRILEG;inf;H;Viator;F4, F2, F17 ✓;;
          Grupo de Caballería Ligero Acorazado «Reyes Católicos» II;GCLAC II;cab;F;Ronda;F4;;
          Tercio «D. Juan de Austria» 3.º de la Legión;III TERCIO;inf;G;Viator;F4;;
          Tercio «Alejandro Farnesio» 4.º de la Legión;IV TERCIO;inf;G;Ronda;F4;;
          Grupo de Artillería de Campaña II;GACA II;art;F;Viator;F4;;
          Bandera de Zapadores II;BZAP II;ing;F;Viator;F4;;
          Grupo Logístico II;GL II;log;F;Viator;F4;;
        Brigada «Galicia» VII;BRI VII;inf;H;Pontevedra;F4, F2, F17 ✓;;
          Regimiento de Caballería «Farnesio» n.º 12;RC 12;cab;G;Santovenia de Pisuerga;F4, F17 ✓;;
          Regimiento de Infantería «Príncipe» n.º 3;RI 3;inf;G;Siero;F4, F17 ✓;;
          Regimiento de Infantería «Isabel la Católica» n.º 29;RI 29;inf;G;Pontevedra;F4, F17 ✓;;
          Grupo de Artillería de Campaña VII;GACA VII;art;F;Pontevedra;F4;;
          Batallón de Ingenieros VII;BING VII;ing;F;Pontevedra;F4;;
          Grupo Logístico VII;GL VII;log;F;Pontevedra;F4;;
        Brigada «Guzmán el Bueno» X;BRI X;mec;H;Cerro Muriano;F4, F2, F17 ✓;Base de Cerro Muriano (Córdoba);
          Regimiento de Infantería «La Reina» n.º 2;RI 2;mec;G;Cerro Muriano;F4;;
          Regimiento Acorazado «Córdoba» n.º 10;RAC 10;acor;G;Cerro Muriano;F4;;
          Regimiento de Infantería «Garellano» n.º 45;RI 45;inf;G;Mungia;F4, F2, F17 ✓;La imagen F4 pone n.º 65 por error;
          Grupo de Artillería de Campaña X;GACA X;art;F;Cerro Muriano;F4;;
          Batallón de Ingenieros X;BING X;ing;F;Cerro Muriano;F4;;
          Grupo Logístico X;GL X;log;F;Cerro Muriano;F4;;
        Brigada «Extremadura» XI;BRI XI;mec;H;Badajoz;F4, F2, F17 ✓;;
          Regimiento de Infantería «Saboya» n.º 6;RI 6;mec;G;Badajoz;F4;En Bótoa;
          Regimiento Acorazado «Castilla» n.º 16;RAC 16;acor;G;Badajoz;F4, F2;La imagen F4 lo sitúa en Cerro Muriano por error;
          Regimiento de Infantería «Tercio Viejo de Sicilia» n.º 67;RI 67;inf;G;San Sebastián;F4, F17 ✓;;
          Grupo de Artillería de Campaña XI;GACA XI;art;F;Badajoz;F4;;
          Batallón de Ingenieros XI;BING XI;ing;F;Badajoz;F4;;
          Grupo Logístico XI;GL XI;log;F;Badajoz;F4;;
        Brigada «Guadarrama» XII;BRI XII;acor;H;Colmenar Viejo;F4, F17 ✓;F2 la sitúa en Madrid;
          Regimiento de Infantería «Asturias» n.º 31;RI 31;mec;G;Colmenar Viejo;F4, F17 ✓;;
          Regimiento Acorazado «Alcázar de Toledo» n.º 61;RAC 61;acor;G;Colmenar Viejo;F4, F17 ✓;;
          Grupo de Artillería de Campaña XII;GACA XII;art;F;Colmenar Viejo;F4;;
          Batallón de Ingenieros XII;BING XII;ing;F;Colmenar Viejo;F4;;
          Grupo Logístico XII;GL XII;log;F;Colmenar Viejo;F4;;
        Regimiento de Caballería «España» n.º 11;RC 11;cab;G;Zaragoza;F4, F17 ✓;!F2 lo pone bajo el Mando de Apoyo a la Maniobra;
        Regimiento de Transmisiones n.º 1;RT 1;trans;G;Huesca;F4, F17 ✓;En el Acuartelamiento Sancho Ramírez (Huesca), según la web del Ejército; F2 lo situaba en Castrillo del Val;
      División «San Marcial»;DIV SM;hq;I;Burgos;F4, F2, F17 ✓;;
        Brigada «Almogávares» VI de Paracaidistas;BRIPAC;inf;H;Paracuellos de Jarama;F4, F2, F17 ✓;;
          Regimiento de Infantería «Nápoles» n.º 4;RI 4;inf;G;Paracuellos de Jarama;F4;;
          Regimiento de Infantería «Zaragoza» n.º 5;RI 5;inf;G;Alcantarilla;F4, F2;;
          Regimiento de Caballería «Lusitania» n.º 8;RC 8;cab;G;Marines;F4;;
          Grupo de Artillería de Campaña VI;GACA VI;art;F;Paracuellos de Jarama;F4;;
          Batallón de Ingenieros VI;BING VI;ing;F;Paracuellos de Jarama;F4;;
          Grupo Logístico VI;GL VI;log;F;Paracuellos de Jarama;F4;;
        Mando de Tropas de Montaña «Roncesvalles»;MTM;inf;H;Pamplona;F4, F17 ✓;;
          Regimiento de Infantería «Galicia» n.º 64 de Cazadores de Montaña;RCZM 64;inf;G;Jaca;F4, F17 ✓;;
          Regimiento de Infantería «América» n.º 66 de Cazadores de Montaña;RCZM 66;inf;G;Berrioplano;F4, F17 ✓;;
        Mando de Operaciones Especiales «Órdenes Militares»;MOE;sof;H;Alicante;F4, F17 ✓;;
          Grupo de Operaciones Especiales «Valencia» III;GOE III;sof;F;Alicante;F4;;
          Grupo de Operaciones Especiales «Tercio del Ampurdán» IV;GOE IV;sof;F;Alicante;F4;;
          Grupo de Operaciones Especiales «Caballero Legionario Maderal Oleaga» XIX;GOE XIX;sof;F;Alicante;F4;;
        Fuerzas Aeromóviles del Ejército de Tierra;FAMET;heli;H;Colmenar Viejo;F4, F2, F17 ✓;;
          Batallón de Helicópteros de Ataque I;BHELA I;heli;F;Almagro;F4;;
          Batallón de Helicópteros de Emergencias II;BHELEME II;heli;F;Bétera;F4;También en Colmenar Viejo;
          Batallón de Helicópteros de Maniobra III;BHELMA III;heli;F;Agoncillo;F4;;
          Batallón de Helicópteros de Maniobra IV;BHELMA IV;heli;F;Dos Hermanas;F4, F2;;
          Batallón de Helicópteros de Transporte V;BHELTRA V;heli;F;Colmenar Viejo;F4;;
        Regimiento de Operaciones de Información n.º 1;ROI 1;int;G;Valencia;F4, F2, F17 ✓;;
      Mando de Apoyo a la Maniobra;MAM;hq;-;A Coruña;F4, F2, F17 ✓;;
        Mando de Artillería de Campaña;MACA;art;H;San Andrés del Rabanedo;F4, F17 ✓;;
          Regimiento de Artillería de Costa n.º 4;RACTA 4;art;G;San Fernando;F4, F17 ✓;Acuartelamiento Camposoto (San Fernando);
          Regimiento de Artillería de Campaña n.º 11;RACA 11;art;G;Castrillo del Val;F4, F17 ✓;Y El Ferral del Bernesga;
          Regimiento de Artillería Lanzacohetes de Campaña n.º 63;RALCA 63;art;G;Astorga;F4, F17 ✓;Y San Andrés del Rabanedo;
        Mando de Artillería Antiaérea;MAAA;aaa;H;Madrid;F4, F17 ✓;;
          Regimiento de Artillería Antiaérea n.º 71;RAAA 71;aaa;G;Madrid;F4, F17 ✓;;
          Regimiento de Artillería Antiaérea n.º 73;RAAA 73;aaa;G;Cartagena;F4, F17 ✓;Con un grupo en Marines;
          Regimiento de Artillería Antiaérea n.º 74;RAAA 74;aaa;G;Dos Hermanas;F4, F17 ✓;Con un grupo en San Roque;
        Mando de Ingenieros;MING;ing;H;Salamanca;F4, F17 ✓;;
          Regimiento de Ingenieros n.º 1;RING 1;ing;G;Castrillo del Val;F4, F17 ✓;;
          Regimiento de Especialidades de Ingenieros n.º 11;REI 11;ing;G;Salamanca;F4, F17 ✓;;
          Regimiento de Pontoneros y Especialidades de Ingenieros n.º 12;RPEI 12;ing;G;Zaragoza;F4, F17 ✓;;
        Mando de Transmisiones;MATRANS;trans;H;Bétera;F4, F17 ✓;Existe según la web oficial (F17), aunque F2 no lo recoge;
          Regimiento de Transmisiones n.º 21;RT 21;trans;G;Marines;F4, F17 ✓;;
          Regimiento de Guerra Electrónica n.º 31;REWS 31;ge;G;Madrid;F4, F17 ✓;;
        Brigada Logística;BRILOG;log;H;Zaragoza;F4, F17 ✓;;
          Agrupación de Apoyo Logístico n.º 11;AALOG 11;log;G;Colmenar Viejo;F4, F17 ✓;;
          Agrupación de Apoyo Logístico n.º 21;AALOG 21;log;G;Sevilla;F4, F17 ✓;;
          Agrupación de Apoyo Logístico n.º 41;AALOG 41;log;G;Zaragoza;F4, F17 ✓;;
          Agrupación de Apoyo Logístico n.º 61;AALOG 61;log;G;Santovenia de Pisuerga;F4, F17 ✓;;
          Agrupación de Apoyo Logístico n.º 81;AALOG 81;log;G;San Cristóbal de La Laguna;F4, F17 ✓;;
          Agrupación de Transporte n.º 1;AGTP 1;transp;G;Madrid;F4, F17 ✓;;
          Agrupación de Sanidad n.º 1;AGRUSAN 1;san;G;Madrid;F4, F17 ✓;F2 la sitúa en Pozuelo de Alarcón;
        Regimiento de Inteligencia n.º 1;RIN 1;int;G;Valencia;F4, F17 ✓;;
        Regimiento de Defensa NBQ «Valencia» n.º 1;RNBQ 1;nbq;G;Paterna;F4, F17 ✓;;
    Mando de Canarias;MCANA;hq;-;Santa Cruz de Tenerife;F4, F2 ✓;Agrupa las unidades fuera de la Península, comandancias incluidas;
      Comandancia General de Ceuta;COMGECEU;hq;-;Ceuta;F4, F2, F17 ✓;;
        Tercio «Duque de Alba» 2.º de la Legión;II TERCIO;inf;G;Ceuta;F4, F17 ✓;;
        Regimiento de Caballería «Montesa» n.º 3;RC 3;cab;G;Ceuta;F4, F17 ✓;;
        Grupo de Regulares n.º 54;GR 54;inf;G;Ceuta;F4, F17 ✓;;
        Regimiento Mixto de Artillería n.º 30;RAMIX 30;art;G;Ceuta;F4, F17 ✓;;
        Regimiento de Ingenieros n.º 7;RING 7;ing;G;Ceuta;F4, F17 ✓;;
        Unidad Logística n.º 23;ULOG 23;log;F;Ceuta;F4, F17 ✓;;
      Comandancia General de Melilla;COMGEMEL;hq;-;Melilla;F4, F2, F17 ✓;;
        Tercio «Gran Capitán» 1.º de la Legión;I TERCIO;inf;G;Melilla;F4, F17 ✓;;
        Regimiento de Caballería «Alcántara» n.º 10;RC 10;cab;G;Melilla;F4, F17 ✓;;
        Grupo de Regulares n.º 52;GR 52;inf;G;Melilla;F4, F17 ✓;;
        Regimiento Mixto de Artillería n.º 32;RAMIX 32;art;G;Melilla;F4, F17 ✓;;
        Regimiento de Ingenieros n.º 8;RING 8;ing;G;Melilla;F4, F17 ✓;;
        Unidad Logística n.º 24;ULOG 24;log;F;Melilla;F4, F17 ✓;;
      Comandancia General de Baleares;COMGEBAL;hq;-;Palma;F4, F2, F17 ✓;;
        Regimiento de Infantería «Palma» n.º 47;RI 47;inf;G;Palma;F4, F17 ✓;Acuartelamiento Jaime II (Palma);
      Brigada «Canarias» XVI;BRI XVI;inf;H;Las Palmas de Gran Canaria;F4, F2, F17 ✓;;
        Grupo de Caballería Ligero Acorazado «Milán» XVI;GCLAC XVI;cab;F;Marines;F4, F2;!Ubicación rara para una unidad de Canarias: confirmar;
        Regimiento de Infantería «Soria» n.º 9;RI 9;inf;G;Puerto del Rosario;F4, F17 ✓;;
        Regimiento de Infantería «Tenerife» n.º 49;RI 49;inf;G;Santa Cruz de Tenerife;F4, F17 ✓;;
        Regimiento de Infantería «Canarias» n.º 50;RI 50;inf;G;Las Palmas de Gran Canaria;F4, F17 ✓;;
        Regimiento de Artillería n.º 93;RACA 93;art;G;San Cristóbal de La Laguna;F4, F17 ✓;;
        Batallón de Zapadores XVI;BZAP XVI;ing;F;San Cristóbal de La Laguna;F4, F17 ✓;Y Las Palmas;
        Grupo Logístico XVI;GL XVI;log;F;Las Palmas de Gran Canaria;F4, F17 ✓;;
      Regimiento de Artillería Antiaérea n.º 94;RAAA 94;aaa;G;Las Palmas de Gran Canaria;F4, F2, F17 ✓;La imagen F4 pone n.º 4 por error;
      Batallón de Helicópteros de Maniobra VI;BHELMA VI;heli;F;San Cristóbal de La Laguna;F4, F17 ✓;;
    Apoyo a la Fuerza;AF;hq;-;Madrid;F2;Solo en F2, a nivel de mando;
      Mando de Personal;MAPER;hq;-;Madrid;F2, F17 ✓;;
      Mando de Adiestramiento y Doctrina;MADOC;hq;-;Granada;F2, F17 ✓;;
      Mando de Apoyo Logístico;MALE;log;-;Madrid;F2;;
      Inspección General del Ejército;IGE;hq;-;Barcelona;F2, F17 ✓;;
      Dirección de Asuntos Económicos;DIAE;hq;-;Madrid;F2, F17 ✓;;
#arm
  Armada;ARMADA;hq;-;Madrid;F5;;
    Flota;FLOTA;hq;-;Rota;F5 ✓;;
      Cuartel General Marítimo de Alta Disponibilidad;CGMAD;hq;-;Rota;F5, F16;Integrado en la Flota, en la provincia de Cádiz (Rota) según F16;
      Fuerza de Combate de Superficie;FUCOM;naval;-;;F5;Sede por confirmar;
        Grupo Anfibio y de Proyección de la Flota;GRUPFLOT;anf;-;Rota;F7, F18 ✓;;LHD «Juan Carlos I» (L-61)|Buque de asalto anfibio «Galicia» (L-51)|Buque de asalto anfibio «Castilla» (L-52)|Grupo Naval de Playa
        31.ª Escuadrilla de Superficie;31 ESC;naval;-;Ferrol;F5, F18 ✓;Confirmado por Iván;5 fragatas F-100 clase «Álvaro de Bazán» (F-101 a F-105)
        41.ª Escuadrilla de Escoltas;41 ESC;naval;-;Rota;F6, F18 ✓;;«Santa María» (F-81)|«Victoria» (F-82)|«Numancia» (F-83)|«Reina Sofía» (F-84)|«Navarra» (F-85)|«Canarias» (F-86)
        Fuerza de Medidas Contraminas;FMCM;mcm;-;Cartagena;F5;;Cazaminas clase «Segura» (relación por verificar)|Unidad de Buceadores de Medidas Contraminas
      Flotilla de Submarinos;FLOSUB;sub;-;Cartagena;F5, F8, F16, F18 ✓;;S-71 «Galerna»|S-81 «Isaac Peral»|S-82 «Narciso Monturiol» (en pruebas, sin entrega formal a dic. 2026)
      Flotilla de Aeronaves;FLOAN;aero;-;Rota;F9;;
        4.ª Escuadrilla de Aeronaves;4 ESC;aero;-;Rota;F9;Verificado por Iván;Cessna Citation II y VII
        9.ª Escuadrilla de Aeronaves;9 ESC;ala;-;Rota;F9;Verificado por Iván;AV-8B+ Harrier II
        10.ª Escuadrilla de Aeronaves;10 ESC;aerorot;-;Rota;F9;Verificado por Iván;SH-60B y SH-60F
        11.ª Escuadrilla de Aeronaves;11 ESC;uav;-;Rota;F9;Verificado por Iván;ScanEagle
        12.ª Escuadrilla de Aeronaves;12 ESC;aerorot;-;Rota;F9;Verificado por Iván;H135
        14.ª Escuadrilla de Aeronaves;14 ESC;aerorot;-;Rota;F9;Verificado por Iván;NH90
      Fuerza de Infantería de Marina;FIM;im;-;San Fernando;F10;;
        Brigada de Infantería de Marina «Tercio de Armada»;BRIMAR;im;H;San Fernando;F10 ✓;;
        Fuerza de Protección;FUPRO;im;-;;F10;Sede por confirmar;
          Tercio del Norte;TERNOR;im;G;Ferrol;F10, F16 ✓;;
          Tercio del Sur;TERSUR;im;G;San Fernando;F10, F16 ✓;;
          Tercio de Levante;TERLEV;im;G;Cartagena;F10, F16 ✓;;
          Agrupación de Madrid;AGRUMAD;im;F;Madrid;F10, F16 ✓;;
        Fuerza de Guerra Naval Especial;FGNE;sof;-;Cartagena;F10, F16;La web de la Armada sitúa en Cartagena a su antecesor, el Mando de Guerra Naval Especial (página antigua);
      Fuerza de Acción Marítima;FAM;naval;-;;F5, F18;Sede por confirmar. Buques de acción marítima y patrulleros según F18, con encuadre exacto está por confirmar;BAM «Meteoro» (P-41)|BAM «Rayo» (P-42)|BAM «Relámpago» (P-43)|BAM «Tornado» (P-44)|BAM «Audaz» (P-45)|BAM «Furor» (P-46)|Patrulleros clases «Serviola», «Anaga», «Toralla» y «Descubierta»|Patrulleros de vigilancia costera e interior|Estaciones navales: Algeciras, Alicante, Almería, Barcelona, Bilbao, Cádiz, Cartagena, Ceuta, Ferrol, A Coruña, Gijón, Huelva, Las Palmas, Mahón, Málaga, Melilla, Miño, Mallorca, Tenerife, Santander, San Sebastián, Sevilla, Tarragona, Valencia y Vigo
        Mando Naval de Canarias;MNCAN;hq;-;Las Palmas de Gran Canaria;F5;;
        Mando de Acción Marítima de Cádiz;MAMCAD;naval;-;Cádiz;F5;;
        Mando de Acción Marítima de Cartagena;MAMCART;naval;-;Cartagena;F5;;
        Mando de Acción Marítima de Ferrol;MAMFER;naval;-;Ferrol;F5;;
        Mando de Acción Marítima de Canarias;MAMCAN;naval;-;Las Palmas de Gran Canaria;F5;;
        Sector Naval de Baleares;SECNABAL;naval;-;Palma;F5;;
        Buque Escuela «Juan Sebastián de Elcano»;ELCANO;naval;-;Cádiz;F5, F16, F18 ✓;;
        Centro de Buceo de la Armada;CBA;naval;-;Cartagena;F5, F16, F18 ✓;;
        Instituto Hidrográfico de la Marina;IHM;naval;-;Cádiz;F5, F16 ✓;;Buques hidrográficos clase «Malaspina»|Buque hidrográfico «Antares» (A-23)|Lanchas hidrográficas
      Centro de Evaluación y Certificación para el Combate;CEVACO;naval;-;Rota;F5;;
      Centro de Doctrina de la Flota;CEFLOT;naval;-;Rota;F5;;
#ea
  Ejército del Aire y del Espacio;EA;hq;-;Madrid;F11 ✓;;
    Mando Aéreo de Combate;MACOM;hq;-;Torrejón de Ardoz;F11 ✓;Mando y control de la defensa aérea. Desde la reorganización, las alas dependen orgánicamente del MAGEN (F14);
      Jefatura del Sistema de Vigilancia y Control Aeroespacial;JSVICA;radar;-;Torrejón de Ardoz;F11;;
        Grupo Central de Mando y Control;GRUCEMAC;radar;-;Torrejón de Ardoz;F11, F12;;
        Grupo Norte de Mando y Control;GRUNOMAC;radar;-;Zaragoza;F11, F12;;
        Grupo de Mando y Control (Tablada);GRUMOCA;radar;-;Sevilla;F11, F12;;
        Grupo de Circulación Aérea Operativa;GRUCAO;radar;-;Torrejón de Ardoz;F11, F12;;
        Escuadrón de Vigilancia Aérea n.º 1;EVA 1;radar;-;El Frasno;F11, F12;;
        Escuadrón de Vigilancia Aérea n.º 2;EVA 2;radar;-;Villatobas;F11, F12;;
        Escuadrón de Vigilancia Aérea n.º 3;EVA 3;radar;-;Constantina;F11, F12;;
        Escuadrón de Vigilancia Aérea n.º 4;EVA 4;radar;-;Roses;F11, F12;;
        Escuadrón de Vigilancia Aérea n.º 5;EVA 5;radar;-;Aitana;F11, F12;;
        Escuadrón de Vigilancia Aérea n.º 7;EVA 7;radar;-;Puig Major;F11, F12;;
        Escuadrón de Vigilancia Aérea n.º 9;EVA 9;radar;-;Motril;F11, F12;;
        Escuadrón de Vigilancia Aérea n.º 10;EVA 10;radar;-;Barbanza;F11, F12;;
        Escuadrón de Vigilancia Aérea n.º 11;EVA 11;radar;-;Alcalá de los Gazules;F11, F12;;
        Escuadrón de Vigilancia Aérea n.º 12;EVA 12;radar;-;Espinosa de los Monteros;F11, F12;;
        Escuadrón de Vigilancia Aérea n.º 13;EVA 13;radar;-;Sierra Espuña;F11, F12;;
    Mando del Espacio;MESPA;space;-;Torrejón de Ardoz;F11, F13 ✓;Creado en 2023; fase operativa inicial en enero de 2024;
      Centro de Operaciones de Vigilancia Espacial;COVE;space;-;Torrejón de Ardoz;F11, F13 ✓;;
      Centro de Sistemas Aeroespaciales de Observación;CESAEROB;space;-;Torrejón de Ardoz;F11, F13 ✓;;
    Mando Aéreo General;MAGEN;hq;-;Madrid;F11 ✓;Mando orgánico de las alas (F14);
      Ala 11;ALA 11;ala;G;Morón de la Frontera;F11, F15;;Eurofighter
      Ala 12;ALA 12;ala;G;Torrejón de Ardoz;F11, F15;;F-18
      Ala 14;ALA 14;ala;G;Albacete;F11, F15;;Eurofighter
      Ala 15;ALA 15;ala;G;Zaragoza;F11, F15;;F-18
      Ala 23 · Escuela Militar de Caza y Ataque;ALA 23;ala;G;Talavera la Real;F11, F12;El MAPER dirige su parte de enseñanza (F11);F-5M (dato de 2018, a actualizar)|233 Escuadrón: MQ-9 Predator B
      Ala 31;ALA 31;ala;G;Zaragoza;F11, F15;;A400M
      Ala 35;ALA 35;ala;G;Getafe;F11, F15;;C-295
      Ala 37;ALA 37;ala;G;Villanubla;F11, F12;;C-212 (dato de 2018, a actualizar)
      Ala 45;ALA 45;ala;G;Torrejón de Ardoz;F11, F15;;A330 MRTT|Transporte de autoridades (flota de 2018 por actualizar)
      Ala 48;ALA 48;aerorot;G;Madrid;F11, F12;En Cuatro Vientos;Helicópteros Super Puma y CN-235 de búsqueda y salvamento (dato de 2018)
      Ala 49;ALA 49;aerorot;G;Palma;F11, F12;En Son San Juan;Búsqueda y salvamento (dato de 2018)
      Ala 78 · Escuela Militar de Helicópteros;ALA 78;aerorot;G;Armilla;F11, F12;El MAPER dirige su parte de enseñanza (F11);H135 y EC120 (dato de 2018)
      43 Grupo de Fuerzas Aéreas;43 GRUPO;ala;-;Torrejón de Ardoz;F11, F12;Lucha contra incendios;Canadair CL-215 y CL-415 (dato de 2018)
      Grupo de Escuelas de Matacán;GRUEMA;ala;-;Matacán;F11;Escuelas de control y tránsito aéreo, de UAS y de transporte aéreo;
      Escuadrón de Zapadores Paracaidistas;EZAPAC;sof;-;Alcantarilla;F11, F12;;
      Escuadrón de Apoyo al Despliegue Aéreo;EADA;pm;-;Zaragoza;F11, F12;;
      Segundo Escuadrón de Apoyo al Despliegue Aéreo;SEADA;pm;-;Morón de la Frontera;F11, F12;;
    Mando Aéreo de Canarias;MACAN;hq;-;Las Palmas de Gran Canaria;F11 ✓;;
      Ala 46;ALA 46;ala;G;Gando;F11, F15;;Eurofighter
      Grupo de Alerta y Control;GRUALERCON;radar;-;Gando;F11, F12;;
      Escuadrón de Vigilancia Aérea n.º 21;EVA 21;radar;-;Pozo de las Nieves;F11;;
      Escuadrón de Vigilancia Aérea n.º 22;EVA 22;radar;-;Peñas del Chache;F11;;
    Mando de Personal;MAPER;hq;-;Madrid;F11 ✓;;
      Academia General del Aire y del Espacio;AGA;edu;-;San Javier;F11, F12;;
      Academia Básica del Aire y del Espacio;ABA;edu;-;León;F11, F12;;
      Escuela de Técnicas Aeroespaciales;ESTAER;edu;-;Torrejón de Ardoz;F11, F12;;
      Escuela de Técnicas de Mando, Control y Telecomunicaciones;EMACOT;edu;-;Madrid;F11, F12;En Cuatro Vientos;
      Escuela de Técnicas de Seguridad, Defensa y Apoyo;ETESDA;edu;-;Zaragoza;F11, F12;;
      Escuela Militar de Paracaidismo «Méndez Parada»;EMP;edu;-;Alcantarilla;F11, F12;;
      Centro de Guerra Aeroespacial;CEGA;edu;-;Madrid;F11, F12;;
    Mando de Apoyo Logístico;MALOG;log;-;Madrid;F11 ✓;;
      Maestranza Aérea de Albacete;MAESAL;mant;-;Albacete;F11 ✓;;
      Maestranza Aérea de Madrid;MAESMA;mant;-;Madrid;F11, F12;En Cuatro Vientos;
      Maestranza Aérea de Sevilla;MAESE;mant;-;Sevilla;F11 ✓;;
      Centro Logístico de Armamento y Experimentación;CLAEX;mant;-;Torrejón de Ardoz;F11, F12;;
      Centro Logístico de Intendencia;CLOIN;log;-;Torrejón de Ardoz;F11, F12;;
      Centro Logístico de Material de Apoyo;CLOMA;log;-;Getafe;F11, F12;;
      Centro Logístico de Transmisiones;CLOTRA;trans;-;Getafe;F11, F12;;
`;
