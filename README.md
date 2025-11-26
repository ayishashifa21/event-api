Local run instructions:

1. clone the github repository : 

git clone https://github.com/ayishashifa21/event-api.git

2. install dependencies : 

npm install

3. start the server : 

node index.js

4. server running on :

http://localhost:3000


Live deployment link : https://event-api-9952.onrender.com


Endpoint documentation :

POST /api/events:

data created : 
{
   id ,
   eventName : "annual night",
   date : "26th november, 2025",
   location : "veranda auditorium",
   description : "get together on us for an amazing night of our institution"
}

GET /api/events:

data retrieved : 
{
    id ,
   eventName : "annual night",
   date : "26th november, 2025",
   location : "veranda auditorium",
   description : "get together on us for an amazing night of our institution"
}

PUT /api/events/:id   :

data updated :
{
    id ,
   eventName : "wedding",
   date : "26th november, 2025",
   location : "grand auditorium",
   description : "get together on us for our wedding."
}

DELETE /api/events/:id    :

data deleted :
{
    "message" : "Event deleted successfully"
}