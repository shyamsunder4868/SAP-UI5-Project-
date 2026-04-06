sap.ui.define([], function () {
    "use strict";

    return {
        formatPrice: function (value) {
            if (!value) {
                return "";
            }
            return "₹ " + parseFloat(value).toFixed(2);
        }
    };
});