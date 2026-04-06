sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function(Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("sap.com.task.routingapp.controller.EditPage", {

        onInit: function() {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("edit").attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function(oEvent) {
            var sId = oEvent.getParameter("arguments").id;
            var oModel = this.getView().getModel("employeeModel");
            var oEmp = oModel.getProperty("/employees").find(e => e.id == sId);
            this.getView().setModel(new JSONModel(Object.assign({}, oEmp))); // copy for two-way binding
            this._employeeIndex = oModel.getProperty("/employees").findIndex(e => e.id == sId);
        },

        onSave: function() {
            var oEdited = this.getView().getModel().getData();
            if (!oEdited.name || !oEdited.city) {
                MessageToast.show("Please fill required fields");
                return;
            }
            var oModel = this.getView().getModel("employeeModel");
            oModel.getProperty("/employees")[this._employeeIndex] = oEdited;
            oModel.refresh(true);
            this.getOwnerComponent().getRouter().navTo("details", { id: oEdited.id }, true);
        },

        onBack: function() {
            window.history.back();
        }

    });
});