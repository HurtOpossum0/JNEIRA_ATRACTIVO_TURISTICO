var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_comunas_biobio_2 = new ol.format.GeoJSON();
var features_comunas_biobio_2 = format_comunas_biobio_2.readFeatures(json_comunas_biobio_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_comunas_biobio_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_comunas_biobio_2.addFeatures(features_comunas_biobio_2);
var lyr_comunas_biobio_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_comunas_biobio_2, 
                style: style_comunas_biobio_2,
                popuplayertitle: 'comunas_biobio',
                interactive: true,
                title: '<img src="styles/legend/comunas_biobio_2.png" /> comunas_biobio'
            });
var format_Indicadores_barrios_AMC_3 = new ol.format.GeoJSON();
var features_Indicadores_barrios_AMC_3 = format_Indicadores_barrios_AMC_3.readFeatures(json_Indicadores_barrios_AMC_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Indicadores_barrios_AMC_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Indicadores_barrios_AMC_3.addFeatures(features_Indicadores_barrios_AMC_3);
var lyr_Indicadores_barrios_AMC_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Indicadores_barrios_AMC_3, 
                style: style_Indicadores_barrios_AMC_3,
                popuplayertitle: 'Indicadores_barrios_AMC',
                interactive: true,
                title: '<img src="styles/legend/Indicadores_barrios_AMC_3.png" /> Indicadores_barrios_AMC'
            });
var format_atractivos_turisticos_4 = new ol.format.GeoJSON();
var features_atractivos_turisticos_4 = format_atractivos_turisticos_4.readFeatures(json_atractivos_turisticos_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_atractivos_turisticos_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_atractivos_turisticos_4.addFeatures(features_atractivos_turisticos_4);
var lyr_atractivos_turisticos_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_atractivos_turisticos_4, 
                style: style_atractivos_turisticos_4,
                popuplayertitle: 'atractivos_turisticos',
                interactive: true,
    title: 'atractivos_turisticos<br />\
    <img src="styles/legend/atractivos_turisticos_4_0.png" /> Universidad de Concepción<br />\
    <img src="styles/legend/atractivos_turisticos_4_1.png" /> Teatro BioBio<br />\
    <img src="styles/legend/atractivos_turisticos_4_2.png" /> Playa Tres Pinos<br />\
    <img src="styles/legend/atractivos_turisticos_4_3.png" /> Playa Punta De Parra<br />\
    <img src="styles/legend/atractivos_turisticos_4_4.png" /> Playa El Morro<br />\
    <img src="styles/legend/atractivos_turisticos_4_5.png" /> Playa Dichato<br />\
    <img src="styles/legend/atractivos_turisticos_4_6.png" /> Playa Bellavista<br />\
    <img src="styles/legend/atractivos_turisticos_4_7.png" /> Playa  Pingueral<br />\
    <img src="styles/legend/atractivos_turisticos_4_8.png" /> Parque Zoológico Concepción<br />\
    <img src="styles/legend/atractivos_turisticos_4_9.png" /> Parque Ecuador Concepción<br />\
    <img src="styles/legend/atractivos_turisticos_4_10.png" /> Museo de Historia Natural de Concepción<br />\
    <img src="styles/legend/atractivos_turisticos_4_11.png" /> Monitor Huáscar<br />\
    <img src="styles/legend/atractivos_turisticos_4_12.png" /> Mirador Puerto Lirquén<br />\
    <img src="styles/legend/atractivos_turisticos_4_13.png" /> Mirador Lirquén<br />\
    <img src="styles/legend/atractivos_turisticos_4_14.png" /> Mina Chiflón Del Diablo<br />\
    <img src="styles/legend/atractivos_turisticos_4_15.png" /> Mallplaza El Trébol<br />\
    <img src="styles/legend/atractivos_turisticos_4_16.png" /> Mall Mirador BioBio<br />\
    <img src="styles/legend/atractivos_turisticos_4_17.png" /> Mall Del Centro Concepción<br />\
    <img src="styles/legend/atractivos_turisticos_4_18.png" /> Laguna Pingueral<br />\
    <img src="styles/legend/atractivos_turisticos_4_19.png" /> Iglesia Nuestra Señora De La Candelaria<br />\
    <img src="styles/legend/atractivos_turisticos_4_20.png" /> Fuerte López de Alcázar<br />\
    <img src="styles/legend/atractivos_turisticos_4_21.png" /> Catedral Metropolitana de la Santísima Inmaculada Concepción<br />\
    <img src="styles/legend/atractivos_turisticos_4_22.png" /> Casino Marina Del Sol<br />\
    <img src="styles/legend/atractivos_turisticos_4_23.png" /> <br />' });
var format_atracticos_Tpoligono_5 = new ol.format.GeoJSON();
var features_atracticos_Tpoligono_5 = format_atracticos_Tpoligono_5.readFeatures(json_atracticos_Tpoligono_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_atracticos_Tpoligono_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_atracticos_Tpoligono_5.addFeatures(features_atracticos_Tpoligono_5);
var lyr_atracticos_Tpoligono_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_atracticos_Tpoligono_5, 
                style: style_atracticos_Tpoligono_5,
                popuplayertitle: 'atracticos_Tpoligono',
                interactive: true,
                title: '<img src="styles/legend/atracticos_Tpoligono_5.png" /> atracticos_Tpoligono'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_comunas_biobio_2.setVisible(true);lyr_Indicadores_barrios_AMC_3.setVisible(true);lyr_atractivos_turisticos_4.setVisible(true);lyr_atracticos_Tpoligono_5.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_GoogleSatellite_1,lyr_comunas_biobio_2,lyr_Indicadores_barrios_AMC_3,lyr_atractivos_turisticos_4,lyr_atracticos_Tpoligono_5];
lyr_comunas_biobio_2.set('fieldAliases', {'CUT_REG': 'CUT_REG', 'CUT_PROV': 'CUT_PROV', 'CUT_COM': 'CUT_COM', 'REGION': 'REGION', 'PROVINCIA': 'PROVINCIA', 'COMUNA': 'COMUNA', 'SUPERFICIE': 'SUPERFICIE', });
lyr_Indicadores_barrios_AMC_3.set('fieldAliases', {'Id': 'Id', 'Nombre': 'Nombre', 'Area': 'Area', 'hab_m2': 'hab_m2', 'Sum_Poblac': 'Sum_Poblac', 'av_hab': 'av_hab', 'Long_tLic': 'Long_tLic', 'Long_tNLic': 'Long_tNLic', 'Suma_Trans': 'Suma_Trans', 'porc_cober': 'porc_cober', 'Distance': 'Distance', 'LongcicloK': 'LongcicloK', 'Long_rvial': 'Long_rvial', });
lyr_atractivos_turisticos_4.set('fieldAliases', {'id': 'id', 'lugar': 'lugar', 'Comuna': 'Comuna', 'X': 'X', 'Y': 'Y', 'Horario': 'Horario', 'VIDEO': 'VIDEO', });
lyr_atracticos_Tpoligono_5.set('fieldAliases', {'id': 'id', 'lugar': 'lugar', 'comuna': 'comuna', 'X': 'X', 'Y': 'Y', 'Horario': 'Horario', });
lyr_comunas_biobio_2.set('fieldImages', {'CUT_REG': 'TextEdit', 'CUT_PROV': 'TextEdit', 'CUT_COM': 'TextEdit', 'REGION': 'TextEdit', 'PROVINCIA': 'TextEdit', 'COMUNA': 'TextEdit', 'SUPERFICIE': 'TextEdit', });
lyr_Indicadores_barrios_AMC_3.set('fieldImages', {'Id': 'Range', 'Nombre': 'TextEdit', 'Area': 'TextEdit', 'hab_m2': 'TextEdit', 'Sum_Poblac': 'Range', 'av_hab': 'TextEdit', 'Long_tLic': 'TextEdit', 'Long_tNLic': 'TextEdit', 'Suma_Trans': 'TextEdit', 'porc_cober': 'TextEdit', 'Distance': 'TextEdit', 'LongcicloK': 'TextEdit', 'Long_rvial': 'TextEdit', });
lyr_atractivos_turisticos_4.set('fieldImages', {'id': 'TextEdit', 'lugar': 'TextEdit', 'Comuna': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Horario': 'TextEdit', 'VIDEO': 'TextEdit', });
lyr_atracticos_Tpoligono_5.set('fieldImages', {'id': 'TextEdit', 'lugar': 'TextEdit', 'comuna': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Horario': 'TextEdit', });
lyr_comunas_biobio_2.set('fieldLabels', {'CUT_REG': 'no label', 'CUT_PROV': 'no label', 'CUT_COM': 'no label', 'REGION': 'no label', 'PROVINCIA': 'no label', 'COMUNA': 'no label', 'SUPERFICIE': 'no label', });
lyr_Indicadores_barrios_AMC_3.set('fieldLabels', {'Id': 'no label', 'Nombre': 'no label', 'Area': 'no label', 'hab_m2': 'no label', 'Sum_Poblac': 'no label', 'av_hab': 'no label', 'Long_tLic': 'no label', 'Long_tNLic': 'no label', 'Suma_Trans': 'no label', 'porc_cober': 'no label', 'Distance': 'no label', 'LongcicloK': 'no label', 'Long_rvial': 'no label', });
lyr_atractivos_turisticos_4.set('fieldLabels', {'id': 'hidden field', 'lugar': 'inline label - always visible', 'Comuna': 'inline label - always visible', 'X': 'inline label - always visible', 'Y': 'inline label - always visible', 'Horario': 'inline label - always visible', 'VIDEO': 'hidden field', });
lyr_atracticos_Tpoligono_5.set('fieldLabels', {'id': 'hidden field', 'lugar': 'inline label - always visible', 'comuna': 'inline label - always visible', 'X': 'inline label - always visible', 'Y': 'inline label - always visible', 'Horario': 'inline label - always visible', });
lyr_atracticos_Tpoligono_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});