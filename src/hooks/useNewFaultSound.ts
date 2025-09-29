import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

export function useNewFaultSound() {
	const faults = useSelector((s: RootState) => s.faults.faults);
	const lastCount = useRef(0);

	useEffect(() => {
		if (faults.length > lastCount.current) {
			try {
				const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
				const o = ctx.createOscillator();
				const g = ctx.createGain();
				o.type = 'sine';
				o.frequency.value = 880;
				o.connect(g);
				g.connect(ctx.destination);
				g.gain.setValueAtTime(0.0001, ctx.currentTime);
				g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.01);
				g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
				o.start();
				o.stop(ctx.currentTime + 0.3);
			} catch {}
		}
		lastCount.current = faults.length;
	}, [faults.length]);
}

