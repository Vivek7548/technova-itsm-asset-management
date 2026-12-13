var TechNovaAssetUtils = Class.create();
TechNovaAssetUtils.prototype = Object.extendsObject(AbstractAjaxProcessor, {

    getRequesterDetails: function() {
        var userId = this.getParameter('sysparm_user_id');
        var result = {
            department: 'Not Assigned',
            manager: 'No Manager Assigned',
            email: 'No Email'
        };

        var userGR = new GlideRecord('sys_user');
        if (userGR.get(userId)) {
            if (userGR.department) {
                result.department = userGR.department.getDisplayValue();
            }
            if (userGR.manager) {
                result.manager = userGR.manager.getDisplayValue();
            }
            if (userGR.email) {
                result.email = userGR.getValue('email');
            }
        }
        return JSON.stringify(result);
    },

    type: 'TechNovaAssetUtils'
});