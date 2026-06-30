import { reactive } from 'vue'

export const store = reactive({
  search: '',
  selectedCategory: 'all',

  products: [
    // 📱 ТЕЛЕФОНЫ
    { id: 1, name: 'iPhone 15', price: 999, image: '/src/assets/iphone.png', category: 'phones' },
    { id: 2, name: 'iPhone 14', price: 799, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiFwwg64cKSDBpOqQZ5nIhD8keFkP90gsq3z7JZSznfCgUKwCh4yajtRne&s=10', category: 'phones' },
    { id: 3, name: 'Samsung Galaxy S24', price: 899, image: 'https://images.samsung.com/is/image/samsung/p6pim/ae/translationfeature/164941610/ae-featureunit-galaxy-s24-539508161?$FB_TYPE_A_MO_JPG$', category: 'phones' },
    { id: 4, name: 'Samsung Galaxy S23', price: 699, image: 'https://hi-stores.ru/upload/iblock/da7/96tgb2xo7w1c4algermex8tpub75uo8e.jpg', category: 'phones' },
    { id: 5, name: 'Google Pixel 8', price: 799, image: 'https://hi-stores.ru/upload/iblock/3e6/vccj2gvtnq9rviu3wy2mcosrhbwlrkb4.jpg', category: 'phones' },
    { id: 6, name: 'Google Pixel 7', price: 599, image: 'https://hi-stores.ru/upload/iblock/111/cnytg9t6n61pesf700h97yukmsw12t5t.jpg', category: 'phones' },
    { id: 7, name: 'Xiaomi 13 Pro', price: 799, image: 'https://cdn.ksyru0-fusion.fds.api.mi-img.com/b2c-mishop-pms-ru/pms_1678769559.14661278.png?w=400&h=400&thumb=1', category: 'phones' },
    { id: 18, name: 'iPhone 13', price: 699, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8wUIvzdZFH2kHkYSeZCGmVLBOEbf5KIJzFUNpTq2sotVrmOy9l-apXCJ7&s=10', category: 'phones' },
    { id: 19, name: 'Samsung Galaxy A54', price: 499, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmwdiyD22mOu7zoBF8Wd1718cqGpPomXcdhVXv1oIIRVhRmu6HkG_ZLGmI&s=10', category: 'phones' },
    { id: 20, name: 'Xiaomi Redmi Note 12', price: 299, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1FPxcZwNz6yZ7tVMBG0__nuBl5CMb009HeDOCEEsyEg&s=10', category: 'phones' },
    { id: 21, name: 'Realme GT 5', price: 599, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2I-lys3UdsWEov5_exrY8xiipXdlizYmILCXkLsCQwUagVOzhpVnsHIhT&s=10', category: 'phones' },
    { id: 22, name: 'OnePlus 12', price: 749, image: 'https://vladimir.ibrat.ru/upload/cssinliner_webp/iblock/9eb/hsyq4x8igl00bbg44bm261vq32j5cxaz.webp', category: 'phones' },
    { id: 33, name: 'iPhone SE 2022', price: 499, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHqwhjIgBRoupOQF__Mw-LSQrnq2dI1svSpENLMHRmyj5yhpzO5cDm6sU&s=10', category: 'phones' },
    { id: 34, name: 'Samsung Galaxy Z Flip 5', price: 999, image: 'https://hi-stores.ru/upload/iblock/b75/1323wuxyypy9z53mi5hp82gqkstd0kdd.jpg', category: 'phones' },
    { id: 35, name: 'Samsung Galaxy Z Fold 5', price: 1799, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVax2Jx69Yv0P-112mBhR92g54gAIsM6RMw-pkFG-AUF3TmVDcG0omqyCJ&s=10', category: 'phones' },
    { id: 36, name: 'Xiaomi Poco F5', price: 399, image: 'https://g8.ru/wp-content/uploads/2023/12/smartfon-xiaomi-poco-f5-black-0.jpeg', category: 'phones' },
    { id: 37, name: 'Honor Magic 6', price: 899, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR568WPb2yyoaDtsWByYkTao63Gc6WPU-lttlv8UY8-LQ&s', category: 'phones' },
    { id: 38, name: 'Huawei P60 Pro', price: 999, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxd4OVzWqH_87-PHSlslW7BJWY9SL8y2dRstsrBP6Av1JnwirY6KdP1FU&s=10', category: 'phones' },

    // 💻 НОУТБУКИ (все твои оставил)
    { id: 8, name: 'MacBook Air M2', price: 1499, image: '/src/assets/macair.png', category: 'laptops' },
    { id: 9, name: 'MacBook Pro M3', price: 1999, image: '/src/assets/macpro.png', category: 'laptops' },
    { id: 10, name: 'Dell XPS 13', price: 1299, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvncZjhMskR7aFQNUWgSgMAdcfR0Fm_jjDwg-Y8l8-BayHsR2UXc0uWM6U&s=10', category: 'laptops' },
    { id: 11, name: 'HP Spectre x360', price: 1399, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgStcyU56-HGjjAuApeY7trwFO652XcKxr85kScSpLTwI7h_CLRz2zvD4&s=10', category: 'laptops' },
    { id: 12, name: 'Lenovo ThinkPad X1', price: 1599, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1nUAW4-TtOWeOjrsQYe8aaZxvQkzQP6JWDDzOAVEWhUsGhqETy41_GCo&s=10', category: 'laptops' },
    { id: 13, name: 'ASUS ROG Zephyrus', price: 1799, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0wvwyhcLzexKbzrD_640zQs6U0JIjdvuv0AtRrY0NQQ&s=10', category: 'laptops' },
    { id: 14, name: 'Acer Aspire 5', price: 699, image: 'https://c.dns-shop.ru/thumb/st1/fit/300/300/77a0042d4f1a9b74175e324e53869b06.png', category: 'laptops' },

    // 🎧 НАУШНИКИ (все твои оставил)
    { id: 15, name: 'AirPods Pro 2', price: 299, image: 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83', category: 'headphones' },
    { id: 16, name: 'Sony WH-1000XM5', price: 399, image: 'https://sckhv.ru/upload/iblock/a1a/wc0ipeiqqk4k632jiiyp25h0gf8yp3d7.png', category: 'headphones' },
    { id: 28, name: 'AirPods 3', price: 199, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSknej9dEcf6lvC5tFI-msQrn0uA08FJWDMDMhrrDhhQlssCzjgLWaysws&s=10', category: 'headphones' },
    { id: 29, name: 'Samsung Galaxy Buds 2', price: 149, image: 'https://vladimir.ibrat.ru/upload/cssinliner_webp/iblock/653/n8q7gznzh1ek3gikvmy05yx1p5a1rwsc.webp', category: 'headphones' },
    { id: 30, name: 'JBL Tune 760NC', price: 129, image: 'https://static.insales-cdn.com/r/waxEJ0i55XQ.jpg', category: 'headphones' },
    { id: 31, name: 'Beats Studio 3', price: 299, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQPZtTG99m-6w0KM3mmd5a-kGc7COswpfh77lifrUPwD33I1oIAk0c6h8&s=10', category: 'headphones' },
    { id: 32, name: 'Sony WF-1000XM4', price: 249, image: 'https://doctorhead.ru/upload/dev2fun.imagecompress/webp/iblock/0e0/Sony_WF_1000XM4_1.webp', category: 'headphones' },
    { id: 45, name: 'AirPods Max', price: 549, image: 'https://rebro-store.ru/upload/iblock/43e/xbdboag9qhc0jzf80h4vbx8lvd6qg3kc.jpeg', category: 'headphones' },
    { id: 46, name: 'Sony WH-1000XM4', price: 349, image: 'https://rebro-store.ru/upload/iblock/c70/29ip2mjzy9ww7vbnbmo3du44cfa68rsa.jpg', category: 'headphones' },
    { id: 47, name: 'JBL Live 660NC', price: 199, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVzoRo1juwtcksQflsIYh06O_bf7tIbjhXdiz_cT2eAp-UvRUy2Gom3kwk&s=10', category: 'headphones' },
    { id: 48, name: 'Beats Solo 3', price: 199, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsixm46UtHQmp3oxlwA7OiIUM_3ghAZ2N5uh-gh36Vz7EFD9T3u5qGhhQ3&s=10', category: 'headphones' },
    { id: 49, name: 'Anker Soundcore Q30', price: 99, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzDF2eqv7ByVbarBuHih0vy6V4BNomrI60FrrN52EdRQ4negIsHPxKvgg&s=10', category: 'headphones' },
    { id: 50, name: 'Marshall Major IV', price: 149, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyG_6fvdjrcfX51AOmCu57boQrOzs_SZc6r6BAMhKN6y4_KW4lte8xVMNL&s=10', category: 'headphones' }
  ],

  cart: [],
  favorites: [],

  get filteredProducts() {
    return this.products.filter(p => {
      const searchMatch = p.name.toLowerCase().includes((this.search || '').toLowerCase())
      const categoryMatch =
        this.selectedCategory === 'all' ||
        p.category === this.selectedCategory

      return searchMatch && categoryMatch
    })
  },

  addToCart(product) {
    const item = this.cart.find(p => p.id === product.id)
    if (item) item.qty++
    else this.cart.push({ ...product, qty: 1 })
  },

  decreaseQty(id) {
    const item = this.cart.find(p => p.id === id)
    if (!item) return
    item.qty--
    if (item.qty <= 0) {
      this.cart = this.cart.filter(p => p.id !== id)
    }
  },

  increaseQty(id) {
    const item = this.cart.find(p => p.id === id)
    if (item) item.qty++
  },

  removeFromCart(id) {
    this.cart = this.cart.filter(p => p.id !== id)
  },

  toggleFavorite(product) {
    const index = this.favorites.findIndex(p => p.id === product.id)
    if (index !== -1) this.favorites.splice(index, 1)
    else this.favorites.push(product)
  }
})