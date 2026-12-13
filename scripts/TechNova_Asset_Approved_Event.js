(function executeRule(current, previous /*null when async*/) {

    // Requested For युजरचा sys_id काढणे
    var recipientId = current.getValue('u_requested_for') || current.getValue('requested_for');

    // Event Queue मध्ये इव्हेंट टाकणे (Param 1 = Recipient, Param 2 = Event Creator)
    gs.eventQueue('u_technova.asset.approved', current, recipientId, gs.getUserID());
	gs.info('TechNova Log: Approval event fired for ' + current.getValue('number') + ' | Recipient: ' + recipientId);

})(current, previous);
