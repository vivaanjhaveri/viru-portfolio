import { Activity, Box, Brain, Code2, Cpu, Languages, Layers, Wrench } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { SkillList, IconCredits } from '@/components/skill-list';
import { skills } from '@/lib/constants';

const groups = [
	{
		title: 'Control & Automation', icon: Activity,
		names: ['Python', 'MATLAB', 'Simulink', 'Beckhoff TwinCAT 3', 'Control Systems',
			'Model Predictive Control', 'Kalman Filtering', 'PID Controller Design', 'PI Control'],
	},
	{
		title: 'Mechanical Design & Manufacturing', icon: Box,
		names: ['SolidWorks', 'Fusion 360', 'AutoCAD', 'Revit', 'GD&T',
			'Design for Manufacturing (DFM)', 'Design for Assembly (DFA)', '3D Printing', 'CNC Milling'],
	},
	{
		title: 'Simulation & Analysis', icon: Layers,
		names: ['Ansys Mechanical', 'Ansys Fluent', 'MuJoCo', 'OpenStudio',
			'Finite Element Analysis', 'Computational Fluid Dynamics', 'Thermodynamics', 'Heat Transfer'],
	},
	{
		title: 'Embedded Systems & Electronics', icon: Cpu,
		names: ['Arduino', 'ESP32', 'C', 'C++', 'Teensy', '8051 Assembly', 'FPGA',
			'Embedded Systems', 'Circuit Design', 'Soldering', 'Oscilloscopes', 'Wiring'],
	},
	{
		title: 'Optimisation & Dynamics', icon: Wrench,
		names: ['CasADi', 'OSQP', 'IPOPT', 'Inverse Dynamics', 'Game Theory'],
	},
	{
		title: 'Web Development', icon: Code2,
		names: ['TypeScript', 'JavaScript', 'HTML5', 'CSS'],
	},
	{
		title: 'Soft Skills', icon: Brain,
		names: skills.filter(skill => skill.category === 'soft').map(skill => skill.name),
	},
	{
		title: 'Languages', icon: Languages,
		names: skills.filter(skill => skill.category === 'language').map(skill => skill.name),
	},
];

export default function SkillsPage() {
	return (
		<div className="container py-16 md:py-24">
			<header className="mb-10 text-center">
				<h1 className="mb-4 text-4xl font-bold">Skills & Competencies</h1>
				<p className="mx-auto max-w-2xl text-lg text-muted-foreground">
					An overview of my engineering skills, software proficiency, soft skills, and languages.
				</p>
			</header>
			<div className="grid gap-5 lg:grid-cols-2">
				{groups.map(({ title, icon: Icon, names }) => (
					<Card key={title} className="card-gradient p-5 sm:p-6">
						<h2 className="mb-5 flex items-center gap-3 text-xl font-semibold">
							<Icon aria-hidden className="shrink-0 text-primary" />{title}
						</h2>
						<SkillList names={names} />
					</Card>
				))}
			</div>
			<IconCredits />
		</div>
	);
}
