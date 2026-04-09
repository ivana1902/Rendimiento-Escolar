document.addEventListener('DOMContentLoaded', function () {
    const alumnos = [
        { nombre: 'Juan', nota: 7.0 },
        { nombre: 'Ana', nota: 9.2 },
        { nombre: 'Sofía', nota: 8.4 },
        { nombre: 'Carlos', nota: 6.5 },
        { nombre: 'María', nota: 9.8 },
        { nombre: 'Diego', nota: 5.9 }
    ];

    const studentsBody = document.getElementById('students-body');
    const chartGrid = document.getElementById('chart-grid');
    const promedioEl = document.getElementById('promedio');
    const mejorAlumnoEl = document.getElementById('mejor-alumno');
    const peorAlumnoEl = document.getElementById('peor-alumno');
    const printDashboardBtn = document.getElementById('print-dashboard');

    function calcularEstadisticas() {
        const notas = alumnos.map(alumno => alumno.nota);
        const total = notas.reduce((acumulado, nota) => acumulado + nota, 0);
        const promedio = total / alumnos.length;

        const mejorAlumno = alumnos.reduce((mejor, alumno) => alumno.nota > mejor.nota ? alumno : mejor, alumnos[0]);
        const peorAlumno = alumnos.reduce((peor, alumno) => alumno.nota < peor.nota ? alumno : peor, alumnos[0]);

        promedioEl.textContent = promedio.toFixed(2);
        mejorAlumnoEl.textContent = `${mejorAlumno.nombre} (${mejorAlumno.nota.toFixed(1)})`;
        peorAlumnoEl.textContent = `${peorAlumno.nombre} (${peorAlumno.nota.toFixed(1)})`;
    }

    function renderizarAlumnos() {
        studentsBody.innerHTML = alumnos.map((alumno, index) => `
            <tr>
                <td>${alumno.nombre}</td>
                <td><input type="number" class="student-grade" data-index="${index}" min="0" max="10" step="0.1" value="${alumno.nota.toFixed(1)}"></td>
                <td><span class="result-badge">${alumno.nota >= 6 ? 'Aprobado' : 'Reprobado'}</span></td>
            </tr>
        `).join('');

        const gradeInputs = document.querySelectorAll('.student-grade');
        gradeInputs.forEach(input => {
            input.addEventListener('input', function () {
                const index = parseFloat(this.dataset.index);
                const nota = parseFloat(this.value) || 0;
                alumnos[index].nota = nota;
                actualizarDashboard();
            });
        });
    }

    function renderizarGrafico() {
        chartGrid.innerHTML = alumnos.map(alumno => {
            const porcentaje = Math.round((alumno.nota / 10) * 100);
            const alturaPx = Math.max(20, Math.round((alumno.nota / 10) * 200)); // Altura en píxeles
            return `
                <div class="chart-item">
                    <div class="barra" style="height: ${alturaPx}px;">
                        <span class="percentage">${porcentaje}%</span>
                    </div>
                    <span class="student-name">${alumno.nombre}</span>
                </div>
            `;
        }).join('');
    }

    function actualizarDashboard() {
        renderizarAlumnos();
        calcularEstadisticas();
        renderizarGrafico();
    }

    printDashboardBtn.addEventListener('click', function () {
        window.print();
    });

    actualizarDashboard();
});