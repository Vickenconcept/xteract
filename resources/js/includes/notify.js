import { ElNotification } from 'element-plus'

function notifySuccess(message){
    ElNotification({
        // title: 'Success',
        message: message,
        type: 'success',
        position: 'top-right',
    })
}

function notifyInfo(message){
    ElNotification({
        // title: 'Info',
        message: message,
        type: 'info',
        position: 'top-right',
    })
}

function notifyWarning(message){
    ElNotification({
        // title: 'Warning',
        message: message,
        type: 'warning',
        position: 'top-right',
    })
}

function notifyError(err){
    let message = '';
    if (err.response) {
        if (err.response.data) {
            if (err.response.data.hasOwnProperty('message')){
                message = err.response.data.message;
            }else {
                message =  err.response.data.error;
            }
        }
    }else {
        message = err.toString()
    }
    ElNotification({
        // title: 'Error',
        message: message,
        type: 'error',
        position: 'top-right',
    })
}

function getErrorMessage(err){
    let message = '';
    if (err.response) {
        if (err.response.data) {
            if (err.response.data.hasOwnProperty('message')){
                message = err.response.data.message;
            }else {
                message =  err.response.data.error;
            }
        }
    }else {
        message = err.toString()
    }
    return message;
}

export default { 
    notifySuccess, 
    notifyInfo, 
    notifyWarning,
    notifyError,
    getErrorMessage
}