sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, MessageBox, JSONModel) {
    "use strict";

    return Controller.extend("sap.com.task.productdetails.controller.HomePage", {

        onInit: function () {
            this._editMode = false;

            this._dialogModel = new JSONModel({
                ID: "",
                Name: "",
                Description: "",
                Price: "",
                Rating: ""
            });
        },

        _getModel: function () {
            return this.getView().getModel("productModel");
        },

        // ---------------- OPEN ADD DIALOG ----------------
        HP_onAdd: function () {
            this._editMode = false;

            if (!this.HP_oDialog) {
                this.HP_oDialog = sap.ui.xmlfragment(
                    "sap.com.task.productdetails.fragment.AddProduct",
                    this
                );
                this.getView().addDependent(this.HP_oDialog);
                this.HP_oDialog.setModel(this._dialogModel, "dialog");
            }

            this._dialogModel.setData({
                ID: "",
                Name: "",
                Description: "",
                Price: "",
                Rating: ""
            });

            this.HP_oDialog.setTitle("Add Product");
            this.HP_oDialog.open();
        },

        // ---------------- SAVE (CREATE / UPDATE) ----------------
        HP_onSaveProduct: function () {

            var oModel = this._getModel();

            var oPayload = {
                Name: this._dialogModel.getProperty("/Name"),
                Description: this._dialogModel.getProperty("/Description"),
                Price: this._dialogModel.getProperty("/Price"),
                Rating: this._dialogModel.getProperty("/Rating")
            };

            var that = this;

            // ---------------- UPDATE ----------------
            if (this._editMode) {

                var sId = this._dialogModel.getProperty("/ID");

                if (!sId) {
                    MessageBox.error("ID missing");
                    return;
                }

                var sPath = "/Products(" + sId + ")";
                oPayload.ID = sId;

                oModel.update(sPath, oPayload, {
                    success: function () {
                        MessageToast.show("Updated Successfully");
                        that.HP_oDialog.close();
                        oModel.refresh(true);
                    },
                    error: function () {
                        MessageBox.error("Update Failed");
                    }
                });

            }

            // ---------------- CREATE ----------------
            else {

                delete oPayload.ID;

            oModel.bUseBatch = false;
                oModel.create("/Products", oPayload, {
                    success: function () {
                        MessageToast.show("Created Successfully");
                        that.HP_oDialog.close();
                        oModel.refresh(true);
                    },
                    error: function (err) {
                        console.log(err);
                        MessageBox.error("Create Failed");
                    }
                });
            }
        },

        // ---------------- UPDATE BUTTON ----------------
        HP_onUpdate: function () {

            var oTable = this.byId("HP_id_ProductTable");
            var oItem = oTable.getSelectedItem();

            if (!oItem) {
                MessageToast.show("Select a row");
                return;
            }

            var oData = oItem.getBindingContext("productModel").getObject();

            this._editMode = true;

            if (!this.HP_oDialog) {
                this.HP_oDialog = sap.ui.xmlfragment(
                    "sap.com.task.productdetails.fragment.AddProduct",
                    this
                );
                this.getView().addDependent(this.HP_oDialog);
                this.HP_oDialog.setModel(this._dialogModel, "dialog");
            }

            this._dialogModel.setData(oData);

            this.HP_oDialog.setTitle("Update Product");
            this.HP_oDialog.open();
        },

        // ---------------- DELETE ----------------
        HP_onDelete: function () {

            var oTable = this.byId("HP_id_ProductTable");
            var oItem = oTable.getSelectedItem();

            if (!oItem) {
                MessageToast.show("Select a row");
                return;
            }

            var oModel = this._getModel();
            var sPath = oItem.getBindingContext("productModel").getPath();

            MessageBox.confirm("Delete product?", {
                onClose: function (oAction) {
                    if (oAction === "OK") {
                        oModel.remove(sPath, {
                            success: function () {
                                MessageToast.show("Deleted");
                                oModel.refresh(true);
                            },
                            error: function () {
                                MessageBox.error("Delete Failed");
                            }
                        });
                    }
                }
            });
        },

        // ---------------- CLOSE ----------------
        HP_onCancel: function () {
            if (this.HP_oDialog) {
                this.HP_oDialog.close();
            }
        }

    });
});