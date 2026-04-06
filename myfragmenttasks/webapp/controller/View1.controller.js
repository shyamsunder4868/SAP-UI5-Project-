sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/model/json/JSONModel"
], function(Controller, Fragment, JSONModel) {
    "use strict";

    return Controller.extend("sap.com.task.myfragmenttasks.controller.View1", {

        onInit: function() {
            // Load local JSON model
            var oModel = new JSONModel(jQuery.sap.getModulePath("sap.com.task.myfragmenttasks.model.data", ".json"));
            this.getView().setModel(oModel, "localData"); // Named model
            this.oRouter = this.getOwnerComponent().getRouter(); // Router instance
        },

        onOpenDialog: function() {
            if (!this._oDialog) {
                Fragment.load({
                    name: "sap.com.task.myfragmenttasks.fragment.myFirstFragment",
                    controller: this
                }).then(dialog => {
                    this.getView().addDependent(dialog);
                    this._oDialog = dialog;
                    dialog.open();
                });
            } else {
                this._oDialog.open();
            }
        },

        onCloseDialog: function() {
            this._oDialog.close();
        },

        onNavToView2: function() {
            this.oRouter.navTo("view2");
        }

    });
});