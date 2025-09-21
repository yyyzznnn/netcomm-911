import Image from "next/image"

const clients = [
  { name: "Indian Navy", logo: "/indian-navy-logo.jpg" },
  { name: "Indian Air Force", logo: "/indian-air-force-logo.jpg" },
  { name: "VIVEL", logo: "/vivel-logo.jpg" },
]

export function SisterList() {
  return (
    <section className="py-7 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-3">
          <h2 className="text-3xl font-bold text-gray-900">Our Sister Companies</h2>
        </div>
        <div className="overflow-hidden rounded-lg">
          <div className="relative">
            <div className="flex justify-center items-center gap-5 flex-wrap">
              {/* Centered client icons */}
              {clients.map((client, index) => (
                <div
                  key={`first-${index}`}
                  className="flex-shrink-0 rounded-lg p-4 transition-colors duration-300 flex items-center justify-center mb-3"
                >
                  <Image
                    src={client.logo || "/placeholder.svg"}
                    alt={`${client.name} logo`}
                    width={50}
                    height={80}
                    className="object-contain rounded-[10px] transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}