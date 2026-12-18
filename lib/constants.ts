export const siteConfig = {
	name: 'Engineering Portfolio',
	description:
		'A professional portfolio website template for engineering students.',
	mainNav: [
		{
			title: 'Home',
			href: '/',
		},
		{
			title: 'About',
			href: '/about',
		},
		{
			title: 'Education',
			href: '/education',
		},
		{
			title: 'Skills',
			href: '/skills',
		},
		{
			title: 'Experience',
			href: '/experience',
		},
		{
			title: 'Projects',
			href: '/projects',
		},
		{
			title: 'Certificates',
			href: '/certificates',
		},
		{
			title: 'Contact',
			href: '/contact',
		},
	],
	links: {
		linkedin: 'https://www.linkedin.com/in/viru-gurudath/',
		email: 'mailto:virugurudath@gmail.com',
		phone: 'tel:+1(604)968-5595',
	},
};

export type Experience = {
	title: string;
	company: string;
	location: string;
	startDate: string;
	endDate: string;
	description: string[];
	technologies: string[];
};

export const experiences: Experience[] = [
	{
		title: 'Mechanical R&D Engineer',
		company: 'Autodesk Inc. | UC Berkeley Capstone Project',
		location: 'Berkeley, CA, United States of America',
		startDate: 'September 2026',
		endDate: 'Current',
		description: [
			'Pioneered research into regenerative braking systems for E-bikes using Computer-Aided Engineering methods to conduct a feasibility analysis.',
			'Manufactured braking system hardware and mechanical systems to test and validate the regenerative braking system design.',
			'Exectued control tradeoffs to balance regenerative brake torque, energy recovery, battery SoC and cell thermal limits',
			
		],
		technologies: [ 'Inventor', 'Fusion360', 'MATLAB', 'Design For Manufacturing & Assembly', 'Computer-Aidedn Engineering', 'PID Control', 'Battery Management Systems' ],
	},

	{
		title: 'General Team Member – Chassis',
		company: 'Formula Electric | UC Berkeley',
		location: 'Berkeley, CA, United States of America',
		startDate: 'September 2026',
		endDate: 'Current',
		description: [
			'Engineered an FSAE-compliant chassis for a Formula Student Electric racecar, focusing on structural integrity, weight optimization, and manufacturability.',
			'Utilized Finite Element Analysis to simulate stress distribution and identify potential failure points, ensuring the chassis meets safety standards.',
			'Optimsed chassis design with Finite Element Analysis results to drive structural modifications, reducing Space Frame weight while maintaining strength and rigidity.',
		],
		technologies: [ 'SolidWorks', 'Design For Manufacturing & Assembly', 'Finite Element Analysis', 'Computer-Aided Engineering' ],
	},

	{
		title: 'Group Leader – Sustainable Energy Affinity Group',
		company: 'Fung Institute For Engineering Leadership | UC Berkeley',
		location: 'Berkeley, CA, United States of America',
		startDate: 'August 2026',
		endDate: 'Current',
		description: [
			'Led recruitment and coordinated community engagement activities, related to Sustainable Energy industry designs and practices, with the Career Development Team.',
			'Hosted ‘Industry Networking’ and ‘Professional Development’ events with Affinity Group members to raise community awareness and share latest trends about careers in sustainable and renewable energy.',
			'Managed a tight event planning budget, and ensured operating budget compliance across all events.'
		],
		technologies: [ 'Excel', 'Event Planning', 'Leadership', 'Budget Management', 'Sustainable Energy Practices'],
	},
	{
		title: 'Application Engineer',
		company: 'Critical Environment Technologies',
		location: 'Delta, BC, Canada',
		startDate: 'January 2026',
		endDate: 'June 2026',
		description: [
			'Assisted Application Engineering Team and troubleshooted Gas Controllers and Detectors with Root Cause Analysis.',
			'Analysed Floorplans with Bluebeam and AutoCAD to efficiently structure ASHRAE and CSA compliant Gas Detection Systems.',
			'Collaborated with Sales, Engineering, and Manufacturing teams to tailor over $6,000,000 worth of solutions for clients in commercial and industrial environments.',
			'Designed "Controls & Wiring" diagrams with Microsoft Visio to adhere Gas Detection System with Buildings\' Sequence of Operations and interlock with Building Automation System.',
		],
		technologies: [ 'AutoCAD', 'Visio', 'Root Cause Analysis', 'Bluebeam Revu', 'Business Central ERP'],
	},
	{
		title: 'Mechatronics Engineer Co-op',
		company: 'Log9 Materials',
		location: 'Bangalore, India',
		startDate: 'May 2024',
		endDate: 'August 2024',
		description: [
			'Assimilated into Log9’s ZappUp team to support battery manufacturing projects via cost analysis, component optimisation, and Computer-Aided Design and optimisation at India’s "Best Energy Start Up" (2022, The Economic Times). ',
			' Worked on proprietary battery manufacturing processes under strict NDA, involving BOM analysis, charge capacity optimisation, CFD, and FEA.',
		],
		technologies: ['SolidWorks', 'Excel', 'Ansys Fluent', 'Ansys Mechanical', 'BOM Optimisation', 'Finite Element Analysis', 'Computational Fluid Dynamics'],
	},
	{
		title: 'HVAC Research Assistant Co-op',
		company: 'Mitacs',
		location: 'Vancouver, Canada',
		startDate: 'May 2023',
		endDate: 'December 2023',
		description: [
			'Interned under Mitacs Accelerate research-based internship program in collaboration with Capilano University & Hynes Group.',
			'Research focused on Datacenter electrical consumption and heat management strategies using Computational Fluid Dynamics cooling simulations, Computer-Aided Design, Building Information Management, and Human-Machine Interface design.',
		],
		technologies: ['MATLAB', 'SolidWorks', 'OpenFOAM', 'Building Information Management', 'Computational Fluid Dynamics', 'Human-Machine Interface Design', 'TwinCAT 3'],
	},
		{
		title: 'Research and Development Engineer Co-op',
		company: 'Log9 Materials',
		location: 'Bangalore, India',
		startDate: 'May 2022',
		endDate: 'August 2022',
		description: [
			'Led research into next generation product generation on India’s 1st 4W electric skateboard platform, conducted under NDA. ',
			'Received recognition of CEO, VP of Design, and Technical Team Leads for quality and timeliness of research reports.',
		],
		technologies: ['Word', 'Excel', 'BOM Management', 'Mechanical Design', 'Electrical Design', 'Product Research' ],
	},
];

export type Project = {
	live?: string;
	id: string;
	title: string;
	course?: string;
	preview_description: string;
	description: string;
	images: { src: string; caption: string; fullSrc?: string; results?: { phase: string; deformation: string; stress: string } }[] | string;
	tags: Record<string, string[]>;
};

export const projects: Project[] = [
	{
		id: 'lateral-ankle-inversion-exoskeleton',
		course: 'MECENG 239 – Robotic Locomotion',
		title: 'Lateral Ankle Inversion Exoskeleton',
		preview_description:
			'Designed an adjustable ankle exoskeleton and simulated a torque controller that adapts to changes in walking speed.',
		description:
			'Co-designed a powered exoskeleton to limit inward ankle rolling while allowing the foot to roll forward during a step. Modelled an adjustable shin cuff, slotted linkage and rocker foot in CAD. In Simulink, used thigh motion to estimate gait phase and command ankle torque. A PI controller with feedforward achieved a peak-normalised RMS torque error of 6.1% in simulated walking, stopping and restarting. The team also evaluated structural deformation across three stance phases in ANSYS.',
		images: [
			{ src: '/images/projects/ankle/cad.webp', caption: '<b>Exoskeleton CAD Assembly</b>\n\nThe cuff slides along the slotted linkage and locks in place with screws. The side view shows how the foot rests above the curved rocker plate.' },
			{ src: '/images/projects/ankle/simulink.webp', caption: '<b>Simulink Torque Controller</b>\n\nThe controller uses thigh angle and angular velocity to estimate gait phase. It selects a reference torque from the inverse dynamics model and uses simulated motor current to estimate the torque delivered.\n\n<a class="underline" href="/images/projects/ankle/simulink.webp" target="_blank" rel="noopener noreferrer">Open full-resolution diagram</a>' },
			{ src: '/images/projects/ankle/tracking.webp', caption: '<b>Torque Tracking at Different Walking Speeds</b>\n\nThe simulated gait sequence includes two stops and a restart. RMS torque error was 11.237 N·m, or 6.1% of peak reference torque.' },
			{ src: '/images/projects/ankle/heel-strike.webp', fullSrc: '/images/projects/ankle/heel-strike-4k.webp', results: { phase: 'Heel strike', deformation: '23.42 mm', stress: '317.9 MPa' }, caption: '<b>ANSYS FEA – Heel Strike</b>\n\nMaximum deformation reached 23.42 mm at heel strike, the largest displacement of the three simulated load cases.' },
			{ src: '/images/projects/ankle/midstance.webp', fullSrc: '/images/projects/ankle/midstance-4k.webp', results: { phase: 'Midstance', deformation: '21.32 mm', stress: '305.0 MPa' }, caption: '<b>ANSYS FEA – Midstance</b>\n\nWith the rocker supporting the load at midstance, the revised assembly showed 21.32 mm of maximum deformation.' },
			{ src: '/images/projects/ankle/toe-off.webp', fullSrc: '/images/projects/ankle/toe-off-4k.webp', results: { phase: 'Toe-off', deformation: '19.50 mm', stress: '449.9 MPa' }, caption: '<b>ANSYS FEA – Toe-Off</b>\n\nMaximum deformation fell to 19.50 mm at toe-off. Peak von Mises stress reached 449.9 MPa, the highest of the three cases and a priority for further design review.' },
		],
		tags: {
			'Design & analysis': ['SolidWorks', 'Ansys Mechanical', 'Finite Element Analysis'],
			'Controls': ['MATLAB', 'Simulink', 'PI Control', 'Inverse Dynamics'],
		},
	},
	{
		id: 'catch-me-if-you-can',
		course: 'MECENG C231A – Experiential Advanced Control Design I',
		title: 'Drone Interceptor Model Predictive Controller',
		preview_description:
			'Developed a quadrotor controller that predicts how an evasive drone will manoeuvre and intercepts it in MuJoCo.',
		description:
			'Developed and tested a model predictive controller (MPC) that adjusts four rotor thrusts to intercept a drone before it reaches its goal. In MuJoCo, the interceptor caught a target following a fixed path in 7.2 seconds and a human-piloted drone in 12.6 seconds using noisy depth measurements. Against a drone running its own MPC, the interceptor predicted how its opponent would react to pursuit. This game-theoretic approach caught a dodging target in 4.6 seconds after conventional trajectory forecasting failed.',
		live: 'https://www.youtube.com/watch?v=wSkkeeRsjic',
		images: [
			{ src: '/images/projects/catch/pursuit.webp', caption: '<b>Quadrotor Interception in MuJoCo – Illustration</b>\n\nThe blue path traces the interceptor as it closes in on the orange target.' },
			{ src: '/images/projects/catch/dodge.webp', caption: '<b>Predicting an Evasive Manoeuvre</b>\n\nThe target dodges the baseline controller on the left. On the right, the interceptor anticipates the dodge and captures the target in 4.6 seconds.' },
			{ src: '/images/projects/catch/fixed.webp', caption: '<b>Fixed-Path Target</b>\n\nThe blue interceptor uses the known flight path of the orange target to plan its approach. The onboard camera shows the target from the interceptor’s perspective.' },
			{ src: '/images/projects/catch/teleop.webp', caption: '<b>Human-Piloted Target</b>\n\nA pilot steers the target with a PS5 controller. A Kalman filter estimates its motion from noisy depth measurements.' },
			{ src: '/images/projects/catch/forecast.webp', caption: '<b>Interception With and Without Forecasting</b>\n\nChasing the current position lets the target escape. Forecasting its motion lets the interceptor cut it off in 3.8 seconds.' },
			{ src: '/images/projects/catch/learning.webp', caption: '<b>Learning the Opponent’s Behaviour</b>\n\nA fixed model underestimates the target’s speed. Selecting the model with the smallest recent prediction errors leads to capture in 4.0 seconds.' },
		],
		tags: {
			'Simulation': ['Python', 'MuJoCo'],
			'Control & estimation': ['Model Predictive Control', 'Kalman Filtering', 'Game Theory'],
		},
	},
	{
		id: 'formula-e-space-frame',
		title: 'FSAE Chassis Design & Analysis',
		preview_description:
			'Designed an FSAE-compliant Formula E Space Frame, and used Finite Element Analysis to drive structural refinement.',
		description:
			'Designed and iterated an FSAE-compliant Formula Electric Space Frame Chassis, translating driver packaging, safety regulations, and structural requirements into a manufacturable CAD design. Refined chassis geometry, triangulation, tube selection, and weldment layout using DFM/GD&T principles to improve load paths while maintaining cockpit and competition-rule compliance. Used finite element analysis to evaluate impact loading and identify areas for structural reinforcement or weight reduction, feeding the results back into subsequent design iterations.',
		images: [
			{ src: '/images/projects/formulaE/finalchassis.png', caption: '<b>SolidWorks Weldment Space Frame</b>' },
			{ src: '/images/projects/formulaE/percy.png', caption: '<b>Percy Compliance Visualised</b>' },
			{ src: '/images/projects/formulaE/tubes.png', caption: '<b>Size A, B, C, D Compliant Tubing Placement</b>' },
			{ src: '/images/projects/formulaE/frontfea-4k.webp', caption: '<b>Front Impact Finite Element Analysis</b>' },
			{ src: '/images/projects/formulaE/rearfea-4k.webp', caption: '<b>Rear Impact Finite Element Analysis</b>' },

			
		],
		tags: {
			'Design & manufacturing': ['SolidWorks', 'Design For Manufacturing & Assembly'],
			'Structural analysis': ['Ansys Mechanical', 'Finite Element Analysis'],
		},
	},
	{
		id: 'battery-enclosure-structural-analysis',
		title: 'Battery Enclosure Structural Analysis',
		preview_description:
			'Mitigated battery enclosure deflections with Finite Element Analysis simulations, validating structural strength and greenlighting mass manufacturing.',
		description:
			'During my 2nd Co-op at Log9 Materials, I conducted Finite Element Analysis (FEA) on a Battery Energy Storage System (BESS) Enclosure ensuring its structural integrity under various load conditions. Using Ansys Mechanical, I simulated stress, strain, and deflection scenarios to identify potential failure points. Based on the analysis results, I added design modifications, in SolidWorks that mitigated excessive deflections, thereby validating the enclosure\'s strength. This mesh-convergent simulation was crucial in greenlighting the mass manufacturing of the battery enclosure, ensuring it met safety and performance standards.',
		images: [
			{ src: '/images/projects/fea/enclosure.png', caption: '<b>SolidWorks Sheet-metal Enclosure</b>' },
			{ src: '/images/projects/fea/deflection.png', caption: '<b>Deflections Visualised</b>' },
			{ src: '/images/projects/fea/stresses.png', caption: '<b>Exaggerated Visual Stress Distribution</b>' },
			{ src: '/images/projects/fea/moredeflection.png', caption: '<b>Additional Angles</b>' },
			
		],
		tags: {
			'Design & engineering': ['SolidWorks', 'Computer-Aided Engineering'],
			'Structural analysis': ['Ansys Mechanical', 'Static Structural Analysis', 'Finite Element Analysis'],
		},
	},
	{
		id: 'datacenter-airflow-thermal-analysis',
		title: 'Datacenter Airflow Thermal Analysis',
		preview_description:
			'Used Computational Fluid Dynamics simulation to plan airflow and cooling efficiency optimisation strategies for a Datacenter.',
		description:
			'During my HVAC Research Assistant Co-op at Hynes Group, I performed Computational Fluid Dynamics (CFD) analysis on a Datacenter environment to optimize airflow and cooling efficiency. Utilizing Ansys Fluent, I created detailed models of the Datacenter layout, including server racks and cooling units. Through simulations, I identified areas of poor airflow and high thermal loads. Based on these insights, I proposed design changes to improve ventilation and reduce hotspots, ultimately enhancing the overall cooling performance of the Datacenter.',
		images: [
			{ src: '/images/projects/cfd/velocity.png', caption: '<b>Airflow Velocity Distribution in Datacenter</b>' },
			{ src: '/images/projects/cfd/pathlines.png', caption: '<b>Airflow Thermal Pathlines in Datacenter</b>\n\n<b>Blue pathlines</b> represent cold air supplied by CRAC units.\n\n<b>Green pathlines</b> indicate mixed air regions where cool and warm streams interact.\n\n<b>Yellow pathlines</b> show moderately heated air moving toward exhaust zones.\n\n<b>Red pathlines</b> represent hot exhaust air exiting from the server racks.' },
			{ src: '/images/projects/cfd/datacenter-4k.webp', caption: '<b>Model of Datacenter</b>\n\nDesigned on SolidWorks.' },
			{ src: '/images/projects/cfd/cabinet.png', caption: '<b>Close-up of Server Cabinet</b>\n\nDesigned on SolidWorks.' },

		],
		tags: {
			'Design & engineering': ['SolidWorks', 'Computer-Aided Engineering'],
			'Thermal analysis': ['Ansys Fluent', 'Computational Fluid Dynamics', 'Heat Transfer'],
		},
	},
	{
		id: 'autonomous-solar-panel-cleaning-robot',
		title: 'Autonomous Solar Panel Cleaning Robot',
		preview_description:
			'A fully student designed and manufactured six-wheel rover built to restore and maintain peak solar panel performance funded by UBC\'s Alma Mater Society Sustainability Fund.',
		description:
			'As a part of UBC Integrated Engineering\'s 4th Year Capstone, the team and I fully designed a 12 kg, six-wheel rover to restore and maintain peak solar panel performance. This project received a generous grant from the Alma Mater Society (AMS) Sustainability Fund. Dust and grime can cut photovoltaic efficiency by up to 30%, so this robot tackles the problem with dual cleaning rollers and a diaphragm-pump spray system, evenly applying cleaning solution through a 110° nozzle. Its innovative Rope & Rail Guidance System, Hall-encoded drive motors, and 3D-printed wheel cores deliver secure traction and precise dead-reckoning navigation—even on slick, angled glass.',
		images: [
			{ src: '/images/projects/robot/solar.png', caption: '<b>Final CAD Model</b>' },
			{ src: '/images/projects/robot/full_assembly.png', caption: '<b>Full Assembly of Robot</b>' },
			{ src: '/images/projects/robot/rope_rail.png', caption: '<b>Rope & Rail Guidance System</b>\n\nA motorised rope-and-rail safety gantry with a 110 mm drum and twin 24 V winch motors tether and retrieve the robot, enabling dependable climbs on pitches up to 50 °.\n\nIt also tracks the robot\'s position and follows it, keeping the rope at the most optimal positions to stop the robot from sliding.' },
			{ src: '/images/projects/robot/circuit.png', caption: '<b>Circuit Wiring Diagram</b>\n\nDifferent voltage environments were needed for each system to ensure safe operation.\n\n24V: Drum and Rail Motors,\n\n12V: Locomotion Motors and Soap Pumps,\n\n5V: Teensy,\n\n3.3V: ESP' },
			{ src: '/images/projects/robot/io-4k.webp', caption: '<b>I/O Diagram</b>\n\nIllustration of the ESP32 connections to the drivetrain, pump and roller circuits.' },
		],
		tags: {
			'Design & fabrication': ['SolidWorks', 'Fusion 360', 'Machine Design', 'CNC Milling', '3D Printing'],
			'Embedded electronics': ['ESP32', 'Teensy', 'C++', 'Embedded Systems', 'Circuit Design', 'Soldering'],
		},
	},
	{
		id: 'datacenter-human-machine-interface',
		title: 'Datacenter Human-Machine Interface',
		description:
			'Developed and deployed a Human-Machine Interface (HMI) in Beckhoff TwinCAT 3 for real-time control and monitoring of HVAC systems in a live Datacenter (DC-1) as part of a Capilano University–Hynes Group research project. Designed Manual Control, Automatic Real-Time Display, and EtherCAT Diagnostics pages to manage fan speeds, compressor states, and air handling parameters. Implemented user control modules with fault handling, enable logic, and custom alarm visual feedback, integrating branding elements for a professional operator interface. Delivered a production-ready system that enhanced technician usability and enabled direct supervisory control over environmental performance.',
		preview_description:
			'Developed and deployed a Human-Machine Interface (HMI) in Beckhoff TwinCAT 3 for real-time control and monitoring of HVAC systems in a live Datacenter (DC-1) as part of a Capilano University–Hynes Group research project.',
		images: [
			{ src: '/images/projects/datacentre/centre.png', caption: '<b>Datacentre</b>' },
			{ src: '/images/projects/datacentre/main.png', caption: '<b>Home Page</b>' },
			{ src: '/images/projects/datacentre/mc.png', caption: '<b>Main Control Page</b>\n\nThis page allows a user to toggle On/Off states of key HVAC machines within the Datacenter.' },
			{ src: '/images/projects/datacentre/artd.png', caption: '<b>Automatic Real Time Control System</b>\n\nIncludes all relevant boolean statuses.\n\nAdditionally Aisle Temperatures and Pressures are displayed.\n\nFan speeds are also visible.' },
		],
		tags: {
			'Automation': ['Beckhoff TwinCAT 3', 'C++'],
			'Web interface': ['HTML5', 'JavaScript'],
		},
	},
	{
		id: 'arduino-robot-muscle',
		title: 'Arduino Robot Muscle',
		description: 'As a part of UBC Integrated Engineering\'s 2nd Year Capstone, the team and I designed and built a 4-DOF master–slave robotic arm capable of replicating operator motions in <300 ms with ±1 cm accuracy on a $323 budget. Developed a laser-cut tabletop “Master ARM” with potentiometer joints to stream scaled PWM signals to a full-scale “Slave ARM” made of wood/PLA and powered by four high-torque servos on a 7.5 V rail. Engineered a counter-weighted design capable of lifting >400 g at full extension, with each joint achieving ~250° sweep. Delivered a functional prototype meeting all performance specs; planned upgrades include a wearable master sleeve, +2 DOF, and encoder feedback for industrial tele-manipulation applications.',
		preview_description:
			'Designed and built a 4-DOF teleoperated robotic arm capable of replicating operator motions in <300 ms with ±1 cm accuracy on a $323 budget.',
		images: [
			{ src: '/images/projects/arm/arm.png', caption: '<b>ARM</b>' },
			{ src: '/images/projects/arm/base-4k.webp', caption: '<b>Base Joint Exploded View</b>' },
			{ src: '/images/projects/arm/mcd-4k.webp', caption: '<b>Main Wiring Diagram</b>\n\nIllustrates Master-Slave configuration.\n\nPotentiometers send signals to Arduino which then send PWM signals to high torque Servo motors.' },
		],
		tags: {
			'Design & fabrication': ['SolidWorks', '3D Printing', 'Laser Cutting', 'Woodworking'],
			'Embedded systems': ['Arduino', 'C++', 'MATLAB', 'Embedded Systems', 'Circuit Design', 'Soldering'],
		},
	},
	{
		id: 'building-energy-modelling',
		title: 'Building Energy Modelling',
		description: 'Simulated air handling units, chilled water systems, CRAH/CRAC equipment, thermal zones, and server heat loads using BIM-aligned layouts. Analysed power consumption, pinpointed high-load equipment, and tested power scheduling strategies, projecting a 12% reduction in facility energy use. Delivered a validated model to support optimisation decisions, with scope for CFD and HMI integration.',
		preview_description:
			'Built a high-fidelity OpenStudio model of Hynes Group\'s Datacenter HVAC system to identify and reduce energy losses.',
		images: [
			{ src: '/images/projects/bem/bem.png', caption: '<b>Results</b>' },
			{ src: '/images/projects/bem/dclm.png', caption: '<b>Datacenter Layout Model</b>\n\nIncludes dimensioned aisles for sever racks.' },
			{ src: '/images/projects/bem/hvac.png', caption: '<b>Datacenter HVAC Flow Loop</b>' },
		],
		tags: {
			'Energy simulation': ['OpenStudio', 'Building Energy Modelling'],
			'Controls': ['HVAC Loop Setpoint Optimisation'],
		},
	},
	{
		id: 'floor-plan-bim',
		title: 'Floor Plan & Building Information Modelling',
		description:
			'This section includes personal Floor Plan Layouts I have drafted in AutoCAD and also results of Building Information Management (BIM) using Autodesk Revit. I believe this highlights my self-starter philosophy and illustrates my ability to adapt and assimilate quickly with different technologies.',
		preview_description:
			'Illustrated my self-starter attitude by teaching myself 2D AutoCAD drafting and BIM from Revit.',
		images: [
			{ src: '/images/projects/dim/dim-4k.webp', caption: '<b>3D Building Model</b>' },
			{ src: '/images/projects/dim/2d.png', caption: '<b>AutoCAD 2D Floor Plan Layout</b>\n\nDesigned and drafted a construction-ready floor plan using AutoCAD, showcasing precise room layouts, structural gridlines, and functional zoning.\n\nOrganized elements with a structured layer system and applied industry-standard hatches and lineweights for clear, professional documentation.\n\nEnsured seamless readability for construction teams through clean annotations and architectural conventions.' },
			{ src: '/images/projects/dim/floor2.png', caption: '<b>2nd Floor View</b>\n\nVisualized a complete two-storey residential structure with integrated balconies, curtain walls, and roofing, emphasizing exterior composition and architectural massing in Revit.' },
		],
		tags: {
			'Drafting': ['AutoCAD', '2D Drafting', 'Floor Plan Design'],
			'Building modelling': ['Revit', 'Building Information Modelling'],
		},
	},
];

export type Education = {
	degree: string;
	field: string;
	institution: string;
	location: string;
	startDate: string;
	endDate: string;
	gpa?: string;
	achievements: string[];
	courses: string[];
};

export const education: Education[] = [
	{
		degree: 'Master of Engineering',
		field: 'Mechanical: Product Design & Control of Robotic and Autonomous Systems',
		institution: 'University of California – Berkeley',
		location: 'United States of America',
		startDate: 'August 2026',
		endDate: 'May 2027',
		gpa: 'N/A',
		achievements: [
			'N/A',
		],
		courses: [
			'<b>MECENG C231A:</b> Experiential Advanced Control Design I <b><i>(N/A)</i></b>',
			'<b>MECENG C232:</b> Advanced Control Systems I <b><i>(N/A)</i></b>',
			'<b>MECENG 235:</b> Design of Microprocessor-Based Mechanical Systems <b><i>(N/A)</i></b>',
			'<b>MECENG 239:</b> Robotic Locomotion <b><i>(N/A)</i></b>',
		],
	},
	{
		degree: 'Bachelor of Applied Science',
		field: 'Integrated Engineering: Mechanical & Electrical Engineering',
		institution: 'University of British Columbia – Vancouver',
		location: 'Canada',
		startDate: 'September 2020',
		endDate: 'April 2025',
		gpa: '3.75/4.33',
		achievements: [
			'Degree with Distinction (2025)',
			'Dean\'s List 2021/22, 2020/21',
			'Oustanding International Student Award (2020)',
		],
		courses: [
			'<b>MECH 260:</b> Introduction to Mechanics of Materials <b><i>(A+)</i></b>',
			'<b>MECH 327:</b> Thermodynamics II <b><i>(A-)</i></b>',
			'<b>MECH 360:</b> Mechanics of Materials <b><i>(A-)</i></b>',
			'<b>MECH 375:</b> Heat Transfer <b><i>(B)</i></b>',
			'<b>MECH 463:</b> Mechanical Vibrations <b><i>(A-)</i></b>',
			'<b>MECH 478:</b> Internal Combustion Engines <b><i>(A)</i></b>',
			'<b>ELEC 204:</b> Linear Circuits <b><i>(A+)</i></b>',
			'<b>ELEC 315:</b> Electronic Materials and Devices <b><i>(A)</i></b>',
			'<b>ELEC 341:</b> Systems and Control <b><i>(B+)</i></b>',
			'<b>ELEC 344:</b> Applied Electronics and Electromechanics<b><i>(A-)</i></b>',
			'<b>ELEC 352:</b> Electric Energy Systems <b><i>(B)</i></b>',
			
		],
	},
	{
		degree: 'International Baccalaureate Diploma Programme',
		field: 'Science and Mathematics',
		institution: 'Canadian International School Bangalore',
		location: 'Karnataka, India',
		startDate: 'August 2018',
		endDate: 'June 2020',
		achievements: [
			'Student Council President',
			'LEO Club President',
			'Honour Roll (every single term since 6th grade)',
		],
		courses: [
			'<b>HL</b>: Mathematics, Physics, Business',
			'<b>SL</b>: English, Spanish ab Initio, Chemistry',
		],
	},
];

export type Certificate = {
	title: string;
	issuer: string;
	date: string;
	id?: string;
	url?: string;
	pdf?: string;
};

export const certificates: Certificate[] = [
	{
		title: 'Engineer-in-Training Designation',
		issuer: 'Engineers and Geoscientists British Columbia',
		date: 'August 2025',
		id: '',
		url: '#',
		pdf: '#',
	},
	{
		title: 'IB Diploma',
		issuer: 'International Baccalaureate Diploma Programme',
		date: 'April 2020',
		id: '',
		url: '#',
		pdf: '#',
	},
];

export type Skill = {
	name: string;
	level: number; // 1-10
	category: 'technical' | 'software' | 'soft' | 'language';
};

export const skills: Skill[] = [
	// Technical Skills
	{ name: 'Embedded Systems', level: 7, category: 'technical' },
	{ name: 'Thermodynamics', level: 8, category: 'technical' },
	{ name: 'Control Systems', level: 8, category: 'technical' },
	{ name: 'Circuit Design', level: 6, category: 'technical' },
	{ name: 'Heat Transfer', level: 7, category: 'technical' },

	// Software Skills
	{ name: 'MATLAB', level: 8, category: 'software' },
	{ name: 'AutoCAD', level: 7, category: 'software' },
	{ name: 'SolidWorks', level: 8, category: 'software' },
	{ name: 'Revit', level: 6, category: 'software' },
	{ name: 'C / C++', level: 6, category: 'software' },
	{ name: 'Ansys Mechanical', level: 7, category: 'software' },
	{ name: 'Ansys Fluent', level: 7, category: 'software' },
	{ name: 'TypeScript / JavaScript', level: 7, category: 'software' },
	{ name: 'CSS', level: 7, category: 'software' },
	

	// Soft Skills
	{ name: 'Problem Solving', level: 9, category: 'soft' },
	{ name: 'Team Leadership', level: 9, category: 'soft' },
	{ name: 'Project Management', level: 7, category: 'soft' },
	{ name: 'Technical Writing', level: 9, category: 'soft' },
	{ name: 'Presentation', level: 7, category: 'soft' },

	// Languages
	{ name: 'English', level: 10, category: 'language' },
	{ name: 'Spanish', level: 6, category: 'language' },
];
