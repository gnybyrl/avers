let ourService = document.getElementById('ourService')

fetch('https://69b7c7a7ffbcd02860962418.mockapi.io/product')
.then(res=>res.json())
.then(data=>{
    data.slice(0,6).map(item=>{
        ourService.innerHTML+=`
            <div
                        class="group relative h-80 rounded-2xl overflow-hidden shadow-lg transition-transform hover:-translate-y-2">
                        <img src="${item.productImage}"
                            class="absolute inset-0 w-full h-full object-cover" alt="${item.productName}">
                        <div class="absolute inset-0 bg-gradient-to-t from-[#1a2b4e]/90 to-cyan-500/40 opacity-90">
                        </div>
                        <div
                            class="relative h-full flex flex-col items-center justify-center p-6 text-center text-white">
                            <div
                                class="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-xl">
                                <span class="text-blue-600 text-2xl"><i class="fa-solid ${item.productIcon}"></i></span>
                            </div>
                            <h3 class="text-xl font-bold">${item.productName}</h3>
                        </div>
                    </div>
        `
    })
})