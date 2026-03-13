/**
 * 
 */


let ingresoMaximoDiario;
let listaVehiculos = [];


/*
const RUTAMATRICULA = document.getElementById("matricula");
const RUTAMODELO = document.getElementById("modelo");
const RUTAPRECIO = document.getElementById("precio");
const RUTAITV = document.getElementById("itv");
*/
const RUTATABLA = document.getElementById("tablaVehiculos");



class Vehiculo {

	constructor(matricula, modelo, precio, fechaUltimaITV) {
		this.matricula = matricula;
		this.modelo = modelo;
		this.precio = precio;
		// La comprobacion no funciona por lo que la comento
		//this.esPremium = comprobarPremium(precio);
		this.fechaUltimaITV = fechaUltimaITV;
	}

	comprobarPremium(precio) {
		let esPremium;
		if (precio > 50) {
			esPremium = true
		} else {
			esPremium = false
		}
		return esPremium;
	}
}

// Deveria crear un array con la informacion filtrada
function filtroPremium(){
	let listaVehiculosPremium = listaVehiculos.filter((precioPremium)=>precioPremium>50);
	
	escribirTabla(listaVehiculosPremium);
}

function filtroNormal(){
	
	escribirTabla(listaVehiculos);
}

function anyadirNuevoVehiculo() {
	let matricula = document.getElementById("matricula").value;
	let modelo = document.getElementById("modelo").value;
	let precio = Number(document.getElementById("precio").value);
	let itv = document.getElementById("itv").value;
	
	
	// llamada de la comprovacion de que exista la matricula
	let validacionMatricula=comprobarMatricual(matricula);
	if(validacionMatricula){
		alert("Esta matricula ya ha sido registrada, ponga otra");
		
	}else{
		let nuevoVehiculo = new Vehiculo(matricula, modelo, precio, itv);

			listaVehiculos.push(nuevoVehiculo);

			escribirTabla(listaVehiculos);
	}

}

function comprobarMatricual(matricula) {
	// Comprueva que sea una matricula valida
	let matriculaValida = validarMatriculaEmpresa(matricula);

	// Comprueba que ya exista la matricula
	let matriculaExistente = listaVehiculos.includes(matricula)
	return matriculaExistente;
}

// Escribe el total de todos los precios
function escribirTotal(listaAUsar) {

	let total = 0;
	
	listaAUsar.forEach(linea=>{
		total = total + Number(linea.precio);
	})

	const RUTATOTAL = document.getElementById("total");
	RUTATOTAL.innerHTML = "<li>" + "Ingreso Máximo Diario: " + total + "€" + "</li>"
}

// Escribe la tabla en funcion de la lista que le pasemos (Todos o solo premium)
function escribirTabla(listaVehiculosImprimir) {
	//RUTATABLA.innerHTML = "";
	RUTATABLA.innerHTML = "<tr>"+"<td>Matrícula</td>" + "<td>Modelo</td>" + "<td>Precio</td>" + "<td>ITV</td>" + "<td>Acciones</td>" + "</tr>";
	
	listaVehiculosImprimir.forEach(lineaVehiculo => {
		let fila = document.createElement("tr");
		let celda = document.createElement("td");
		celda.innerHTML = lineaVehiculo.matricula;
		fila.appendChild(celda);
		celda = document.createElement("td");
		celda.innerHTML = lineaVehiculo.modelo;
		fila.appendChild(celda);
		celda = document.createElement("td");
		celda.innerHTML = lineaVehiculo.precio;
		fila.appendChild(celda);
		celda = document.createElement("td");
		celda.innerHTML = lineaVehiculo.fechaUltimaITV;
		fila.appendChild(celda);
		celda = document.createElement("td"); //acciones
		// Me he dado cuenta tarde de que seria mejor añadir un evento pero no hay tiempo
		celda.innerHTML = "<button onclick='renovarITV()'>"+"Editar"+"</button>"+"<button onclick='bajaCoche()`>X</button>";
		fila.appendChild(celda);
		RUTATABLA.appendChild(fila);
	})
	
	escribirTotal(listaVehiculosImprimir);
}


