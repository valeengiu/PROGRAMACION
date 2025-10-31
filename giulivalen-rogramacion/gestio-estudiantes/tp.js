class Estudiante {
    constructor(nombre, edad, curso, division) {
        this.nombre = nombre
        this.edad = edad
        this.curso = curso
        this.division = division
    }
    mostrarInformacion() {
        return `Alumno: ${this.nombre} de ${this.edad} años, cursa en ${this.curso}-${this.division} division`
    }
    pasarAnio() {
        this.curso = this.curso + 1
    }
}

class Escuela {
    constructor(establecimiento) {
        this.establecimiento = establecimiento
        this.estudiantes = estudiantes = []
    }
    agregarEstudiante(estudiantes) {
        this.estudiantes.push(estudiantes)
    }
    listarEstudiante() {
        this.estudiantes.forEach(estu => {
            console.log(estu.mostrarInformacion())

        })
    }
    buscarEstudiante(name) {
        let busqueda = this.estudiantes.find(estu => estu.nombre == name)
        console.log(busqueda)
    }
    estudianteporCurso(course) {
        let filtro = this.estudiantes.filter(estu => estu.curso == course)
        return filtro
    }


    eliminarEstudiante(estu) {
        let posicion = this.estudiantes.indexOf(estu)
        this.estudiantes.splice(posicion, 1)
    }

}

let cet30 = new Escuela("CET N° 30")
function agregar() {
    let estudiantes = new Estudiante{}

}

function filtroCurso(curso) {
    document.write(())
}




