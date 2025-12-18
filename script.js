function format(command, value = null) {
document.execCommand(command, false, value);
}


function clearEditor() {
document.getElementById('editor').innerHTML = '';
}


function downloadDoc() {
const content = document.getElementById('editor').innerHTML;
const blob = new Blob([
`<!DOCTYPE html><html><head><meta charset='UTF-8'></head><body>${content}</body></html>`
], { type: 'application/msword' });


const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'document.doc';
a.click();
URL.revokeObjectURL(url);
}