import './moreReasons.css';
import axios from 'axios';

function MoreReasons() {

//     var userName="Raj";
//     var userAge= 20;
//     var isFeePaid = true;
//     var countryDetails ={
//         name :'India',
//         code :'IND'
//     }


    var productDetailsInfo;

    
 axios.get("https://fakestoreapi.com/products/1").then((response) => {
     console.log("response")
     console.log(response)
     productDetailsInfo= response.data;
 })


    var moreReasons = [
        {
            title:'Enjoy on your TV',
            text:'Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.'
        },
        {
            title:'Download your series to watch offline',
            text:'Save your favourites easily and always have something to watch.'
        },
        {
            title:'Watch everywhere',
            text:'Stream unlimited films and series on your phone, tablet, laptop and TV.'
        },
        {
            title:'Create profiles for children',
            text:'Send children on adventures with their favourite characters in a space made just for them — free with your membership.'
        }
    ]
    return (
      <>

{/* <div>user name- {userName} </div>
   <div> age- {userAge} </div>
   <div> Feepaid- {isFeePaid.toString()}
</div>
<div>Country:{JSON.stringify(countryDetails)}</div>
<div>
    productDetailsInfo- {JSON.stringify(productDetailsInfo)}
</div> */}

       <div className='moreReasons'>
        {
            moreReasons.map((reason) => (
              <div className='card' style={{width:'15rem', height:'380px'}}>
                <div className='card-body'>
                    <h5 className='card-ttitle'>{reason.title}</h5>
                    <p className='card-text'>{reason.text}</p>

                </div>

              </div>
                
            ))
        }
       </div> 
       </>

    );
}
export default MoreReasons