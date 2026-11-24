export function getStockData() {
    return {
        name: 'QtechAI',
        sym: 'QTA',
        price: Number((Math.random() * 3).toFixed(2)),
        /* return a random number between 0 and 3 to two decimal places */ 
        time: new Date().toLocaleTimeString("en-GB")
        /* return a timestamp in this format: hh/mm/ss */
    }
}
 
console.log(getStockData()) 