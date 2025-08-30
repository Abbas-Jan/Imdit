import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-gray-800">
            PhotoEditorX
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/tools/passport-photo-maker" className="text-gray-600 hover:text-blue-500 transition-colors">
              Passport Photo
            </Link>
            <Link href="/tools/image-resizer" className="text-gray-600 hover:text-blue-500 transition-colors">
              Resize Image
            </Link>
            <Link href="/tools/image-cropper" className="text-gray-600 hover:text-blue-500 transition-colors">
              Crop Image
            </Link>
            <Link href="/tools/pdf-converter" className="text-gray-600 hover:text-blue-500 transition-colors">
              To PDF
            </Link>
          </div>
          {/* Mobile menu button can be added here later */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
