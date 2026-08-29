import Redis from 'ioredis'; ///redis client library for node js

import express from 'express';  //web framework for building api

import axios from 'axios';   //http client library for making requests to external APIs


const app = express();  //create an instance of express application
const PORT = 3000;    //port number on which the server will listen for incoming requests


//create a redis client instance
const redisClient= new Redis();


//middleware to check if the data is present in redis cache

async function checkCache(req, res, next) {
    const cachedData= await redisClient.get('gameData'); //look for a key called gameData in redis cache
 
    if(cachedData){  //if key found in cache, return the cached data
        console.log('Data retrieved from cache');
        res.json(JSON.parse(cachedData));
    }
    else{  //if key not found in cache, proceed to the next middleware or route handler
        console.log('Data not found in cache');
        next();
    }
}


app.get('/games',checkCache,async (req,res)=>{
        try{
            const response= await axios.get('https://www.freetogame.com/api/games');
            const gameData= response.data;

            await redisClient.set('gameData',JSON.stringify(gameData),'EX',3600);  //ex-expiry

            res.json(gameData);


        }
        catch(error){
            console.error('Error fetching data from API:', error);
            res.status(500).json({ error: 'Failed to fetch data from API' });
        }
    });

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});