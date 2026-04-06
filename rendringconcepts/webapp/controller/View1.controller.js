    sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function(Controller) {
  "use strict";

    return Controller.extend("sap.com.task.rendringconcepts.controller.View1", {


    // =========================
    // 1. onInit (RUNS FIRST)
    // =========================
    onInit: function() {
        debugger
      console.log("1. onInit called");

      // create a variable (data)
      this.studentName = "Shyam";

      // set data to UI
      this.getView().byId("text").setText("Student: " + this.studentName);
    },

    // =========================
    // 2. onBeforeRendering
    // =========================
    onBeforeRendering: function() {
debugger
      console.log("2. onBeforeRendering called");

      // update data before UI shows
      this.studentName = "Shyam Updated";

      this.getView().byId("text").setText("Before Render: " + this.studentName);
    },

    // =========================
    // 3. onAfterRendering
    // =========================
onAfterRendering: function() {
  debugger;
  console.log("3. onAfterRendering called");

  var oText = this.getView().byId("text");

  // Wait for 4 seconds (4000 milliseconds)
  setTimeout(function() {
    oText.$().css("color", "green"); // change color after delay
  }, 4000);

},

    // =========================
    // 4. onExit
    // =========================
    onExit: function() {
    debugger
      console.log("4. onExit called");
      // cleanup example
      this.studentName = null;
    },

    // =========================
    // BUTTON CLICK
    // =========================
    onPress: function() {
      this.getView().byId("text").setText("Button Clicked!");
    }

  });
});