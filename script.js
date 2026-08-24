// ========================================
// SISTEMA DE RECURSOS HUMANOS
// ========================================


// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const usuario =
            document.getElementById("usuario").value.trim();

        const password =
            document.getElementById("password").value;

        const error =
            document.getElementById("errorLogin");


        if (usuario === "admin" && password === "1234") {

            document.getElementById("login")
                .classList.add("oculto");

            document.getElementById("sistema")
                .classList.remove("oculto");

            document.getElementById("usuarioNombre")
                .textContent = "Administrador";

            error.textContent = "";

            inicio();

        } else {

            error.textContent =
                "❌ Usuario o contraseña incorrectos.";

        }

    });
}


// CERRAR SESIÓN

const btnCerrarSesion = document.getElementById("cerrarSesion");
if (btnCerrarSesion) {
    btnCerrarSesion.addEventListener("click", function() {

        document.getElementById("sistema")
            .classList.add("oculto");

        document.getElementById("login")
            .classList.remove("oculto");

        document.getElementById("usuario").value = "";
        document.getElementById("password").value = "";

    });
}


// ========================================
// DATOS
// ========================================

let empleadosGuardados =
    JSON.parse(localStorage.getItem("empleados")) || [];

let asistenciasGuardadas =
    JSON.parse(localStorage.getItem("asistencias")) || [];

let vacacionesGuardadas =
    JSON.parse(localStorage.getItem("vacaciones")) || [];


// ========================================
// INICIO
// ========================================

function inicio() {

    document.getElementById("contenido").innerHTML = `

        <h2>
            Bienvenido al Sistema de Recursos Humanos
        </h2>

        <p>
            Selecciona una opción del menú.
        </p>

        <div class="cards">

            <div class="card">
                <span>👨‍💼</span>
                <h3>Empleados</h3>
                <p>Administración del personal.</p>
            </div>

            <div class="card">
                <span>🕐</span>
                <h3>Asistencia</h3>
                <p>Control de entradas y salidas.</p>
            </div>

            <div class="card">
                <span>🌴</span>
                <h3>Vacaciones</h3>
                <p>Gestión de vacaciones.</p>
            </div>

            <div class="card">
                <span>📊</span>
                <h3>Reportes</h3>
                <p>Estadísticas del sistema.</p>
            </div>

        </div>
    `;
}


// ========================================
// EMPLEADOS
// ========================================

function empleados() {

    document.getElementById("contenido").innerHTML = `

        <h2>👨‍💼 Gestión de Empleados</h2>

        <p>
            Registra y administra empleados.
        </p>

        <form class="formulario" id="empleadoForm">

            <input type="hidden" id="idEmpleadoEditar" value="">

            <div>
                <label>Nombre</label>
                <input id="nombreEmpleado" required>
            </div>

            <div>
                <label>Apellidos</label>
                <input id="apellidosEmpleado" required>
            </div>

            <div>
                <label>DPI</label>
                <input
                    id="dpiEmpleado"
                    maxlength="13"
                    required
                >
            </div>

            <div>
                <label>Teléfono</label>
                <input
                    id="telefonoEmpleado"
                    maxlength="8"
                    required
                >
            </div>

            <div>
                <label>Correo</label>
                <input
                    type="email"
                    id="correoEmpleado"
                    required
                >
            </div>

            <div>
                <label>Cargo</label>
                <input id="cargoEmpleado" required>
            </div>

            <div>
                <label>Departamento</label>

                <select id="departamentoEmpleado" required>

                    <option value="">
                        Selecciona
                    </option>

                    <option>
                        Recursos Humanos
                    </option>

                    <option>
                        Contabilidad
                    </option>

                    <option>
                        Ventas
                    </option>

                    <option>
                        Producción
                    </option>

                    <option>
                        Informática
                    </option>

                    <option>
                        Administración
                    </option>

                </select>

            </div>

            <div>
                <label>Estado</label>

                <select id="estadoEmpleado">

                    <option value="Activo">
                        Activo
                    </option>

                    <option value="Inactivo">
                        Inactivo
                    </option>

                </select>

            </div>

            <button type="submit" id="btnGuardarEmpleado">
                💾 Guardar empleado
            </button>

        </form>


        <div class="tabla">

            <h2>📋 Empleados registrados</h2>

            <br>

            <table>

                <thead>

                    <tr>

                        <th>Nombre</th>
                        <th>DPI</th>
                        <th>Teléfono</th>
                        <th>Cargo</th>
                        <th>Departamento</th>
                        <th>Estado</th>
                        <th>Acción</th>

                    </tr>

                </thead>

                <tbody id="tablaEmpleados"></tbody>

            </table>

        </div>
    `;


    document.getElementById("empleadoForm")
        .addEventListener("submit", guardarEmpleado);

    mostrarEmpleados();
}


// ========================================
// GUARDAR / ACTUALIZAR EMPLEADO
// ========================================

function guardarEmpleado(event) {

    event.preventDefault();

    const idEditar = document.getElementById("idEmpleadoEditar").value;

    const dpi =
        document.getElementById("dpiEmpleado").value.trim();

    const telefono =
        document.getElementById("telefonoEmpleado").value.trim();


    if (!/^\d{13}$/.test(dpi)) {

        alert("El DPI debe tener 13 números.");

        return;
    }


    if (!/^\d{8}$/.test(telefono)) {

        alert("El teléfono debe tener 8 números.");

        return;
    }


    const duplicado =
        empleadosGuardados.some(function(empleado) {

            return empleado.dpi === dpi && empleado.id != idEditar;

        });


    if (duplicado) {

        alert("Ya existe un empleado con ese DPI.");

        return;
    }


    if (idEditar) {

        const index = empleadosGuardados.findIndex(e => e.id == idEditar);

        if (index !== -1) {
            empleadosGuardados[index].nombre = document.getElementById("nombreEmpleado").value;
            empleadosGuardados[index].apellidos = document.getElementById("apellidosEmpleado").value;
            empleadosGuardados[index].dpi = dpi;
            empleadosGuardados[index].telefono = telefono;
            empleadosGuardados[index].correo = document.getElementById("correoEmpleado").value;
            empleadosGuardados[index].cargo = document.getElementById("cargoEmpleado").value;
            empleadosGuardados[index].departamento = document.getElementById("departamentoEmpleado").value;
            empleadosGuardados[index].estado = document.getElementById("estadoEmpleado").value;

            alert("✏️ Empleado actualizado correctamente.");
        }

    } else {

        const empleado = {

            id: Date.now(),

            nombre:
                document.getElementById("nombreEmpleado").value,

            apellidos:
                document.getElementById("apellidosEmpleado").value,

            dpi: dpi,

            telefono: telefono,

            correo:
                document.getElementById("correoEmpleado").value,

            cargo:
                document.getElementById("cargoEmpleado").value,

            departamento:
                document.getElementById("departamentoEmpleado").value,

            estado:
                document.getElementById("estadoEmpleado").value

        };

        empleadosGuardados.push(empleado);
        alert("✅ Empleado guardado correctamente.");

    }


    localStorage.setItem(
        "empleados",
        JSON.stringify(empleadosGuardados)
    );


    document.getElementById("empleadoForm").reset();
    document.getElementById("idEmpleadoEditar").value = "";
    document.getElementById("btnGuardarEmpleado").textContent = "💾 Guardar empleado";

    mostrarEmpleados();
}


// ========================================
// CARGAR EMPLEADO PARA EDITAR
// ========================================

function cargarEmpleadoParaEditar(index) {
    const empleado = empleadosGuardados[index];

    if (!empleado) return;

    document.getElementById("idEmpleadoEditar").value = empleado.id;
    document.getElementById("nombreEmpleado").value = empleado.nombre;
    document.getElementById("apellidosEmpleado").value = empleado.apellidos;
    document.getElementById("dpiEmpleado").value = empleado.dpi;
    document.getElementById("telefonoEmpleado").value = empleado.telefono;
    document.getElementById("correoEmpleado").value = empleado.correo;
    document.getElementById("cargoEmpleado").value = empleado.cargo;
    document.getElementById("departamentoEmpleado").value = empleado.departamento;
    document.getElementById("estadoEmpleado").value = empleado.estado;

    document.getElementById("btnGuardarEmpleado").textContent = "✏️ Actualizar empleado";
}


// ========================================
// MOSTRAR EMPLEADOS
// ========================================

function mostrarEmpleados() {

    const tabla =
        document.getElementById("tablaEmpleados");


    if (!tabla) return;


    tabla.innerHTML = "";


    if (empleadosGuardados.length === 0) {

        tabla.innerHTML = `
            <tr>
                <td colspan="7">
                    No hay empleados registrados.
                </td>
            </tr>
        `;

        return;
    }


    empleadosGuardados.forEach(function(empleado, index) {

        tabla.innerHTML += `

            <tr>

                <td>
                    ${empleado.nombre}
                    ${empleado.apellidos}
                </td>

                <td>
                    ${empleado.dpi}
                </td>

                <td>
                    ${empleado.telefono}
                </td>

                <td>
                    ${empleado.cargo}
                </td>

                <td>
                    ${empleado.departamento}
                </td>

                <td>
                    ${empleado.estado}
                </td>

                <td>

                    <button
                        class="editar"
                        onclick="cargarEmpleadoParaEditar(${index})"
                    >
                        ✏️
                    </button>

                    <button
                        class="eliminar"
                        onclick="eliminarEmpleado(${index})"
                    >
                        🗑️
                    </button>

                </td>

            </tr>
        `;
    });
}


// ========================================
// ELIMINAR EMPLEADO
// ========================================

function eliminarEmpleado(index) {

    const confirmar =
        confirm("¿Deseas eliminar este empleado?");


    if (!confirmar) return;


    empleadosGuardados.splice(index, 1);


    localStorage.setItem(
        "empleados",
        JSON.stringify(empleadosGuardados)
    );


    mostrarEmpleados();
}


// ========================================
// ASISTENCIA
// ========================================

function asistencia() {

    document.getElementById("contenido").innerHTML = `

        <h2>🕐 Control de Asistencia</h2>

        <p>
            Registra la entrada y salida de los empleados.
        </p>


        <form class="formulario" id="asistenciaForm">

            <div>

                <label>Empleado</label>

                <select id="empleadoAsistencia" required>

                    <option value="">
                        Selecciona
                    </option>

                    ${empleadosGuardados.map(function(empleado) {

                        return `
                            <option value="${empleado.id}">
                                ${empleado.nombre}
                                ${empleado.apellidos}
                            </option>
                        `;

                    }).join("")}

                </select>

            </div>


            <div>

                <label>Fecha</label>

                <input
                    type="date"
                    id="fechaAsistencia"
                    required
                >

            </div>


            <div>

                <label>Hora de entrada</label>

                <input
                    type="time"
                    id="entradaAsistencia"
                    required
                >

            </div>


            <div>

                <label>Hora de salida</label>

                <input
                    type="time"
                    id="salidaAsistencia"
                    required
                >

            </div>


            <button type="submit">
                🕐 Registrar asistencia
            </button>

        </form>


        <div class="tabla">

            <h2>📋 Registros</h2>

            <br>

            <table>

                <thead>

                    <tr>

                        <th>Empleado</th>
                        <th>Fecha</th>
                        <th>Entrada</th>
                        <th>Salida</th>
                        <th>Horas</th>
                        <th>Acción</th>

                    </tr>

                </thead>

                <tbody id="tablaAsistencia"></tbody>

            </table>

        </div>
    `;


    document.getElementById("asistenciaForm")
        .addEventListener("submit", guardarAsistencia);


    mostrarAsistencia();
}


// ========================================
// GUARDAR ASISTENCIA
// ========================================

function guardarAsistencia(event) {

    event.preventDefault();


    const idEmpleado =
        document.getElementById("empleadoAsistencia").value;


    const empleado =
        empleadosGuardados.find(function(e) {

            return e.id == idEmpleado;

        });


    if (!empleado) {

        alert("Selecciona un empleado.");

        return;
    }


    const registro = {

        id: Date.now(),

        empleado:
            empleado.nombre + " " +
            empleado.apellidos,

        fecha:
            document.getElementById("fechaAsistencia").value,

        entrada:
            document.getElementById("entradaAsistencia").value,

        salida:
            document.getElementById("salidaAsistencia").value

    };


    asistenciasGuardadas.push(registro);


    localStorage.setItem(
        "asistencias",
        JSON.stringify(asistenciasGuardadas)
    );


    alert("✅ Asistencia registrada.");


    document.getElementById("asistenciaForm").reset();

    mostrarAsistencia();
}


// ========================================
// CÁLCULO DE HORAS TRABAJADAS
// ========================================

function calcularHorasTrabajadas(entrada, salida) {
    const [hEntrada, mEntrada] = entrada.split(":").map(Number);
    const [hSalida, mSalida] = salida.split(":").map(Number);

    let minutosInicio = hEntrada * 60 + mEntrada;
    let minutosFin = hSalida * 60 + mSalida;

    if (minutosFin < minutosInicio) {
        minutosFin += 24 * 60;
    }

    const diferenciaMinutos = minutosFin - minutosInicio;
    const horas = Math.floor(diferenciaMinutos / 60);
    const minutos = diferenciaMinutos % 60;

    return `${horas}h ${minutos}m`;
}


// ========================================
// MOSTRAR ASISTENCIA
// ========================================

function mostrarAsistencia() {

    const tabla =
        document.getElementById("tablaAsistencia");


    if (!tabla) return;


    tabla.innerHTML = "";

    if (asistenciasGuardadas.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="6">
                    No hay registros de asistencia.
                </td>
            </tr>
        `;
        return;
    }


    asistenciasGuardadas.forEach(function(registro, index) {

        const horasTrabajadas = calcularHorasTrabajadas(registro.entrada, registro.salida);

        tabla.innerHTML += `

            <tr>

                <td>
                    ${registro.empleado}
                </td>

                <td>
                    ${registro.fecha}
                </td>

                <td>
                    ${registro.entrada}
                </td>

                <td>
                    ${registro.salida}
                </td>

                <td>
                    <strong>${horasTrabajadas}</strong>
                </td>

                <td>

                    <button
                        class="eliminar"
                        onclick="eliminarAsistencia(${index})"
                    >
                        🗑️
                    </button>

                </td>

            </tr>
        `;
    });
}


// ========================================
// ELIMINAR ASISTENCIA
// ========================================

function eliminarAsistencia(index) {

    if (!confirm("¿Eliminar registro?")) return;


    asistenciasGuardadas.splice(index, 1);


    localStorage.setItem(
        "asistencias",
        JSON.stringify(asistenciasGuardadas)
    );


    mostrarAsistencia();
}


// ========================================
// CÁLCULO DE DÍAS DE VACACIONES
// ========================================

function calcularDiasVacaciones(fInicio, fFin) {
    const inicio = new Date(fInicio);
    const fin = new Date(fFin);
    const diferenciaMs = fin - inicio;
    const dias = (diferenciaMs / (1000 * 60 * 60 * 24)) + 1;
    return dias;
}


// ========================================
// VACACIONES
// ========================================

function vacaciones() {

    document.getElementById("contenido").innerHTML = `

        <h2>🌴 Vacaciones y permisos</h2>

        <p>
            Registra solicitudes de vacaciones.
        </p>


        <form class="formulario" id="vacacionesForm">

            <div>

                <label>Empleado</label>

                <select id="empleadoVacaciones" required>

                    <option value="">
                        Selecciona
                    </option>

                    ${empleadosGuardados.map(function(empleado) {

                        return `
                            <option value="${empleado.id}">
                                ${empleado.nombre}
                                ${empleado.apellidos}
                            </option>
                        `;

                    }).join("")}

                </select>

            </div>


            <div>

                <label>Fecha de inicio</label>

                <input
                    type="date"
                    id="fechaInicio"
                    required
                >

            </div>


            <div>

                <label>Fecha final</label>

                <input
                    type="date"
                    id="fechaFin"
                    required
                >

            </div>


            <div>

                <label>Motivo</label>

                <input
                    id="motivoVacaciones"
                    required
                >

            </div>


            <button type="submit">
                💾 Registrar solicitud
            </button>

        </form>


        <div class="tabla">

            <h2>📋 Solicitudes</h2>

            <br>

            <table>

                <thead>

                    <tr>

                        <th>Empleado</th>
                        <th>Inicio</th>
                        <th>Fin</th>
                        <th>Días</th>
                        <th>Motivo</th>
                        <th>Estado</th>
                        <th>Acciones</th>

                    </tr>

                </thead>

                <tbody id="tablaVacaciones"></tbody>

            </table>

        </div>
    `;


    document.getElementById("vacacionesForm")
        .addEventListener("submit", guardarVacacion);


    mostrarVacaciones();
}


// ========================================
// GUARDAR VACACIÓN
// ========================================

function guardarVacacion(event) {

    event.preventDefault();


    const idEmpleado =
        document.getElementById("empleadoVacaciones").value;


    const empleado =
        empleadosGuardados.find(function(e) {

            return e.id == idEmpleado;

        });


    if (!empleado) {

        alert("Selecciona un empleado.");

        return;
    }


    const inicio =
        document.getElementById("fechaInicio").value;

    const fin =
        document.getElementById("fechaFin").value;


    if (fin < inicio) {

        alert(
            "La fecha final no puede ser anterior a la inicial."
        );

        return;
    }

    const diasTotales = calcularDiasVacaciones(inicio, fin);


    vacacionesGuardadas.push({

        id: Date.now(),

        empleado:
            empleado.nombre + " " +
            empleado.apellidos,

        inicio: inicio,

        fin: fin,

        dias: diasTotales,

        motivo:
            document.getElementById("motivoVacaciones").value,

        estado: "Pendiente"

    });


    localStorage.setItem(
        "vacaciones",
        JSON.stringify(vacacionesGuardadas)
    );


    alert("✅ Solicitud registrada.");


    document.getElementById("vacacionesForm").reset();

    mostrarVacaciones();
}


// ========================================
// MOSTRAR VACACIONES
// ========================================

function mostrarVacaciones() {

    const tabla =
        document.getElementById("tablaVacaciones");


    if (!tabla) return;


    tabla.innerHTML = "";


    vacacionesGuardadas.forEach(function(vacacion, index) {

        const diasTomados = vacacion.dias || calcularDiasVacaciones(vacacion.inicio, vacacion.fin);

        tabla.innerHTML += `

            <tr>

                <td>
                    ${vacacion.empleado}
                </td>

                <td>
                    ${vacacion.inicio}
                </td>

                <td>
                    ${vacacion.fin}
                </td>

                <td>
                    <strong>${diasTomados} días</strong>
                </td>

                <td>
                    ${vacacion.motivo}
                </td>

                <td>
                    ${vacacion.estado}
                </td>

                <td>

                    <button
                        class="aprobar"
                        onclick="aprobarVacacion(${index})"
                    >
                        ✅
                    </button>

                    <button
                        class="rechazar"
                        onclick="rechazarVacacion(${index})"
                    >
                        ❌
                    </button>

                    <button
                        class="eliminar"
                        onclick="eliminarVacacion(${index})"
                    >
                        🗑️
                    </button>

                </td>

            </tr>
        `;
    });
}


// ========================================
// APROBAR
// ========================================

function aprobarVacacion(index) {

    vacacionesGuardadas[index].estado =
        "Aprobada";


    localStorage.setItem(
        "vacaciones",
        JSON.stringify(vacacionesGuardadas)
    );


    mostrarVacaciones();
}


// ========================================
// RECHAZAR
// ========================================

function rechazarVacacion(index) {

    vacacionesGuardadas[index].estado =
        "Rechazada";


    localStorage.setItem(
        "vacaciones",
        JSON.stringify(vacacionesGuardadas)
    );


    mostrarVacaciones();
}


// ========================================
// ELIMINAR VACACIÓN
// ========================================

function eliminarVacacion(index) {

    if (!confirm("¿Deseas eliminar esta solicitud de vacaciones?")) return;

    vacacionesGuardadas.splice(index, 1);

    localStorage.setItem(
        "vacaciones",
        JSON.stringify(vacacionesGuardadas)
    );

    mostrarVacaciones();
}


// ========================================
// REPORTES
// ========================================

function reportes() {

    const total =
        empleadosGuardados.length;


    const activos =
        empleadosGuardados.filter(function(empleado) {

            return empleado.estado === "Activo";

        }).length;


    const inactivos =
        empleadosGuardados.filter(function(empleado) {

            return empleado.estado === "Inactivo";

        }).length;


    const totalAsistencia =
        asistenciasGuardadas.length;


    const pendientes =
        vacacionesGuardadas.filter(function(vacacion) {

            return vacacion.estado === "Pendiente";

        }).length;


    document.getElementById("contenido").innerHTML = `

        <h2>📊 Reportes</h2>

        <p>
            Información general del sistema.
        </p>


        <div class="reportes">

            <div class="reporte">

                <h3>👨‍💼 Empleados</h3>

                <div class="numero">
                    ${total}
                </div>

            </div>


            <div class="reporte">

                <h3>🟢 Activos</h3>

                <div class="numero">
                    ${activos}
                </div>

            </div>


            <div class="reporte">

                <h3>🔴 Inactivos</h3>

                <div class="numero">
                    ${inactivos}
                </div>

            </div>


            <div class="reporte">

                <h3>🕐 Asistencias</h3>

                <div class="numero">
                    ${totalAsistencia}
                </div>

            </div>


            <div class="reporte">

                <h3>🌴 Pendientes</h3>

                <div class="numero">
                    ${pendientes}
                </div>

            </div>

        </div>
    `;
} 