const mysql=require("mysql2")


const connection=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"lotus",
    database:"testdb"
})

connection.connect((err)=>
{
    if(err)
    {
        console.log("Error in Connection")
        return
    }
    console.log("connected")
})

const query1=`create table if not exists users(id int auto_increment primary key,
name varchar(255),
email varchar(255))`

const query2=`create table if not exists buses(id int auto_increment primary key,
busNumber int,
totalSeats int,
availableSeats int)`

const query3=`create table if not exists bookings(id int auto_increment primary key,
seatNumber int)
`

const query4=`create table if not exists payments(id int auto_increment primary key,
amountPaid int,
paymentStatus varchar(255))
`

connection.execute(query1,(err)=>
{
    if (err)
    {
        console.log("error in query")
        return
    }
    console.log("query1 executed")
})

connection.execute(query2,(err)=>
{
    if (err)
    {
        console.log("error in query")
        return
    }
    console.log("query2 executed")
})

connection.execute(query3,(err)=>
{
    if (err)
    {
        console.log("error in query")
        return
    }
    console.log("query3 executed")
})

connection.execute(query4,(err)=>
{
    if (err)
    {
        console.log("error in query4")
        return
    }
    console.log("query4 executed")
})

module.exports=connection