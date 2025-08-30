import Link from 'next/link';

const tools = [
  {
    name: 'Passport Photo Maker',
    description: 'Create passport size photos for any country.',
    link: '/tools/passport-photo-maker',
  },
  {
    name: 'Image Resizer',
    description: 'Resize your images to any dimension.',
    link: '/tools/image-resizer',
  },
  {
    name: 'Image Cropper',
    description: 'Crop your images with ease.',
    link: '/tools/image-cropper',
  },
  {
    name: 'PDF Converter',
    description: 'Convert your images to PDF.',
    link: '/tools/pdf-converter',
  },
  {
    name: 'PDF Merger',
    description: 'Merge multiple PDF files into one.',
    link: '/tools/pdf-merger',
  },
  {
    name: 'PDF Size Reducer',
    description: 'Reduce the file size of your PDFs.',
    link: '/tools/pdf-size-reducer',
  },
];

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">PhotoEditorX</h1>
        <p className="text-lg text-gray-600">Your one-stop solution for image and PDF editing.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tools.map((tool) => (
          <Link href={tool.link} key={tool.name}>
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer h-full">
              <h2 className="text-2xl font-semibold mb-2">{tool.name}</h2>
              <p className="text-gray-600">{tool.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
