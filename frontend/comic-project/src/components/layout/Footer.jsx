const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-400 text-center p-4">
      <p>&copy; {new Date().getFullYear()} ComicStore. Todos los derechos reservados.</p>
      <p>Proyecto por Leonardo Camacho</p>
    </footer>
  );
};

export default Footer;