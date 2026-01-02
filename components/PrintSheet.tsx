
import React from 'react';
import { PageFormat, DesignModel, OfferItem, FORMAT_DATA } from '../types';
import SignPreview from './SignPreview';

interface PrintSheetProps {
  format: PageFormat;
  model: DesignModel;
  offers: OfferItem[];
}

const PrintSheet: React.FC<PrintSheetProps> = ({ format, model, offers }) => {
  const config = FORMAT_DATA[format];

  // Logic to repeat offers based on their 'quantity' property
  const allPlates = offers.flatMap(offer => 
    Array.from({ length: offer.quantity }).map((_, i) => ({ ...offer, instanceKey: `${offer.id}-${i}` }))
  );

  return (
    <div className="bg-white">
      <style>{`
        @page {
          size: ${config.width}mm ${config.height}mm;
          margin: 0;
        }
        .print-page {
          width: ${config.width}mm;
          height: ${config.height}mm;
          page-break-after: always;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
        }
        .print-page:last-child {
          page-break-after: avoid;
        }
        /* Override Tailwind's relative/overflow etc for print precision */
        .sign-container {
            width: 100%;
            height: 100%;
        }
      `}</style>
      
      {allPlates.map((offer) => (
        <div key={offer.instanceKey} className="print-page">
          <div className="sign-container">
              <SignPreview 
                format={format}
                model={model}
                productName={offer.productName}
                nameUpperCase={offer.nameUpperCase}
                description={offer.description}
                descUpperCase={offer.descUpperCase}
                price={offer.price}
                unit={offer.unit}
                scale={1} // Actual scale should be native on print
              />
          </div>
        </div>
      ))}
    </div>
  );
};

export default PrintSheet;
