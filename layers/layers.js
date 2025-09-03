var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BUILDINGBLOCKS_1 = new ol.format.GeoJSON();
var features_BUILDINGBLOCKS_1 = format_BUILDINGBLOCKS_1.readFeatures(json_BUILDINGBLOCKS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BUILDINGBLOCKS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BUILDINGBLOCKS_1.addFeatures(features_BUILDINGBLOCKS_1);
var lyr_BUILDINGBLOCKS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BUILDINGBLOCKS_1, 
                style: style_BUILDINGBLOCKS_1,
                popuplayertitle: 'BUILDING BLOCKS',
                interactive: true,
    title: 'BUILDING BLOCKS<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_0.png" /> BC ROY HALL<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_1.png" /> BC ROY HOSPITAL<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_2.png" /> BOUNDARY<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_3.png" /> BRH<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_4.png" /> GYAN GHOSH STADIUM<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_5.png" /> LBS<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_6.png" /> LLR<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_7.png" /> MAIN BUILDING<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_8.png" /> MMM<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_9.png" /> MS<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_10.png" /> NALANDA COMPLEX<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_11.png" /> TATA STELL COMPLEX<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_12.png" /> TECH MARKET<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_13.png" /> TOAT<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_14.png" /> TSG GYMKHANA<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_15.png" /> TSG LAKE AND PARK<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_16.png" /> TSG SWIMMING POOL<br />\
    <img src="styles/legend/BUILDINGBLOCKS_1_17.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_BUILDINGBLOCKS_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_BUILDINGBLOCKS_1];
lyr_BUILDINGBLOCKS_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_BUILDINGBLOCKS_1.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_BUILDINGBLOCKS_1.set('fieldLabels', {'id': 'no label', 'Name': 'inline label - always visible', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_BUILDINGBLOCKS_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});