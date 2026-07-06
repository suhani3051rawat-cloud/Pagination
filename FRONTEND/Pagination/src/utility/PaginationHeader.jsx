import React, { useEffect } from 'react';
import '../Style/App.css';
import { useState } from 'react';
import axios from 'axios';

function PaginationHeader() {
  let[pages, setPages] = useState([]);
  let[totalPages, setTotalPages] = useState();
  let[currentPage, setCurrentPage] = useState(1); 
  let[userRecords, setUserRecords] = useState([]);
  let[pageChange , setPageChange] = useState()
  let pageNumber = [];
  useEffect(()=>{
    const fetchUser = async ()=>{
        try {
          const resp = await axios.get('http://localhost:4000/api/get/user/record',{
            params : {
              page : Number(currentPage) 
            }
          })
          setTotalPages(resp.data.totalPages);
          setUserRecords(resp.data.userRecord);
          for(let i=1; i<=resp.data.totalPages; i++){
            pageNumber.push(
            <button>{i}</button>
            )
          }
          setPages(pageNumber);
        } 
        catch(error){
          console.log("error : ", error);
        }
    }
    fetchUser()
  },
  [currentPage])
  return (
   <>  
      <div className='paginationContainer'>
      {
        pages.map((page,index)=>(
          <div key={index} onClick={()=>setCurrentPage(index + 1)} className='info'>
            {page}
          </div>   
        ))
      }
      </div>
      <p>Total Pages : {totalPages}</p> 
      <p>Current Page No. : {currentPage}</p>
      <div className='userDetails'>
      {
        userRecords.map((user, index)=>(
          <div key={index} className='userInfo'>  
              <div>Name : {user.name}</div>
              <div>Email Id : {user.email}</div>
              <div>City : {user.city}</div>
          </div>
        ))
      }  
    </div>
   </>
  )
}   

export default PaginationHeader;       