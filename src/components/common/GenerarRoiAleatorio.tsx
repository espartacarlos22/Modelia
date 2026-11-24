let ultimoRoi: any = null;

/**
 * Función para generar roi aletorio entre 0.30 y 0.10
 */

export function generarRoiGrupo1() {
    const probabilidadZonaAlta = 0.02; // 2% de probabilidad de zona rara (0.26 a 0.30)
    let roi;

    if (Math.random() < probabilidadZonaAlta) { 
        // Jackpot raro: ROI entre 0.26 y 0.30
        roi = (Math.random() * (0.30 - 0.26) + 0.26);
    } else {
        // ROI normal: entre 0.10 y 0.25
        roi = (Math.random() * (0.25 - 0.10) + 0.10);
    }

    roi = parseFloat(roi.toFixed(2));

    // Evitar repetir el mismo valor que el anterior
    if (roi === ultimoRoi) {
        return generarRoiGrupo1(); // Reintentar si se repite
    }

    ultimoRoi = roi;
    return roi.toFixed(2);
}

/**
 * Función para generar roi aletorio entre 0.30 y 0.10
 */

export function generarRoiGrupo2() {
    const probabilidadZonaAlta = 0.005; // 0.5% de probabilidad (muy rara)
    let roi;

    if (Math.random() < probabilidadZonaAlta) {
        // ROI raro entre 0.26 y 0.32, pero sesgado hacia 0.26
        const sesgo = Math.pow(Math.random(), 3); // valores altos son MUY raros
        roi = sesgo * (0.32 - 0.26) + 0.26;
    } else {
        // ROI común entre 0.10 y 0.25
        roi = Math.random() * (0.25 - 0.10) + 0.10;
    }

    roi = parseFloat(roi.toFixed(2));

    // Evitar repetición exacta del ROI anterior
    if (roi === ultimoRoi) {
        return generarRoiGrupo2(); // reintenta
    }

    ultimoRoi = roi;
    return roi.toFixed(2);
}