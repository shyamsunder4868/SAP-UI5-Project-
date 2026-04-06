sap.ui.define([], function() {
    "use strict";
    return {
        formatStatus: function(sStatus) {
            return sStatus === "A" ? "Active" : "Inactive";
        },
        formatDate: function(sDate) {
            if (!sDate) return "";
            return new Date(sDate).toDateString();
        }
    };
});