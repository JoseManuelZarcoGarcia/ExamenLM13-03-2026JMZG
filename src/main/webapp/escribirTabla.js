const { RUTATABLA, escribirTotal } = require("./main");

export function escribirTabla(listaVehiculosImprimir) {
	//RUTATABLA.innerHTML = "";
	RUTATABLA.innerHTML = "<tr>" + "<td>Matrícula</td>" + "<td>Modelo</td>" + "<td>Precio</td>" + "<td>ITV</td>" + "<td>Acciones</td>" + "</tr>";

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
		celda.innerHTML = "<button >" + "Editar" + "</button>" + "<button  onclick="; bajaCoche(); ">" + "X" + "</button>"; //acciones
		fila.appendChild(celda); //acciones
		RUTATABLA.appendChild(fila);
	});

	escribirTotal(listaVehiculosImprimir);
}
