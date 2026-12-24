// No hace falta editar este archivo
document.querySelectorAll('[data-t]').forEach(e => e.textContent = CONFIG[e.dataset.t]);
document.querySelectorAll('[data-src]').forEach(e => e.src = CONFIG[e.dataset.src]);

async function cargar() {
  const estado = document.getElementById('estado');
  estado.textContent = CONFIG.cargando;
  try {
    const r = await fetch(`https://api.github.com/repos/${CONFIG.repositorio}/releases/latest`);
    if (r.status === 404) { estado.textContent = CONFIG.sinArchivo; return; }
    if (!r.ok) throw new Error(r.status);
    const datos = await r.json();
    // Solo Windows: se prefiere el .exe o .msi; si no hay, el primer archivo
    const f = datos.assets.find(x => /\.(exe|msi)$/i.test(x.name)) || datos.assets[0];
    if (!f) { estado.textContent = CONFIG.sinArchivo; return; }
    const a = document.createElement('a');
    a.className = 'boton';
    a.href = f.browser_download_url;
    a.textContent = `${CONFIG.boton} Windows`;
    document.getElementById('descargas').append(a);
    estado.textContent = `${CONFIG.version} ${datos.tag_name}`;
  } catch {
    estado.textContent = CONFIG.error;
  }
}
cargar();
