import Image from 'next/image';
import { Workflow } from 'lucide-react';

// CAD icons from Icons8. Language and Arduino icons from Devicon.
// Other PNGs are product or vendor site icons.
const logos: Record<string, string> = {
	MATLAB: 'matlab.svg', Python: 'python.svg', Arduino: 'arduino.svg',
	C: 'c.svg', 'C++': 'cplusplus.svg', TypeScript: 'typescript.svg',
	JavaScript: 'javascript.svg', CSS: 'css3.svg', HTML5: 'html5.svg',
	SolidWorks: 'solidworks.png', AutoCAD: 'autocad.png', Revit: 'autodesk-revit.png',
	'Fusion 360': 'autodesk-fusion-360.png', 'Ansys Mechanical': 'ansys.png',
	'Ansys Fluent': 'ansys.png', MuJoCo: 'mujoco.png', OpenStudio: 'openstudio.png',
	'Beckhoff TwinCAT 3': 'twincat.png', ESP32: 'esp32.png', CasADi: 'casadi.png',
};

export function SkillList({ names, compact = false }: { names: string[]; compact?: boolean }) {
	const size = compact ? 18 : 28;
	return (
		<ul className="flex flex-wrap gap-2">
			{names.map(name => (
				<li key={name} className={`inline-flex max-w-full items-center gap-2 rounded-lg border bg-background/60 font-medium ${compact ? 'px-2 py-1 text-xs' : 'px-3 py-2 text-sm'}`}>
					{logos[name] && <Image src={`/skills/${logos[name]}`} alt="" width={size} height={size} className={name === 'CasADi' ? 'shrink-0 rounded-sm bg-white p-0.5' : 'shrink-0 rounded-sm object-contain'} />}
					{name === 'Simulink' && <Workflow size={size} aria-hidden className="text-orange-500" />}
					{name}
				</li>
			))}
		</ul>
	);
}

export function ProjectSkills({ groups }: { groups: Record<string, string[]> }) {
	return (
		<dl className="mb-4 space-y-3">
			{Object.entries(groups).map(([label, names]) => (
				<div key={label}>
					<dt className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
					<dd><SkillList names={names} compact /></dd>
				</div>
			))}
		</dl>
	);
}

export function IconCredits() {
	return <p className="mt-6 text-center text-xs text-muted-foreground">
		CAD icons by <a className="underline" href="https://icons8.com">Icons8</a> · Programming icons by <a className="underline" href="https://devicon.dev">Devicon</a>
	</p>;
}
