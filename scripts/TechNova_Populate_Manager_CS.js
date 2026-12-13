function onLoad() {
    
    if (g_form.isNewRecord()) {
    
        g_form.setValue('u_requested_for', g_user.userID);
        g_form.addInfoMessage('Requested For');
    }
}