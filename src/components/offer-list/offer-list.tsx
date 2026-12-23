import { memo } from 'react';
import Card from '../cards/cards';
import { Offer } from '../../types/offer';

type OfferListProps = {
  offers: Offer[];
  onOfferHover?: (offerId: string | null) => void;
  isNear?: boolean;
};

function OfferList({ offers, onOfferHover, isNear = false }: OfferListProps): JSX.Element {
  let className = 'cities__places-list places__list tabs__content';

  if (isNear) {
    className = 'near-places__list places__list';
  }

  return (
    <div className={className}>
      {offers.map((offer) => (
        <Card
          key={offer.id}
          offer={offer}
          onMouseEnter={() => onOfferHover?.(offer.id)}
          onMouseLeave={() => onOfferHover?.(null)}
          isNear={isNear}
        />
      ))}
    </div>
  );
}

const MemoizedOfferList = memo(OfferList);

export default MemoizedOfferList;
