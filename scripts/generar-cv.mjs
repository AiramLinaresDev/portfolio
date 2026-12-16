// Genera public/cv/airam-linares-cv-{es,en}.pdf desde /es/cv/ y /en/cv/.
// Compila, levanta `astro preview` un momento, imprime con Edge o Chrome sin interfaz y lo cierra.
// Uso: npm run cv  (después, npm run build para que el PDF nuevo entre en dist/).
// Navegador: CHROME_PATH=<ruta> si no está en las rutas habituales.
import { execSync, spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const raiz = resolve(import.meta.dirname, '..');
const puerto = 4398;
const idiomas = ['es', 'en'];

const candidatos = [
	process.env.CHROME_PATH,
	'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
	'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
	'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
	'/usr/bin/google-chrome',
	'/usr/bin/chromium',
].filter(Boolean);
const navegador = candidatos.find((r) => existsSync(r));
if (!navegador) throw new Error('No encuentro Edge ni Chrome; indica la ruta con CHROME_PATH.');

execSync('npx astro build', { cwd: raiz, stdio: 'inherit' });

const servidor = spawn('npx', ['astro', 'preview', '--port', String(puerto), '--host', '127.0.0.1'], {
	cwd: raiz,
	shell: true,
	stdio: 'ignore',
});
// Perfil de navegador aislado y desechable, dentro de node_modules (ignorado por git).
const perfil = join(raiz, 'node_modules', '.cache', 'cv-navegador');
mkdirSync(perfil, { recursive: true });
const cerrar = () => {
	try {
		if (process.platform === 'win32') execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' });
		else servidor.kill();
	} catch {}
	// El navegador puede tardar en soltar el perfil; si no se puede borrar, se reutiliza la próxima vez.
	try {
		rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
	} catch {}
};

try {
	let listo = false;
	for (let i = 0; i < 60 && !listo; i++) {
		try {
			listo = (await fetch(`http://127.0.0.1:${puerto}/es/cv/`)).ok;
		} catch {}
		if (!listo) await new Promise((r) => setTimeout(r, 500));
	}
	if (!listo) throw new Error('astro preview no respondió');

	const salida = join(raiz, 'public', 'cv');
	mkdirSync(salida, { recursive: true });
	for (const l of idiomas) {
		const pdf = join(salida, `airam-linares-cv-${l}.pdf`);
		rmSync(pdf, { force: true });
		// Un perfil por intento: si el navegador anterior aún no ha soltado el suyo, el nuevo
		// le pasaría la orden y saldría sin imprimir.
		let r;
		for (let intento = 1; intento <= 3 && !existsSync(pdf); intento++) {
			r = spawnSync(
				navegador,
				[
					'--headless=new',
					'--disable-gpu',
					'--no-first-run',
					`--user-data-dir=${join(perfil, `${l}-${intento}`)}`,
					'--no-pdf-header-footer',
					'--virtual-time-budget=8000',
					`--print-to-pdf=${pdf}`,
					`http://127.0.0.1:${puerto}/${l}/cv/`,
				],
				{ encoding: 'utf8', timeout: 60000 },
			);
			if (!existsSync(pdf)) await new Promise((ok) => setTimeout(ok, 1500));
		}
		if (!existsSync(pdf)) throw new Error(`No se generó ${pdf}\n${r?.error ?? ''}${r?.stderr ?? ''}`);
		console.log(`${pdf} (${Math.round(statSync(pdf).size / 1024)} KB)`);
	}
} finally {
	cerrar();
}
