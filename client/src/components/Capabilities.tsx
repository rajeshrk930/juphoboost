import React from "react";
import { motion } from "framer-motion";

// Real images for each capability
const capabilities = [
	{
		image: "/attached_assets/generated_images/Marketing_analytics_dashboard_hero_image_79ba44a4.png",
		title: "Google Ads",
		description:
			"Work closely with clients to understand their business goals, target audience, and budget. Develop a comprehensive paid search strategy.",
	},
	{
		image: "/attached_assets/generated_images/Team_collaboration_office_photo_241f1003.png",
		title: "Microsoft Ads",
		description:
			"Work closely with clients to understand their business goals, target audience, and budget. Develop a comprehensive paid search strategy.",
	},
	{
		image: "/attached_assets/generated_images/Illustrated_hero_team_collaboration_440e168f.png",
		title: "Social Media Ads",
		description:
			"Work closely with clients to understand their business goals, target audience, and budget. Develop a comprehensive paid search strategy.",
	},
	{
		image: "/attached_assets/generated_images/Female_client_testimonial_portrait_555347e3.png",
		title: "Shopping Campaign",
		description:
			"Work closely with clients to understand their business goals, target audience, and budget. Develop a comprehensive paid search strategy.",
	},
];

export default function Capabilities() {
	return (
		<section id="capabilities" className="py-16 md:py-24 lg:py-32 bg-[#ffeef3]">
			<div className="max-w-7xl mx-auto px-6 md:px-8">
				<div className="mb-8">
					<div className="text-sm text-gray-500 uppercase tracking-wide mb-4">
						Capabilities
					</div>
					<h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-2">
						Drive traffic, generate leads, achieve success with our paid search
						services!
					</h2>
					<motion.div
						initial={{ opacity: 0, y: 10 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5 }}
						className="flex justify-end"
					>
						<a
							href="#services"
							className="bg-black text-white rounded-full px-6 py-2 font-semibold shadow hover:bg-gray-800 transition-colors text-sm"
						>
							View All Services &rarr;
						</a>
					</motion.div>
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
					{capabilities.map((cap, idx) => (
						<motion.div
							key={cap.title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: idx * 0.08 }}
							className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center"
						>
							<div className="mb-4">
								<img
									src={cap.image}
									alt={cap.title}
									className="w-16 h-16 rounded-full object-cover mx-auto shadow"
								/>
							</div>
							<h3 className="text-lg font-bold text-gray-900 mb-2">
								{cap.title}
							</h3>
							<p className="text-sm text-gray-600 mb-6">
								{cap.description}
							</p>
							<a
								href="#"
								className="text-xs font-semibold text-pink-600 hover:underline flex items-center gap-1"
							>
								Read More <span>&#8594;</span>
							</a>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
