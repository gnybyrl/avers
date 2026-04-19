let business = document.getElementById('business')

fetch('https://69b7c7a7ffbcd02860962418.mockapi.io/product')
.then(res=>res.json())
.then(data=>{
    data.splice(1,3).map(item=>{
        business.innerHTML+=`
              <div class="flex flex-col items-center text-center p-4">
                        <div class=" mb-6">
                           <div class="bg-cyan-100/50 p-4 rounded-3xl"> <i class="fa-solid ${item.productIcon}"></i></div>
                        </div>
                        <div>
                            <h3 class="text-lg font-bold text-[#1a2b4e] mb-2">${item.productName}</h3>
                            <p class="text-gray-500 text-xs leading-relaxed max-w-[200px]">
                                ${item.productDesc}.
                            </p>
                        </div>
                    </div>
        `
    })
})