import { Hono } from 'hono'

const app = new Hono()
//c => context of the application everything about this object request response 
// app.get('/', (c) => {
//   return c.text('Hello Hono!')
// })
// //body, headers, query parameters, middlewares, connecting to the data base
// app.post ('/user',(c)=>{
//   return c.text('Hello Hono!')
// })

// app.use(async (c, next)=>{
//   if(c.req.header("Authorization")){
//     //do validation 
//     await next()
//   }else{
//     return c.text("you dont have access ")
//   }
// })

async function authMiddleware(c:any, next:any){
  //context of this reqeuest , response
  if(c.req.header("Authorization")){
    const initTime = new Date();
    await next()
    const totalTime = (new Date().getTime() - initTime.getTime()) / 1000
    console.log(`it took ${totalTime} seconds`)
  }else{
    return c.text("you dont have access ")
  }
}
app.use(authMiddleware)

app.post('/', async (c)=>{
  const body = await c.req.json()
  console.log(body);
  console.log(c.req.header("Authorization"));
  console.log(c.req.query("param"));

  return c.text('hello hono!')
})

export default app
