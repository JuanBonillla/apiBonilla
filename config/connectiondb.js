require('dotenv').config();
const mongoose = require('mongoose');

const URI = 'mongodb+srv://tamayoyoyo15_db_user:tamayo-112233@adso3194107.gjjpb4j.mongodb.net/?appName=ADSO3194107';
mongoose.connect(URI)


module.exports= mongoose;