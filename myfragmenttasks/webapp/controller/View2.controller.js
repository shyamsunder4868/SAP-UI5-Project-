sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment"
], function(Controller, Fragment) {
    "use strict";

    return Controller.extend("sap.com.task.myfragmenttasks.controller.View2", {

        onInit: function() {
            this.oRouter = this.getOwnerComponent().getRouter();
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

        onNavBack: function() {
            this.oRouter.navTo("view1");
        }

    });
});