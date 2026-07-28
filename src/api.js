const axios = require('axios');
const { ipInfoMessage } = require('./message')
require("dotenv").config();


// Fetch IP information from the API
const getData = async (ip) => {
    try {
        const response = await axios.get(`https://ipapi.co/${ip}/json`)
        return message = ipInfoMessage(response.data)
        return message;
    } catch (error) {
        console.log(error)
    }
}

module.exports = { getData }