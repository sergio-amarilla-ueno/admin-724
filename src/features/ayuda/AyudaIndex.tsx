// 1. Importas la imagen (Vite se encarga de la ruta)
import miImagen from '../../assets/help.jpeg';

const CardConImagen = () => {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-200 transition-hover hover:shadow-xl">
      {/* Contenedor de la imagen */}
      <div className="relative h-48 w-full bg-slate-100">
        <img 
          src={miImagen} 
          alt="Descripción de la imagen"
          className="w-full h-full object-cover" 
        />
      </div>
    </div>
  );
};

export default CardConImagen;