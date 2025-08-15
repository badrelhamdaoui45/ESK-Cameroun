import Image from 'next/image';
import { PageHeader } from '@/components/page-header';

const galleryImages = [
  { src: 'https://placehold.co/600x400.png', alt: 'Youth participating in an art class', hint: 'arts education' },
  { src: 'https://placehold.co/600x400.png', alt: 'Children learning about farming techniques', hint: 'agriculture lesson' },
  { src: 'https://placehold.co/600x400.png', alt: 'A cultural dance performance by students', hint: 'cameroon dance' },
  { src: 'https://placehold.co/600x400.png', alt: 'A young girl proudly displaying her painting', hint: 'child artist' },
  { src: 'https://placehold.co/600x400.png', alt: 'Community members working together on a farm', hint: 'community farming' },
  { src:https://placehold.co/600x400.png, alt: 'A traditional music workshop', hint: 'african music' },
  { src: 'https://placehold.co/600x400.png', alt: 'Students learning to plant seeds', hint: 'children planting' },
  { src: 'https://placehold.co/600x400.png', alt: 'An exhibition of student artwork', hint: 'student art' },
  { src: 'https://placehold.co/600x400.png', alt: 'A harvest festival celebration', hint: 'harvest festival' },
  { src: 'https://placehold.co/600x400.png', alt: 'Youth weaving traditional baskets', hint: 'traditional crafts' },
  { src: 'https://placehold.co/600x400.png', alt: 'A volunteer reading to children', hint: 'reading education' },
  { src: 'https://placehold.co/600x400.png', alt: 'Team photo of the association volunteers', hint: 'volunteer group' },
];

export default function GalleryPage() {
  return (
    <div className="fade-in">
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <PageHeader
          title="Our Gallery"
          description="A visual journey through our projects, events, and the vibrant communities we serve."
        />

        <div className="mt-16 columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <div key={index} className="break-inside-avoid rounded-lg overflow-hidden shadow-lg group relative">
              <Image
                src={image.src}
                alt={image.alt}
                data-ai-hint={image.hint}
                width={600}
                height={400}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white text-sm drop-shadow-md">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
