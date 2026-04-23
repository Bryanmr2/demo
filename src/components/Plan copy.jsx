import React from 'react'
import '../../public/css/app.css'
import '../../public/css/bootstrap.css'
const Plan = () => {
    let app = (() => {
        let fnApp = {};
        let url = "";
        let idSucursal = 4;
        let paramURL = "";
        let arrPlanes = [];
        let arrVenta = [];
        let arrPlazo = [{ Nombre: '12 MESES', Valor: 12, Estado: 0 }, { Nombre: '24 MESES', Valor: 24, Estado: 0 }, { Nombre: '36 MESES', Valor: 36, Estado: 0 }, { Nombre: '48 MESES', Valor: 48, Estado: 1 }, { Nombre: '60 MESES', Valor: 60, Estado: 1 }];
        let arrPeriodo = [{ Nombre: 'SEMANAL', Valor: 'SEMANAL' }, { Nombre: 'QUINCENAL', Valor: 'QUINCENAL' }, { Nombre: 'MENSUAL', Valor: 'MENSUAL' }, { Nombre: 'CONTADO', Valor: 'CONTADO' }];
    
        let tablaPlanes = document.getElementById("tabla-planes");
        let urna = document.getElementById("urna");
        let ataud = document.getElementById("ataud");
        //VISTA 1
        let selectCiudad = document.getElementById("selectCiudad");
        let selectCapilla = document.getElementById("selectCapilla");
        let selectServicio = document.getElementById("selectPlanServicio");
        let selectParque = document.getElementById("selectPlanParque");
        let selectNumeroServicio = document.getElementById("selectNumPlanServicio");
        let selectNumeroParque = document.getElementById("selectNumPlanParque");
        let selectPeriodo = document.getElementById("selectPeriodo");
        let selectPlazo = document.getElementById("selectPlazo");
        let inputAnticipo = document.getElementById("totalAnticipo");
        let inputDescuento = document.getElementById("totalDescuento");
        let inputTotalPago = document.getElementById("totalPago");
        let inputPagos = document.getElementById("NumeroPagos");
        let inputTotalVenta = document.getElementById("totalVenta");
        let inputTotal = document.getElementById("total");
        let btnEliminarParque = document.getElementById("btnEliminarParque");
        let btnEliminarServicio = document.getElementById("btnEliminarServicio");
        //VISTA 2
        let nombre = document.getElementById("nombre");
        let apellidoP = document.getElementById("apellidoP");
        let apellidoM = document.getElementById("apellidoM");
        let celular = document.getElementById("celular");
        let telefono = document.getElementById("telefono");
        let correo = document.getElementById("correo");
        let direccion = document.getElementById("direccion");
        let nombreReferencia = document.getElementById("nombreReferencia");
        let celularReferencia = document.getElementById("celularReferencia");
        //VISTA 3
        let formaPago = document.getElementById("formaPago");
        let titularTarjeta = document.getElementById("titularTarjeta");
        let numeroTarjeta = document.getElementById("numeroTarjeta");
        let mesTarjeta = document.getElementById("mesTarjeta");
        let anoTarjeta = document.getElementById("anoTarjeta");
        let ccvTarjeta = document.getElementById("ccvTarjeta");
        let datoPagoAnticipo = document.getElementById("datoPagoAnticipo");
        let codicionesP = document.getElementById("codicionesP");
        //BITACORA
        let oBitacora = {};
    
        fnApp.setParamURL = (param) => {
            paramURL = param;
        }
    
        fnApp.inicio = async() => {
            let endPoint = "https://hmo.corporativoreco.com:8099/Cliente";
            //let endPoint = "http://localhost:60980/Cliente";
            try {
                const response = await fetch(endPoint + "/Server", {
                    mode: 'cors',
                    method: 'POST',
                    headers: {
                        "Access-Control-Allow-Origin": "*"
                    }
                });
                const data = await response.json();
                if (data) {
                    url = "https://hmo.corporativoreco.com:8099/Ventas";
                    //url = "http://localhost:60980/Ventas";
                    if (paramURL != "" && paramURL != null) {
                        if (paramURL.toUpperCase() == "HILLO") {
                            selectCiudad.value = "4"
                        }
                        if (paramURL.toUpperCase() == "OBSON") {
                            selectCiudad.value = "5"
                        }
                    }
                    fnApp.cambioCiudad();
                }
            } catch (err) {
                url = "https://192.168.6.62:8099/Ventas";
                //url = "http://localhost:60980/Ventas";
                if (paramURL != "" && paramURL != null) {
                    if (paramURL.toUpperCase() == "HILLO") {
                        selectCiudad.value = "4"
                    }
                    if (paramURL.toUpperCase() == "OBSON") {
                        selectCiudad.value = "5"
                    }
                }
                fnApp.cambioCiudad();
            }
        }
    
        fnApp.cambioCiudad = () => {
            idSucursal = selectCiudad.value;
            selectPeriodo.value = "";
            selectPlazo.value = "";
            getInformacion();
            if (idSucursal == "5") {
                $(".divParque").attr("hidden", true);
                selectParque.value = "";
            } else {
                $(".divParque").attr("hidden", false);
            }
            calcularTotal();
        }
    
        fnApp.cambioCapilla = () => {
            let valor = selectCapilla.value;
            if (valor !== "" && valor !== null) {
                cargarPlanServicio(valor);
                cargarPlanParque();
                if (selectServicio.length > 1) {
                    selectServicio.disabled = false;
                    selectNumeroServicio.disabled = false;
                }
                if (selectParque.length > 1) {
                    selectParque.disabled = false;
                    selectNumeroParque.disabled = false;
                }
    
                if ((!selectPlazo.disabled || !selectPeriodo.disabled)) {
                    selectPlazo.disabled = true;
                    selectPlazo.value = "";
                    selectPeriodo.disabled = true;
                    selectPeriodo.value = "";
                }
    
                //CAMBIOS VISTA INFORMACION
                let nombreCapilla = document.getElementById("nombreCapilla");
                nombreCapilla.innerText = valor.toUpperCase();
                nombreCapilla.hidden = false;
    
                let imagen1 = document.getElementById("imgCapilla1");
                imagen1.src = "./images_s/" + idSucursal + "_" + valor.toUpperCase() + "_1.jpg";
                let imagen2 = document.getElementById("imgCapilla2");
                imagen2.src = "./images_s/" + idSucursal + "_" + valor.toUpperCase() + "_2.jpg";
                let imagen3 = document.getElementById("imgCapilla3");
                imagen3.src = "./images_s/" + idSucursal + "_" + valor.toUpperCase() + "_3.jpg";
                let imagen4 = document.getElementById("imgCapilla4");
                imagen4.src = "./images_s/" + idSucursal + "_" + valor.toUpperCase() + "_4.jpg";
    
                let nombrePlan = document.getElementById("informacionPlan");
                nombrePlan.hidden = true;
    
                let siParque = document.getElementById("siParque");
                siParque.hidden = true;
                let noParque = document.getElementById("noParque");
                noParque.hidden = false;
    
            } else {
                let nombreCapilla = document.getElementById("nombreCapilla");
                nombreCapilla.innerText = "";
                nombreCapilla.hidden = true;
                let imagen1 = document.getElementById("imgCapilla1");
                imagen1.src = "./images_s/SM_1.jpg";
                let imagen2 = document.getElementById("imgCapilla2");
                imagen2.src = "./images_s/SM_2.jpg";
                let imagen3 = document.getElementById("imgCapilla3");
                imagen3.src = "./images_s/SM_3.jpg";
                let imagen4 = document.getElementById("imgCapilla4");
                imagen4.src = "./images_s/SM_4.jpg";
            }
        }
    
        fnApp.cambioPlan = (tipo) => {
            let valor = event.currentTarget.value;
            cargarPlazo();
            if (valor != "" && (selectPlazo.disabled || selectPeriodo.disabled)) {
                cargarPeriodo();
                selectPlazo.disabled = false;
                selectPeriodo.disabled = false;
            }
    
            if (tipo == "SERVICIO") {
                let nombrePlan = document.getElementById("informacionPlan");
                nombrePlan.hidden = false;
    
                let servicio = _.find(arrPlanes, (item) => { return item.Nombre == valor; });
                if (typeof servicio != "undefined") {
                    urna.src = "./images_s/" + servicio.Urna.toUpperCase() + "_big.png";
                    ataud.src = "./images_s/" + servicio.Ataud.toUpperCase() + "_big.png";
                }
                btnEliminarServicio.hidden = false;
            }
            if (tipo == "PARQUE") {
                let siParque = document.getElementById("siParque");
                siParque.hidden = false;
                let noParque = document.getElementById("noParque");
                noParque.hidden = true;
    
                let nombreParque = document.getElementById("nombreParque");
                nombreParque.innerText = valor.toUpperCase();
                nombreParque.hidden = false;
    
                let imagen1 = document.getElementById("imgParque1");
                imagen1.src = "./images_s/" + valor.toUpperCase().replaceAll(" ", "_") + ".jpg";
    
                btnEliminarParque.hidden = false;
            }
    
            calcularTotal();
        }
    
        fnApp.eliminarPlanParque = () => {
            cargarPlanParque();
            let siParque = document.getElementById("siParque");
            siParque.hidden = true;
            let noParque = document.getElementById("noParque");
            noParque.hidden = false;
    
            if (selectServicio.value == null || selectServicio.value == "") {
                selectPlazo.value = "";
                selectPeriodo.value = "";
    
                cargarPeriodo();
                selectPlazo.disabled = true;
                selectPeriodo.disabled = true;
            }
            cargarPlazo();
            let nombreParque = document.getElementById("nombreParque");
            nombreParque.innerText = "";
            nombreParque.hidden = true;
            btnEliminarParque.hidden = true;
            calcularTotal();
        }
    
        fnApp.eliminarPlanServicio = () => {
            cargarPlanServicio(selectCapilla.value);
            let siServicio = document.getElementById("informacionPlan");
            siServicio.hidden = true;
    
            if (selectParque.value == null || selectParque.value == "") {
                selectPlazo.value = "";
                selectPeriodo.value = "";
    
                cargarPeriodo();
                selectPlazo.disabled = true;
                selectPeriodo.disabled = true;
            }
            cargarPlazo();
            btnEliminarServicio.hidden = true;
            calcularTotal();
        }
    
        fnApp.cambioCalcular = () => {
            calcularTotal();
            cargarPlazo();
            //cargarPeriodo();
        }
    
        fnApp.cambioPeriodo = () => {
            let valor = event.currentTarget.value;
            if (valor == "CONTADO") {
                selectPlazo.disabled = true;
                selectPlazo.value = "";
            } else {
                selectPlazo.disabled = false;
            }
            calcularTotal();
        }
    
        //VISTAS
        fnApp.vista = (vista) => {
            let continuar = verificarVista(vista);
            if (continuar) {
                if (vista == "v4") {
                    //INICIO PAGO
                    Swal.fire({
                        title: 'Se realizara pago de ANTICIPO por ' + formatter.format(Math.round(inputAnticipo.value)),
                        showCancelButton: true,
                        confirmButtonText: 'Continuar',
                        denyButtonText: 'Cancelar',
                    }).then((result) => {
                        /* Read more about isConfirmed, isDenied below */
                        if (result.isConfirmed) {
                            venta();
                        } else {
                            $(".btnv3").attr("disabled", false);
                        }
                    })
                } else {
                    let vistas = document.getElementsByClassName("vista");
                    _.forEach(vistas, (item) => { item.hidden = true; })
    
                    let vistaActivo = document.getElementById(vista);
                    vistaActivo.hidden = false;
                }
            }
        }
    
        let verDesglose = () => {
            tablaPlanes.innerText = null;
            _.forEach(arrVenta, (item) => {
                var fila = document.createElement("tr");
                var nombrePlan = document.createElement("td");
                nombrePlan.appendChild(document.createTextNode(item.NombrePlan));
                fila.appendChild(nombrePlan);
                var precioVenta = document.createElement("td");
                precioVenta.appendChild(document.createTextNode(formatter.format(item.PrecioLista)));
                fila.appendChild(precioVenta);
                var descuento = document.createElement("td");
                descuento.appendChild(document.createTextNode(formatter.format(item.Descuento)));
                fila.appendChild(descuento);
                var precioFin = document.createElement("td");
                precioFin.appendChild(document.createTextNode(formatter.format(item.PrecioFin)));
                fila.appendChild(precioFin);
                var plazo = document.createElement("td");
                plazo.appendChild(document.createTextNode(item.Plazo + " MESES"));
                fila.appendChild(plazo);
                var anticipo = document.createElement("td");
                anticipo.appendChild(document.createTextNode(formatter.format(item.Anticipo)));
                fila.appendChild(anticipo);
                var totalPagos = document.createElement("td");
                totalPagos.appendChild(document.createTextNode(item.TotalPagos));
                fila.appendChild(totalPagos);
                var montoPagos = document.createElement("td");
                montoPagos.appendChild(document.createTextNode(formatter.format(item.MontoPagos)));
                fila.appendChild(montoPagos);
                tablaPlanes.appendChild(fila);
            });
        }
    
        let getInformacion = async() => {
            let sucursal = idSucursal;
            let endPoint = url + "/InformacionPlanes?_id_Sucursal=" + sucursal;
            try {
                const response = await fetch(endPoint, {
                    mode: 'cors',
                    method: 'POST',
                    headers: {
                        "Access-Control-Allow-Origin": "*",
                        Accept: 'application/json',
                        "Content-Type": 'application/x-www-form-urlencoded'
                    },
                });
                const data = await response.json();
                if (data.id_Estado == 1) {
                    arrPlanes = data.Planes;
                    cargarCapilla();
                    $(".preloader").fadeOut();
                } else {
                    console.log(data.Error);
                }
            } catch (err) {
                console.log(err);
            }
        }
    
        let cargarCapilla = () => {
            let capillas = _.uniqBy(arrPlanes, "Tipo");
            selectCapilla.innerText = null;
            //OPCION DEFAULT
            //var optionDefault = document.createElement("option");
            //optionDefault.text = "Selecciona tu capilla";
            //optionDefault.value = "";
            //optionDefault.hidden = true;
            //optionDefault.selected = true;
            //selectCapilla.add(optionDefault);
    
            capillas.map((item, index) => {
                if (item.Tipo != "PARQUE") {
                    var option = document.createElement("option");
                    option.text = item.Tipo;
                    option.value = item.Tipo;
                    if (index == 1) {
                        option.selected = true;
                    }
                    selectCapilla.add(option);
                }
            });
            fnApp.cambioCapilla();
        }
    
        let cargarPlanServicio = (capilla) => {
            let arrPlanesCapilla = _.filter(arrPlanes, (item) => { return item.Tipo === capilla; });
            selectServicio.innerText = null;
            //OPCION DEFAULT
            var optionDefault = document.createElement("option");
            optionDefault.text = "Selecciona tu plan";
            optionDefault.value = "";
            optionDefault.hidden = true;
            optionDefault.selected = true;
            selectServicio.add(optionDefault);
    
            arrPlanesCapilla.map(item => {
                var option = document.createElement("option");
                option.text = item.Nombre;
                option.value = item.Nombre;
                selectServicio.add(option);
            });
        }
    
        let cargarPlanParque = () => {
            let arrPlanesCapilla = _.filter(arrPlanes, (item) => { return item.Tipo === "PARQUE"; });
            selectParque.innerText = null;
            //OPCION DEFAULT
            var optionDefault = document.createElement("option");
            optionDefault.text = "Selecciona tu nicho, gaveta o privado";
            optionDefault.value = "";
            optionDefault.hidden = true;
            optionDefault.selected = true;
            selectParque.add(optionDefault);
    
            arrPlanesCapilla.map(item => {
                var option = document.createElement("option");
                option.text = item.Nombre;
                option.value = item.Nombre;
                selectParque.add(option);
            });
        }
    
        let cargarPlazo = () => {
            let valor = selectPlazo.value;
            selectPlazo.innerText = null;
            //OPCION DEFAULT
            if (valor == "" || valor == null) {
                var optionDefault = document.createElement("option");
                optionDefault.text = "Seleccionar plazo";
                optionDefault.value = "";
                optionDefault.hidden = true;
                optionDefault.selected = true;
                selectPlazo.add(optionDefault);
            }
    
    
            let planServicio = selectServicio.value;
            let numeroServicio = parseInt(selectNumeroServicio.value);
            let planParque = selectParque.value;
            let numeroParque = parseInt(selectNumeroParque.value);
    
            let arrayPazoN = _.filter(arrPlazo, (item) => { return item.Estado == 0; });
            if ((planServicio != "" && numeroServicio > 1) || (planParque != "" && numeroParque > 1) || (planParque != "" && numeroServicio > 0 && numeroParque > 0 && planServicio != "") || planParque == "PRIVADO FAMILIAR 3X3") {
                arrayPazoN = _.filter(arrPlazo, (item) => { return (item.Estado == 0 || item.Estado == 1); });
            }
            arrayPazoN.map(item => {
                var option = document.createElement("option");
                option.text = item.Nombre;
                option.value = item.Valor;
                if (valor == item.Valor) {
                    option.selected = true;
                }
                selectPlazo.add(option);
            });
        }
    
        let cargarPeriodo = () => {
            selectPeriodo.innerText = null;
            //OPCION DEFAULT
            var optionDefault = document.createElement("option");
            optionDefault.text = "Semanal/quincenal/mensual";
            optionDefault.value = "";
            optionDefault.hidden = true;
            optionDefault.selected = true;
            selectPeriodo.add(optionDefault);
    
            arrPeriodo.map(item => {
                var option = document.createElement("option");
                option.text = item.Nombre;
                option.value = item.Valor;
                selectPeriodo.add(option);
            });
        }
    
        let calcularTotal = () => {
            let planServicio = selectServicio.value;
            let numeroServicio = parseInt(selectNumeroServicio.value);
            let planParque = selectParque.value;
            let numeroParque = parseInt(selectNumeroParque.value);
            let periodo = selectPeriodo.value;
            let plazo = selectPlazo.value;
            arrVenta = [];
            if ((planServicio != "" && planServicio != null && numeroServicio > 0) || (planParque != "" && planParque != null && numeroParque > 0)) {
                if ((periodo != "" && periodo != null && plazo != "" && plazo != null) || (periodo == "CONTADO")) {
                    let totalServicio = 0;
                    let totalVentaServicio = 0;
                    let totalParque = 0;
                    let totalVentaParque = 0;
                    let totalDescuento = 0;
                    let totalAnticipo = 0;
                    let totalPagos = 0;
                    let montoPago = 0;
    
                    totalPagos = (periodo == 'SEMANAL' ? (plazo * 4) - 1 : (periodo == 'QUINCENAL' ? (plazo * 2) - 1 : (periodo == 'MENSUAL' ? plazo - 1 : (periodo == 'CONTADO' ? 0 : 0))));
    
                    let servicio = _.find(arrPlanes, (item) => { return item.Nombre == planServicio; });
                    if (typeof servicio != "undefined") {
                        totalServicio = servicio.PrecioFin * numeroServicio;
                        totalVentaServicio = servicio.PrecioLista * numeroServicio;
                        totalDescuento += (servicio.PrecioLista - servicio.PrecioOnline) * numeroServicio;
                        for (let i = 1; i <= parseInt(numeroServicio); i++) {
                            let objVenta = {}
                            objVenta.id_Plan = servicio.id_Plan;
                            objVenta.NombrePlan = servicio.Nombre;
                            objVenta.PrecioFin = servicio.PrecioFin;
                            objVenta.PrecioLista = servicio.PrecioLista;
                            objVenta.Descuento = (servicio.PrecioLista - servicio.PrecioOnline);
                            if (periodo == "CONTADO") {
                                objVenta.Anticipo = servicio.PrecioFin;
                            } else {
                                objVenta.Anticipo = Math.round(servicio.PrecioFin * 0.05);
                            }
                            objVenta.TotalPagos = totalPagos;
                            objVenta.Plazo = plazo;
                            objVenta.Periodo = periodo;
    
                            let montoPago = (
                                periodo == 'SEMANAL' ? Math.round((objVenta.PrecioFin - objVenta.Anticipo) / ((plazo * 4) - 1)) :
                                (periodo == 'QUINCENAL' ? Math.round((objVenta.PrecioFin - objVenta.Anticipo) / ((plazo * 2) - 1)) :
                                    (periodo == 'MENSUAL' ? Math.round((objVenta.PrecioFin - objVenta.Anticipo) / ((plazo) - 1)) :
                                        (periodo == 'CONTADO' ? 0 : 0))));
    
                            objVenta.MontoPagos = montoPago;
    
                            arrVenta.push(objVenta);
                        }
                    }
    
                    let parque = _.find(arrPlanes, (item) => { return item.Nombre == planParque; });
                    if (typeof parque != "undefined") {
                        totalParque = parque.PrecioFin * numeroParque;
                        totalVentaParque = parque.PrecioLista * numeroParque;
                        totalDescuento += (parque.PrecioLista - parque.PrecioOnline) * numeroParque;
                        for (let i = 1; i <= parseInt(numeroParque); i++) {
                            let objVenta = {}
                            objVenta.id_Plan = parque.id_Plan;
                            objVenta.NombrePlan = parque.Nombre;
                            objVenta.PrecioFin = parque.PrecioFin;
                            objVenta.PrecioLista = parque.PrecioLista;
                            objVenta.Descuento = (parque.PrecioLista - parque.PrecioOnline);
                            if (periodo == "CONTADO") {
                                objVenta.Anticipo = parque.PrecioFin;
                            } else {
                                objVenta.Anticipo = Math.round(parque.PrecioFin * 0.05);
                            }
                            objVenta.TotalPagos = totalPagos;
                            objVenta.MontoPagos = 0;
                            objVenta.Plazo = plazo;
                            objVenta.Periodo = periodo;
    
                            let montoPago = (
                                periodo == 'SEMANAL' ? Math.round((objVenta.PrecioFin - objVenta.Anticipo) / ((plazo * 4) - 1)) :
                                (periodo == 'QUINCENAL' ? Math.round((objVenta.PrecioFin - objVenta.Anticipo) / ((plazo * 2) - 1)) :
                                    (periodo == 'MENSUAL' ? Math.round((objVenta.PrecioFin - objVenta.Anticipo) / ((plazo) - 1)) :
                                        (periodo == 'CONTADO' ? 0 : 0))));
    
                            objVenta.MontoPagos = montoPago;
    
                            arrVenta.push(objVenta);
                        }
                    }
    
                    inputDescuento.value = formatter.format(Math.round(totalDescuento));
                    inputTotalVenta.value = formatter.format(Math.round(totalVentaServicio + totalVentaParque));
                    inputTotal.value = formatter.format(Math.round(totalServicio + totalParque));
                    if (periodo == "CONTADO") {
                        totalAnticipo = Math.round((totalServicio + totalParque));
                    } else {
                        totalAnticipo = _.sumBy(arrVenta, 'Anticipo');
                    }
    
                    if (totalAnticipo < inputAnticipo.value) {
                        totalAnticipo = inputAnticipo.value;
                        let TotalAnticipoPlan = _.sumBy(arrVenta, 'Anticipo');
                        let Restante = inputAnticipo.value - TotalAnticipoPlan;
                        let Extra = Math.round(Restante / arrVenta.length);
    
                        _.forEach(arrVenta, (item, index) => {
                            if (index == (arrVenta.length - 1)) {
                                item.Anticipo = item.Anticipo + Restante;
                            } else {
                                item.Anticipo = item.Anticipo + Extra;
                                Restante -= Extra;
                            }
    
                            let montoPago = (
                                periodo == 'SEMANAL' ? Math.round((item.PrecioFin - item.Anticipo) / ((plazo * 4) - 1)) :
                                (periodo == 'QUINCENAL' ? Math.round((item.PrecioFin - item.Anticipo) / ((plazo * 2) - 1)) :
                                    (periodo == 'MENSUAL' ? Math.round((item.PrecioFin - item.Anticipo) / ((plazo) - 1)) :
                                        (periodo == 'CONTADO' ? 0 : 0))));
    
                            item.MontoPagos = montoPago;
                        });
                    }
                    if (inputAnticipo.value > (totalServicio + totalParque)) {
                        totalAnticipo = (totalServicio + totalParque);
                    }
    
                    montoPago = (
                        periodo == 'SEMANAL' ? Math.round(((totalServicio + totalParque) - totalAnticipo) / ((plazo * 4) - 1)) :
                        (periodo == 'QUINCENAL' ? Math.round(((totalServicio + totalParque) - totalAnticipo) / ((plazo * 2) - 1)) :
                            (periodo == 'MENSUAL' ? Math.round(((totalServicio + totalParque) - totalAnticipo) / ((plazo) - 1)) :
                                (periodo == 'CONTADO' ? 0 : 0))));
    
                    inputTotalPago.value = formatter.format(montoPago);
                    inputAnticipo.value = totalAnticipo;
                    inputAnticipo.disabled = false;
                    inputPagos.value = totalPagos;
                    datoPagoAnticipo.innerText = "TOTAL A PAGAR ANTICIPO: " + formatter.format(inputAnticipo.value);
                } else {
                    inputTotalPago.value = "";
                    inputAnticipo.value = "";
                    inputAnticipo.disabled = true;
                    inputPagos.value = "";
                    inputDescuento.value = "";
                    inputTotalVenta.value = "";
                    inputTotal.value = "";
                }
            } else {
                inputTotalPago.value = "";
                inputAnticipo.value = "";
                inputAnticipo.disabled = true;
                inputPagos.value = "";
                inputDescuento.value = "";
                inputTotalVenta.value = "";
                inputTotal.value = "";
            }
    
            verDesglose();
        }
    
        let verificarVista = (vista) => {
            let continuar = true;
            switch (vista) {
                case "v1":
                    fnApp.cambioCapilla();
                    $(".formValido").val("");
                    break;
                case "v2":
                    if ((selectServicio.value != "" && selectServicio.value != null) || (selectParque.value != "" && selectParque.value != null)) {
                        selectServicio.classList.remove("border-danger");
                        if ((selectPeriodo.value != "" && selectPeriodo.value != null)) {
                            selectPeriodo.classList.remove("border-danger");
                            if ((selectPlazo.value != "" && selectPlazo.value != null) || selectPeriodo.value == "CONTADO") {
                                selectPlazo.classList.remove("border-danger");
                                calcularTotal();
                                guardarBitacora("DATOS PLAN")
                            } else {
                                selectPlazo.classList.add("border-danger");
                                selectPlazo.focus();
                                continuar = false;
                            }
                        } else {
                            selectPeriodo.classList.add("border-danger");
                            selectPeriodo.focus();
                            continuar = false;
                        }
                    } else {
                        selectServicio.classList.add("border-danger");
                        selectServicio.focus();
                        continuar = false;
                    }
                    break;
                case "v3":
                    if (nombre.value != "" && nombre.value != null) {
                        nombre.classList.remove("border-danger");
                        if (apellidoP.value != "" && apellidoP.value != null) {
                            apellidoP.classList.remove("border-danger");
                            if (apellidoM.value != "" && apellidoM.value != null) {
                                apellidoM.classList.remove("border-danger");
                                if (celular.value != "" && celular.value != null && celular.value.length == 10) {
                                    celular.classList.remove("border-danger");
                                    if (/^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i.test(correo.value)) {
                                        correo.classList.remove("border-danger");
                                        if (direccion.value != "" && direccion.value != null) {
                                            direccion.classList.remove("border-danger");
                                            if (nombreReferencia.value != "" && nombreReferencia.value != null) {
                                                nombreReferencia.classList.remove("border-danger");
                                                if (celularReferencia.value != "" && celularReferencia.value != null) {
                                                    celularReferencia.classList.remove("border-danger");
                                                    guardarBitacora("DATOS CLIENTE")
                                                } else {
                                                    celularReferencia.classList.add("border-danger");
                                                    celularReferencia.focus();
                                                    continuar = false;
                                                };
                                            } else {
                                                nombreReferencia.classList.add("border-danger");
                                                nombreReferencia.focus();
                                                continuar = false;
                                            };
                                        } else {
                                            direccion.classList.add("border-danger");
                                            direccion.focus();
                                            continuar = false;
                                        };
                                    } else {
                                        correo.classList.add("border-danger");
                                        correo.focus();
                                        continuar = false;
                                    };
                                } else {
                                    celular.classList.add("border-danger");
                                    celular.focus();
                                    continuar = false;
                                }
                            } else {
                                apellidoM.classList.add("border-danger");
                                apellidoM.focus();
                                continuar = false;
                            }
                        } else {
                            apellidoP.classList.add("border-danger");
                            apellidoP.focus();
                            continuar = false;
                        }
                    } else {
                        nombre.classList.add("border-danger");
                        nombre.focus();
                        continuar = false;
                    }
                    break;
                case "v4":
                    if (formaPago.value != "" && formaPago.value != null) {
                        formaPago.classList.remove("border-danger");
                        if (titularTarjeta.value != "" && titularTarjeta.value != null) {
                            titularTarjeta.classList.remove("border-danger");
                            if (numeroTarjeta.value != "" && numeroTarjeta.value != null && numeroTarjeta.value.length == 16) {
                                numeroTarjeta.classList.remove("border-danger");
                                if (mesTarjeta.value != "" && mesTarjeta.value != null && mesTarjeta.value.length == 2 && !isNaN(mesTarjeta.value) && parseInt(mesTarjeta.value) > 0 && parseInt(mesTarjeta.value) <= 12) {
                                    mesTarjeta.classList.remove("border-danger");
                                    if (anoTarjeta.value != "" && anoTarjeta.value != null && anoTarjeta.value.length == 2 && !isNaN(anoTarjeta.value) && parseInt(anoTarjeta.value) > 0 && parseInt(anoTarjeta.value) <= 99) {
                                        anoTarjeta.classList.remove("border-danger");
                                        if (ccvTarjeta.value != "" && ccvTarjeta.value != null && ccvTarjeta.value.length == 3 && !isNaN(ccvTarjeta.value) && parseInt(ccvTarjeta.value) > 0 && parseInt(ccvTarjeta.value) <= 999) {
                                            ccvTarjeta.classList.remove("border-danger");
                                            if (codicionesP.checked) {
                                                $(".divCondiciones").removeClass("border border-danger");
                                                $(".btnv3").attr("disabled", true);
                                                guardarBitacora("DATOS TARJETA")
                                            } else {
                                                $(".divCondiciones").addClass("border border-danger");
                                                continuar = false;
                                            }
                                        } else {
                                            ccvTarjeta.classList.add("border-danger");
                                            ccvTarjeta.focus();
                                            continuar = false;
                                        }
                                    } else {
                                        anoTarjeta.classList.add("border-danger");
                                        anoTarjeta.focus();
                                        continuar = false;
                                    }
                                } else {
                                    mesTarjeta.classList.add("border-danger");
                                    mesTarjeta.focus();
                                    continuar = false;
                                }
                            } else {
                                numeroTarjeta.classList.add("border-danger");
                                numeroTarjeta.focus();
                                continuar = false;
                            }
                        } else {
                            titularTarjeta.classList.add("border-danger");
                            titularTarjeta.focus();
                            continuar = false;
                        }
                    } else {
                        formaPago.classList.add("border-danger");
                        formaPago.focus();
                        continuar = false;
                    }
                    break;
            }
            return continuar;
        }
    
        let venta = () => {
            $("#btnPagar").empty().append('<i className="fas fa-spinner fa-spin"></i>')
            calcularTotal();
            let valido = true;
            let objVenta = {};
            objVenta.NombreTarjeta = titularTarjeta.value;
            objVenta.NumeroTarjeta = numeroTarjeta.value;
            objVenta.CCV = ccvTarjeta.value;
            objVenta.Mes = mesTarjeta.value;
            objVenta.Ano = anoTarjeta.value;
            objVenta.id_Sucursal = idSucursal;
            objVenta.Anticipo = parseInt(inputAnticipo.value);
            objVenta.Cliente = {};
            objVenta.Cliente.Nombre = nombre.value.toUpperCase();
            objVenta.Cliente.Apellido_P = apellidoP.value.toUpperCase();
            objVenta.Cliente.Apellido_M = apellidoM.value.toUpperCase();
            objVenta.Cliente.Correo = correo.value;
            objVenta.Cliente.Telefono = telefono.value;
            objVenta.Cliente.Celular = celular.value;
            objVenta.Cliente.Calle = direccion.value;
            objVenta.Cliente.NombreReferencia = nombreReferencia.value;
            objVenta.Cliente.CelularReferencia = celularReferencia.value;
            objVenta.PlanesVenta = [];
    
            if (arrVenta.length > 0) {
                _.forEach(arrVenta, (item) => {
                    var objPlan = {};
                    objPlan.id_Plan = item.id_Plan;
                    objPlan.NombrePlan = item.Nombre;
                    objPlan.Anticipo = item.Anticipo;
                    objPlan.Periodo = selectPeriodo.value;
                    objPlan.Plazo = selectPlazo.value + " MESES";
                    objPlan.MontoPagos = item.MontoPagos;
                    objVenta.PlanesVenta.push(objPlan);
                })
            } else {
                valido = false;
            }
    
            if (valido) {
                let endPoint = url + "/GuardarVenta";
                return fetch(endPoint, {
                        mode: 'cors',
                        method: 'POST',
                        headers: {
                            "Access-Control-Allow-Origin": "*",
                            Accept: 'application/json',
                            "Content-Type": 'application/json'
                        },
                        body: JSON.stringify(objVenta)
                    })
                    .then(function(response) {
                        return response.json();
                    })
                    .then(function(data) {
                        if (data.id_Estado == 1) {
                            $("#datosVenta").empty()
                            _.forEach(data.Plan, (item) => {
                                $("#datosVenta").append('<label className="col-md-12 mt-1 text-subtitle"># ' + item.Numero_Solicitud + ' ' + item.Nombre + ' ANTICIPO PAGADO: ' + formatter.format(item.Monto) + '</label>')
                            });
                            $("#datosVenta").append('<label className="col-md-12 mt-3 text-subtitle">Datos Pago:</label>')
                            $("#datosVenta").append('<label className="col-md-12 mt-1 text-subtitle">' + data.NumeroTarjeta + ' AUT:' + data.Autorizacion + ' TRAN:' + data.Transaccion + '</label>')
                            console.log(JSON.stringify(data.Plan));
                            $("#btnPagar").empty().append('CONTINUAR')
                            $(".btnv3").attr("disabled", false);
                            let vistas = document.getElementsByClassName("vista");
                            _.forEach(vistas, (item) => { item.hidden = true; })
    
                            let vistaActivo = document.getElementById('v4');
                            vistaActivo.hidden = false;
                        } else {
                            Swal.fire({
                                icon: 'error',
                                title: 'Oops...',
                                text: data.Mensaje,
                            })
                            $("#btnPagar").empty().append('CONTINUAR')
                            $(".btnv3").attr("disabled", false);
                        }
                    })
                    .catch(function(err) {
                        Swal.fire({
                            icon: 'error',
                            title: 'Oops...',
                            text: "ERROR AL GUARDAR INFORMACIÓN",
                        })
                        $("#btnPagar").empty().append('CONTINUAR')
                        $(".btnv3").attr("disabled", false);
                        console.log(err);
                    });
            }
    
        }
    
        let guardarBitacora = (etapa = "") => {
            oBitacora.id_Sucursal = idSucursal;
            oBitacora.Nombre = nombre.value.toUpperCase();
            oBitacora.Apellido_P = apellidoP.value.toUpperCase();
            oBitacora.Apellido_M = apellidoM.value.toUpperCase();
            oBitacora.Correo = correo.value;
            oBitacora.Telefono = telefono.value;
            oBitacora.Celular = celular.value;
            oBitacora.Etapa = etapa;
            let planServicio = selectServicio.value;
            let servicio = _.find(arrPlanes, (item) => { return item.Nombre == planServicio; });
            if (typeof servicio != "undefined") {
                oBitacora.id_Plan_SFF = servicio.id_Plan;
            }
            let planParque = selectParque.value;
            let parque = _.find(arrPlanes, (item) => { return item.Nombre == planParque; });
            if (typeof parque != "undefined") {
                oBitacora.id_Plan_AIN = parque.id_Plan;
            }
    
            let endPoint = url + "/GuardarBitacora";
            return fetch(endPoint, {
                    mode: 'cors',
                    method: 'POST',
                    headers: {
                        "Access-Control-Allow-Origin": "*",
                        Accept: 'application/json',
                        "Content-Type": 'application/json'
                    },
                    body: JSON.stringify(oBitacora)
                })
                .then(function(response) {
                    return response.json();
                })
                .then(function(data) {
                    if (data[0] == "1") {
                        oBitacora.id_Bitacora = data[1];
                    } else {
                        Swal.fire({
                            icon: 'error',
                            title: 'Oops...',
                            text: data[2],
                        })
                        console.log(data[3]);
                    }
                })
                .catch(function(err) {
                    console.log(err);
                });
        }
    
        let guardarBitacoraModal = (etapa = "", cel = "") => {
            let oBitacoraModal = {};
            oBitacoraModal.id_Sucursal = idSucursal;
            oBitacoraModal.Celular = cel;
            oBitacoraModal.Etapa = etapa;
    
            let endPoint = url + "/GuardarBitacora";
            return fetch(endPoint, {
                    mode: 'cors',
                    method: 'POST',
                    headers: {
                        "Access-Control-Allow-Origin": "*",
                        Accept: 'application/json',
                        "Content-Type": 'application/json'
                    },
                    body: JSON.stringify(oBitacoraModal)
                })
                .then(function(response) {
                    return response.json();
                })
                .then(function(data) {
                    if (data[0] == "1") {} else {
    
                        console.log(data[3]);
                    }
                })
                .catch(function(err) {
                    console.log(err);
                });
        }
    
        fnApp.modal = (etapa, cel) => {
            if (typeof etapa !== "undefined") {
                guardarBitacoraModal(etapa, cel);
            }
        }
    
        const formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0
        })
    
        return fnApp;
    })();
    app.inicio()
  return (
    <>
    <div className="">
        <div className="row col-md-12 rounded vista container-view" id="v1">
            <div className="container-header row col-md-12">
                <label className="col-md-9 mt-1 text-title">¡Cotiza tu plan ahora y PROTÉGETE!</label>
                <div className="col-md-3 text-right mt-1">
                    <label className="text-subtitle">Paso: </label>
                    <button className="btn active btn-circle btn-active">1</button>
                    <button className="btn btn-circle">2</button>
                    <button className="btn btn-circle">3</button>
                    <button className="btn btn-circle">4</button>
                </div>
            </div>
            <div className="container-content row col-md-12">
                <div className="col-md-6">
                    <div className="row">
                        <div className="col-md-12 row">
                            <label className="col-md-3 col-sm-12 text-center text-title">Ciudad</label>
                            <select className="form-control form-control-sm col-md-6 col-sm-12" id="selectCiudad" onchange="app.cambioCiudad()">
                                <option value="4" selected>HERMOSILLO</option>
                                <option value="5">CIUDAD OBREGÓN</option>
                            </select>
                        </div>
                        <label className="col-md-12 mt-3 text-subtitle"><i className="fa fa-caret-right"></i> Selecciona capilla de tu preferencia.</label>
                        <div className="col-md-12 row">
                            <label className="col-md-3 col-sm-12 text-center text-title">Capilla</label>
                            <select className="form-control form-control-sm col-md-6 col-sm-12" id="selectCapilla" onchange="app.cambioCapilla()">
                  <option hidden selected>Selecciona tu capilla</option>
                </select>
                        </div>
                        <label className="col-md-12 mt-2 text-subtitle"><i className="fa fa-caret-right"></i> Selecciona plan de tu preferencia.</label>
                        <div className="col-md-12 row mt-2">
                            <label className="col-md-3 text-center col-sm-12 text-title">Plan</label>
                            <select className="form-control form-control-sm col-md-6 col-sm-12 formValido" id="selectPlanServicio" onchange="app.cambioPlan('SERVICIO')" disabled>
                  <option hidden selected>Selecciona tu plan</option>
                </select>

                            <div className="col-md-3 row">
                                <label className="col-md-12 mt-2 text-subtitle text-cel"><i className="fa fa-caret-right"></i> Cantidad</label>
                                <select className="form-control form-control-sm col-md-7 ml-2" id="selectNumPlanServicio" onchange="app.cambioCalcular()" disabled>
                        <option value="1" selected>1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                      </select>
                                <span className="col-md-1 link-sm" id="btnEliminarServicio" onClick={() => app.eliminarPlanServicio()} hidden><i className="fa fa-times text-danger"></i></span>
                            </div>

                        </div>
                        <label className="col-md-12 mt-2 text-subtitle"><i className="fa fa-caret-right"></i> Selecciona nicho, gaveta o Privado.</label>
                        <div className="col-md-12 row mt-2 divParque">
                            <label className="col-md-3 text-center col-sm-12 text-title">Parque</label>
                            <select className="form-control form-control-sm col-md-6 col-sm-12" id="selectPlanParque" onchange="app.cambioPlan('PARQUE')" disabled>
                  <option hidden selected>Selecciona tu nicho, gaveta o privado</option>
                </select>
                            <div className="col-md-3 row">
                                <label className="col-md-12 mt-2 text-subtitle text-cel"><i className="fa fa-caret-right"></i> Cantidad</label>
                                <select className="form-control form-control-sm col-md-7 ml-2" id="selectNumPlanParque" onchange="app.cambioCalcular()" disabled>
                        <option value="1" selected>1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                      </select>
                                <span className="col-md-1 link-sm" id="btnEliminarParque" onClick={() =>app.eliminarPlanParque()} hidden><i className="fa fa-times text-danger"></i></span>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="col-md-1 border-section"></div>
                <div className="col-md-5 mt-2 mb-3">
                    <div className="row">
                        <div className="col-md-6">
                            <label className="col-md-12 text-subtitle">Plazo</label>
                            <select className="form-control form-control-sm col-md-12 formValido" id="selectPlazo" onchange="app.cambioCalcular()" disabled>
                  <option hidden selected value="">Seleccionar plazo</option>
                </select>
                        </div>
                        <div className="col-md-6">
                            <label className="col-md-12 text-subtitle">Periodo</label>
                            <select className="form-control form-control-sm col-md-12 formValido" id="selectPeriodo" onchange="app.cambioPeriodo()" disabled>
                                <option hidden selected value="">Semanal/quincenal/mensual</option>
                            </select>
                        </div>

                        <div className="col-md-4 mt-2">
                            <label className="col-md-12 text-subtitle">Total Venta</label>
                            <input className="form-control form-control-sm col-md-12 text-center formValido" id="totalVenta" disabled />
                            <div className="link-sm" data-toggle="modal" data-target="#modalPlan">ver desglosado</div>
                        </div>
                        <div className="col-md-4 mt-2">
                            <label className="col-md-12 text-subtitle">Descuentos</label>
                            <input className="form-control form-control-sm col-md-12 text-center formValido" id="totalDescuento" readonly />
                        </div>
                        <div className="col-md-4 mt-2">
                            <label className="col-md-12 text-subtitle">Total</label>
                            <input className="form-control form-control-sm col-md-12 text-center formValido" id="total" disabled />
                        </div>


                        <div className="input-group input-group-sm col-md-4 mt-2">
                            <label className="col-md-12 text-subtitle">Anticipo<i className="text-primary fa fa-question-circle text-center ml-2" data-toggle="tooltip" data-placement="top" title="Anticipo a pagar para realizar la solicitud del plan(es)"></i></label>
                            <div className="input-group-prepend">
                                <span className="input-group-text" id="basic-addon1">$</span>
                            </div>
                            <input className="form-control form-control-sm col-md-12 text-center formValido" id="totalAnticipo" type="number" onchange="app.cambioCalcular()" disabled />
                        </div>
                        <div className="col-md-4 mt-2">
                            <label className="col-md-12 text-subtitle">Total Pago</label>
                            <input className="form-control form-control-sm col-md-12 text-center formValido" id="totalPago" readonly />
                        </div>
                        <div className="col-md-4 mt-2">
                            <label className="col-md-12 text-subtitle">No. pagos</label>
                            <input className="form-control form-control-sm col-md-12 text-center formValido" id="NumeroPagos" readonly />
                        </div>

                    </div>
                </div>
            </div>
            <div className="container-footer row col-md-12">
                <div className="col-md-8 mt-2 mb-3"></div>
                <div className="btn-group col-md-4 text-right">
                    <button className="btn btn-sm btn-blue col-md-11 mt-2 mb-3 mr-1 bold text-truncate" onClick={() =>app.vista('v2')}>¡PAGAR AHORA!</button>
                    <a href="https://wa.me/526624760848?text=Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n" target="_blank" className="btn btn-sm btn-success col-md-2 mt-2 mb-3 font-weight-bold"><i className="fab fa-whatsapp" style={{fontSize:'18px'}}></i></a>

                </div>
            </div>
        </div>
        <div className="row col-md-12 rounded vista container-view" id="v2" hidden>
            <div className="container-header row col-md-12">
                <label className="col-md-6 mt-1 text-title">¡Cotiza tu plan ahora y PROTÉGETE!</label>
                <div className="col-md-6 text-right mt-1">
                    <label className="text-subtitle">Paso: </label>
                    <button className="btn btn-circle">1</button>
                    <button className="btn active btn-circle btn-active">2</button>
                    <button className="btn btn-circle">3</button>
                    <button className="btn btn-circle">4</button>
                </div>
            </div>

            <div className="container-content row col-md-12">
                <div className="col-md-12 mt-2 mb-4 row">
                    <label className="col-md-12 mt-1 text-title">Llena tus datos como contratante</label>
                    <div className="col-md-4 mt-2">
                        <label className="col-md-12 text-subtitle-form">Nombre(s)</label>
                        <input className="form-control form-control-sm col-md-12 text-center text-uppercase formValido" id="nombre" />
                    </div>
                    <div className="col-md-4 mt-2">
                        <label className="col-md-12 text-subtitle-form">Apellido Paterno</label>
                        <input className="form-control form-control-sm col-md-12 text-center text-uppercase formValido" id="apellidoP" />
                    </div>
                    <div className="col-md-4 mt-2">
                        <label className="col-md-12 text-subtitle-form">Apellido Materno</label>
                        <input className="form-control form-control-sm col-md-12 text-center text-uppercase formValido" id="apellidoM" />
                    </div>
                    <div className="col-md-3 mt-2">
                        <label className="col-md-12 text-subtitle-form">Celular (10 digitos)</label>
                        <input className="form-control form-control-sm col-md-12 text-center text-uppercase formValido" id="celular" />
                    </div>
                    <div className="col-md-3 mt-2">
                        <label className="col-md-12 text-subtitle-form">Teléfono</label>
                        <input className="form-control form-control-sm col-md-12 text-center text-uppercase formValido" id="telefono" />
                    </div>
                    <div className="col-md-6 mt-2">
                        <label className="col-md-12 text-subtitle-form">Correo Electronico</label>
                        <input className="form-control form-control-sm col-md-12 text-center text-uppercase formValido" id="correo" />
                    </div>
                    <div className="col-md-6 mt-2">
                        <label className="col-md-12 text-subtitle-form">Dirección</label>
                        <input className="form-control form-control-sm col-md-12 text-center text-uppercase formValido" id="direccion" />
                    </div>
                    <div className="col-md-8 mt-2">
                        <label className="col-md-12 text-subtitle-form">Nombre (Referencia Personal)</label>
                        <input className="form-control form-control-sm col-md-12 text-center text-uppercase formValido" id="nombreReferencia" />
                    </div>
                    <div className="col-md-3 mt-2">
                        <label className="col-md-12 text-subtitle-form">Celular (Referencia Personal)</label>
                        <input className="form-control form-control-sm col-md-12 text-center text-uppercase formValido" id="celularReferencia" />
                    </div>
                </div>
            </div>
            <div className="container-footer row col-md-12">
                <div className="col-md-7 mt-2 mb-3"></div>
                <div className="btn-group col-md-5 text-right">
                    <button className="btn btn-sm btn-secondary col-md-11 mt-2 mb-3 mr-2 font-weight-bolder text-truncate" onClick={() =>app.vista('v1')}>REGRESAR</button>
                    <button className="btn btn-sm btn-blue col-md-11 mt-2 mb-3 mr-2 text-truncate" onClick={() =>app.vista('v3')}>CONTINUAR</button>
                    <a href="https://wa.me/526624760848?text=Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n" target="_blank" className="btn btn-sm btn-success col-md-2 mt-2 mb-3 font-weight-bold"><i className="fab fa-whatsapp" style={{fontSize:'18px'}}></i></a>
                </div>
            </div>
        </div>
        <div className="row col-md-12 rounded vista container-view" id="v3" hidden>
            <div className="container-header row col-md-12">
                <label className="col-md-6 mt-1 text-title">¡Cotiza tu plan ahora y PROTÉGETE!</label>
                <div className="col-md-6 text-right mt-1">
                    <label className="text-subtitle">Paso: </label>
                    <button className="btn btn-circle">1</button>
                    <button className="btn btn-circle">2</button>
                    <button className="btn active btn-circle btn-active">3</button>
                    <button className="btn btn-circle">4</button>
                </div>
            </div>

            <div className="container-content row col-md-12">
                <div className="col-md-6">
                    <div className="row">
                        <label className="col-md-12 mt-3 text-title"> Información de pago.</label>
                        <div className="col-md-12 row mt-2">
                            <label className="col-md-6 text-subtitle-form">Forma de pago</label>
                            <select className="form-control form-control-sm col-md-6 col-sm-12 formValido" id="formaPago">
                            <option value="" hidden selected>Selecciona forma de pago</option>
                            <option value="TARJETA DEBITO">TARJETA DEBITO</option>
                            <option value="TARJETA CREDITO">TARJETA CREDITO</option>
                        </select>
                        </div>
                        <div className="col-md-12 row mt-2">
                            <label className="col-md-6 text-subtitle-form">Titular tarjetabiente</label>
                            <input className="form-control form-control-sm col-md-6 col-sm-12 formValido text-uppercase" id="titularTarjeta" />
                        </div>
                        <div className="col-md-12 row mt-2">
                            <label className="col-md-6 text-subtitle-form">Numero tarjeta</label>
                            <input className="form-control form-control-sm col-md-6 col-sm-12 text-center formValido" id="numeroTarjeta" />
                        </div>
                        <div className="col-md-12 row mt-2">
                            <label className="col-md-6 text-subtitle-form">Fecha Vencimiento</label>
                            <input className="form-control form-control-sm col-md-3 col-sm-12 text-center formValido" type="number" placeholder="MM" id="mesTarjeta" />
                            <input className="form-control form-control-sm col-md-3 col-sm-12 text-center formValido" type="number" placeholder="AA" id="anoTarjeta" />
                        </div>
                        <div className="col-md-12 row mt-2">
                            <label className="col-md-6 text-subtitle-form">Codigo seguridad</label>
                            <input className="form-control form-control-sm col-md-6 col-sm-12 text-center" type="password" id="ccvTarjeta" />
                        </div>
                    </div>
                </div>
                <div className="col-md-1 border-section"></div>
                <div className="col-md-5 mt-2 mb-4">
                    <div className="row text-center">
                        <label className="col-md-12 mt-3 text-subtitle-dark font-weight-bolder"> ¿Deseas recibir promociones?</label>
                        <div className="col-md-4"></div>
                        <div className="form-check form-check-inline col-md-2 ml-4">
                            <input className="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1" value="option1" checked/>
                            <label className="form-check-label" for="inlineRadio1">si</label>
                        </div>
                        <div className="form-check form-check-inline col-md-2">
                            <input className="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2" value="option2"/>
                            <label className="form-check-label" for="inlineRadio2">no</label>
                        </div>
                        <div className="form-check text-center col-md-12 mt-3 divCondiciones">
                            <input className="form-check-input" type="checkbox" value="" id="codicionesP"/>
                            <label className="form-check-label text-subtitle-dark font-weight-bolder" for="defaultCheck1">ACEPTO <a className="link-sm" data-toggle="modal" data-target="#modalCondiciones">Terminos y Condiciones</a></label>
                        </div>
                        
                        <label className="col-md-12 mt-5 text-title font-weight-bolder text-center" id="datoPagoAnticipo"></label>
                    </div>
                </div>
            </div>
            <div className="container-footer row col-md-12">
                <div className="col-md-7 mt-2 mb-3"></div>
                <div className="btn-group col-md-5 text-right">
                    <button className="btn btn-sm btn-secondary col-md-11 mt-2 mb-3 mr-2 font-weight-bolder text-truncate btnv3" onClick={() =>app.vista('v2')}>REGRESAR</button>
                    <button className="btn btn-sm btn-blue col-md-11 mt-2 mb-3 mr-2 btnv3 text-truncate" onClick={() =>app.vista('v4')} id="btnPagar">CONTINUAR</button>
                    <a href="https://wa.me/525587894983?text=Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n" target="_blank" className="btn btn-sm btn-success col-md-2 mt-2 mb-3 font-weight-bold btnv3"><i className="fab fa-whatsapp" style={{fontSize:'18px'}}></i></a>
                </div>
            </div>
        </div>
       
        <div className="row col-md-12 rounded vista container-view" id="v4" hidden>
            <div className="container-header row col-md-12">
                <label className="col-md-8 mt-1 text-title">¡Felicidades ya estas protegido con SAN MARTIN!</label>
                <div className="col-md-4 text-right mt-1">
                    <label className="text-subtitle">Paso: </label>
                    <button className="btn btn-circle">1</button>
                    <button className="btn btn-circle">2</button>
                    <button className="btn btn-circle">3</button>
                    <button className="btn active btn-circle btn-active">4</button>
                </div>
            </div>
            <div className="container-content row col-md-12">
                <div className="col-md-1"></div>
                <div className="col-md-6 mt-2 mb-4 row">
                    <label className="col-md-12 mt-3 text-subtitle"> La solcitud se emitió con éxito</label>
                    <label className="col-md-12 mt-3 text-subtitle"> En breve uno de nuestros verificadores se estará comunicando con usted para validar su compra</label>
                    <div className="col-md-12 mt-2 mb-4 row" id="datosVenta">
                    </div>
                </div>
                <div className="col-md-5 mt-2 mb-4 text-center">
                    <img src="./images_s/vista4.jpg" className="img-fluid" alt="Responsive image" style={{height: '300px'}}/>
                </div>
            </div>

            <div className="container-footer row col-md-12">
                <div className="col-md-8 mt-2 mb-3"></div>
                <div className="btn-group col-md-4 text-right">
                    <button className="btn btn-sm btn-blue col-md-11 mt-2 mb-3 mr-1 bold text-truncate" onClick={() =>app.vista('v1')}>VOLVER AL INICIO</button>
                    <a href="https://wa.me/526624760848?text=Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n" target="_blank" className="btn btn-sm btn-success col-md-2 mt-2 mb-3 font-weight-bold"><i className="fab fa-whatsapp" style={{fontSize:'18px'}}></i></a>
                    
                </div>
            </div>
        </div>
        <div className="row col-md-12 mt-2" style={{margin:0}}>
            <div className="card col-md-4">
                <div className="mt-2 text-center text-title">Capilla</div>
                <div className="card-body text-center">
                    <h5 className="card-title text-subtitle" id="nombreCapilla"></h5>
                    <div id="carouselExampleInterval" className="carousel slide" data-ride="carousel">
                        <div className="carousel-inner">
                            <div className="carousel-item active" data-interval="10000">
                                <img src="images_s/SM_1.jpg" className="d-block w-100 imagenCapilla" alt="..." id="imgCapilla1"/>
                            </div>
                            <div className="carousel-item" data-interval="2000">
                                <img src="images_s/SM_2.jpg" className="d-block w-100 imagenCapilla" alt="..." id="imgCapilla2"/>
                            </div>
                            <div className="carousel-item">
                                <img src="images_s/SM_3.jpg" className="d-block w-100 imagenCapilla" alt="..." id="imgCapilla3"/>
                            </div>
                            <div className="carousel-item">
                                <img src="images_s/SM_4.jpg" className="d-block w-100 imagenCapilla" alt="..." id="imgCapilla4"/>
                            </div>
                        </div>
                        <a className="carousel-control-prev" href="#carouselExampleInterval" role="button" data-slide="prev">
                            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span className="sr-only">Anterior</span>
                        </a>
                        <a className="carousel-control-next" href="#carouselExampleInterval" role="button" data-slide="next">
                            <span className="carousel-control-next-icon" aria-hidden="true"></span>
                            <span className="sr-only">Siguiente</span>
                        </a>
                    </div>
                </div>
            </div>
            <div className="card col-md-4">
                <div className="mt-2 text-center text-title">Plan</div>
                <div className="card-body" id="informacionPlan" hidden>
                    <h5 className="card-title text-subtitle">Servicios que incluye tu plan</h5>
                    <ul>
                        <li className="text-subtitle-dark">Servicio velación en capilla</li>
                        <li className="text-subtitle-dark">Servicio de cafeteria 24 horas</li>
                        <li className="text-subtitle-dark">Embalsamamiento</li>
                        <li className="text-subtitle-dark">Cortejo Fúnebre</li>
                        <li className="text-subtitle-dark">Opción a cremación</li>
                        <li className="text-subtitle-dark">Asesoria en tramites</li>
                        <li className="text-subtitle-dark">Ataúd o Urna
                            <span className="link-sm ml-2" data-toggle="modal" data-target="#modalArticulos">ver mas</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="card col-md-4 divParque">
                <div className="mt-2 text-center text-title">Parque Funeral</div>
                <div className="card-body text-center rounded table-secondary mt-2 mb-2" id="noParque">
                    <i className="fa fa-exclamation-triangle fa-3x"></i>
                    <p className="text-subtitle-dark font-weight-light ">"Recuerda que cuentas con la mitad de la <strong>PROTECCIÓN</strong> al no contar con <strong>PARQUE</strong> aumenta tu protección con un servicio completo sin ninguna preocupación para tus seres queridos en un lugar digno para un
                        homenaje completo"
                    </p>
                </div>
                <div className="card-body text-center" id="siParque" hidden>
                    <h5 className="card-title" id="nombreParque"></h5>
                    <div id="carouselExampleInterval" className="carousel slide" data-ride="carousel">
                        <div className="carousel-inner">
                            <div className="carousel-item active" data-interval="10000">
                                <img src="images_s/SM_1.jpg" className="d-block w-100" alt="..." id="imgParque1"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div id="modalImagen" className="modal-img">
        <span className="close">&times;</span>
        <img className="modal-content" id="img01"/>
        <div id="caption"></div>
    </div>

    <div className="modal" id="modalPlan" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-xl" style={{width: '80%'}}>
            <div className="modal-content" style={{overflow: 'auto'}}>
                <div className="modal-body">
                    <div className="row">
                        <table className="table table-bordered table-sm table-responsive" style={{width: '100%'}}>
                            <thead>
                                <tr className="text-subtitle text-center">
                                    <th style={{width: '15%'}}>Plan</th>
                                    <th style={{width: '15%'}}>Precio Venta</th>
                                    <th style={{width: '10%'}}>Descuento</th>
                                    <th style={{width: '10%'}}>Total</th>
                                    <th style={{width: '15%'}}>Plazo</th>
                                    <th style={{width: '10%'}}>Anticipo</th>
                                    <th style={{width: '10%'}}># Pagos</th>
                                    <th style={{width: '15%'}}>Monto Pago</th>
                                </tr>
                            </thead>
                            <tbody id="tabla-planes" className="text-center text-subtitle">

                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div className="modal" id="modalArticulos" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-body">
                    <div className="row">
                        <div className="col-md-12">
                            <img src="./images_s/U1_big.png" id="urna" className="img-fluid" alt="Responsive image" style={{height: '300px'}}/>
                        </div>
                        <div className="col-md-12">
                            <img src="./images_s/A2_big.png" id="ataud" className="img-fluid" alt="Responsive image" style={{height: '350px'}}/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div className="modal" id="modalCondiciones" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-xl">
            <div className="modal-content">
                <p className="text-subtitle smaller col-12 text-center font-weight-bold mt-2">
                    Términos y Condiciones de Compra San Martín
                </p>

                <p className="text-subtitle smaller col-12 text-justify font-weight-bold mt-3">Condiciones de Compra</p>
                <p className="text-subtitle smaller col-12 text-justify">• Los precios se encuentran en pesos mexicanos e incluyen I.V.A.</p>
                <p className="text-subtitle smaller col-12 text-justify">• Las imágenes, características, especificaciones son ilustrativas y pueden variar o cambiar sin previo aviso.</p>
                <p className="text-subtitle smaller col-12 text-justify">• Los precios publicados en la página de Servicios Funerarios a Futuro son exclusivos de venta en línea, podrán variar a los precios de lista presentados en catálogo para venta en oficina de planes.</p>
                <p className="text-subtitle smaller col-12 text-justify">• Los precios publicados en la página de Servicios Funerarios a Futuro pueden variar o cambiar sin previo aviso.</p>
                <p className="text-subtitle smaller col-12 text-justify">• Todos los productos, servicios y promociones que se ofrecen se encuentran sujetos a disponibilidad y hasta agotar existencias.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Inventarios y precios</p>
                <p className="text-subtitle smaller col-12 text-justify">La disponibilidad de los productos, servicios, precios, pueden variar de acuerdo a la oferta del momento dispuesta por Servicios Funerarios a Futuro.</p>
                <p className="text-subtitle smaller col-12 text-justify">Todos los precios ya incluyen el Impuesto al Valor Agregado, el precio señalado en la Oferta de Venta no es negociable, y será debidamente respetado al Usuario.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Opciones de pago</p>
                <p className="text-subtitle smaller col-12 text-justify">Aceptamos las siguientes formas de pago en compras de Planes Funerarios y Parques Funerarios: Cualquier tarjeta de crédito o débito de tipo Visa o Master Card, excepto de líneas departamentales.</p>
                <p className="text-subtitle smaller col-12 text-justify">Para compras realizadas a través del portal de venta en línea deberás considerar lo siguiente</p>
                <p className="text-subtitle smaller col-12 text-justify">1 El monto total a pagar por plan o servicio debe ser exacto y en moneda nacional.</p>
                <p className="text-subtitle smaller col-12 text-justify">2 Una vez que Servicios Funerarios a Futuro verifique la información introducida y la aplicación del pago ha sido realizado con éxito, su orden será procesada.</p>
                <p className="text-subtitle smaller col-12 text-justify">El Contratante podrá realizar el pago total del Plan por adelantado sin penalización alguna, o en su caso, podrá hacer pagos por adelantado.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Proceso de verificación</p>
                <p className="text-subtitle smaller col-12 text-justify">Cuando realizas una compra, Servicios Funerarios a Futuro, en pro de tu seguridad y atención, realiza a través de una llamada, una verificación simple de los datos introducidos para confirmar datos de compra. Una vez verificados los datos,
                    se genera el número de contrato o contratos y se gestionan los accesos al portal de clientes para posteriormente imprimir tu contrato.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Obtener información de compras</p>
                <p className="text-subtitle smaller col-12 text-justify">Para información sobre compras, te haremos llegar una clave de acceso al portal de clientes vía correo electrónico, una vez confirmada la compra <a href="https://funerariasanmartin.com.mx/clientes/login.html" target="_blank" className="t-li text-dark">https://funerariasanmartin.com.mx/clientes/login.html</a>.
                    O puedes llamar a 662 260 1318 en oficinas administrativas.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Facturación</p>
                <p className="text-subtitle smaller col-12 text-justify">Podrás solicitar la facturacion de tu plan una vez liquidado en su totalidad, de manera electrónica, enviando la solicitud a facturacliente@corporativoreco.com, especificando el número de contrato o contratos que se deseen facturar, así
                    como la manera específica como se desee la factura. No procederán las solicitudes de facturas de compras de meses anteriores. Al solicitar su factura será necesario que tenga a la mano y proporcione los siguientes requisitos Fiscales:
                    RFC con Homoclave, Nombre completo o razón social, Domicilio Fiscal completo incluyendo calle, colonia, demarcación o municipio, estado y código postal, deberá proporcionar su correo electrónico donde le llegará su factura en un plazo
                    no mayor a 5 días hábiles.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Compras con bonos o tarjetas de regalo</p>
                <p className="text-subtitle smaller col-12 text-justify">Los beneficios de uso bonos o tarjetas de regalo no serán acumulables ni aplicarán con promociones o descuentos de temporada vigentes.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Uso de Información</p>
                <p className="text-subtitle smaller col-12 text-justify">Tu información está segura. Se tratará de acuerdo a lo estipulado en el aviso de privacidad dentro de la página de <a href="https://funerariasanmartin.com.mx/index.php/aviso/" target="_blank" className="t-li text-dark">funeraria San Martin.</a>                    </p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Generales</p>
                <p className="text-subtitle smaller col-12 text-justify">Únicamente el contratante registrado puede recibir la póliza una vez liquidado el contrato, en caso de ausencia del contratante, o bien, con la anuencia del mismo, se entregará al beneficiario (en caso de ser persona distinta al contratante)
                    identificándose con una credencial autorizada.</p>
                <p className="text-subtitle smaller col-12 text-justify">En caso de no realizar el pago de anticipo, queda invalida la compra del servicio.</p>
                <p className="text-subtitle smaller col-12 text-justify">En caso de desistimiento de la venta durante el periodo de verificación, el monto del anticipo pagado podrá ser reclamado dentro de los 5 días siguientes a la solicitud de venta en línea, llamando al teléfono de oficinas administrativas
                    662 260 1318. Pasado los 5 días no procede devolución alguna.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Beneficiario</p>
                <p className="text-subtitle smaller col-12 text-justify">El contratante puede designar como BENEFICIARIO a una persona distinta a él mismo, sin embargo estará renunciando al derecho de recibir el servicio contratado.</p>
                <p className="text-subtitle smaller col-12 text-justify">El contratante podrá modificar la designación del BENEFICIARIO en cualquier momento, siempre y cuando sea durante el plazo del pago del Plan contratado, para lo cual deberá notificar por escrito de dicho cambio a la empresa.</p>
                <p className="text-subtitle smaller col-12 text-justify">En caso de que el contratante no designe a un BENEFICIARIO diverso, se entenderá que todos los beneficios del servicio serán para él mismo.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Beneficio de liberación de saldo</p>
                <p className="text-subtitle smaller col-12 text-justify">Beneficiario del servicio contratado goza a partir del sexto mes de contratado el plan, del Beneficio de Condonación de la Deuda en caso de su fallecimiento, quedando liberado del adeudo pendiente del Plan contratado. Haciendo la aclaración
                    de que este Beneficio es únicamente aplicable al BENEFICIARIO del servicio designado por el contratante, y siempre y cuando cumpla el BENEFICIARIO con las condiciones y requisitos que hace mención el contrato.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Perdida del beneficio de liberación del adeudo</p>
                <p className="text-subtitle smaller col-12 text-justify">El BENEFICIARIO perderá el beneficio de liberación de adeudo por cualquiera de las causas siguientes:</p>
                <p className="text-subtitle smaller col-12 text-justify">1. Por incumplimiento de cualquiera de las condiciones y requisitos especificados en el Contrato.</p>
                <p className="text-subtitle smaller col-12 text-justify">2. En caso de suicidio del BENEFICIARIO.</p>
                <p className="text-subtitle smaller col-12 text-justify">3. Por transferir o ceder a diversa persona los derechos del presente contrato.</p>
                <p className="text-subtitle smaller col-12 text-justify">4. Por cambio de designación de BENEFICIARIO realizado por el contratante.</p>
                <p className="text-subtitle smaller col-12 text-justify">5. Por reestructura del Plan o reprogramación de la corrida de pagos.</p>
                <p className="text-subtitle smaller col-12 text-justify">Por lo anteriormente expuesto, en caso de presentarse alguna de las causales anteriormente enumeradas, para tener derecho a que Servicios Funerarios a Futuro proporcione el servicio contratado al BENEFICIARIO en caso de su fallecimiento,
                    al solicitar el servicio funerario los familiares o los responsables del trámite funerario, deberán liquidar el adeudo total pendiente de cubrir de acuerdo al costo del Plan estipulado.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Cancelaciones por Contrato</p>
                <p className="text-subtitle smaller col-12 text-justify">Servicios Funerarios a Futuro podrá dar por rescindido y cancelada la venta en caso de que el contratante deje de realizar los pagos durante tres meses consecutivos, Servicios Funerarios a Futuro tendrá derecho a cancelarlo definitivamente
                    sin ninguna responsabilidad para la empresa, por lo que por ningún motivo Servicios Funerarios a Futuro estará obligada a devolver cantidad alguna por concepto de los pagos que el contratante le hubiese realizado a cuenta del Plan
                    contratado ya que mientras estuvo activo y vigente el Plan el BENEFICIARIO contó con el Beneficio de liberación del adeudo.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Restricciones</p>
                <p className="text-subtitle smaller col-12 text-justify">1. El servicio contratado solo aplica para la sucursal seleccionada en la compra.</p>
                <p className="text-subtitle smaller col-12 text-justify">2. En caso de que el Contratante, familiar o responsable del trámite funerario, deseen que el BENEFICIARIO del servicio sea atendido en alguna de las sucursales de nuestro grupo funerario, el costo del mismo será hasta por la cantidad
                    contratada del Plan elegido, quedando como obligación del Contratante, familiar o responsable del trámite, el pago de la diferencia a la Funeraria contratada en la ciudad respectiva, lo anterior sin ninguna responsabilidad para Servicios
                    Funerarios a Futuro.</p>
                <p className="text-subtitle smaller col-12 text-justify">3. El beneficio de liberación de saldo solo aplica para planes a futuro, no aplica para parque funeral.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Reservación de ubicaciones en parque</p>
                <p className="text-subtitle smaller col-12 text-justify">Para reservación de ubicación de parque funeral, es necesario acudir a oficinas para acordar la ubicación.</p>
                <p className="text-subtitle smaller col-12 text-justify">El mantenimiento del parque funeral tiene un costo anual dependiendo del tipo de producto, el cual es obligatorio pagar una vez reservada u ocupada la ubicación. </p>
                <p className="text-subtitle smaller col-12 text-justify">Para reservación u ocupación es necesario el pago de mantenimiento proporcional según el tipo de producto por los meses que resten para concluir el año.</p>
                <p className="text-subtitle smaller col-12 text-justify">El pago del mantenimiento deberá hacerse de manera anual en el mes de enero.</p>
                <br/>
                <p className="text-subtitle smaller col-12 text-justify font-weight-bold">Uso de Parque funeral</p>
                <p className="text-subtitle smaller col-12 text-justify">El Contratante, sus Beneficiarios o el Titular Sustituto podrán solicitar los bienes y servicios contratados en Parque Funeral una vez que hayan cubierto el importe total del servicio. Tratándose de PRIVADOS, El Contratante, o sus beneficiarios,
                    o el Titular Sustituto, podrá liquidar el 50% (cincuenta por ciento) del costo total del PRIVADO y suscribir un Pagaré por el monto total del restante 50% (el cual será devuelto o cancelado una vez que haya realizado la totalidad de
                    las entregas de dinero de costo total), para tener derecho a la utilización de una posición en las Gavetas, con la aclaración de que si se utilizara más de una posición se tendría que liquidar el costo total del PRIVADO.
                </p>


                <div className="modal-footer mt-2">
                    <button type="button" className="btn btn-secondary btn-sm" data-dismiss="modal">CERRAR</button>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Plan