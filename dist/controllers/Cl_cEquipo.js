import Cl_mEquipo from "../models/Cl_mEquipo.js";
export default class Cl_cEquipo {
    modelo;
    vista;
    cJuego;
    constructor(vista, cJuego) {
        this.modelo = new Cl_mEquipo();
        this.vista = vista;
        this.cJuego = cJuego;
        this.vista.onNuevoJuego(() => {
            this.cJuego.solicitarResultado((mJ) => {
                this.modelo.procesarJuego(mJ);
                this.vista.reportar(this.modelo.porcentajeGanados(), this.modelo.porcentajePerdidos(), this.modelo.recordEquipo(), this.modelo.mejorGoleador(), this.modelo.maxGolesTemporada(), this.modelo.promedioPeso());
            });
        });
    }
}
//# sourceMappingURL=Cl_cEquipo.js.map