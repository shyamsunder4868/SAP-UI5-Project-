sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function(Controller, JSONModel) {
    "use strict";

    return Controller.extend("sap.com.task.routingapp.controller.DetailsPage", {

        onInit: function() {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("details").attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function(oEvent) {
            var sId = oEvent.getParameter("arguments").id;
            var oModel = this.getView().getModel("employeeModel");
            var oEmp = oModel.getProperty("/employees").find(e => e.id == sId);
            this.getView().setModel(new JSONModel(oEmp));
        },

        onEdit: function() {
            var sId = this.getView().getModel().getProperty("/id");
            this.getOwnerComponent().getRouter().navTo("edit", { id: sId });
        },

        onBack: function() {
            window.history.back();
        }
    });
});