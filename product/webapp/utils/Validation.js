sap.ui.define(
    [],
    function () {
        "use strict";

        return {

            // ID 
            _gloIdLiveChange: function (oEvent) {
                const input = oEvent.getSource();
                let val = input.getValue();

                // allow only numbers
                val = val.replace(/\D/g, "");

                // max 8 digits
                if (val.length > 8) {
                    input.setValueState("Error");
                    input.setValueStateText("ID max length is 8 digits");
                    val = val.substring(0, 8);
                } else if (val === "") {
                    input.setValueState("Error");
                    input.setValueStateText("ID is required");
                } else {
                    // remove error when valid
                    input.setValueState("None");
                }

                input.setValue(val);
            },

            //  NAME 
            _gloNameLiveChange: function (oEvent) {
                const input = oEvent.getSource();
                let val = input.getValue();

                // allow only alphabets + space
                val = val.replace(/[^a-zA-Z\s]/g, "");

                // max 30 characters
                if (val.length > 30) {
                    input.setValueState("Error");
                    input.setValueStateText("Max 30 characters allowed");
                    val = val.substring(0, 30);
                } else if (val === "") {
                    input.setValueState("Error");
                    input.setValueStateText("Name is required");
                } else {
                    input.setValueState("None");
                }

                input.setValue(val);
            },

            //  PRICE 
            _gloPriceLiveChange: function (oEvent) {
                const input = oEvent.getSource();
                let val = input.getValue();

                // allow only numbers
                val = val.replace(/\D/g, "");

                // max 10 digits
                if (val.length > 10) {
                    val = val.substring(0, 10);
                    input.setValueState("Error");
                    input.setValueStateText("Max 10 digits allowed");
                } else if (val === "") {
                    input.setValueState("Error");
                    input.setValueStateText("Price is required");
                } else if (Number(val) <= 0) {
                    input.setValueState("Error");
                    input.setValueStateText("Price must be greater than 0");
                } else {
                    input.setValueState("None");
                }

                input.setValue(val);
            },
            _gloRatingLiveChange: function (oEvent) {
                const input = oEvent.getSource();
                let val = input.getValue();

                // allow only numbers
                val = val.replace(/\D/g, "");

                // allow only single digit
                if (val.length > 1) {
                    val = val.substring(0, 1);
                }

                input.setValue(val);

                if (val === "") {
                    input.setValueState("Error");
                    input.setValueStateText("Rating is required");
                } else if (Number(val) < 1 || Number(val) > 5) {
                    input.setValueState("Error");
                    input.setValueStateText("Rating must be between 1 and 5");
                } else {
                    input.setValueState("None");
                }
            },

        };
    }
);