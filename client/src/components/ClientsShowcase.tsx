import React from 'react';

const clientLogos = [
	{ src: '/logos/magix.svg', alt: 'MAGIX' },
	{ src: '/logos/velonews.svg', alt: 'VeloNews' },
	{ src: '/logos/ableton.svg', alt: 'Ableton' },
	{ src: '/logos/ryzen.svg', alt: 'RYZEN' },
	{ src: '/logos/magix.svg', alt: 'MAGIX' },
	{ src: '/logos/roblox.svg', alt: 'ROBLOX' },
];

export default function ClientsShowcase() {
	return (
		<section id="clients" className="bg-white py-10 md:py-16">
			<div className="max-w-7xl mx-auto px-6 md:px-8">
				<div className="text-center mb-6">
					<h2 className="text-lg md:text-xl font-medium text-foreground mb-2">
						Increase your brand’s revenue with Adin
					</h2>
				</div>
				<div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
					{clientLogos.map((logo, idx) => (
						<img
							key={idx}
							src={logo.src}
							alt={logo.alt}
							className="h-10 md:h-12 w-auto object-contain"
							style={{ maxWidth: 140 }}
						/>
					))}
				</div>
			</div>
		</section>
	);
}
