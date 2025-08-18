import { checkBreakpoints } from './Breakpoint.js'
import { isLogin, showSwal } from './utiles.js'
import { AddTX, RemoveTX, GetTX, UpdateTx } from './indexedDB.js'

//User's shopping cart
let ShoppingCart = []
let currentPage = 1;
let rowsCount = checkBreakpoints()
let count = false;

const paginateItems = (arrayPlants, itemsPerpage, paginateParentElem, currentPage) => {

    paginateParentElem.innerHTML = '';
    let endIndex = itemsPerpage * currentPage;
    let startIndex = endIndex - itemsPerpage;
    let paginatedItems = arrayPlants.slice(startIndex, endIndex)
    let paginatedCount = Math.ceil(arrayPlants.length / itemsPerpage)

    for (let i = 1; i < paginatedCount + 1; i++) {

        paginateParentElem.insertAdjacentHTML('beforeend',
            `
                <li class="courses__pagination-item">
        
                    ${i === Number(currentPage) ?

                `<a  onclick="clickOnItemPagination(${i})" data-plants='${JSON.stringify(arrayPlants)}' class="size-6 flex justify-center items-center text-white bg-emerald-500 pt-1 rounded-sm courses__pagination-link courses__pagination-link--active">${i}</a>` :
                `<a  onclick="clickOnItemPagination(${i})" data-plants='${JSON.stringify(arrayPlants)}' class="size-6 flex justify-center items-center text-gray-900 bg-gray-300 pt-1  rounded-sm courses__pagination-link ">${i}</a>`
            }
                </li>
            `)
    }
    return paginatedItems
}

const clickOnItemPagination = (value) => {

    const paginationListElem = document.querySelector('#pagination-list')
    let arrayPlants = JSON.parse(event.currentTarget.dataset.plants);

    currentPage = value;
    rowsCount = checkBreakpoints()

    paginateItems([...arrayPlants], rowsCount, paginationListElem, currentPage);
    getAndShowPlants(rowsCount, currentPage, [...arrayPlants])


}

const getAndShowPlants = async (rowsCount, currentPage, allPlantsArray) => {

    ShoppingCart = await GetTX('shoppings');

    const PlantsListElem = document.querySelector('#Plants_list')

    let endIndex = rowsCount * currentPage
    let startIndex = endIndex - rowsCount
    let paginatedPlants = allPlantsArray.slice(startIndex, endIndex)


    PlantsListElem.innerHTML = ''
    paginatedPlants.forEach(function (plant) {

        PlantsListElem.insertAdjacentHTML('beforeend',
            `
        <div class="group flex flex-col gap-x-2.5 p-2.5 sm:block md:pb-2 bg-white dark:bg-zinc-700 shadow-[0_0_10px_0_rgba(0,0,0,0.12)] rounded-sm overflow-hidden">
            <div class="h-52">
              <img src="./${plant.image}" alt="" class="w-full h-full rounded-sm">
            </div>
            <div class="pt-5">
           
                <!-- name-->
                <h2 class="font-DanaMedium text-sm md:text-xl text-zinc-700 dark:text-white line-clamp-1 ">${plant.name}</h2>
                <div class="flex items-center justify-between">
                  <!-- content price-->
                  <div class="flex gap-x-2 md:gap-x-2.5 mt-1.5 md:mt-2.5">

                    ${plant.number === 0 ?
                `
                            <div class=" text-red-400 text-base md:text-sm ">
                                <span>فعلا موجود نیست</span>
                            </div>
                        `:
                `
                        ${plant.discount != 0 ?
                    `
                                <div class="offer ">
                                    <span class="text-xs md:text-sm">${plant.price.toLocaleString('fa-IR')}</span>
                                    <span class="hidden xl:inline text-sm tracking-tighter"> تومان</span>
                                </div>
                            `: ''
                }
                        <div class="text-teal-600 dark:text-emerald-500">
                            <span class="font-DanaDemiBold text-xs md:text-sm">${((plant.price) - ((plant.price) * (plant.discount / 100))).toLocaleString('fa-IR')}</span>
                            <span class="text-xs md:text-sm tracking-tighter"> تومان</span>
                        </div>
                        
                        `
            }

                  </div>
                  <!--icon shopping cart-->

                <div> 

                ${plant.number === 0 ?
                `
                        <button id="btn_add-${plant.id}"  class="flex w-[26px] h-[26px] md:w-9  md:h-9 bg-gray-100 hover:bg-teal-600 dark:bg-zinc-800 dark:hover:bg-emerald-500 text-gray-400 hover:text-white  rounded-full cursor-pointer transition-all">
                            <svg class="w-4 h-4 md:w-[22px] md:h-[22px] my-1.5 mx-auto">
                                <use href="#shopping-cart"></use>
                            </svg>
                        </button>
                    `
                :
                `
                        ${showcountPlant(plant.id, ShoppingCart) === 0 ?
                    `
                                <button id="btn_add-${plant.id}" onclick='ShoppingCartAdd(${plant.id},${JSON.stringify(allPlantsArray)},${plant.number})' class="flex w-[26px] h-[26px] md:w-9  md:h-9 bg-gray-100 hover:bg-teal-600 dark:bg-zinc-800 dark:hover:bg-emerald-500 text-gray-400 hover:text-white  rounded-full cursor-pointer transition-all">
                                    <svg class="w-4 h-4 md:w-[22px] md:h-[22px] my-1.5 mx-auto">
                                        <use href="#shopping-cart"></use>
                                    </svg>
                                </button>
                            `
                    :
                    `
                                <div id="Shopping-${plant.id}"  class="flex items-center justify-between gap-1 border border-gray-600 rounded-sm">
                                    <button onclick='ShoppingCartRemove(${plant.id},${JSON.stringify(allPlantsArray)})' class="border-l border-gray-100 my-0.5">
                                        <svg class="size-6 text-red-700">
                                            <use href="#minus"></use>
                                        </svg>
                                    </button>

                                    <span class="text-gray-700 dark:text-gray-300 text-sm px-0.5">${showcountPlant(plant.id, ShoppingCart)}</span>
                    
                                    <button onclick='ShoppingCartAdd(${plant.id},${JSON.stringify(allPlantsArray)},${plant.number})' class="border-r border-gray-100 my-0.5">
                                        <svg class="size-6 text-emerald-700">
                                            <use href="#plus"></use>
                                        </svg>
                                    </button>
                    
                                </div>
                            `
                }
                    `
            }
               
           
                  

                  
                </div>
                </div>

             

            </div>
          </div>
        `
        )

    });

}

const showcountPlant = (plantId, array) => {

    let arrayItem = array.find(function (plant) {
        return plant.id === Number(plantId)

    })

    if (arrayItem != undefined) {
        count = arrayItem.count
        return count;
    } else {
        return 0;
    }


}

const ShoppingCartAdd = async (plantId, array, plantnumber) => {

    const isUserLogin = isLogin()
    if (isUserLogin) {
        let isItemShoppingCart = isItemArray(plantId, ShoppingCart)

        if (isItemShoppingCart) {
            let buyObj = SearchItamArray(plantId, ShoppingCart)
            let newcount = buyObj.count += 1

            if (newcount <= plantnumber) {
                await UpdateTx('shoppings', plantId, newcount)

            } else {
                showSwal("شما بیشتر از موجودی انبار انتخاب کردید", "error", " متوجه شدم", (res) => {

                })
            }


            // let updateIndexDB = await UpdateTx('shoppings', plantId, newcount)

            // let indexSearch = SearchIndexArray(plantId, ShoppingCart)
            // ShoppingCart[indexSearch].count++

        }
        else {
            let buyObj = SearchItamArray(plantId, array)
            buyObj.count = 1
            let saveIndexedDB = await AddTX('shoppings', buyObj)

            // ShoppingCart = ShoppingCart.concat(JSON.parse(JSON.stringify(buyObj)));
            // console.log(ShoppingCart);



        }
        getAndShowPlants(rowsCount, currentPage, array)

    } else {
        location.replace("./../../public/login.html");
    }





}

const ShoppingCartRemove = async (plantId, array) => {

    let isItemShoppingCart = isItemArray(plantId, ShoppingCart)

    if (isItemShoppingCart) {

        let buyObj = SearchItamArray(plantId, ShoppingCart)
        let newcount = await buyObj.count - 1

        newcount != 0 ? await UpdateTx('shoppings', plantId, newcount) : await RemoveTX('shoppings', plantId)

        //let indexSearch = SearchIndexArray(plantId, ShoppingCart)
        //ShoppingCart[indexSearch].count === 1 ? ShoppingCart.splice(indexSearch, 1) : ShoppingCart[indexSearch].count--
    }

    getAndShowPlants(rowsCount, currentPage, array)

}

//search PlantIndex from Array
function SearchIndexArray(plantId, array) {
    let index = array.findIndex(function (plant) {
        return plant.id === Number(plantId)

    })
    return index
}

//search PlantItem from Array
const SearchItamArray = (plantId, array) => {

    let ItemArray = array.find(function (item) {
        return item.id === Number(plantId)

    })
    return ItemArray
}

//search Item from Array
const isItemArray = (plantId, array) => {
    let isItem = array.some(function (item) {
        return item.id === Number(plantId)

    })
    return isItem;
}


export { paginateItems, clickOnItemPagination, getAndShowPlants, ShoppingCartAdd, ShoppingCartRemove }