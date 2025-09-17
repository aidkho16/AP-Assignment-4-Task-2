require([
      "esri/WebScene",
      "esri/views/SceneView",
	  "esri/widgets/Search",
	  "esri/widgets/Legend",
      "esri/widgets/LayerList",
      "dojo/domReady!"
    ], function(WebScene, SceneView, Search, Legend, LayerList) {

      /*var map = new Map({
        basemap: "streets",
        ground: "world-elevation"
      });*/
      var scene = new WebScene({
        portalItem:{
         id:"8046207c1c214b5587230f5e5f8efc77" 
        }
      });
      
      var view = new SceneView({
        container: "viewDiv",
        map: scene,
		viewingMode:'global',
      });
      
      
	  
	  var searchWidget = new Search({
        view: view
      });

      // Add the search widget to the top right corner of the view
      view.ui.add(searchWidget, {
        position: "top-right"
      });
	  
	    view.when(function() {
	
          // get the first layer in the collection of operational layers in the WebMap
          // when the resources in the MapView have loaded.
        var featureLayer = scene.layers.getItemAt(1);

        var legend = new Legend({
          view: view,
          layerInfos: [{
            layer: featureLayer,
            title: "Major project buildings"
          }]
        });
      
   view.ui.add(legend, "bottom-right");
   });
      
      var layerList = new LayerList({
  view: view
});

      view.ui.add(layerList, "bottom-right");
    });