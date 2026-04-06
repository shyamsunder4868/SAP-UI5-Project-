sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "../model/formatter" 
], function (Controller, JSONModel, MessageToast, ViewFormatter) {
    "use strict";

    return Controller.extend("sap.com.fragment.controller.View1", {

        formatter: ViewFormatter,

        // ADD USER
        onAdd: function () {
            if (!this._dialog) {
                this._dialog = sap.ui.xmlfragment(
                    "sap.com.fragment.fragment.myFragment",
                    this
                );
                this.getView().addDependent(this._dialog);
            }

            var oEmptyData = {
                name: "",
                id: "",
                email: "",
                age: "",
                city: "",
                price: ""
            };

            var oDialogModel = new JSONModel(oEmptyData);
            this._dialog.setModel(oDialogModel);

            this._editPath = null; // Important
            this._dialog.open();
        },

        // EDIT USER
        onEdit: function () {
            var oSelected = this.byId("userTable").getSelectedItem();

            if (!oSelected) {
                MessageToast.show("Select a row first!");
                return;
            }

            this._editPath = oSelected.getBindingContext().getPath();

            var oData = Object.assign({}, oSelected.getBindingContext().getObject());
            this._openDialog(oData);
        },

        // DELETE USER
        onDelete: function () {
            var oSelected = this.byId("userTable").getSelectedItem();

            if (!oSelected) {
                MessageToast.show("Select a row first!");
                return;
            }

            var oModel = this.getView().getModel();
            var aUsers = oModel.getProperty("/users");

            var iIndex = oSelected.getBindingContext().getPath().split("/")[2];

            aUsers.splice(iIndex, 1);
            oModel.setProperty("/users", aUsers);
        },

        // OPEN DIALOG (COMMON)
        _openDialog: function (oData) {
            if (!this._dialog) {
                this._dialog = sap.ui.xmlfragment(
                    "sap.com.fragment.fragment.myFragment",
                    this
                );
                this.getView().addDependent(this._dialog);
            }

            var oDialogModel = new JSONModel(oData);
            this._dialog.setModel(oDialogModel);

            this._dialog.open();
        },

        //SAVE (ADD + EDIT)
        onSave: function () {
            var oDialogModel = this._dialog.getModel();
            var oData = oDialogModel.getData();

            var oModel = this.getView().getModel();
            var aUsers = oModel.getProperty("/users");

            if (this._editPath) {
                oModel.setProperty(this._editPath, oData);
                this._editPath = null;
            } else {
                aUsers.push(oData);
                oModel.setProperty("/users", aUsers);
            }

            this._dialog.close();
        },

        // CLOSE DIALOG
        onCloseDialog: function () {
            this._dialog.close();
        },

        // NAVIGATION
        onCheckDetails: function (oEvent) {
            var oContext = oEvent.getSource().getBindingContext();
            var oData = oContext.getObject();

            this.getOwnerComponent().getRouter().navTo("RouteView2", {
                userId: oData.id
            });
        }

    });
});