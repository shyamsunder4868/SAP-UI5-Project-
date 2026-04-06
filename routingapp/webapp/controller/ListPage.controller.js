sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function(Controller) {
    "use strict";

    return Controller.extend("sap.com.task.routingapp.controller.ListPage", {
        onInit: function () {
    var oModel = this.getOwnerComponent().getModel("employeeModel");
    console.log(oModel.getData()); // check if data loaded
},

        onItemPress: function(oEvent) {
            var oItem = oEvent.getSource();
            var oCtx = oItem.getBindingContext("employeeModel");
            var sId = oCtx.getProperty("id");
            this.getOwnerComponent().getRouter().navTo("details", { id: sId });
        }

    });
});