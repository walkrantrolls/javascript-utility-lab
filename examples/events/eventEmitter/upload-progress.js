import EventEmitter from '../../../src/events/eventEmitter/eventEmitter.js';

const upload = new EventEmitter();
upload.on('progress', (percent) => console.log('Progress bar:', percent + '%'));
upload.on('progress', (percent) => console.log('Logger: upload at', percent + '%'));
upload.emit('progress', 25);
upload.emit('progress', 100);
