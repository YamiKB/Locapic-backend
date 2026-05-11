var express = require('express');
var router = express.Router();
require('../models/connection');
const { checkBody } = require('../modules/checkBody');
const Places = require('../models/places');

router.post('/', (req, res) => {
    const { nickname, name, latitude, longitude } = req.body;
    if (!checkBody(req.body, ['nickname', 'name', 'latitude', 'longitude'])) {
      return res.json({ result: false, error: 'Missing or empty fields' });
    }

    const newPlace = new Places({ nickname, name, latitude, longitude })
    newPlace.save().then(data => {
        res.json({ result: true })
    })
})

router.get('/:nickname', (req, res) => {
    const nickname = req.params.nickname
    Places.find({ nickname })
    .then(data => {
        if (!data) {
           return res.json({ result: false })
        } 
        res.json({ result: true, places: data  })
    })
})

router.delete('/', (req, res) => {
    const { nickname, name } = req.body;
    if (!checkBody(req.body, ['nickname', 'name'])) {
      return res.json({ result: false, error: 'Missing or empty fields' });
    }

    Places.deleteOne({ nickname, name})
    .then(data => {
        res.json({ result: true })
    })
})

module.exports = router;
