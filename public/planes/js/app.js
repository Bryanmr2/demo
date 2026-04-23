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
            imagen1.src = "./images/" + idSucursal + "_" + valor.toUpperCase() + "_1.jpg";
            let imagen2 = document.getElementById("imgCapilla2");
            imagen2.src = "./images/" + idSucursal + "_" + valor.toUpperCase() + "_2.jpg";
            let imagen3 = document.getElementById("imgCapilla3");
            imagen3.src = "./images/" + idSucursal + "_" + valor.toUpperCase() + "_3.jpg";
            let imagen4 = document.getElementById("imgCapilla4");
            imagen4.src = "./images/" + idSucursal + "_" + valor.toUpperCase() + "_4.jpg";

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
            imagen1.src = "./images/SM_1.jpg";
            let imagen2 = document.getElementById("imgCapilla2");
            imagen2.src = "./images/SM_2.jpg";
            let imagen3 = document.getElementById("imgCapilla3");
            imagen3.src = "./images/SM_3.jpg";
            let imagen4 = document.getElementById("imgCapilla4");
            imagen4.src = "./images/SM_4.jpg";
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
                urna.src = "./images/" + servicio.Urna.toUpperCase() + "_big.png";
                ataud.src = "./images/" + servicio.Ataud.toUpperCase() + "_big.png";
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
            imagen1.src = "./images/" + valor.toUpperCase().replaceAll(" ", "_") + ".jpg";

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
                    confirmButtonText: `Continuar`,
                    denyButtonText: `Cancelar`,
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
        $("#btnPagar").empty().append('<i class="fas fa-spinner fa-spin"></i>')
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
                            $("#datosVenta").append('<label class="col-md-12 mt-1 text-subtitle"># ' + item.Numero_Solicitud + ' ' + item.Nombre + ' ANTICIPO PAGADO: ' + formatter.format(item.Monto) + '</label>')
                        });
                        $("#datosVenta").append('<label class="col-md-12 mt-3 text-subtitle">Datos Pago:</label>')
                        $("#datosVenta").append('<label class="col-md-12 mt-1 text-subtitle">' + data.NumeroTarjeta + ' AUT:' + data.Autorizacion + ' TRAN:' + data.Transaccion + '</label>')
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