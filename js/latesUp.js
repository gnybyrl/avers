let latesUp = document.getElementById('latesUp')

fetch('https://69b7c7a7ffbcd02860962418.mockapi.io/product')
.then(res=>res.json())
.then(data=>{
   data.slice(0, 3).map(item=>{
     latesUp.innerHTML+=`
          <div class="bg-[#EFFBFE] rounded-lg relative overflow-hidden shadow-md hover:shadow-xl transition">
        
        <img
          class="w-full h-[180px] object-cover transition-transform duration-300 hover:scale-110"
          src="${item.productImage}"
          alt="sekil"
        />

        <!-- DATE -->
        <div class="absolute top-3 left-3 bg-[#2555B1] text-white font-semibold text-xs px-2 py-1 rounded">
          22 APR
        </div>

        <div class="p-4">

          <!-- META -->
          <div class="flex items-center justify-between text-[11px] text-[#4C55B1]">
            <a href="#" class="flex items-center gap-1">
              <i class="fa-regular fa-folder-open"></i>
              <span class="text-[#313C55]">${item.productCategory}</span>
            </a>

            <a href="#" class="flex items-center gap-1">
              <i class="fa-solid fa-user"></i>
              <span class="text-[#313C55]">${item.productName}</span>
            </a>
          </div>

          <!-- TITLE -->
          <h4 class="text-lg mt-3 text-[#313C55] font-semibold hover:text-[#4C55B1] transition">
            <a href="#">
              ${item.productDesc}
            </a>
          </h4>

          <!-- READ MORE -->
          <p class="text-[#4C55B1] text-sm mt-4 font-medium hover:underline">
            <a href="#">Read More</a>
          </p>

        </div>
      </div>
    `
   })
})

const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const sidebar = document.getElementById('mobile-sidebar');
    const overlay = document.getElementById('mobile-menu-overlay');

    function toggleMenu(isOpen) {
        if (isOpen) {
            sidebar.classList.remove('translate-x-full');
            overlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        } else {
            sidebar.classList.add('translate-x-full');
            overlay.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    }

    openBtn.addEventListener('click', () => toggleMenu(true));
    closeBtn.addEventListener('click', () => toggleMenu(false));
    overlay.addEventListener('click', () => toggleMenu(false));