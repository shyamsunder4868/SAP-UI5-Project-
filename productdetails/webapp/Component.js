sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/odata/v2/ODataModel",
    "sap/com/task/productdetails/model/models"
], (UIComponent, ODataModel, models) => {
    "use strict";

    return UIComponent.extend("sap.com.task.productdetails.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // 1. Call base component init
            UIComponent.prototype.init.apply(this, arguments);

            // 2. Device model
            this.setModel(models.createDeviceModel(), "device");

            // 3. 🔥 MANUAL ODATA MODEL (IMPORTANT FIX)
            var oModel = new ODataModel("/V2/OData/OData.svc/", {
                json: true,
                useBatch: false,
                defaultBindingMode: "TwoWay"
            });

            // 4. Set model with name productModel
            this.setModel(oModel, "productModel");

            // 5. Enable routing
            this.getRouter().initialize();
        }
    });
});