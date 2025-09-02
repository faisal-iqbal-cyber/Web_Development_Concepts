import React, { useState } from 'react';
import backImg from './pictures/LOG.jpg';
import {Link , useLocation} from 'react-router-dom'

function TransactionDetails () {
  const location = useLocation();
  const {role , buyerId , price , propertyId} = location.state || {}
  console.log('Role' , role , 'BuyerId' , buyerId , 'Price' , price , 'propertyId' , propertyId) 
  const transactionId = Math.floor(Math.random() * (999999 - 10000 + 1)) + 10000;
  const [method, setMethod] = useState('mobile');
  const date = new Date().toISOString().split('T')[0];

  return (
    <div className="d-flex justify-content-center align-items-center" 
      style={{ 
        backgroundImage: `url(${backImg})`,
        backgroundSize: 'cover', 
        backgroundRepeat: 'no-repeat',
        position: 'relative'
      }}>
      <div 
        style={{  
          backgroundColor: 'rgba(0, 0, 0, 0.55)', 
          height:'100%', 
          width:'100%', 
          justifyContent:'center', 
          alignItems:'center', 
          display:'flex' 
        }}>
      <div className="card p-4 shadow-sm  mx-auto text-start" 
        style={{ 
          width: '35%', 
          padding:'20px',
          marginTop:'150px', 
          marginBottom:'50px',
          backgroundColor: 'rgba(255, 255, 255, 0.1)', 
          backdropFilter: 'blur(5px)',
        }}>       
        <h1 className="text-center mb-4 fw-semibold" style={{color:'#ffaf03'}}>Transaction Details</h1>
      
        <div className="mb-3">
          <label  className="form-label fw-bold mt-3" style={{color:'white'}} >Transaction Date:</label>
          <span className="form-control"  style={{ color: 'black', fontWeight: 'bold' }}>{date}</span>
        </div>
        <div className="mb-3">
          <label  className="form-label fw-bold mt-3" style={{color:'white'}} >Price of Property:</label>
          <span className="form-control"  style={{ color: 'black', fontWeight: 'bold' }}>{price}</span>
        </div>
        
        <div className="mb-3">
          <label  className="form-label fw-bold mt-3"style={{color:'white'}} >Payment Method:</label>
          <form>
            <select name="payment_method" className="form-select mb-3" id="s1" onChange={(e)=>{setMethod(e.target.value)}}   style={{ color: 'black', fontWeight: 'bold' }}>
              <option value="mobile" style={{color:'black',fontSize:'22px'}}>Mobile Account</option>
              <option value="bank" style={{color:'black',fontSize:'22px'}}>Bank Account</option>
            </select>
            {method == 'bank'?
            <Link className='fw-bolder mt-4' style={{background: '#ffc107',
                color: 'black',
                textAlign: 'center',
                alignContent: 'center',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                fontSize: '16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                textDecoration: 'none',
                justifyContent: 'center',
                
              }}
                 to='/PayByBank' state = {{role , buyerId , price , propertyId}}>
                Proceed
                </Link>: <Link  className='fw-bolder mt-4'  style={{background: '#ffc107',
                color: 'black',
                textAlign: 'center',
                alignContent: 'center',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                fontSize: '16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                textDecoration: 'none',
                justifyContent: 'center',
                
              }}
                 to='/PayByMobile'
                 state = {{buyerId , price , role , propertyId}} >
                Proceed
                </Link>}
          </form>
        </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetails;


