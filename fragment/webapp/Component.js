sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"   // ✅ FIX ADDED
], function (UIComponent, JSONModel) {
    "use strict";

    return UIComponent.extend("sap.com.fragment.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            // ✅ Load JSON file
            var oModel = new JSONModel();
            oModel.loadData("model/data.json");

            // ✅ Set globally
            this.setModel(oModel);

            // ✅ Enable routing
            this.getRouter().initialize();
        }
    });
});