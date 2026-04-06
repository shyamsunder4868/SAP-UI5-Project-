sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("sap.com.task.dashboard.controller.View1", {

        onInit: function () {

            var oModel = this.getOwnerComponent().getModel();

            if (!oModel) {
                console.error("Model not found");
                return;
            }

            this._calculateCounts(oModel);

            oModel.attachRequestCompleted(function () {
                this._calculateCounts(oModel);
            }.bind(this));
        },

        _calculateCounts: function (oModel) {

            var aEmployees = oModel.getProperty("/employees");

            if (!aEmployees || aEmployees.length === 0) {
                return;
            }

            oModel.setProperty("/totalEmployees", aEmployees.length);

            oModel.setProperty("/activeEmployees",
                aEmployees.filter(e => e.status === "Active").length
            );

            oModel.setProperty("/inactiveEmployees",
                aEmployees.filter(e => e.status === "Inactive").length
            );
        },

        // CLICK EVENT ON CHART
       onSelectData: function (oEvent) {

    var oData = oEvent.getParameter("data")[0].data;

    // Correct way
    var sName = oData["Employee"];
    var iSalary = oData["Salary"];

    sap.m.MessageToast.show(
        "Employee: " + sName + " | Salary: " + iSalary
    );
}

    });
});