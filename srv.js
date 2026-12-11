const {ExpressPeerServer}=require('peer');const express=require('express');const app=express();
const server=app.listen(9000,'127.0.0.1',()=>console.log('listening'));app.use('/myapp',ExpressPeerServer(server,{path:'/'}));
