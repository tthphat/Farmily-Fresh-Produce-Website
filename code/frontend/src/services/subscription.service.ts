// import axios from 'axios'

// export const getProducts = () => {
//   return axios.get('http://localhost:3000/api/products')
// }

// export const createSubscription = (data: any, token: string) => {
//   return axios.post('http://localhost:3000/api/subscription', {
//     packageid: data.packageId,
//     usernote: data.note,
//     totalmoney: data.total,
//     subscriptiondetail: data.products.map((p: any) => ({
//       productid: p.id,
//       buyamount: p.qty,
//       productcost: p.price,
//     })),
//   }, {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   });
// };

// export const cancelSubscription = (subscriptionId?: number | string) => {
//   const url = subscriptionId
//     ? `http://localhost:3000/api/subscription/${subscriptionId}`
//     : `http://localhost:3000/api/subscription`
//   return axios.delete(url)
// }
