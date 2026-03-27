let toastContainer = document.createElement('div');
toastContainer.id = 'toast-container';
toastContainer.style.position = 'fixed';
toastContainer.style.top = '20px';
toastContainer.style.right = '20px';
toastContainer.style.display = 'flex';
toastContainer.style.flexDirection = 'column';
toastContainer.style.gap = '10px';
toastContainer.style.zIndex = '9999';
document.body.appendChild(toastContainer);

let toastQueue = [];
let isShowing = false;
document.querySelector('.btn-success').addEventListener('click', () => createToast('success', 'Thành công!'));
document.querySelector('.btn-error').addEventListener('click', () => createToast('error', 'Có lỗi xảy ra!'));
document.querySelector('.btn-info').addEventListener('click', () => createToast('info', 'Thông tin mới!'));
document.querySelector('.btn-warning').addEventListener('click', () => createToast('warning', 'Cảnh báo!'));
function createToast(type, message) {
    const id = Date.now() + Math.random();
    const toast = { id, type, message };
    toastQueue.push(toast);
    if (!isShowing) renderToast();
}
function renderToast() {
    if (toastQueue.length === 0) {
        isShowing = false;
        return;
    }
    isShowing = true;
    const { id, type, message } = toastQueue.shift();

    const toastElem = document.createElement('div');
    toastElem.classList.add('toast', type);
    toastElem.style.minWidth = '250px';
    toastElem.style.padding = '15px 20px';
    toastElem.style.borderRadius = '5px';
    toastElem.style.color = '#fff';
    toastElem.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
    toastElem.style.opacity = '0';
    toastElem.style.transform = 'translateX(100%)';
    toastElem.style.position = 'relative';
    toastElem.style.display = 'flex';
    toastElem.style.justifyContent = 'space-between';
    toastElem.style.alignItems = 'center';
    toastElem.style.animation = 'slideIn 0.5s forwards';
    toastElem.innerHTML = `<span>${message}</span><span class="close-btn" style="cursor:pointer;margin-left:10px;font-weight:bold;">&times;</span>`;
    switch(type) {
        case 'success': toastElem.style.backgroundColor = '#4caf50'; break;
        case 'error': toastElem.style.backgroundColor = '#f44336'; break;
        case 'info': toastElem.style.backgroundColor = '#2196f3'; break;
        case 'warning': toastElem.style.backgroundColor = '#ff9800'; break;
    }

    toastContainer.appendChild(toastElem);
    const timeout = setTimeout(() => removeToast(toastElem), 4000);
    toastElem.querySelector('.close-btn').addEventListener('click', () => {
        clearTimeout(timeout);
        removeToast(toastElem);
    });
}
function removeToast(toastElem) {
    toastElem.style.animation = 'slideOut 0.5s forwards';
    toastElem.addEventListener('animationend', () => {
        toastElem.remove();
        renderToast(); 
    });
}
const style = document.createElement('style');
style.innerHTML = `
@keyframes slideIn {
    to { opacity: 1; transform: translateX(0); }
}
@keyframes slideOut {
    to { opacity: 0; transform: translateX(100%); }
}`;
document.head.appendChild(style);