import { checkBreakpoints } from './Breakpoint.js';
import { getUserInfo, removeIntoLocalStorage } from './utiles.js';
import { GetTX } from './indexedDB.js'
import { paginateItems, clickOnItemPagination, getAndShowPlants, ShoppingCartAdd, ShoppingCartRemove } from './pagination.js';


window.clickOnItemPagination = clickOnItemPagination
window.ShoppingCartAdd = ShoppingCartAdd
window.ShoppingCartRemove = ShoppingCartRemove

//get Element Dom
const paginationList = document.querySelector('#pagination-list')
const shoppingCarts_Show = document.querySelector('#shoppingCarts-show')
const ShoppingCarts_Number = document.querySelector('#shoppingCarts-number')
const ShoppingsCartElem = document.querySelector('#ShoppingsCart')
const totalPriceElem = document.querySelector('#total_price')
const toggleThemeBtnS = document.querySelectorAll(".toggle-theme");
const userName = document.querySelector('#user_name');
const headerShoppingsCartElem = document.querySelector('#header-ShoppingsCart');
const headerTotalPriceElem = document.querySelector('#header-total_price')
const headerMobileLogin = document.querySelector('#header_mobile-login')
const headerMobileUserName = document.querySelector('#header_mobile-userName')
const discontCodeText = document.querySelector('#discont_code-text')
const discontCodeInput = document.querySelector('#discont_code-input')
const discountBtn = document.querySelector('#discount_btn')
const discountMessage = document.querySelector('#discount_message')
const mobile_discont_codeInput = document.querySelector('#mobile_discont_code-input')
const mobile_discount_btn = document.querySelector('#mobile_discount_btn')
const mobile_discount_message = document.querySelector('#mobile_discount_message')
const shopping_empity = document.querySelector('#shopping_empity')
const shopping_full = document.querySelector('#shopping_full')
const overlay = document.querySelector(".overlay");
const navOpenBtn = document.querySelector(".nav-icon");
const nav = document.querySelector(".nav");
const navCloseBtn = document.querySelector(".nav-close-btn");
const cartOpenBtn = document.querySelector(".cart-icon");
const cart = document.querySelector(".cart");
const cartCloseBtn = document.querySelector(".cart-close-btn");
const bodyElem = document.querySelector("#body");
const naveMenuItemsHeader = document.querySelectorAll(".nave_menuItem_header");
const menuItemDesctop = document.querySelectorAll(".menu_item_desctop");

let tatalPrice = 0
let discontcode, discountAmount


//get data Plants from server
const PlantsDtat = [
  { id: 1, name: 'درخت پول', shortName: 'derakht_pol', image: 'public/images/Plants/pol.jpg', discount: 0, price: 2000000, number: 2, description: 'این درخت چشم نواز، با تنه بافته شده، میتواند تا هشت فوت در داخل خانه رشد کند. این یک ایده محبوب برای هدیه اداری اسـت، زیرا اعتقاد بر این اسـت که نمادی از شانس و رفاه اسـت. هدف این اسـت که درخت پول خودرا شش ساعت در روز در دسترس نور روشن و غیر مستقیم خورشید قرار دهید و فقط زمانی بـه ان آبیاری کنید که خاک خشک شده باشد.' },
  { id: 2, name: 'فیلودندرون', shortName: 'filo', image: 'public/images/Plants/filo.jpg', discount: 5, price: 1500000, number: 5, description: 'چه چیزی را در مورد فیلودندرون دوست ندارید؟ نام آن ها از کلمه یونانی philo- که بـه معنای “عشق” اسـت و دندرون – کلمه “درخت” گرفته شده اسـت. اکثر انواع فیلودندرون می‌توانند گوشه هاي‌ تیره و آبیاری بسیار کم را تحمل کنند. انها دوست دارند در قسمت خشک باشند، بنابر این بیش از یکبار در هفته قوطی آبیاری را پر نکنید.' },
  { id: 3, name: 'همیشه سبز چینی', shortName: 'hamishe_sabze_chini', image: 'public/images/Plants/chini.jpg', discount: 10, price: 10000000, number: 5, description: 'اگر بـه دنبال یک گیاه آپارتمانی بدون دردسر هستید، گیاه همیشه سبز چینی که بـه نام آگلائونما نیز شناخته می‌شود، انتخاب عالی اسـت، بـه شرطی که از شرایط رشد مناسب پیروی کنید. فقط هر 5 تا 10 روز یکبار بـه آبیاری نیاز دارد «مراقب خاک خیس باشد» و نور غیر مستقیم خورشید کم تا روشن برای سالم ماندن ان نیاز دارد. شـما می توانید انواعی با برگ هاي‌ سبز تزئین شده با راه راه هاي‌ پررنگ از نقره اي تا قرمز پیدا کنید.' },
  { id: 4, name: 'گیاه عنکبوت', shortName: 'ankabot', image: 'public/images/Plants/ankabot.jpg', discount: 0, price: 5000000, number: 7, description: 'چه چیزی بهتر از یک گیاه عنکبوت؟ چندین گیاه عنکبوتی شاخه هاي‌ با رشد سریع “بچه هاي‌” کوچکی تولید میکنند که می توانید انها را مجدداً برای سبزی بیشتر در جاهای دیگر گلدان کنید. فقط بـه نقاط روشن بچسبید و آبیاری هفتگی را فراموش نکنید.' },
  { id: 5, name: 'رشته مروارید', shortName: 'morvaid', image: 'public/images/Plants/mar.jpg', discount: 0, price: 2980000, number: 8, description: 'زیبایی این گیاه غیرمعمول را بـه خانه خود بیاورید و ناامید نخواهید شد. با یک برنامه آبیاری دو تا سه هفته اي ان را راضی نگه دارید – خاکی که کمی مرطوب نگه داشته شود بهترین کار اسـت. هرروز چندین ساعت نور خورشید روشن و غیر مستقیم را هدف قرار دهید.' },

  { id: 6, name: 'استاغورن فرن', shortName: 'fren', image: 'public/images/Plants/fren.jpg', discount: 5, price: 800000, number: 9, description: 'شاخه هاي‌ شاخ مانند سرخس استاگرن میتواند جلوه اي منحصر بـه فرد بـه خانه شـما ببخشد. با رطوبت متوسط و نور کم تا متوسط «نه مستقیم»؛ سرخس نر شـما که بومی استرالیا و آسیا اسـت، میتواند رشد کند.' },
  { id: 7, name: 'ارکیده', shortName: 'orkide', image: 'public/images/Plants/orkide.jpg', discount: 10, price: 9820000, number: 0, description: 'قتی صحبت از گیاهان گلدار کم نگه‌داری می‌شود، بـه سختی می توانید گزینه اي بهتر از ارکیده پیدا کنید. انها را بیش از حد آب ندهید «هفته اي یکبار اینکار را انجام می‌دهد» و بـه این انتخاب محبوب نور روشن و غیر مستقیم بدهید. ما انها را مخصوصاً برای دفاتر دوست داریم!' },
  { id: 8, name: 'لیلی صبح', shortName: 'sobh', image: 'public/images/Plants/sobh.jpg', discount: 8, price: 58000, number: 5, description: 'نیلوفرهای صلح یا Spathiphyllum برای کسانی که تمایل بـه آبیاری بیش از حد گیاهان دارند ایده آل هستند. بـه ان نور کافی بدهید و خواهید دید که گل هاي‌ بیل مانند آن ها در طول زمان شکوفا میشوند. توجه داشته باشید: این گیاه برای گربه ها و سگ ها سمی اسـت.' },
  { id: 9, name: 'Monstera Deliciosa', shortName: 'monstera', image: 'public/images/Plants/monstera.jpg', discount: 10, price: 100000, number: 4, description: 'Monstera Deliciosa که بـه عنوان گیاه پنیر سوئیسی نیز شناخته می‌شود، بومی کشور مکزیک و آمریکای مرکزی اسـت. این گیاه گرمسیری دارای برگ هایي با سوراخ اسـت که بـه حال و هوای عجیب‌وغریب ان ها کمک میکند. بـه آبیاری متوسط و نور غیر مستقیم نیاز دارد «روشن تا متوسط بهترین اسـت». توجه داشته باشید: این گیاه برای گربه ها و سگ ها سمی اسـت.' },
  { id: 10, name: 'گیاه مار', shortName: 'mar', image: 'public/images/Plants/mar.jpg', discount: 10, price: 89000, number: 8, description: 'یکی از سانسوویریاها، گیاه مار اسـت که کشتن ان سخت اسـت. انها می‌توانند یک ماه بدون آب بمانند. برگ ها طبق معمولً سفت، تیز و سیخ دار هستند. توجه داشته باشید: این گیاه برای گربه ها و سگ ها سمی اسـت.' },

  { id: 11, name: 'گیاه یشم', shortName: 'yashm', image: 'public/images/Plants/yashm.jpg', discount: 10, price: 50000, number: 2, description: 'یشم آب را در برگ هاي‌ گرد خود نگه می دارد، بنابر این گاهی اوقات می‌تواند بیش از یک ماه بدون هیچ توجهی زنده بماند. اگر آب دریافت کنند، شروع بـه آبرسانی و رشد میکنند. ان را دریک پنجره آفتابی «ترجیحاً رو بـه جنوب یا غرب» قرار دهید و زمانی که خاک خشک شد آبیاری کنید. توجه داشته باشید: این گیاه برای گربه ها و سگ ها سمی اسـت.' },
  { id: 12, name: 'سرخس مارچوبه', shortName: 'marchobe', image: 'public/images/Plants/marchobe.jpg', discount: 10, price: 200000, number: 0, description: 'یک سرخس مارچوبه بخرید، متوجه خواهید شد که می‌تواند سوء استفاده بیشتری را نسبت بـه همتایان خود تحمل کند. دلیلش این اسـت که واقعاً سرخس نیست. مارچوبه میتواند در فضاهای روشن و همچنین گوشه هایي با نور بسیار کم رشد کند. خاک این گیاه کرکی را همیشه مرطوب نگه دارید. ' },
  { id: 13, name: 'رشته قلب', shortName: 'ghalb', image: 'public/images/Plants/ghalb.jpg', discount: 10, price: 650000, number: 5, description: 'اگر بـه گیاهان دنباله دار علاقه ندارید، از زیبایی رشته قلب قدردانی خواهید کرد. آن ها بومی آفریقای جنوبی هستند و دارای برگ هاي‌ قلبی شکل هستند که بـه جذابیت ان می افزاید. معمول اسـت که تاک هاي‌ آن ها تا 12 فوت رشد کنند.' },
  { id: 14, name: 'کالاته آ اورناتا', shortName: 'ornata', image: 'public/images/Plants/ornata.jpg', discount: 10, price: 980000, number: 8, description: 'اگر راه راه یکی از الگوهای مورد علاقه شماست، در این جا انتخابی برای شماست. Calthea ornata که اغلب بـه عنوان گیاه پینستریپ، دعا یا گورخر شناخته میشود، دارای برگ هاي‌ راه راه و بزرگ اسـت که آن ها را برای داخل خانه محبوب میکند. خاک را کمی مرطوب نگه دارید و نور غیر مستقیم برای ان فراهم کنید.' },
  { id: 15, name: 'گیاه کائوچو', shortName: 'kaoocho', image: 'public/images/Plants/kaoocho.jpg', discount: 10, price: 50000, number: 1, description: 'شـما نمیتوانید با این گیاه کم نگه‌داری که بومی آسیا اسـت اشتباه کنید. با هرس مداوم و نور غیر مستقیم کم، زیبایی ان را شاهد خواهید بود. وقتی نوبت بـه آبیاری می‌رسد، فقط زمانی باید انجام شود که خاک روی قسمت خشک باشد «حدود یکبار در هفته». توجه داشته باشید: این گیاه برای گربه ها و سگ ها سمی اسـت.' },

  // { id: 16, name: 'Dracaena Marginata', shortName: '', image: 'images/Plants/dracaena.jpg', price: '', number: '', description: 'مقداری اتاق را روی طاقچه خود ذخیره کنید و این تنوع کم نور را در گوشه اي دوست داشتنی قرار دهید. ' },
  // { id: 17, name: 'کارخانه ZZ', shortName: '', image: 'images/Plants/zz.jpg', price: '', number: '', description: 'گیاه ZZ با نام رسمی Zamioculcas zamiifolia، بومی آفریقای شرقی اسـت. اینگونه که “سلطان گیاهان نابود نشدنی” نامیده میشود، سه عامل خطرناک کشتار گیاهان را تحمل میکند: خشکسالی، نور کم و رطوبت واقعا کم.' },
  // { id: 18, name: 'یوکا', shortName: '', image: 'images/Plants/yoka.jpg', price: '', number: '', description: 'دستور تهیه یک یوکای شاد آسان اسـت: خورشید، خورشید و خورشید بیشتر. در ظرفی بـه اندازه کافی عمیق بکارید تا بین ساقه هاي‌ چوبی سنگین و آب بـه میزان کم تعادل ایجاد کنید. ' },
  // { id: 19, name: 'پیچک انگلیسی', shortName: '', image: 'images/Plants/english.jpg', price: '', number: '', description: 'می توانید اجازه دهید که پیچک‌هاي‌ بلند از طاقچه یا قفسه آویزان شوند، اما گیاه کوهنوردی برای توپی‌ها «یا دیوارهای استادیوم، مانند میدان Wrigley» نیز بازی اسـت. باغ گیاه شناسی شیکاگو کاسکاد، دومینو و توری ایرلندی را بـه عنوان بهترین گونه هاي‌ گلدانی توصیه می‌کند. ' },
  // { id: 20, name: 'پپرومیا', shortName: '', image: 'images/Plants/promiya.jpg', price: '', number: '', description: 'این گیاهان رنگارنگ در داخل خانه بـه خوبی رشد میکنند. انها همچنین آب را در ساقه و برگ هاي‌ خود نگه می دارند و انها را بـه خشکی مقاوم می‌کنند. هنگام آبیاری، مطمئن شوید که بیش از حد آبیاری نکنید و در میان جلسات آبیاری بررسی کنید که آیا خاک کاملاً خشک شده اسـت.' },
  // { id: 21, name: 'پوتوس', shortName: '', image: 'images/Plants/potos.jpg', price: '', number: '', description: 'نام مستعار تمام سیاه: این درخت انگور دنباله دار بـه دلیل توانایی ان در مقاومت در شرایط تقریبا سیاه و سفید و همچنین کم آبیاری و آبیاری بیش از حد، لقب “پیچک شیطان” را بـه خود اختصاص داده اسـت.' },


];

//User's shopping cart
let ShoppingCart = []

// curent Page pagination
let currentPage = 1

//Number of items displayed per page in pagination
let rowsCount = checkBreakpoints()

window.addEventListener('load', async (event) => {

  // load theme
  if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }

  //If login in, load the user name. 
  const userInfo = await getUserInfo();
  if (userInfo) {
    userName.innerHTML = userInfo.name
    headerMobileUserName.innerHTML = `${userInfo.name} به سبزینه خوش امدید`
    userName.href = 'javascript:void(0)';
    headerMobileLogin.innerHTML = 'خروج'
  }

  //get and show discount code from server by fetch
  discontcode = 'off50';
  discountAmount = 50000;
  discontCodeText.innerHTML = `اعمال 50 هزارتومان تخفیف بر روی کل فاکتور با کد تخفیف ${discontcode}`

  //Display pagination items
  paginateItems([...PlantsDtat], rowsCount, paginationList, currentPage);

  //Display each page pagination
  getAndShowPlants(rowsCount, currentPage, [...PlantsDtat]);

})

//Change screen size
window.addEventListener('resize', event => {
  rowsCount = checkBreakpoints(); //Number of items displayed per page in pagination
  paginateItems([...PlantsDtat], rowsCount, paginationList, currentPage);  //Display pagination items
  getAndShowPlants(rowsCount, currentPage, [...PlantsDtat]);//Display each page pagination

});


window.Search_IndexPlant = async (plantId) => {

  let userBasketArray = [...ShoppingCart]

  let index = userBasketArray.findIndex(function (plant) {
    return plant.id === Number(plantId)

  })

  ShoppingCart[index].count++
  console.log(await showcontPlant(plantId));



}

window.showcontPlant = (plantId) => {

  let mainProduct = ShoppingCart.find(function (plant) {
    return plant.id === Number(plantId)

  })

  return mainProduct.count


}

shoppingCarts_Show.addEventListener('mouseenter', async (event) => {

  getAndShowShoppingsCart(ShoppingsCartElem, totalPriceElem)

});

//switch theme light or dark
toggleThemeBtnS.forEach(toggleThemeBtn => {
  toggleThemeBtn.addEventListener("click", () => {
    console.log('click');
    console.log(localStorage.theme);


    if (localStorage.theme === "dark") {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");

    }
  })
})

//close navigation mobile
let closenav = (state) => {

  if (state === 'nav') {
    nav.classList.remove("right-0");
    nav.classList.add("-right-[65%]");
  }
  else if (state === 'cart') {
    cart.classList.remove("left-0");
    cart.classList.add("-left-[65%]");
  }

  bodyElem.classList.remove("not-scroll");
  overlay.classList.remove("overlay--visible");

}

//open navigation mobile
let opentnav = (state) => {

  if (state === 'nav') {
    nav.classList.remove("-right-[65%]");
    nav.classList.add("right-0");
    overlay.classList.add("overlay--visible");
    bodyElem.classList.add("not-scroll");

  }
  else if (state === 'cart') {
    cart.classList.remove("-left-[65%]");
    cart.classList.add("left-0");
    overlay.classList.add("overlay--visible");
    bodyElem.classList.add("not-scroll");
  }




  overlay.addEventListener('click', event => {
    closenav('nav')
    closenav('cart')
  })



}

navOpenBtn.addEventListener('click', event => {
  opentnav('nav')

})

navCloseBtn.addEventListener('click', event => {
  closenav('nav')
})

cartOpenBtn.addEventListener('click', event => {
  opentnav('cart')
  getAndShowShoppingsCart(headerShoppingsCartElem, headerTotalPriceElem)


})

cartCloseBtn.addEventListener('click', () => {
  closenav('cart')
})

naveMenuItemsHeader.forEach(naveMenuItemHeader => {
  naveMenuItemHeader.addEventListener('click', event => {
    event.preventDefault()
    closenav('nav')
    let sectionClass = naveMenuItemHeader.getAttribute("data-section");
    let sectionOffsetTop = document.querySelector(`.${sectionClass}`).offsetTop;

    window.scrollTo({
      top: sectionOffsetTop - 130,
      behavior: "smooth"
    })


  })
})


menuItemDesctop.forEach(item => {
  item.addEventListener('click', event => {
    event.preventDefault()
    menuItemDesctop.forEach(item => { item.classList.remove('text-emerald-500') })
    item.classList.add('text-emerald-500')
    let sectionClass = item.getAttribute("data-section");
    let sectionOffsetTop = document.querySelector(`.${sectionClass}`).offsetTop;

    window.scrollTo({
      top: sectionOffsetTop - 130,
      behavior: "smooth"
    })
  })
})

const getAndShowShoppingsCart = async (parentElem, total) => {

  let ShoppingCarts = await GetTX('shoppings');
  tatalPrice = 0

  console.log(ShoppingCarts.length );
  
  if (ShoppingCarts.length > 0) {
    shopping_empity.classList.remove('flex')
    shopping_empity.classList.add('hidden')

    shopping_full.classList.remove('hidden')
    shopping_full.classList.add('block')

    ShoppingCarts_Number.innerHTML = ShoppingCarts.length + 'مورد'
    parentElem.innerHTML = ''
    await ShoppingCarts.forEach(ShoppingCart => {

      tatalPrice += (Number(ShoppingCart.count) * ((ShoppingCart.price) - ((ShoppingCart.price) * (ShoppingCart.discount / 100))))

      parentElem.insertAdjacentHTML('beforeend',
        `
          <div class="flex gap-x-2.5">

                    <div class="w-30 h-30">
                      <img src="./${ShoppingCart.image}" alt="" class="w-full h-full object-contain" loading="lazy">
                    </div>


                    <div class="flex flex-col justify-between w-full pl-2">
                      <div class="flex items-center justify-between">
                        <h4 class="font-DanaDemiBold text-zinc-700 dark:text-white text-base line-clamp-2" >${ShoppingCart.name}</h4>
                        <span class="rounded-sm bg-teal-400 px-2 py-1 text-xs">${ShoppingCart.count} عدد</span>
                      </div>
                      <div>
                        ${ShoppingCart.discount != 0 ?
          `
                            <span class="text-teal-600 dark:text-emerald-500 text-xs tracking-tighter" id="shoppingCarts-discount">
                            ${((ShoppingCart.price) * (ShoppingCart.discount / 100)).toLocaleString('fa-IR')} تومان تخفیف
                          ` : ''

        }


                        <div class="flex items-center gap-x-2 md:gap-x-2.5 mt-1.5 md:mt-2.5">

                          ${ShoppingCart.discount != 0 ?
          `
                              <div class="offer ">
                                <span class="text-xs md:text-sm">${ShoppingCart.price.toLocaleString('fa-IR')}</span>
                                <span class="hidden xl:inline text-sm tracking-tighter"> تومان</span>
                              </div>
                            `: ''
        }

                          <div class="text-zinc-700 dark:text-white">
                            <span class="font-DanaDemiBold text-xl "">${((ShoppingCart.price) - ((ShoppingCart.price) * (ShoppingCart.discount / 100))).toLocaleString('fa-IR')}</span>
                            <span class="font-Dana text-sm"> تومان</span>

                          </div>

                        </div>


                      </div>


                    </div>
                  </div>
        `
      )

    });
  } else {
    shopping_empity.classList.remove('hidden')
    shopping_empity.classList.add('flex')

    shopping_full.classList.remove('block')
    shopping_full.classList.add('hidden')
  }

  total.innerHTML =
    `
    ${tatalPrice.toLocaleString('fa-IR')}
    <span class="font-Dana text-sm">تومان</span>
  `;

  //Applying discount code Desccot
  discountBtn.addEventListener('click', evevt => {
    if (discontCodeInput.value === discontcode) {
      discountMessage.innerHTML = 'کد تخفیف اعمال شد'
      discountMessage.classList.add('text-teal-600')
      total.innerHTML =
        `
    ${(tatalPrice - discountAmount).toLocaleString('fa-IR')}
    <span class="font-Dana text-sm">تومان</span>
  `;
      discountBtn.disabled = true;

    } else {
      discountMessage.innerHTML = 'کد تخفیف اشتباه است'
      discountMessage.classList.add('text-red-700')
      discontCodeInput.value = ''
    }
  })

  //Applying discount code Mobile
  mobile_discount_btn.addEventListener('click', evevt => {

    if (mobile_discont_codeInput.value === discontcode) {
      mobile_discount_message.innerHTML = 'کد تخفیف اعمال شد'
      mobile_discount_message.classList.add('text-teal-600')
      total.innerHTML =
        `
    ${(tatalPrice - discountAmount).toLocaleString('fa-IR')}
    <span class="font-Dana text-sm">تومان</span>
  `;
      mobile_discount_btn.disabled = true;

    } else {
      mobile_discount_message.innerHTML = 'کد تخفیف اشتباه است'
      mobile_discount_message.classList.add('text-red-700')
      mobile_discont_codeInput.value = ''
    }
  })



}

//logout user
headerMobileLogin.addEventListener('click', (event) => {
  headerMobileLogin.innerHTML === 'خروج' ? removeIntoLocalStorage('user') : ''

})



