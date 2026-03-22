import pandas as pd
import warnings
warnings.filterwarnings('ignore')

def analyze_sheet():
    file_path = r'd:\Documents\MAPO\03_PROJECTS\Turnos AAA\Copia de MALLA_TURNOS_OFICIAL_AAA_2026.csv'
    # Leer toda la hoja sin cabeceras para buscar las tablas manualmente
    df_raw = pd.read_excel(file_path, engine='openpyxl', sheet_name='AAA', header=None)
    
    with open(r'd:\Documents\MAPO\03_PROJECTS\Turnos AAA\structure_aaa.txt', 'w', encoding='utf-8') as f:
        f.write(f"Análisis de estructura completa - Hoja AAA\nRows: {len(df_raw)}\n\n")
        
        # 1. Buscar palabras clave para identificar secciones
        for i, row in df_raw.iterrows():
            row_str = " ".join([str(val) for val in row.values if pd.notna(val)])
            
            # Buscar tabla de descansos (suelen estar a mitad del archivo)
            if "DESCANSOS" in row_str.upper() or "INCAPACIDAD" in row_str.upper():
                f.write(f"[INFO] Posible inicio de Tabla 2 (Descansos/Incapacidades) en fila {i}:\n")
                f.write(f"Contenido: {row_str[:200]}...\n\n")
                
            # Buscar tabla de analistas (palabras clave: domingo, festivo, tfw, adeudado)
            if "DOMINGO" in row_str.upper() and "FESTIVO" in row_str.upper() and "TFW" in row_str.upper():
                f.write(f"[INFO] Posible inicio de Tabla 3 (Maestro Analistas) en fila {i}:\n")
                f.write(f"Contenido: {row_str[:200]}...\n\n")

        # 2. Guardar fragmentos clave para ver la transición
        # Guardar las últimas 40 filas para ver la tabla del fondo
        f.write("--- ÚLTIMAS 40 FILAS (Tabla de Analistas) ---\n")
        f.write(df_raw.tail(40).to_string(header=False))
        
        # Buscar el medio (asumiendo que ahí están los descansos)
        f.write("\n\n--- BLOQUE CENTRAL (Filas 60-90) ---\n")
        f.write(df_raw.iloc[60:90].to_string(header=False))

if __name__ == "__main__":
    analyze_sheet()
