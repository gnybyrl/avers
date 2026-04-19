let searchOne = document.getElementById('searchOne')
let data = []

fetch('https://69b7c7a7ffbcd02860962418.mockapi.io/product')
.then(res=>res.json())
.then(res =>{
     data = res

     getData(data)
    }
 )

searchOne.addEventListener('input',(e)=>{
   searchPorduct(e.target.value)
})

function searchPorduct(searchOne){
    const keyword = searchOne.toLowerCase()
    filterProduct = data.filter(item=>item.productName.toLowerCase().includes(keyword))
    console.log(filterProduct)
    getData(filterProduct)
}