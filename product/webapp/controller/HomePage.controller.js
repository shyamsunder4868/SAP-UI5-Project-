sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/m/MessageToast",
    "../model/formatter",
    "../utils/Validation",
     "sap/m/MessageBox"
], function (Controller, Fragment, MessageToast, formatter, utils, MessageBox) {

    "use strict";

    return Controller.extend("sap.com.task.product.controller.HomePage", {

        formatter: formatter,

        onInit: function () {
            this.oModel = this.getOwnerComponent().getModel();
            this.oDialog = null;
            this._editPath = null;

            var oViewModel = new sap.ui.model.json.JSONModel({
                isEdit: false
            });
            this.getView().setModel(oViewModel, "viewModel");
        },

        //  ADD 
        onAdd: function () {
            this._editPath = null;
            this.getView().getModel("viewModel").setProperty("/isEdit", false);
            this.clearFields();
            this.openDialog();
            this.byId("HP_id_Table").removeSelections(true);
        },

        //  EDIT 
        onEdit: function () {
            const oItem = this.byId("HP_id_Table").getSelectedItem();
            if (!oItem) {
                MessageToast.show("Select a row");
                return;
            }
            const oContext = oItem.getBindingContext();
            this._editPath = oContext.getPath();
            const data = oContext.getObject();

            this.getView().getModel("viewModel").setProperty("/isEdit", true);

            this.openDialog().then(() => {
                sap.ui.getCore().byId("HP_id_ID").setValue(data.ID);
                sap.ui.getCore().byId("HP_id_Name").setValue(data.Name);
                sap.ui.getCore().byId("HP_id_Description").setValue(data.Description);
                sap.ui.getCore().byId("HP_id_Rating").setValue(data.Rating);
                sap.ui.getCore().byId("HP_id_Price").setValue(data.Price);
            });
        },

        //  SAVE 
        onSave: function () {

            // PREVENT MULTIPLE CLICKS
            if (this.getView().getBusy()) {
                return;
            }

            const payload = this.getFormData();
            if (!payload) return;

            payload.Price = payload.Price.toString();

            this.oModel.bUseBatch = false;

            // START BUSY
            this.getView().setBusy(true);

            if (!this._editPath) {

                this.oModel.create("/Products", payload, {
                    success: () => {
                        MessageToast.show("Created Successfully");
                        this.getView().setBusy(false); //  STOP BUSY
                        this.afterSave();
                    },
                    error: (e) => {
                        console.log(e);
                        this.getView().setBusy(false); // STOP BUSY
                        MessageToast.show("Create Failed");
                    }
                });

            } else {

                const fullPayload = {
                    ID: payload.ID,
                    Name: payload.Name,
                    Description: payload.Description,
                    Rating: payload.Rating,
                    Price: payload.Price.toString(),
                };

                this.oModel.update(this._editPath, fullPayload, {
                    success: () => {
                        MessageToast.show("Updated Successfully");
                        this.getView().setBusy(false); // STOP BUSY
                        this.afterSave();
                    },
                    error: () => {
                        this.getView().setBusy(false); //  STOP BUSY
                        MessageToast.show("Update Failed");
                    }
                });
            }
        },

        // DELETE 
     onDelete: function () {

    const oItem = this.byId("HP_id_Table").getSelectedItem();

    if (!oItem) {
        MessageToast.show("Select a row");
        return;
    }

    const path = oItem.getBindingContext().getPath();
    // this.byId("HP_id_Table").removeSelections(true);

    //CONFIRMATION DIALOG
    sap.m.MessageBox.confirm("Are you sure you want to delete this product?", {
        title: "Confirm Delete",
        actions: [sap.m.MessageBox.Action.YES, sap.m.MessageBox.Action.NO],
        emphasizedAction: sap.m.MessageBox.Action.YES,

        onClose: (oAction) => {

            if (oAction === sap.m.MessageBox.Action.YES) {

                
                this.oModel.remove(path, {
                    success: () => {
                        MessageToast.show("Deleted Successfully");
                        this.oModel.refresh(true);
                    },
                    error: () => {
                        MessageToast.show("Delete Failed");
                    }
                });
                this.byId("HP_id_Table").removeSelections(true);
            }
          
        }
    });
},

        onRatingLiveChange: function (oEvent) {
            const input = oEvent.getSource();
            let val = input.getValue();

            val = val.replace(/\D/g, "");
            input.setValue(val);

            if (val && Number(val) >= 1 && Number(val) <= 5) {
                input.setValueState("None");
            }
        },

        //  DIALOG 
        openDialog: function () {

            if (!this.oDialog) {

                return Fragment.load({
                    name: "sap.com.task.product.fragment.ProductDialog",
                    controller: this
                }).then((oDialog) => {

                    this.oDialog = oDialog;
                    this.getView().addDependent(oDialog);
                    oDialog.open();

                    return oDialog;
                });

            } else {
                this.oDialog.open();
                return Promise.resolve(this.oDialog);
            }
        },

        //  LIVE VALIDATION 

        onIdLiveChange: function (oEvent) {
           utils._gloIdLiveChange(oEvent)
        },

        onNameLiveChange: function (oEvent) {
            utils._gloNameLiveChange(oEvent)
        },
        onRatingLiveChange: function(oEvent){
        utils._gloRatingLiveChange(oEvent)
        },
        onPriceLiveChange: function (oEvent) {
            utils._gloPriceLiveChange(oEvent)
        },

      getFormData: function () {

    const id = sap.ui.getCore().byId("HP_id_ID");
    const name = sap.ui.getCore().byId("HP_id_Name");
    const desc = sap.ui.getCore().byId("HP_id_Description");
    const rating = sap.ui.getCore().byId("HP_id_Rating");
    const price = sap.ui.getCore().byId("HP_id_Price");

    [id, name, rating, price].forEach(i => i.setValueState("None"));

    // ID 
    const idVal = id.getValue();

    if (idVal === "" || isNaN(idVal) || idVal.length > 8) {
        id.setValueState("Error");
        MessageToast.show("Enter valid ID (only number, max 8 digits)");
        return null;
    }

    //  NAME 
    const nameVal = name.getValue();

    if (nameVal === "" || nameVal.length > 30) {
        name.setValueState("Error");
        MessageToast.show("Enter valid Name (max 30 characters)");
        return null;
    }

    //  RATING 
    const ratingVal = rating.getValue();

    if (ratingVal !== "") {
        const r = Number(ratingVal);

        if (r < 1 || r > 5 || r.length>1 ||r===0 || r==="0" || r===""){
            rating.setValueState("Error");
            MessageToast.show("Rating must be between 1 and 5");
            return null;
        }
    }

    //  PRICE
    const priceVal = price.getValue();

    if (priceVal !== "") {

        if (isNaN(priceVal) || priceVal.length > 10 || Number(priceVal) <= 0) {
            price.setValueState("Error");
            MessageToast.show("Enter valid Price (number, max 10 digits)");
            return null;
        }
    }

    //  FINAL DATA 
    return {
        ID: Number(idVal),
        Name: nameVal,
        Description: desc.getValue() || "",
        Rating: ratingVal ? Number(ratingVal) : 0,
        Price: priceVal ? Number(priceVal) : 0
    };
},

        //  CLEAR 
        clearFields: function () {

            [
                "HP_id_ID",
                "HP_id_Name",
                "HP_id_Description",
                "HP_id_Rating",
                "HP_id_Price"
            ].forEach(id => {
                const el = sap.ui.getCore().byId(id);
                if (el) {
                    el.setValue("");
                    el.setValueState("None");
                }
            });
        },

        //  AFTER SAVE 
        afterSave: function () {
            this.oModel.refresh(true);
            this.oDialog.close();
            this.clearFields();

            this.getView().getModel("viewModel").setProperty("/isEdit", false);

            this._editPath = null;
            this.byId("HP_id_Table").removeSelections(true);
        },

        onClose: function () {
            this.oDialog.close();
        },

        onRowPress: function (oEvent) {
            const id = oEvent.getSource().getBindingContext().getProperty("ID");

            this.getOwnerComponent().getRouter()
                .navTo("detail", { ProductID: id });
        }

    });
});