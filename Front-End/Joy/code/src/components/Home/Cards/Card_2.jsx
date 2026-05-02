import React, { use } from 'react';
import Cards_2 from './Cards_2';


const Card_2 = ({data_2}) => {
    const card_2_data=use(data_2)
    return (

       <div className="bg-gradient-to-b from-white via-gray-50 to-gray-200 py-10 px-4 sm:px-6 lg:px-20">

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-full mx-auto">
            {
                card_2_data.map((info_2,index)=><Cards_2 key={index} info_2={info_2}></Cards_2>)
            }
        </div>
        </div>
    );
};

export default Card_2;