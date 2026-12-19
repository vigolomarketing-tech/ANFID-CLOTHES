/* Catálogo ANFID: fotos reales. Precios ARS según catálogo de fiestas; si no hay precio, se consulta. */
const PRODUCTS = [
  {
    "id": "VER-21",
    "marca": "Lacoste",
    "nombre": "Remera cocodrilo bordado verde",
    "categoria": "Remeras",
    "color": "Crema",
    "imagenes": [
      "assets/productos/ver-21.webp"
    ],
    "talles": [
      "M"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-20",
    "marca": "Lacoste",
    "nombre": "Remera cocodrilo bordado verde",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-20.webp"
    ],
    "talles": [
      "M"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-14",
    "marca": "Balenciaga",
    "nombre": "Remera logo chico en el pecho",
    "categoria": "Remeras",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/ver-14.webp"
    ],
    "talles": [
      "L"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-19",
    "marca": "Hugo Boss",
    "nombre": "Remera logo HUGO bordado",
    "categoria": "Remeras",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/ver-19.webp"
    ],
    "talles": [
      "M"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-16",
    "marca": "Amiri",
    "nombre": "Remera número 22 y mangas rayadas",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-16.webp"
    ],
    "talles": [
      "M"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-15",
    "marca": "Jordan",
    "nombre": "Remera logo Jordan",
    "categoria": "Remeras",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/ver-15.webp"
    ],
    "talles": [
      "L"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-23",
    "marca": "Diesel",
    "nombre": "Remera For Successful Living",
    "categoria": "Remeras",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/ver-23.webp"
    ],
    "talles": [
      "XL"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-25",
    "marca": "Jordan",
    "nombre": "Remera Jumpman con strass",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-25.webp"
    ],
    "talles": [
      "XL"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-26",
    "marca": "Dolce & Gabbana",
    "nombre": "Remera logo Milano Italia dorado",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-26.webp"
    ],
    "talles": [
      "M",
      "XL"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-18",
    "marca": "Tascani",
    "nombre": "Remera logo circular",
    "categoria": "Remeras",
    "color": "Crema",
    "imagenes": [
      "assets/productos/ver-18.webp"
    ],
    "talles": [
      "L"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-22",
    "marca": "Diesel",
    "nombre": "Remera bolsillo camuflado",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-22.webp"
    ],
    "talles": [
      "S"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-17",
    "marca": "Jordan",
    "nombre": "Remera elephant print",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-17.webp"
    ],
    "talles": [
      "S"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-24",
    "marca": "Hugo Boss",
    "nombre": "Remera logo BOSS en el pecho",
    "categoria": "Remeras",
    "color": "Rojo",
    "imagenes": [
      "assets/productos/ver-24.webp"
    ],
    "talles": [
      "S"
    ],
    "linea": "Importadas",
    "precio": 50000
  },
  {
    "id": "VER-09",
    "marca": "Prada",
    "nombre": "Remera triángulo Milano 1913",
    "categoria": "Remeras",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/ver-09.webp"
    ],
    "talles": [
      "L",
      "XL"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-07",
    "marca": "Prada",
    "nombre": "Remera triángulo Milano 1913",
    "categoria": "Remeras",
    "color": "Beige",
    "imagenes": [
      "assets/productos/ver-07.webp"
    ],
    "talles": [
      "M"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-08",
    "marca": "Prada",
    "nombre": "Remera triángulo Milano 1913",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-08.webp"
    ],
    "talles": [
      "M",
      "L"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-11",
    "marca": "Lacoste",
    "nombre": "Remera logo en relieve",
    "categoria": "Remeras",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/ver-11.webp"
    ],
    "talles": [
      "L"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-10",
    "marca": "Lacoste",
    "nombre": "Remera logo plateado",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-10.webp"
    ],
    "talles": [
      "M",
      "L"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-04",
    "marca": "Burberry",
    "nombre": "Remera London England multicolor",
    "categoria": "Remeras",
    "color": "Crema",
    "imagenes": [
      "assets/productos/ver-04.webp"
    ],
    "talles": [
      "L"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-05",
    "marca": "Balenciaga",
    "nombre": "Remera logo cursiva",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-05.webp"
    ],
    "talles": [
      "S"
    ],
    "linea": "Exclusivas",
    "precio": 85000,
    "calce": "Calza como M"
  },
  {
    "id": "VER-32",
    "marca": "Balenciaga",
    "nombre": "Remera logo cursiva negro",
    "categoria": "Remeras",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/ver-32.webp"
    ],
    "talles": [
      "XL"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-31",
    "marca": "Prada",
    "nombre": "Remera logo Milano bordado fucsia",
    "categoria": "Remeras",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/ver-31.webp"
    ],
    "talles": [
      "L"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-33",
    "marca": "Louis Vuitton",
    "nombre": "Remera Le Monde Est à Vous azul",
    "categoria": "Remeras",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/ver-33.webp"
    ],
    "talles": [
      "L"
    ],
    "linea": "Exclusivas",
    "precio": 85000,
    "calce": "Calza como XL"
  },
  {
    "id": "VER-01",
    "marca": "Prada",
    "nombre": "Remera logo Milano verde",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-01.webp"
    ],
    "talles": [
      "XL"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-02",
    "marca": "Louis Vuitton",
    "nombre": "Remera símbolos multicolor",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-02.webp"
    ],
    "talles": [
      "S"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-30",
    "marca": "Balenciaga",
    "nombre": "Remera logo BB pixelado",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-30.webp"
    ],
    "talles": [
      "S"
    ],
    "linea": "Exclusivas",
    "precio": 85000,
    "calce": "Calza como M"
  },
  {
    "id": "VER-34",
    "marca": "Loewe",
    "nombre": "Remera anagrama espinas celeste",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-34.webp"
    ],
    "talles": [
      "XL"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-35",
    "marca": "Burberry",
    "nombre": "Remera caballeros Prorsum",
    "categoria": "Remeras",
    "color": "Crema",
    "imagenes": [
      "assets/productos/ver-35.webp"
    ],
    "talles": [
      "XL"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-06",
    "marca": "Dior",
    "nombre": "Remera logo brújula",
    "categoria": "Remeras",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/ver-06.webp"
    ],
    "talles": [
      "XXL"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-29",
    "marca": "Fendi",
    "nombre": "Remera logo rojo y ojos amarillos",
    "categoria": "Remeras",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/ver-29.webp"
    ],
    "talles": [
      "XXL"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-12",
    "marca": "Lacoste",
    "nombre": "Remera logo tono sobre tono",
    "categoria": "Remeras",
    "color": "Rojo",
    "imagenes": [
      "assets/productos/ver-12.webp"
    ],
    "talles": [
      "M"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-13",
    "marca": "Lacoste",
    "nombre": "Remera logo tono sobre tono",
    "categoria": "Remeras",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-13.webp"
    ],
    "talles": [
      "S"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-03",
    "marca": "Prada",
    "nombre": "Bermuda cargo",
    "categoria": "Bermudas",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-03.webp"
    ],
    "talles": [
      "L"
    ],
    "linea": "Exclusivas",
    "precio": 85000
  },
  {
    "id": "VER-27",
    "marca": "Adidas",
    "nombre": "Ojotas Adilette",
    "categoria": "Ojotas",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-27.webp"
    ],
    "talles": [
      "39",
      "40"
    ],
    "linea": "Ojotas",
    "precio": 40000
  },
  {
    "id": "VER-28",
    "marca": "Lacoste",
    "nombre": "Ojotas cocodrilo verde",
    "categoria": "Ojotas",
    "color": "Negro",
    "imagenes": [
      "assets/productos/ver-28.webp"
    ],
    "talles": [
      "39",
      "40"
    ],
    "linea": "Ojotas",
    "precio": 40000
  },
  {
    "id": "ANF-040",
    "marca": "Dior",
    "nombre": "Hoodie Signature",
    "categoria": "Hoodies",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-040.webp",
      "assets/productos/anf-042.webp",
      "assets/productos/anf-100.webp"
    ]
  },
  {
    "id": "ANF-023",
    "marca": "Gucci",
    "nombre": "Hoodie Multicolor",
    "categoria": "Hoodies",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-023.webp",
      "assets/productos/anf-090.webp"
    ]
  },
  {
    "id": "ANF-029",
    "marca": "Burberry",
    "nombre": "Buzo logo naranja",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-029.webp",
      "assets/productos/anf-094.webp"
    ]
  },
  {
    "id": "ANF-008",
    "marca": "Louis Vuitton",
    "nombre": "Buzo logo bicolor",
    "categoria": "Buzos",
    "color": "Gris",
    "imagenes": [
      "assets/productos/anf-008.webp"
    ]
  },
  {
    "id": "ANF-003",
    "marca": "Dolce & Gabbana",
    "nombre": "Hoodie monograma",
    "categoria": "Hoodies",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-003.webp",
      "assets/productos/anf-037.webp"
    ]
  },
  {
    "id": "ANF-018",
    "marca": "Gucci / Adidas",
    "nombre": "Hoodie Trefoil",
    "categoria": "Hoodies",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-018.webp",
      "assets/productos/anf-075.webp"
    ]
  },
  {
    "id": "ANF-028",
    "marca": "Dior",
    "nombre": "Buzo logo Dior",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-028.webp",
      "assets/productos/anf-095.webp"
    ]
  },
  {
    "id": "ANF-046",
    "marca": "Balenciaga",
    "nombre": "Buzo logo deportivo rojo",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-046.webp"
    ]
  },
  {
    "id": "ANF-001",
    "marca": "Kenzo",
    "nombre": "Buzo tigre bordado",
    "categoria": "Buzos",
    "color": "Gris",
    "imagenes": [
      "assets/productos/anf-001.webp"
    ]
  },
  {
    "id": "ANF-045",
    "marca": "Stone Island",
    "nombre": "Buzo emblema circular",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-045.webp",
      "assets/productos/anf-065.webp",
      "assets/productos/anf-074.webp",
      "assets/productos/anf-002.webp"
    ]
  },
  {
    "id": "ANF-004",
    "marca": "Dolce & Gabbana",
    "nombre": "Hoodie monograma",
    "categoria": "Hoodies",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-004.webp"
    ]
  },
  {
    "id": "ANF-005",
    "marca": "Dior",
    "nombre": "Buzo gráfico multicolor",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-005.webp",
      "assets/productos/anf-059.webp"
    ]
  },
  {
    "id": "ANF-021",
    "marca": "Givenchy",
    "nombre": "Buzo panel bicolor",
    "categoria": "Buzos",
    "color": "Negro y blanco",
    "imagenes": [
      "assets/productos/anf-021.webp",
      "assets/productos/anf-006.webp",
      "assets/productos/anf-052.webp"
    ]
  },
  {
    "id": "ANF-007",
    "marca": "Dior",
    "nombre": "Buzo mariposas y flores",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-007.webp",
      "assets/productos/anf-019.webp"
    ]
  },
  {
    "id": "ANF-009",
    "marca": "Louis Vuitton",
    "nombre": "Buzo gráfico personaje",
    "categoria": "Buzos",
    "color": "Gris",
    "imagenes": [
      "assets/productos/anf-009.webp"
    ]
  },
  {
    "id": "ANF-010",
    "marca": "Balenciaga",
    "nombre": "Hoodie logo",
    "categoria": "Hoodies",
    "color": "Rojo",
    "imagenes": [
      "assets/productos/anf-010.webp"
    ]
  },
  {
    "id": "ANF-011",
    "marca": "Stone Island",
    "nombre": "Buzo emblema circular",
    "categoria": "Buzos",
    "color": "Verde oliva",
    "imagenes": [
      "assets/productos/anf-011.webp",
      "assets/productos/anf-060.webp"
    ]
  },
  {
    "id": "ANF-012",
    "marca": "Givenchy",
    "nombre": "Buzo panel bicolor",
    "categoria": "Buzos",
    "color": "Rojo y blanco",
    "imagenes": [
      "assets/productos/anf-012.webp",
      "assets/productos/anf-069.webp"
    ]
  },
  {
    "id": "ANF-013",
    "marca": "Hermès",
    "nombre": "Buzo gráfico robot",
    "categoria": "Buzos",
    "color": "Blanco / negro (modelos en foto)",
    "imagenes": [
      "assets/productos/anf-013.webp"
    ]
  },
  {
    "id": "ANF-014",
    "marca": "Louis Vuitton",
    "nombre": "Buzo monograma degradado",
    "categoria": "Buzos",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-014.webp"
    ]
  },
  {
    "id": "ANF-016",
    "marca": "Louis Vuitton",
    "nombre": "Hoodie Vuitton",
    "categoria": "Hoodies",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-016.webp"
    ]
  },
  {
    "id": "ANF-017",
    "marca": "Balenciaga",
    "nombre": "Hoodie banderas",
    "categoria": "Hoodies",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-017.webp"
    ]
  },
  {
    "id": "ANF-020",
    "marca": "Chanel",
    "nombre": "Buzo logo multicolor",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-020.webp",
      "assets/productos/anf-055.webp"
    ]
  },
  {
    "id": "ANF-035",
    "marca": "Chanel",
    "nombre": "Buzo gráfico cadenas y bolsos",
    "categoria": "Buzos",
    "color": "Azul marino",
    "imagenes": [
      "assets/productos/anf-035.webp",
      "assets/productos/anf-022.webp",
      "assets/productos/anf-078.webp"
    ]
  },
  {
    "id": "ANF-025",
    "marca": "Chanel",
    "nombre": "Buzo logo multicolor",
    "categoria": "Buzos",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-025.webp",
      "assets/productos/anf-086.webp"
    ]
  },
  {
    "id": "ANF-067",
    "marca": "Balenciaga",
    "nombre": "Buzo logo y número 8",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-067.webp",
      "assets/productos/anf-026.webp"
    ]
  },
  {
    "id": "ANF-027",
    "marca": "Louis Vuitton",
    "nombre": "Jogger monograma bicolor",
    "categoria": "Pantalones",
    "color": "Negro y blanco",
    "imagenes": [
      "assets/productos/anf-027.webp",
      "assets/productos/anf-053.webp"
    ]
  },
  {
    "id": "ANF-030",
    "marca": "Gucci",
    "nombre": "Buzo gráfico Garden",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-030.webp",
      "assets/productos/anf-087.webp"
    ]
  },
  {
    "id": "ANF-031",
    "marca": "Chanel",
    "nombre": "Buzo logo circular dorado",
    "categoria": "Buzos",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-031.webp",
      "assets/productos/anf-089.webp"
    ]
  },
  {
    "id": "ANF-032",
    "marca": "Gucci",
    "nombre": "Hoodie doble G",
    "categoria": "Hoodies",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-032.webp",
      "assets/productos/anf-097.webp"
    ]
  },
  {
    "id": "ANF-033",
    "marca": "Louis Vuitton",
    "nombre": "Buzo gráfico búhos",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-033.webp"
    ]
  },
  {
    "id": "ANF-034",
    "marca": "Balenciaga",
    "nombre": "Hoodie gráfico figuras",
    "categoria": "Hoodies",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-034.webp"
    ]
  },
  {
    "id": "ANF-036",
    "marca": "Chanel",
    "nombre": "Buzo logo doble C multicolor",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-036.webp"
    ]
  },
  {
    "id": "ANF-038",
    "marca": "Burberry",
    "nombre": "Buzo logo tonal",
    "categoria": "Buzos",
    "color": "Verde oscuro",
    "imagenes": [
      "assets/productos/anf-038.webp",
      "assets/productos/anf-081.webp"
    ]
  },
  {
    "id": "ANF-039",
    "marca": "Dior",
    "nombre": "Hoodie logo Dior",
    "categoria": "Hoodies",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-039.webp",
      "assets/productos/anf-079.webp"
    ]
  },
  {
    "id": "ANF-041",
    "marca": "Dior",
    "nombre": "Hoodie Atelier Paris",
    "categoria": "Hoodies",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-041.webp",
      "assets/productos/anf-077.webp"
    ]
  },
  {
    "id": "ANF-043",
    "marca": "Kenzo",
    "nombre": "Buzo gráfico ojo",
    "categoria": "Buzos",
    "color": "Azul marino",
    "imagenes": [
      "assets/productos/anf-043.webp"
    ]
  },
  {
    "id": "ANF-044",
    "marca": "Gucci",
    "nombre": "Hoodie Music",
    "categoria": "Hoodies",
    "color": "Negro y rojo",
    "imagenes": [
      "assets/productos/anf-044.webp"
    ]
  },
  {
    "id": "ANF-047",
    "marca": "Prada",
    "nombre": "Buzo logo Prada Milano",
    "categoria": "Buzos",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-047.webp"
    ]
  },
  {
    "id": "ANF-048",
    "marca": "Dior",
    "nombre": "Buzo logo CD",
    "categoria": "Buzos",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-048.webp",
      "assets/productos/anf-085.webp"
    ]
  },
  {
    "id": "ANF-049",
    "marca": "Gucci / Adidas",
    "nombre": "Hoodie franjas",
    "categoria": "Hoodies",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-049.webp",
      "assets/productos/anf-092.webp"
    ]
  },
  {
    "id": "ANF-050",
    "marca": "Givenchy",
    "nombre": "Hoodie gráfico geométrico",
    "categoria": "Hoodies",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-050.webp",
      "assets/productos/anf-098.webp"
    ]
  },
  {
    "id": "ANF-051",
    "marca": "Saint Laurent",
    "nombre": "Buzo gráfico palmeras",
    "categoria": "Buzos",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-051.webp"
    ]
  },
  {
    "id": "ANF-054",
    "marca": "Dior",
    "nombre": "Buzo gráfico de pintura",
    "categoria": "Buzos",
    "color": "Azul marino",
    "imagenes": [
      "assets/productos/anf-054.webp"
    ]
  },
  {
    "id": "ANF-056",
    "marca": "Dior",
    "nombre": "Buzo monograma gráfico",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-056.webp",
      "assets/productos/anf-096.webp"
    ]
  },
  {
    "id": "ANF-057",
    "marca": "Louis Vuitton",
    "nombre": "Buzo logo tonal",
    "categoria": "Buzos",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-057.webp",
      "assets/productos/anf-072.webp"
    ]
  },
  {
    "id": "ANF-061",
    "marca": "Balenciaga",
    "nombre": "Hoodie logo",
    "categoria": "Hoodies",
    "color": "Fucsia",
    "imagenes": [
      "assets/productos/anf-061.webp"
    ]
  },
  {
    "id": "ANF-063",
    "marca": "Palace / Arc'teryx",
    "nombre": "Buzo gráfico triangular",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-063.webp",
      "assets/productos/anf-062.webp"
    ]
  },
  {
    "id": "ANF-064",
    "marca": "Dior",
    "nombre": "Buzo emblema ovalado",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-064.webp",
      "assets/productos/anf-093.webp"
    ]
  },
  {
    "id": "ANF-066",
    "marca": "Gucci / The North Face",
    "nombre": "Buzo logo gráfico",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-066.webp"
    ]
  },
  {
    "id": "ANF-068",
    "marca": "Loewe",
    "nombre": "Buzo gráfico Totoro",
    "categoria": "Buzos",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-068.webp"
    ]
  },
  {
    "id": "ANF-070",
    "marca": "Prada",
    "nombre": "Hoodie Prada",
    "categoria": "Hoodies",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-070.webp"
    ]
  },
  {
    "id": "ANF-071",
    "marca": "Marca a confirmar",
    "nombre": "Hoodie gráfico cartas",
    "categoria": "Hoodies",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-071.webp",
      "assets/productos/anf-099.webp"
    ]
  },
  {
    "id": "ANF-076",
    "marca": "Dior",
    "nombre": "Buzo gráfico 1967",
    "categoria": "Buzos",
    "color": "Blanco",
    "imagenes": [
      "assets/productos/anf-076.webp"
    ]
  },
  {
    "id": "ANF-080",
    "marca": "Fendi",
    "nombre": "Buzo gráfico ojos",
    "categoria": "Buzos",
    "color": "Verde oliva",
    "imagenes": [
      "assets/productos/anf-080.webp"
    ]
  },
  {
    "id": "ANF-082",
    "marca": "Gucci",
    "nombre": "Jogger franjas laterales",
    "categoria": "Pantalones",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-082.webp"
    ]
  },
  {
    "id": "ANF-083",
    "marca": "Gucci",
    "nombre": "Hoodie gráfico gato",
    "categoria": "Hoodies",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-083.webp"
    ]
  },
  {
    "id": "ANF-088",
    "marca": "Emporio Armani",
    "nombre": "Hoodie gráfico verde",
    "categoria": "Hoodies",
    "color": "Negro",
    "imagenes": [
      "assets/productos/anf-088.webp"
    ]
  }
];
