sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
     "sap/ui/core/Fragment"
], function (Controller, JSONModel, MessageToast, Fragment) {
    "use strict";

    return Controller.extend("odata.sap.com.odata.controller.View1", {

        
        onInit: function () {
            this._loadData();

            // ALL fields
            var oCreateModel = new JSONModel({
                ID: "",
                Name: "",
                Description: "",
                ReleaseDate: "",
                Rating: "",
                Price: ""
            });
            
            this.getView().setModel(oCreateModel, "createModel");
        },

        //  Load Data
        _loadData: function () {
            var oModel = this.getOwnerComponent().getModel();

            oModel.read("/Products", {
                success: function (oData) {
                    var oJsonModel = new JSONModel(oData);
                    this.getView().setModel(oJsonModel, "LocalModel");
                }.bind(this),

                error: function (oError) {
                    console.log("Error:", oError);
                }
            });
        },

        //  Row Select
        onRowSelect: function (oEvent) {
            var oSelectedItem = oEvent.getSource().getSelectedItem();

            if (!oSelectedItem) return;

            var oContext = oSelectedItem.getBindingContext("LocalModel");
            var oData = oContext.getObject();

            //  Set ALL fields
            this.getView().getModel("createModel").setData({
                ID: oData.ID,
                Name: oData.Name,
                Description: oData.Description,
                ReleaseDate: oData.ReleaseDate,
                Rating: oData.Rating,
                Price: oData.Price
            });
        },

        //  Create
        onPressCreateCall: function () {

            var oCreateData = this.getView().getModel("createModel").getData();

            if (!oCreateData.ID || !oCreateData.Name) {
                MessageToast.show("Please fill required fields");
                return;
            }

            var oModel = this.getOwnerComponent().getModel();
            oModel.bUseBatch = false;

            oModel.create("/Products", oCreateData, {
                success: function () {
                    MessageToast.show("Created Successfully ");

                    this._clearForm();
                    this._loadData();

                }.bind(this),

                error: function (error) {
                    console.log(error);
                    MessageToast.show("Create Failed ");
                }
            });
        },

        //  Update
        onPressUpdate: function () {

            var oData = this.getView().getModel("createModel").getData();

            if (!oData.ID) {
                MessageToast.show("Please select a record");
                return;
            }

            var oModel = this.getOwnerComponent().getModel();
            oModel.bUseBatch = false;

            var sPath = "/Products(" + oData.ID + ")";

            oModel.update(sPath, oData, {
                success: function () {
                    MessageToast.show("Updated Successfully ");

                    this._clearForm();
                    this._loadData();

                }.bind(this),

                error: function (err) {
                    console.log(err);
                    MessageToast.show("Update Failed");
                }
            });
        },

        //  Delete
        onPressDelete: function () {

            var oTable = this.byId("idMyTable");
            var oSelectedItem = oTable.getSelectedItem();

            if (!oSelectedItem) {
                MessageToast.show("Select a row first");
                return;
            }

            var oContext = oSelectedItem.getBindingContext("LocalModel");
            var oData = oContext.getObject();

            var oModel = this.getOwnerComponent().getModel();
            oModel.bUseBatch = false;

            var sPath = "/Products(" + oData.ID + ")";

            oModel.remove(sPath, {
                success: function () {
                    MessageToast.show("Deleted Successfully");

                    this._clearForm();
                    this._loadData();

                }.bind(this),

                error: function (err) {
                    console.log(err);
                    MessageToast.show("Delete Failed");
                }
            });
        },

        //  Clear Form
        _clearForm: function () {
            this.getView().getModel("createModel").setData({
                ID: "",
                Name: "",
                Description: "",
                ReleaseDate: "",
                Rating: "",
                Price: ""
            });

            this.byId("idMyTable").removeSelections(true);
        }

    });
});