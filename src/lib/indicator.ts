/**
 * Mueve un indicador absoluto (píldora, subrayado) sobre un elemento objetivo
 * del mismo contenedor posicionado. Lo usan SegmentedControl y el nav.
 *
 * La animación la define el CSS del indicador (transition en transform/width);
 * con `animate: false` se coloca sin transición (carga inicial, resize).
 */
export interface PlaceOptions {
	animate?: boolean;
	/** Recorte horizontal en px a cada lado (subrayado más corto que el enlace). */
	insetX?: number;
	/** Solo ajusta posición X y ancho; la altura queda a cargo del CSS. */
	horizontalOnly?: boolean;
}

export function placeIndicator(indicator: HTMLElement, target: HTMLElement | null, opts: PlaceOptions = {}) {
	const { animate = true, insetX = 0, horizontalOnly = false } = opts;

	if (!target) {
		indicator.style.opacity = '0';
		return;
	}

	if (!animate) indicator.style.transition = 'none';

	const x = target.offsetLeft + insetX;
	indicator.style.width = `${Math.max(target.offsetWidth - insetX * 2, 0)}px`;
	if (horizontalOnly) {
		indicator.style.transform = `translateX(${x}px)`;
	} else {
		indicator.style.height = `${target.offsetHeight}px`;
		indicator.style.transform = `translate(${x}px, ${target.offsetTop}px)`;
	}
	indicator.style.opacity = '1';

	if (!animate) {
		void indicator.offsetWidth; // fija el estado antes de devolver la transición
		indicator.style.transition = '';
	}
}
