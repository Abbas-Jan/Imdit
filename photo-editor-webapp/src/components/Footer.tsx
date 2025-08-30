const Footer = () => {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="container mx-auto py-6 px-4">
        <div className="text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} PhotoEditorX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
