import axios from "axios";

const axiosconfig = async (method, url, reqBody, reqHeader) => {
    let configObj = {
        method: method,
        url: url,
        data: reqBody,
        headers: reqHeader || {}
    }
    return await axios(configObj).then((res) => {
        return res;
    }).catch((err) => {
        throw err;
    })
}

export default axiosconfig;
