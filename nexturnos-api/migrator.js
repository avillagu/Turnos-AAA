const xlsx = require('xlsx');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const path = require('path');

// Archivo origen en el directorio principal (recordemos que es un xlsx renombrado a csv)
const FILE_PATH = path.resolve('..', 'Copia de MALLA_TURNOS_OFICIAL_AAA_2026.csv');

async function runMigration() {
  console.log(`[INFO] Iniciando lectura de: ${FILE_PATH}`);
  
  // Usar SheetJS para leer el archivo tal cual se hizo con pandas
  const workbook = xlsx.readFile(FILE_PATH);
  const sheet = workbook.Sheets['AAA'];
  
  if (!sheet) {
    console.error('[ERROR] Hoja "AAA" no encontrada en el documento.');
    return;
  }

  // Convertir a matriz bidimensional (Array de Arrays)
  const rows = xlsx.utils.sheet_to_json(sheet, { header: 1, defval: null });
  console.log(`[INFO] Total de filas leídas: ${rows.length}`);

  // 1. Localizar Maestro de Analistas (la tabla inferior)
  let table3Start = -1;
  for (let i = 0; i < rows.length; i++) {
    const rowStr = (rows[i] || []).join(' ').toUpperCase();
    if (rowStr.includes('DOMINGOW') && rowStr.includes('FESTIVOW')) {
      table3Start = i;
      break;
    }
  }

  if (table3Start === -1) {
    console.error('[ERROR] No se pudo encontrar encabezados del Maestro de Analistas en el archivo.');
    return;
  }
  
  console.log(`[INFO] Tabla Maestro localizada en la fila índice: ${table3Start}`);
  console.log(`[INFO] Sincronización a Base de Datos en progreso...`);

  // Aquí agregaremos la lógica de bucle para parsear cada fila del Maestro (desde table3Start + 1)
  // y usar prisma.analyst.upsert() para insertarlo en PostgreSQL.

  console.log('\n[EXITO] Script base completado.');
}

runMigration()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
