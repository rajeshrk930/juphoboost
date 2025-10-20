import { Award, Users, TrendingUp, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
	{
		number: 1,
		title: 'Campaign Strategy',
		description:
			'Work closely with clients to understand their business goals, target audience, and budget. Develop a comprehensive paid search strategy.',
	},
	{
		number: 2,
		title: 'Full Management',
		description:
			'Work closely with clients to understand their business goals, target audience, and budget. Develop a comprehensive paid search strategy.',
	},
	{
		number: 3,
		title: 'Transparency',
		description:
			'Work closely with clients to understand their business goals, target audience, and budget. Develop a comprehensive paid search strategy.',
	},
];

const stats = [
	{
		icon: Award,
		label: 'Award Winning Agency',
		value: '',
	},
	{
		icon: TrendingUp,
		label: 'Average ROI',
		value: '215 %',
	},
	{
		icon: Users,
		label: 'Already Created',
		value: '200,000s',
	},
	{
		icon: DollarSign,
		label: 'Managed Monthly',
		value: '$10 Million',
	},
];

export default function OurProcess() {
	return (
		<section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#fff0f2] to-[#ffeef1]">
			<div className="max-w-7xl mx-auto px-6 md:px-8">
				<div className="text-center mb-10">
					<div className="text-xs uppercase text-gray-500 tracking-wide mb-2">
						Our Process
					</div>
					<h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">
						Your path to paid search excellence
						<br className="hidden sm:block" /> starts here!
					</h2>
				</div>
				<div className="flex flex-col lg:flex-row items-center justify-center gap-10 mb-16">
					{/* Steps */}
					<div className="flex-1 flex flex-col gap-8">
						{steps.map((step, idx) => (
							<div key={idx} className="flex items-start gap-4">
								<div
									className="text-4xl md:text-5xl font-bold text-gray-200 font-mono min-w-[40px] text-right select-none"
									style={{ fontStyle: 'italic' }}
								>
									{step.number}
								</div>
								<div>
									<div className="text-lg md:text-xl font-semibold text-gray-900 mb-1">
										{step.title}
									</div>
									<div className="text-sm text-gray-500 max-w-xs">
										{step.description}
									</div>
								</div>
							</div>
						))}
					</div>
					{/* Illustration */}
					<div className="flex-1 flex justify-center items-center">
						<img
							src="/images/your-illustration.png"
							alt="Process Illustration"
							className="max-w-xs md:max-w-md lg:max-w-lg w-full h-auto"
							style={{ objectFit: 'contain' }}
						/>
					</div>
				</div>
				{/* Stats Card */}
				<div className="flex justify-center">
					<div className="bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm rounded-2xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6 w-full max-w-4xl">
						{stats.map((stat, idx) => (
							<div
								key={idx}
								className="flex flex-col items-center flex-1 min-w-[120px]"
							>
								<div className="mb-2">
									<stat.icon className="w-12 h-12 text-red-400" />
								</div>
								<div className="text-xl font-bold text-gray-900 mb-1">
									{stat.value}
								</div>
								<div className="text-xs text-gray-600 text-center font-medium">
									{stat.label}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
