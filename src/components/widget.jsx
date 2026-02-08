import React from 'react'

const widget = ({ type }) => {
  let data;
  const amount = 100;

  switch (type) {
    case 'user':
      data = {

        title: 'USERS',
        isMoney: false,
        link: 'see all users',
        icon: '👤',
        amount: amount,
      };
      break;
      case 'order':
        data = {
          title: 'ORDERS',
          isMoney: false,
          link: 'see all orders',
          icon: '🛒',
          amount: amount,
        };  
        break;
        case 'earning':
          data = {
            title: 'EARNINGS',
            isMoney: true,
            link: 'see all earnings',
            icon: '💰',
          };
          break;
    default:
      data = {
        title: 'DEFAULT',
        isMoney: false,
        link: 'see all',
        icon: '❓',
      };
    }
  
    return (
    <>


    <div className="widget">

<div className="left">


<span className='title'>{data.title}</span>
<span className='counter'>{data.isMoney && '$'}{data.amount}</span>
<span className='link'>{data.link}</span>



</div>

        <div className="right">
            <div className='percentage'>
                <span>+20%</span>
            </div>
{data.icon}


        </div>
    </div>
    
    
    
    
    </>
  )
}

export default widget