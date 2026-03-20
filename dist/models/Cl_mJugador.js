export default class Cl_mJugador {
    _nombre;
    _goles;
    _peso;
    constructor(nombre, goles, peso) {
        this._nombre = nombre;
        this._goles = +goles;
        this._peso = +peso;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set goles(g) {
        this._goles = +g;
    }
    get goles() {
        return this._goles;
    }
    set peso(p) {
        this._peso = +p;
    }
    get peso() {
        return this._peso;
    }
}
//# sourceMappingURL=Cl_mJugador.js.map