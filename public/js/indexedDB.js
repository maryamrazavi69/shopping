let db = null
let Store_Users = null
const DB_NAME = 'dataBase';
const DB_VERSION = 1; // هر بار که schema تغییر می‌کند، این عدد را افزایش دهید

const CreateDB = () => {
  return new Promise((resolve, reject) => {
    const DBOpenReq = indexedDB.open(DB_NAME, DB_VERSION);

    DBOpenReq.onerror = () => reject(DBOpenReq.error);

    DBOpenReq.onsuccess = (event) => {
      let db1 = DBOpenReq.result;
      db = event.target.result;
      // console.log('Database opened successfully');
      resolve(db);
    };

    DBOpenReq.onupgradeneeded = (event) => {
      db = event.target.result;

      // ایجاد دومین ObjectStore (users)
      if (!db.objectStoreNames.contains('users')) {
        db.createObjectStore('users', { keyPath: 'id' });
        // console.log(`ObjectStore users created`);
        // console.log('tr');
      }

      // ایجاد دومین ObjectStore (shopping)
      if (!db.objectStoreNames.contains('shoppings')) {
        db.createObjectStore('shoppings', { keyPath: 'id' });
        // console.log("ObjectStore shoppings created");
      }
    };

  });
};

const connectTX = (storeName) => {
  if (!db) throw new Error('Database not initialized');
  const tx = db.transaction(storeName, 'readwrite');
  tx.onerror = (event) => {
    console.warn('Error Tx :', error)
  }
  tx.oncomplete = (event) => {
    // console.log('success Tx :', event)
  }
  return tx;

};

const GetTX = async (storeName) => {

  try {
    await CreateDB();
    const TX = await connectTX(storeName, 'readwrite')
    const store = await TX.objectStore(storeName);
    const resultTable = await new Promise((resolve, reject) => {
      const request = store.getAll()
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    return resultTable;

  } catch (error) {
    console.error('AddError:', error);
    throw error;
  }
}

const AddTX = async (storeName, newData) => {

  try {
    await CreateDB();
    const TX = await connectTX(storeName, 'readwrite')
    const store = await TX.objectStore(storeName);
    const users = await new Promise((resolve, reject) => {
      const request = store.add(newData)
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    return users;  //return Key
  } catch (error) {
    console.error('AddError:', error);
    throw error;
  }
}

const RemoveTX = async (storeName, ID) => {
   
  try {
    await CreateDB();
    const TX = await connectTX(storeName, 'readwrite')
    const store = await TX.objectStore(storeName);
    const itemTx = await new Promise((resolve, reject) => {
      const request = store.delete(ID)
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }catch (error) {
    console.error('AddError:', error);
    throw error;
  }

}

const UpdateTx = async (storeName, ID, count) => {

  try {
    await CreateDB();
    const TX = await connectTX(storeName, 'readwrite')
    const store = await TX.objectStore(storeName);

    const itemTx = await new Promise((resolve, reject) => {
      const request = store.get(ID)
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    if (itemTx) {
      let updatecart = {
        id: itemTx.id,
        name: itemTx.name,
        shortName: itemTx.shortName,
        image: itemTx.image,
        discount: itemTx.discount,
        price: itemTx.price,
        number: itemTx.number,
        description: itemTx.description,
        count: count
      }

      const itemTxUpdate = await new Promise((resolve, reject) => {
        let request = store.put(updatecart);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });

    }

  } catch (error) {
    console.error('AddError:', error);
    throw error;
  }

}

export { CreateDB, GetTX, AddTX, RemoveTX, UpdateTx }