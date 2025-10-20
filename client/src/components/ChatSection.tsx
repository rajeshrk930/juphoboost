import { Button } from '@/components/ui/button';

export default function ChatSection() {
  return (
    <section id="chat" className="bg-white py-16 md:py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="bg-[#f5f5fa] rounded-3xl flex flex-col md:flex-row items-center justify-between p-10 md:p-16 gap-10 shadow-lg">
          {/* Left: Heading */}
          <div className="flex-1 text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 leading-tight">
              Transform Your Brand with<br />High-Impact Paid Search Campaigns!
            </h2>
          </div>
          {/* Right: Description, phone, button */}
          <div className="flex-1 flex flex-col items-center md:items-end text-right gap-4">
            <p className="text-base md:text-lg text-muted-foreground max-w-md">
              The team at Adlo continuously monitors and optimizes our campaigns, keeping us ahead of the competition.<br />
              <span className="block mt-2">Urgent need? call us</span>
            </p>
            <div className="text-xl md:text-2xl font-bold text-foreground mt-2 mb-2">
              +1-485-456-0102
            </div>
            <Button
              size="lg"
              className="rounded-full px-8 py-3 font-semibold bg-black text-white hover:bg-gray-900 shadow-md"
            >
              GET A FREE AUDIT &gt;
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
