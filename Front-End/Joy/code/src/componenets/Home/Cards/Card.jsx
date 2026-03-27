
import { use } from 'react';
import Cards from './Cards';

const Card = ({data}) => {
    const card_data=use(data)
    

    return (
<div className="bg-linear-to-b from-white to-gray-200 py-10 px-4 sm:px-6 lg:px-20">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-full mx-auto">
    {card_data.map((info, index) => (
      <Cards key={index} info={info} />
    ))}
  </div>
</div>
    );
};

export default Card;