const express = require('express');
const fs = require('fs');
const path = require('path');
const { v4 : uuidv4} = require('uuid');

const router = express.Router();
const filePath = path.join(__dirname, '../data/events.json');

function readEvents(){
    if(!fs.existsSync(filePath)){
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(filePath, '[]');
    }
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
};

function writeEvents(events){
    fs.writeFileSync(filePath, JSON.stringify(events, null, 2));
};

router.get('/api/events', async (req, res) => {
    try{
        res.json(readEvents());
    } catch(error){
        res.status(500).json({ message : error.message});
    }
});

router.post('/api/events', async (req, res) => {
    try{
        const { eventName, date, location, description} = req.body;
        if(!eventName?.trim()) return res.status(400).json({ message: "Event name is required"});
        if(!date?.trim()) return res.status(400).json({ message: "Event date is required"});
        if(!location?.trim()) return res.status(400).json({ message: "Event location is required"});
        if(!description?.trim()) return res.status(400).json({ message: "Event description is required"});

        const events = readEvents();
        const newEvent = {
            id : uuidv4(),
            eventName : eventName.trim(),
            date : date.trim(),
            location : location.trim(),
            description : description.trim()
        }

        events.push(newEvent);
        writeEvents(events);
        res.status(201).json(newEvent);
    } catch(error){
        res.status(500).json({ message : error.message});
    }
});

router.put('/api/events/:id', async (req, res) => {
    try{
        const { id } = req.params;
        const { eventName, date, location, description} = req.body;
        const events = readEvents();
        const eventIndex = events.findIndex(event => event.id === id);
        if(eventIndex === -1) return res.status(404).json({ message: "Event not found"});
        if(!eventName?.trim()) return res.status(400).json({ message: "Event name is required"});
        if(!date?.trim()) return res.status(400).json({ message: "Event date is required"});
        if(!location?.trim()) return res.status(400).json({ message: "Event location is required"});
        if(!description?.trim()) return res.status(400).json({ message: "Event description is required"});
        events[eventIndex] = {
            id,
            eventName : eventName.trim(),
            date : date.trim(),
            location : location.trim(),
            description : description.trim()

    };
        writeEvents(events);
        res.json(events[eventIndex]);
    } catch(error){
        res.status(500).json({ message : error.message});
    }
});

router.delete('/api/events/:id', async (req, res) => {
    try{
        const { id } = req.params;
        const events = readEvents();
        const eventIndex = events.findIndex(event => event.id === id);
        if(eventIndex === -1) return res.status(404).json({ message: "Event not found"});
        events.splice(eventIndex, 1);
        writeEvents(events);
        res.json({ message: "Event deleted successfully"});
    } catch(error){
        res.status(500).json({ message : error.message});
    }
});

module.exports = router;