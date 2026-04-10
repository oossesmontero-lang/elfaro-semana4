// ==========================================
// REQUERIMIENTO 1: FECHA Y HORA EN VIVO
// ==========================================
function actualizarReloj() {
    const ahora = new Date();
    const opciones = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        hour12: false 
    };
    const fechaHora = ahora.toLocaleDateString('es-ES', opciones);
    document.getElementById('fecha-hora').textContent = fechaHora;
}

actualizarReloj();
setInterval(actualizarReloj, 1000);

// ==========================================
// REQUERIMIENTO 2: ARTÍCULOS DINÁMICOS
// ==========================================

// Tus artículos originales de la Semana 3 (como objetos)
let articulos = [
    // Deportes (ya existentes)
    {
        id: 1,
        titulo: "Colo-Colo se corona campeón del Torneo Nacional 2024",
        descripcion: "El Cacique logró su estrella número 33 tras vencer a la Universidad de Chile en una emocionante final. El gol de la victoria llegó en el minuto 89 por parte del delantero argentino Javier Correa, consolidando una temporada histórica para el club albo.",
        categoria: "deportes",
        fecha: "09/04/2026",
        etiqueta: "Fútbol Nacional"
    },
    {
        id: 2,
        titulo: "Chile clasifica a los Juegos Olímpicos de París 2024",
        descripcion: "Paulina Vega logró el cupo olímpico tras una destacada participación en el torneo clasificatorio realizado en Lima, Perú. Se convierte en la primera chilena en representar al país en esta disciplina desde Atenas 2004.",
        categoria: "deportes",
        fecha: "09/04/2026",
        etiqueta: "Tenis de Mesa"
    },
    {
        id: 3,
        titulo: "Nicolás Jarry avanza a cuartos de final en Masters 1000 de Miami",
        descripcion: "El tenista chileno continúa con su gran momento tras vencer al español Carlos Alcaraz en tres sets disputados. Jarry enfrentará al italiano Jannik Sinner en busca de las semifinales del torneo estadounidense.",
        categoria: "deportes",
        fecha: "09/04/2026",
        etiqueta: "Tenis Internacional"
    },
    
    // ═══════════════════════════════════════════════════
    // NEGOCIOS - NUEVAS NOTICIAS AGREGADAS
    // ═══════════════════════════════════════════════════
    {
        id: 4,
        titulo: "Banco Central reduce tasa de interés al 5,5%",
        descripcion: "En su última reunión mensual, el Banco Central de Chile decidió bajar la tasa de política monetaria en 50 puntos base, citando la reducción de la inflación y la necesidad de reactivar la economía. Los analistas esperan nuevas bajas en los próximos meses.",
        categoria: "negocios",
        fecha: "09/04/2026",
        etiqueta: "Economía"
    },
    {
        id: 5,
        titulo: "Startup chilena recauda $10 millones en ronda de inversión",
        descripcion: "La empresa tecnológica 'FintecSur', dedicada a soluciones de pago digitales, cerró una ronda Serie A liderada por inversiones de Silicon Valley. Los fondos serán destinados a expandir operaciones a México y Colombia.",
        categoria: "negocios",
        fecha: "09/04/2026",
        etiqueta: "Tecnología"
    },
    {
        id: 6,
        titulo: "Cobre alcanza máximo histórico por demanda de vehículos eléctricos",
        descripcion: "El precio del cobre superó los US$11.000 la tonelada en mercados internacionales, impulsado por la creciente demanda de la industria automotriz eléctrica. Chile, principal productor mundial, proyecta mayores ingresos fiscales para el próximo trimestre.",
        categoria: "negocios",
        fecha: "09/04/2026",
        etiqueta: "Minería"
    },
    
    // ═══════════════════════════════════════════════════
    // INICIO - NOTICIA DESTACADA
    // ═══════════════════════════════════════════════════
    {
        id: 7,
        titulo: "Gobierno anuncia plan de reconstrucción tras incendios forestales",
        descripcion: "El Presidente presentó un ambicioso plan de US$500 millones para reconstruir las zonas afectadas por los recientes incendios. El programa incluye viviendas de emergencia, reforestación y apoyo a pequeños agricultores.",
        categoria: "inicio",
        fecha: "09/04/2026",
        etiqueta: "Nacional"
    }
];


// Función para crear HTML de tarjeta (Estilo Semana 3)
function crearTarjetaHTML(articulo) {
    return `
        <article class="tarjeta-articulo">
            <span class="etiqueta-categoria">${articulo.etiqueta || 'General'}</span>
            <h4>${articulo.titulo}</h4>
            <span class="fecha-articulo">${articulo.fecha}</span>
            <p>${articulo.descripcion}</p>
        </article>
    `;
}

// Renderizar artículos
function renderizarArticulos() {
    // Limpiar contenedores
    const secciones = ['inicio', 'deportes', 'negocios'];
    secciones.forEach(cat => {
        const contenedor = document.getElementById(`lista-articulos-${cat}`);
        if (contenedor) contenedor.innerHTML = '';
    });
    
    // Recorrer array y renderizar
    for (let i = 0; i < articulos.length; i++) {
        const art = articulos[i];
        const contenedor = document.getElementById(`lista-articulos-${art.categoria}`);
        if (contenedor) {
            contenedor.innerHTML += crearTarjetaHTML(art);
        }
    }
    
    // Actualizar contadores
    actualizarContadores();
}

// REQUERIMIENTO 4: Contador en todas las secciones
function actualizarContadores() {
    const categorias = ['inicio', 'deportes', 'negocios'];
    
    for (let i = 0; i < categorias.length; i++) {
        const cat = categorias[i];
        const cantidad = articulos.filter(art => art.categoria === cat).length;
        const elemento = document.getElementById(`contador-${cat}`);
        if (elemento) elemento.textContent = cantidad;
    }
}

// Agregar nuevo artículo
document.getElementById('btn-agregar').addEventListener('click', function() {
    const titulo = document.getElementById('titulo').value.trim();
    const descripcion = document.getElementById('descripcion').value.trim();
    const categoria = document.getElementById('categoria-select').value;
    
    if (titulo === '' || descripcion === '') {
        alert('Por favor complete todos los campos');
        return;
    }
    
    // Determinar etiqueta según categoría
    let etiqueta = 'General';
    if (categoria === 'deportes') etiqueta = 'Deportes';
    if (categoria === 'negocios') etiqueta = 'Negocios';
    
    const nuevoArticulo = {
        id: articulos.length + 1,
        titulo: titulo,
        descripcion: descripcion,
        categoria: categoria,
        fecha: new Date().toLocaleDateString('es-ES'),
        etiqueta: etiqueta
    };
    
    articulos.push(nuevoArticulo);
    renderizarArticulos();
    
    // Limpiar formulario
    document.getElementById('titulo').value = '';
    document.getElementById('descripcion').value = '';
    
    alert(`Artículo publicado en ${categoria.toUpperCase()}`);
});

// ==========================================
// REQUERIMIENTO 3: FORMULARIO CONTACTO
// ==========================================

document.getElementById('form-contacto').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    
    if (nombre === '' || mensaje === '') {
        alert('Todos los campos son obligatorios');
        return;
    }
    
    alert(`Gracias ${nombre}, tu mensaje ha sido enviado. Te contactaremos pronto.`);
    this.reset();
});

// Inicializar
document.addEventListener('DOMContentLoaded', renderizarArticulos);