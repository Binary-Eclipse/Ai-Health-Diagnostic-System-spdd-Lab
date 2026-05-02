
import { use } from 'react';
import Cards_3 from './Cards_3';

const Card_3 = ({data_3}) => {
    const card_data_3=use(data_3)
    return (
      <div className="bg-linear-to-b from-white to-gray-200 py-10 px-4 sm:px-6 lg:px-20">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-full mx-auto">
    {card_data_3.map((info, index) => (
      <Cards_3 key={index} info={info} />
    ))}
  </div>
</div>
    );
};

export default Card_3;