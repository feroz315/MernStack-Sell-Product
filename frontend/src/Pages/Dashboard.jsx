import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Cards from '../Compoentents/Cards';
import { Box, Grid } from '@mui/material';
import Navbar from '../Compoentents/Navbar';
import { useNavigate } from 'react-router-dom';



const Dashboard = () => {
  const [products, setProducts] = useState([]);

  const navigate = useNavigate();


  const getproducts = async () => {

    try {
      const userproduct = await axios.get(`http://localhost:5000/api/products`, products)
      console.log("product", userproduct.data);
      setProducts(userproduct.data)
    } catch (error) {
      console.log(error)
    }


  }



  useEffect(() => {
    getproducts();
  }, [])

  return (
    <>
       <Navbar />
     
      <Box mt={"20px"} width={"100%"}>
        <Grid container spacing={2}>
          {products.map((item, i) =>
            <Grid item xs={2}>
              <Cards key={i}
                id={item.id}
                title={item.title}
                img={item.image}
                price={item.price}
                desc={item.description}
                category={item.category}
              />
            </Grid>
          )}
        </Grid>
      </Box>

      
    </>
  )
}




export default Dashboard;