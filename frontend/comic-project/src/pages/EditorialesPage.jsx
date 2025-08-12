import { Link } from 'react-router-dom';

const EditorialesPage = () => {
  const editoriales = [
    { nombre: 'Panini Comics', id: 1, logo: 'URL_DEL_LOGO_PANINI' },
    { nombre: 'Ivrea Argentina', id: 2, logo: 'URL_DEL_LOGO_IVREA' },
    // Añade más editoriales aquí
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Editoriales</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {editoriales.map(editorial => (
          <Link 
            key={editorial.id} 
            to={`/editoriales/${editorial.id}`}
            className="block p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-center hover:scale-105 transition-transform"
          >
            {/* <img src={editorial.logo} alt={editorial.nombre} className="h-20 mx-auto mb-4" /> */}
            <h2 className="text-2xl font-bold dark:text-white">{editorial.nombre}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default EditorialesPage;