import type { HSCode } from '../types';

// Base de datos de partidas arancelarias de Ecuador (SENAE)
// Tasas según el Arancel del Ecuador vigente
export const HS_CODES: HSCode[] = [
  // === ALIMENTOS Y BEBIDAS ===
  { code: '0101.21.00', description: 'Caballos reproductores de raza pura', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Animales vivos' },
  { code: '0201.10.00', description: 'Carne de bovino, en canales o medias canales', adValorem: 25, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '0302.11.00', description: 'Truchas frescas o refrigeradas', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '0401.10.00', description: 'Leche y nata sin concentrar ni azucarar', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '0701.10.00', description: 'Papas (patatas) para siembra', adValorem: 5, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '0901.11.10', description: 'Café sin tostar, sin descafeinar', adValorem: 5, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '1001.11.00', description: 'Trigo duro para siembra', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '1001.99.10', description: 'Trigo (excepto duro) para consumo humano', adValorem: 5, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '1006.10.10', description: 'Arroz con cáscara para siembra', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '1006.30.00', description: 'Arroz semiblanqueado o blanqueado', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '1507.10.00', description: 'Aceite de soya en bruto', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '1602.32.00', description: 'Preparaciones de ave (gallina/pollo)', adValorem: 25, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '1701.14.00', description: 'Azúcar de caña en bruto (sin aromatizar)', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '1806.10.00', description: 'Cacao en polvo con azúcar', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '1901.90.90', description: 'Otras preparaciones alimenticias (sopas, etc.)', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '2101.11.10', description: 'Extractos y concentrados de café', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Alimentos' },
  { code: '2106.90.72', description: 'Complementos alimenticios / suplementos', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Alimentos' },

  // === BEBIDAS ===
  { code: '2201.10.00', description: 'Agua mineral natural o artificial', adValorem: 25, ice: 0, fodinfa: true, categoria: 'Bebidas' },
  { code: '2202.10.00', description: 'Agua, incluida mineral, con azúcar o edulcorante', adValorem: 25, ice: 10, fodinfa: true, categoria: 'Bebidas' },
  { code: '2202.91.00', description: 'Cerveza de malta sin alcohol', adValorem: 25, ice: 10, fodinfa: true, categoria: 'Bebidas' },
  { code: '2203.00.00', description: 'Cerveza de malta', adValorem: 25, ice: 75, fodinfa: true, categoria: 'Bebidas' },
  { code: '2204.10.00', description: 'Vino espumoso (champagne, cava, etc.)', adValorem: 25, ice: 75, fodinfa: true, categoria: 'Bebidas' },
  { code: '2204.21.00', description: 'Vino de uvas, en envases ≤ 2 litros', adValorem: 25, ice: 75, fodinfa: true, categoria: 'Bebidas' },
  { code: '2208.20.21', description: 'Coñac (brandy de vino)', adValorem: 25, ice: 75, fodinfa: true, categoria: 'Bebidas' },
  { code: '2208.30.10', description: 'Whisky escocés', adValorem: 25, ice: 75, fodinfa: true, categoria: 'Bebidas' },
  { code: '2208.40.10', description: 'Ron y aguardiente de caña', adValorem: 25, ice: 75, fodinfa: true, categoria: 'Bebidas' },
  { code: '2208.60.10', description: 'Vodka', adValorem: 25, ice: 75, fodinfa: true, categoria: 'Bebidas' },

  // === TABACO ===
  { code: '2402.20.00', description: 'Cigarrillos que contengan tabaco', adValorem: 25, ice: 150, fodinfa: true, categoria: 'Tabaco' },
  { code: '2401.10.10', description: 'Tabaco sin desvenar', adValorem: 25, ice: 150, fodinfa: true, categoria: 'Tabaco' },

  // === COMBUSTIBLES ===
  { code: '2709.00.10', description: 'Petróleo crudo para refinación', adValorem: 0, ice: 0, fodinfa: false, categoria: 'Combustibles' },
  { code: '2710.12.41', description: 'Gasolina de aviación', adValorem: 0, ice: 0, fodinfa: false, categoria: 'Combustibles' },
  { code: '2710.19.21', description: 'Diésel (gasoil)', adValorem: 0, ice: 0, fodinfa: false, categoria: 'Combustibles' },

  // === PRODUCTOS QUÍMICOS ===
  { code: '2804.10.00', description: 'Hidrógeno', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Químicos' },
  { code: '2814.10.00', description: 'Amoníaco anhidro', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Químicos' },
  { code: '2902.20.00', description: 'Benceno', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Químicos' },
  { code: '3004.20.99', description: 'Medicamentos que contengan antibióticos', adValorem: 0, ice: 0, fodinfa: false, categoria: 'Farmacéuticos' },
  { code: '3004.39.90', description: 'Otros medicamentos hormonales', adValorem: 0, ice: 0, fodinfa: false, categoria: 'Farmacéuticos' },
  { code: '3004.90.99', description: 'Otros medicamentos para uso humano', adValorem: 0, ice: 0, fodinfa: false, categoria: 'Farmacéuticos' },
  { code: '3006.10.00', description: 'Catgut estéril y suturas quirúrgicas', adValorem: 0, ice: 0, fodinfa: false, categoria: 'Farmacéuticos' },
  { code: '3303.00.00', description: 'Perfumes y aguas de tocador', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Cosméticos' },
  { code: '3304.10.00', description: 'Productos de maquillaje labial', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Cosméticos' },
  { code: '3305.10.00', description: 'Champús', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Cosméticos' },
  { code: '3401.11.00', description: 'Jabón de tocador en barras', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Cosméticos' },

  // === PLÁSTICOS Y CAUCHOS ===
  { code: '3901.10.10', description: 'Polietileno de baja densidad para uso industrial', adValorem: 5, ice: 0, fodinfa: true, categoria: 'Plásticos' },
  { code: '3923.10.00', description: 'Cajas, cajitas, cajones de plástico', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Plásticos' },
  { code: '4011.10.00', description: 'Neumáticos para automóviles', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Caucho' },
  { code: '4011.20.10', description: 'Neumáticos para autobuses y camiones', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Caucho' },

  // === TEXTILES ===
  { code: '5101.11.00', description: 'Lana sin cardar ni peinar', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Textiles' },
  { code: '5208.11.00', description: 'Tejidos de algodón sin blanquear, ligamento tafetán', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Textiles' },
  { code: '5208.21.00', description: 'Tejidos de algodón blanqueados, ligamento tafetán', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Textiles' },
  { code: '6109.10.00', description: 'Camisetas de punto de algodón', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Ropa' },
  { code: '6110.20.90', description: 'Suéteres y jerseys de algodón', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Ropa' },
  { code: '6203.42.00', description: 'Pantalones de algodón para hombres', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Ropa' },
  { code: '6204.62.00', description: 'Pantalones de algodón para mujeres', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Ropa' },
  { code: '6403.51.00', description: 'Calzado con suela de caucho y parte superior de cuero', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Calzado' },

  // === ELECTRÓNICA Y TECNOLOGÍA ===
  { code: '8414.51.19', description: 'Ventiladores de mesa/pared (uso doméstico)', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Electrodomésticos' },
  { code: '8415.10.00', description: 'Acondicionadores de aire tipo ventana/mural', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Electrodomésticos' },
  { code: '8418.10.00', description: 'Refrigeradores domésticos combinados', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Electrodomésticos' },
  { code: '8419.11.00', description: 'Calentadores de agua instantáneos a gas', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Electrodomésticos' },
  { code: '8421.21.00', description: 'Aparatos para filtrar o depurar agua', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Electrodomésticos' },
  { code: '8422.11.00', description: 'Lavavajillas de tipo doméstico', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Electrodomésticos' },
  { code: '8443.32.31', description: 'Impresoras inkjet', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Tecnología' },
  { code: '8443.32.90', description: 'Otras máquinas de imprimir', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Tecnología' },
  { code: '8450.11.00', description: 'Máquinas lavadoras domésticas ≤ 10 kg', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Electrodomésticos' },
  { code: '8471.30.00', description: 'Máquinas automáticas de procesamiento de datos (laptops)', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Tecnología' },
  { code: '8471.41.00', description: 'Computadoras personales de escritorio', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Tecnología' },
  { code: '8516.50.00', description: 'Hornos de microondas', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Electrodomésticos' },
  { code: '8516.60.00', description: 'Hornos de cocina (excepto microondas)', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Electrodomésticos' },
  { code: '8517.13.00', description: 'Teléfonos celulares (smartphones)', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Tecnología' },
  { code: '8517.62.00', description: 'Equipos de transmisión / receptores WiFi/BT', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Tecnología' },
  { code: '8518.10.00', description: 'Micrófonos', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Electrónica' },
  { code: '8518.30.00', description: 'Auriculares y auriculares combinados con micrófono', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Electrónica' },
  { code: '8518.22.00', description: 'Altavoces múltiples montados en la misma caja', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Electrónica' },
  { code: '8521.10.00', description: 'Videograbadoras con disco de vídeo', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Electrónica' },
  { code: '8525.80.90', description: 'Cámaras digitales / videocámaras', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Electrónica' },
  { code: '8528.72.90', description: 'Televisores con pantalla plana (LCD/LED)', adValorem: 15, ice: 0, fodinfa: true, categoria: 'Electrónica' },

  // === MAQUINARIA ===
  { code: '8701.20.00', description: 'Tractores de carretera para semirremolques', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Maquinaria' },
  { code: '8701.91.00', description: 'Tractores agrícolas de ruedas ≤ 18 kW', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Maquinaria' },
  { code: '8704.21.10', description: 'Camiones de carga ≤ 4.537 t, diésel', adValorem: 5, ice: 0, fodinfa: true, categoria: 'Vehículos' },
  { code: '8708.30.00', description: 'Frenos y servofrenos para vehículos', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Repuestos' },
  { code: '8708.99.90', description: 'Otras partes y accesorios de vehículos', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Repuestos' },
  { code: '8414.59.90', description: 'Ventiladores industriales', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Maquinaria' },
  { code: '8474.10.00', description: 'Máquinas de cribado/clasificación de piedras', adValorem: 5, ice: 0, fodinfa: true, categoria: 'Maquinaria' },
  { code: '8477.10.00', description: 'Máquinas de inyección para caucho/plástico', adValorem: 5, ice: 0, fodinfa: true, categoria: 'Maquinaria' },
  { code: '8479.89.90', description: 'Otras máquinas y aparatos mecánicos', adValorem: 5, ice: 0, fodinfa: true, categoria: 'Maquinaria' },

  // === VEHÍCULOS ===
  { code: '8703.22.90', description: 'Automóviles con motor gasolina 1001-1500 cc', adValorem: 35, ice: 5, fodinfa: true, categoria: 'Vehículos' },
  { code: '8703.23.90', description: 'Automóviles con motor gasolina 1501-3000 cc', adValorem: 35, ice: 15, fodinfa: true, categoria: 'Vehículos' },
  { code: '8703.24.90', description: 'Automóviles con motor gasolina > 3000 cc', adValorem: 35, ice: 35, fodinfa: true, categoria: 'Vehículos' },
  { code: '8703.32.90', description: 'Automóviles con motor diésel 1501-2500 cc', adValorem: 35, ice: 15, fodinfa: true, categoria: 'Vehículos' },
  { code: '8703.80.90', description: 'Vehículos eléctricos', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Vehículos' },
  { code: '8711.20.90', description: 'Motocicletas con motor 50-250 cc', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Vehículos' },
  { code: '8711.30.90', description: 'Motocicletas con motor 250-500 cc', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Vehículos' },
  { code: '8711.40.90', description: 'Motocicletas con motor 500-800 cc', adValorem: 20, ice: 5, fodinfa: true, categoria: 'Vehículos' },
  { code: '8711.50.90', description: 'Motocicletas con motor > 800 cc', adValorem: 20, ice: 15, fodinfa: true, categoria: 'Vehículos' },

  // === JUGUETES Y DEPORTES ===
  { code: '9503.00.10', description: 'Triciclos, patinetes, coches de pedales para niños', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Juguetes' },
  { code: '9503.00.99', description: 'Otros juguetes', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Juguetes' },
  { code: '9506.11.00', description: 'Esquís para nieve', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Deportes' },
  { code: '9506.62.00', description: 'Pelotas inflables para deportes', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Deportes' },
  { code: '9506.91.00', description: 'Artículos de gimnasio y fitness', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Deportes' },

  // === MUEBLES Y HOGAR ===
  { code: '9401.61.00', description: 'Asientos con estructura de madera tapizados', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Muebles' },
  { code: '9403.20.90', description: 'Otros muebles de metal', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Muebles' },
  { code: '9403.60.00', description: 'Muebles de madera (otros)', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Muebles' },
  { code: '9404.21.00', description: 'Colchones de caucho celular o plástico celular', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Muebles' },

  // === INSTRUMENTOS ===
  { code: '9001.10.00', description: 'Fibras ópticas y haces de fibras ópticas', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Instrumentos' },
  { code: '9018.11.00', description: 'Electrocardiógrafos', adValorem: 0, ice: 0, fodinfa: false, categoria: 'Médico' },
  { code: '9018.90.99', description: 'Otros instrumentos y aparatos médicos', adValorem: 0, ice: 0, fodinfa: false, categoria: 'Médico' },
  { code: '9025.11.00', description: 'Termómetros de líquido para lectura directa', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Instrumentos' },

  // === AGROQUÍMICOS ===
  { code: '3101.00.00', description: 'Abonos de origen animal o vegetal', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Agroquímicos' },
  { code: '3102.10.00', description: 'Urea (abono)', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Agroquímicos' },
  { code: '3808.91.20', description: 'Insecticidas para uso agrícola', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Agroquímicos' },
  { code: '3808.92.10', description: 'Fungicidas para uso agrícola', adValorem: 0, ice: 0, fodinfa: true, categoria: 'Agroquímicos' },

  // === MATERIALES DE CONSTRUCCIÓN ===
  { code: '2523.29.00', description: 'Otros cementos Portland', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Construcción' },
  { code: '3925.20.00', description: 'Puertas, ventanas y marcos de plástico', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Construcción' },
  { code: '6907.21.00', description: 'Baldosas de cerámica no esmaltada', adValorem: 20, ice: 0, fodinfa: true, categoria: 'Construcción' },
  { code: '7210.49.00', description: 'Productos planos de hierro o acero galvanizado', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Construcción' },
  { code: '7214.20.00', description: 'Barras de hierro o acero corrugadas', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Construcción' },
  { code: '7308.90.90', description: 'Estructuras y partes de estructuras de hierro/acero', adValorem: 10, ice: 0, fodinfa: true, categoria: 'Construcción' },
];

export const CATEGORIAS = [...new Set(HS_CODES.map(h => h.categoria))].sort();

export function buscarHSCode(query: string): HSCode[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return HS_CODES.filter(
    h =>
      h.code.toLowerCase().includes(q) ||
      h.description.toLowerCase().includes(q) ||
      h.categoria.toLowerCase().includes(q)
  ).slice(0, 20);
}

export function getHSCode(code: string): HSCode | null {
  return HS_CODES.find(h => h.code === code) || null;
}

export function getHSCodesByCategoria(categoria: string): HSCode[] {
  return HS_CODES.filter(h => h.categoria === categoria);
}
