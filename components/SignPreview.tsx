
import React from 'react';
import { PageFormat, DesignModel, FORMAT_DATA } from '../types';

interface SignPreviewProps {
  format: PageFormat;
  model: DesignModel;
  productName: string;
  nameUpperCase: boolean;
  description: string;
  descUpperCase: boolean;
  price: string;
  unit: string;
  scale?: number;
}

const SignPreview: React.FC<SignPreviewProps> = ({ 
  format, model, productName, nameUpperCase, description, descUpperCase, price, unit, scale = 1 
}) => {
  const config = FORMAT_DATA[format];
  const aspectRatio = config.width / config.height;
  const baseHeight = 800; 
  const previewWidth = baseHeight * aspectRatio;

  const isSplash = format === PageFormat.SPLASH;

  // Função centralizada para buscar a imagem de fundo correta
  const getBackgroundImage = () => {
    // 1. Caso SPLASH (Modelos Diamante)
    if (isSplash) {
      return model === DesignModel.OFERTA 
        ? 'https://raw.githubusercontent.com/username/repo/main/splash_oferta_verde.png' 
        : 'https://raw.githubusercontent.com/username/repo/main/splash_aproveite_cinza.png';
    }

    // 2. Caso Grandes Formatos (A4, A3, 45x61, 61x90)
    let prefix = '';
    if (model === DesignModel.OFERTA) prefix = 'super_oferta';
    else if (model === DesignModel.APROVEITE) prefix = 'preco_especial';
    else if (model === DesignModel.HORTIFRUTI) prefix = 'hortifruti';

    const formatStr = format === PageFormat.A4 ? 'A4' : 
                      format === PageFormat.A3 ? 'A3' : 
                      format === PageFormat.P45x61 ? '45x61' : '61x90';

    return `https://raw.githubusercontent.com/username/repo/main/${prefix}_${formatStr}.png`;
  };

  const bgImage = getBackgroundImage();

  // Estilo base do container
  const containerStyle: React.CSSProperties = {
    width: `${previewWidth * scale}px`, 
    height: `${baseHeight * scale}px`,
    fontSize: `${baseHeight / 25}px`,
    backgroundImage: `url('${bgImage}')`,
    backgroundSize: '100% 100%',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundColor: '#ffffff'
  };

  return (
    <div style={containerStyle} className="relative overflow-hidden select-none shadow-inner">
      {/* Layout para Splash (Diamante/Seta) */}
      {isSplash ? (
        <div className="absolute inset-0 flex flex-col items-center">
            {/* Área Branca - Nome/Desc */}
            <div className="absolute top-[42%] left-[12%] right-[12%] h-[20%] flex flex-col justify-center text-center">
                <h3 className={`font-black leading-tight text-slate-800 ${nameUpperCase ? 'uppercase' : ''} text-[1.45em] line-clamp-2`}>
                    {productName || 'NOME DO PRODUTO'}
                </h3>
                <p className={`font-bold text-slate-500 mt-1 ${descUpperCase ? 'uppercase' : ''} text-[0.6em] line-clamp-2`}>
                    {description || 'Informações do item aqui'}
                </p>
            </div>

            {/* Área Amarela - Preço */}
            <div className="absolute top-[68%] left-[15%] right-[15%] h-[18%] flex items-center justify-center">
                <div className="flex items-baseline text-slate-900">
                    <span className="font-black text-[0.7em] mr-1">R$</span>
                    <span className="font-black text-[2.8em] leading-none tracking-tighter italic">
                        {price.replace('R$', '').trim() || '00,00'}
                    </span>
                    {unit && (
                        <span className="ml-1 font-black text-[0.6em] uppercase text-slate-600 italic">/{unit}</span>
                    )}
                </div>
            </div>
        </div>
      ) : (
        /* Layout para Grandes Formatos (A4, A3, 45x61, 61x90) */
        <div className="absolute inset-0 flex flex-col items-center">
            {/* Área Branca Central (Nome e Descrição) */}
            <div className="absolute top-[26%] left-[10%] right-[10%] h-[32%] flex flex-col justify-center text-center">
                <h3 className={`font-black leading-[0.9] text-slate-800 ${nameUpperCase ? 'uppercase' : ''} text-[2.4em] line-clamp-2 drop-shadow-sm`}>
                    {productName || 'NOME DO PRODUTO'}
                </h3>
                <p className={`font-bold text-slate-600 mt-3 ${descUpperCase ? 'uppercase' : ''} text-[0.85em] line-clamp-3 leading-snug`}>
                    {description || 'Breve descrição do produto ou peso da embalagem.'}
                </p>
            </div>

            {/* Área Amarela Inferior (Preço) */}
            <div className="absolute top-[62%] left-[12%] right-[12%] h-[28%] flex items-center justify-center">
                <div className="flex items-center text-slate-900">
                    <div className="flex flex-col items-end mr-3">
                        <span className="font-black text-[1em] leading-none italic mb-1">R$</span>
                        {unit && <span className="font-black text-[0.7em] uppercase text-slate-700 leading-none">{unit}</span>}
                    </div>
                    <span className="font-black text-[5.2em] leading-none tracking-tighter italic drop-shadow-sm">
                        {price.replace('R$', '').trim() || '00,00'}
                    </span>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default SignPreview;
