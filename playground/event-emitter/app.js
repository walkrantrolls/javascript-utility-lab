import EventEmitter from '../../src/events/eventEmitter/eventEmitter.js';

const select = document.querySelector('#upload');
const status = document.querySelector('#status');
const log = document.querySelector('#log');
let uploads;

function writeLog(message) {
  const item = document.createElement('li');
  item.textContent = message;
  log.append(item);
}

function createUpload(name) {
  const emitter = new EventEmitter();
  const upload = { emitter, percent: 0 };
  upload.logger = (percent) => writeLog(name + ' · logger received ' + percent + '%');
  emitter.on('progress', (percent) => {
    upload.percent = percent;
    writeLog(name + ' · progress bar received ' + percent + '%');
  });
  emitter.on('progress', upload.logger);
  return upload;
}

function render() {
  const upload = uploads[select.value];
  document.querySelector('#progress').value = upload.percent;
  document.querySelector('#progress-label').textContent = 'Upload ' + select.value + ' · ' + upload.percent + '%';
  document.querySelector('#listener-count').textContent =
    (upload.emitter.events.get('progress')?.length ?? 0) + ' progress listeners';
}

function reset() {
  uploads = { A: createUpload('A'), B: createUpload('B') };
  log.replaceChildren();
  status.textContent = 'Both emitters have a progress listener and a logger.';
  render();
}

select.addEventListener('change', () => {
  status.textContent = 'Showing Upload ' + select.value + '.';
  render();
});

document.querySelector('#emit').addEventListener('click', () => {
  const upload = uploads[select.value];
  const percent = upload.percent >= 100 ? 25 : upload.percent + 25;
  const result = upload.emitter.emit('progress', percent);
  status.textContent = "emit('progress', " + percent + ') returned ' + result + '.';
  render();
});

document.querySelector('#add').addEventListener('click', () => {
  const upload = uploads[select.value];
  upload.emitter.on('progress', upload.logger);
  status.textContent = 'Registered the same logger again.';
  render();
});

document.querySelector('#remove').addEventListener('click', () => {
  const upload = uploads[select.value];
  try {
    upload.emitter.off('progress', upload.logger);
    status.textContent = 'Logger removed.';
  } catch (error) {
    status.textContent = 'off() failed: ' + error.message;
    writeLog(select.value + ' · ' + error.message);
  }
  render();
});

document.querySelector('#unknown').addEventListener('click', () => {
  const result = uploads[select.value].emitter.emit('unknown');
  status.textContent = "emit('unknown') returned " + result + ' with no listeners.';
  writeLog(select.value + ' · unknown event returned ' + result);
});

document.querySelector('#reset').addEventListener('click', reset);
reset();
