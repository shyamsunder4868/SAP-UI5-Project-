sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {

    "use strict";

    return Controller.extend("sap.com.task.product.controller.DetailPage", {

        onInit: function () {
            this.getOwnerComponent().getRouter()
                .getRoute("detail")
                .attachPatternMatched(this.onMatch, this);
        },
        onMatch: function (oEvent) {
            const id = oEvent.getParameter("arguments").ProductID;
            this.getView().bindElement({
                path: "/Products(" + id + ")",

              
                parameters: {
                    expand: "Supplier,Category"
                }
            });
        },
        onPressNav: function () {

    const oRouter = this.getOwnerComponent().getRouter().navTo("home");



}

    });
});