sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/com/fragment/model/formatter" 
], function (Controller, JSONModel, formatter) {
    "use strict";

    return Controller.extend("sap.com.fragment.controller.View2", {
         formatter: formatter,
        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("RouteView2").attachPatternMatched(this._onObjectMatched, this);
        },
        
        _onObjectMatched: function (oEvent) {
            var sUserId = oEvent.getParameter("arguments").userId;

            var oModel = this.getOwnerComponent().getModel();
            var aUsers = oModel.getProperty("/users");

            //  SAFETY CHECK (IMPORTANT)
            if (!aUsers) {
                return;
            }

            var oSelectedUser = aUsers.find(function (user) {
                return user.id === sUserId;
            });

            var oNewModel = new JSONModel(oSelectedUser);
            this.getView().setModel(oNewModel, "LocalModel");
        },

        onBack: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView1");
        }

    });
});