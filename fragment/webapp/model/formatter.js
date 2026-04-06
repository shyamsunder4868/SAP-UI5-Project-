sap.ui.define([], function () {
    "use strict";

    return {

        formatPrice: function (value) {
            if (!value) {
                return "";
            }

            // Convert to number
            var iPrice = parseFloat(value);

            // Format with currency (INR example)
            return "₹ " + iPrice.toFixed(2);
        }

    };
});