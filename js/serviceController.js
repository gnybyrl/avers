let modalContent = document.getElementById('modalContent')
function sendService() {
  let serviceName = document.getElementById("serviceName");
  let serviceCategory = document.getElementById("serviceCategory");
  let serviceDesc = document.getElementById("serviceDesc");
  let imageService = document.getElementById("imageService");
  let serviceStatus = document.getElementById('serviceStatus')

  const nameValue = serviceName.value;
  const categoryValue = serviceCategory.value;
  const descValue = serviceDesc.value;
  const imageValue = imageService.value;
  const statusValue = serviceStatus.value

  if (
    nameValue.trim() === "" ||
    categoryValue.trim() === "" ||
    descValue.trim() === "" ||
    imageValue.trim() === "" ||
    statusValue.trim() === ""
  ) {
    alert("Bütün xanaları doldurun!");
    return;
  }

  const data = {
    "serviceName": nameValue,
    "serviceCategory":categoryValue,
    "serviceDesc":descValue,
    "imageService" : imageValue,
    "serviceStatus" : statusValue
  }

 fetch("https://69b7c7a7ffbcd02860962418.mockapi.io/category", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
  .then(res=>res.json())
  .then(data=>{
    console.log(data.status)
     if(data.id){
            alert('Əməliyyat uğurludur!')
            serviceName.value = ''
            serviceCategory.value = ''
            serviceDesc.value = ''
            imageService.value = ''
            serviceStatus.value = ''
            getData()
            modalContent.style.display = 'none'
        }else{
            alert('Xəta baş verdi!')
            console.log(data.errors)
            getData()
        }
  })



}

function getData(){
      let cartList = document.getElementById('cartList')
      fetch("https://69b7c7a7ffbcd02860962418.mockapi.io/category")
      .then(res=>res.json())
      .then(data=>{
        cartList.innerHTML = "";
         data.map(item =>
        cartList.innerHTML+=    `
         <tr class="hover:bg-gray-50">
              <td class="p-4">${item.id}</td>
              <td class="p-4">${item.serviceName}</td>
              <td class="p-4 flex items-center"><img class="border my-1 mx-2 rounded w-[65px] overflow-hidden" src="${item.imageService}" alt="sekil" /></td>
              <td class="p-4">${item.serviceCategory}</td>
              <td class="p-4"><button class="cursor-pointer rounded-md py-1 px-2 bg-green-700 text-white w-[40px]">${item.serviceStatus === undefined ? 0 :item.serviceStatus}</button></td>
              <td class="p-4">
                <button onclick="editPorduct(${item.id})" class="cursor-pointer px-2"><i class="fa-solid fa-pencil"></i></button>
                <button onclick="deleteData(${item.id})" class="cursor-pointer"><i style="color: red;" class="fa-solid fa-trash-can"></i></button>
              </td>
            </tr>        
        `
      )
      })
}

function deleteData(id){
    fetch(`https://69b7c7a7ffbcd02860962418.mockapi.io/category/${id}`,{
        method: 'DELETE'
    }).then(res=>res.json())
    .then(data=>{
        console.log('silindi' , data)
        getData()
    })
}

/* burda biz avtomatik datalari modala cagiririq */
function editPorduct(id){

      let serviceName = document.getElementById("serviceName");
      let serviceCategory = document.getElementById("serviceCategory");
      let serviceDesc = document.getElementById("serviceDesc");
      let imageService = document.getElementById("imageService");
      let serviceStatus = document.getElementById('serviceStatus')
      let productID = document.getElementById('productID')

    fetch(`https://69b7c7a7ffbcd02860962418.mockapi.io/category/${id}`)
    .then(res=>res.json())
    .then(data=>{
        productID.value = data.id
        serviceName.value = data.serviceName
        serviceCategory.value = data.serviceCategory
        serviceDesc.value = data.serviceDesc
        imageService.value = data.imageService
        serviceStatus.value = data.serviceStatus
         modalContent.style.display = "block";

    })
}
/* burda datalari modaldakilari deyisib gonderirik backa */
function updateData(){
      let productID = document.getElementById('productID')
      let serviceName = document.getElementById("serviceName");
      let serviceCategory = document.getElementById("serviceCategory");
      let serviceDesc = document.getElementById("serviceDesc");
      let imageService = document.getElementById("imageService");
      let serviceStatus = document.getElementById('serviceStatus')
      
    const id = productID.value
    if(!id)return alert('her hansi mehsul sec')
        const updatedata = {
            serviceName: serviceName.value,
            serviceCategory: serviceCategory.value,
            serviceDesc: serviceDesc.value,
            imageService: imageService.value,
            serviceStatus: serviceStatus.value
        }    

        fetch(`https://69b7c7a7ffbcd02860962418.mockapi.io/category/${id}`,{
            method: 'PUT',
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedata),
        })
        .then(res=>res.json())
       .then((res)=>{
        console.log(res)

        alert('ugurla yenilendi')
        getData()
        resetForm()
        modalContent.style.display = "none";
       
       })

}
/* Modalda eger melumatlari yeni yaradib gonderirirkse sendservice amma ki yenilemek isteyirikse updatedata  */
function saveData() {
   let productID = document.getElementById("productID");

   if (productID.value) {
      updateData();   // id varsa update et
   } else {
      sendService();  // id yoxdursa yeni əlavə et
   }
}

function resetForm(){
  let serviceName = document.getElementById("serviceName");
  let serviceCategory = document.getElementById("serviceCategory");
  let serviceDesc = document.getElementById("serviceDesc");
  let imageService = document.getElementById("imageService");
  let serviceStatus = document.getElementById('serviceStatus')

  serviceName.value = ''
  serviceCategory.value = ''
  serviceDesc.value = ''
  imageService.value = ''
  serviceStatus.value = ''
}
function closeModal() {
   resetForm();
   modalContent.style.display = "none";
}

getData();

