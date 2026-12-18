// English edition of the HVAC specification app (hvac_spec_app.html).
// Keys = item ids in HVAC_SPECS. Placeholders {{...}} and Korean-law names ending in "(Korea)"
// must stay exactly as written: the app replaces them (project values, overseas mode).
var SPEC_EN = { cats: {}, items: {} };

SPEC_EN.cats = {
  general: 'General Specifications',
  aircon: 'Air Conditioning & Heating Equipment',
  ventilation: 'Ventilation Equipment',
  heatingsource: 'Heat Source & Plumbing Equipment',
  plumbing_mech: 'Water Supply & Mechanical Room',
  piping: 'Piping',
  insulation: 'Insulation',
  duct: 'Ductwork',
  sanitary: 'Plumbing Fixtures',
  autocontrol: 'Automatic Controls',
  metalwork_paint: 'Metalwork & Painting',
  antivib: 'Vibration, Seismic & Noise Control',
  tab: 'Testing, Adjusting & Balancing (TAB)',
};

SPEC_EN.items.general_01 = { name: 'General Specifications', content: `1. General Specifications

1.1 Project Overview
This work covers the assembly and installation of HVAC and plumbing systems and all associated equipment supplied by the Contractor for the {{PROJ_NAME}} project, including receipt and inspection of incoming materials and equipment under the supervision of the Owner's representative, storage and management of received materials, transportation, assembly at designated locations, installation in consideration of the characteristics of each equipment, and all required tests.

1.2 Scope and Location of Work
{{SCOPE_LIST}}Location : {{LOCATION}}

1.3 Application
1) These specifications apply to the building mechanical works of this project.
2) Except where governed by applicable laws or separately specified standards, all work shall be executed in accordance with these specifications together with the design documents (drawings, specifications, design criteria, etc.).
3) Matters not specified herein shall follow the Korean Construction Specification for Building Mechanical Works (KCS 31) and the standard specifications of the bidding documents; electrical works shall follow the standard specifications for building services (electrical).
{{INTL_NOTE}}
1.4 Order of Precedence
1) Where these specifications differ from the standard specifications, these specifications shall govern.
2) Where these specifications differ from the drawings, the Owner's interpretation shall govern.
3) Where the methods, materials or products indicated in these specifications, drawings or standard specifications cannot be implemented, the Contractor shall report the reason to the Owner and obtain approval of an alternative before proceeding.

1.5 Queries
Any doubt regarding these specifications shall be discussed with the Owner; in case of differing opinions, the Contractor shall reach a decision in consultation with the Owner.

1.6 Schedule
Before commencement, the Contractor shall prepare and submit the overall and detailed work schedules for the Owner's approval.

1.7 Method Statement
1) The Contractor shall prepare a detailed method statement covering material procurement, use of equipment and other necessary matters, and obtain the Owner's approval before commencement.
2) The method statement shall specifically describe the working methods and equipment for hazardous works such as delivery and installation of heavy equipment.

1.8 Shop Drawings and Fabrication Drawings
1) Where the Owner deems drawings necessary for fabrication or installation, or where dimensions or shapes on the drawings must be changed due to design changes or minor changes, the Contractor shall obtain approval as instructed by the Owner before fabrication and installation.
2) For major equipment, fabrication drawings, fabrication schedules and technical specifications shall be submitted for the Owner's approval before fabrication.

1.9 Equipment and Materials
1) Equipment and materials shall be new and comply with KS standards; items without a KS standard shall be officially certified products or top-quality products manufactured equivalent to KS standards.
2) Technical data such as specifications, catalogues and samples of major materials and equipment shall be submitted for the Owner's approval.
3) Inspection of materials shall in principle be carried out for each item, and test materials shall be of the specification instructed by the Owner.
4) Items failing inspection shall be removed from site immediately; where unavoidable, the reason and the planned removal date shall be submitted for the Owner's approval.
5) For future maintenance, the same type of product shall be standardized and unified in specification.

1.10 Tests and Inspections
1) Test and inspection methods shall follow applicable regulations and Korean Industrial Standards (KS), and any other applicable standards.
2) Test certificates from accredited institutions shall be submitted for major equipment; tests other than those by accredited institutions shall be witnessed by the Owner.
3) Tests and inspections of equipment, materials and workmanship shall be carried out at the stages specified in the project specifications. Tests may be omitted for items accepted by the manufacturer's test certificates or for minor matters approved by the Owner.

1.11 Fabrication of Products
1) The Contractor shall fabricate products in accordance with the drawings, specifications, KS standards and applicable regulations, verifying the site electrical and mechanical systems to ensure compatibility.
2) Approval of fabrication drawings
   (1) The Contractor shall survey the installation site in advance and submit fabrication drawings, equipment data sheets and fabrication schedules for the Owner's approval.
   (2) Even if fabricated according to approved drawings, products unsuitable for site conditions shall be re-fabricated.
3) Material inspection
   (1) Major materials shall be used after the Owner's approval.
   (2) Samples and test certificates shall be submitted.
4) Accident prevention: Safety measures shall be taken during delivery of products to site to prevent accidents.
5) Commissioning: After installation, equipment shall be test-run without defects, and technical training shall be provided to the operating staff.
6) As-built submittals: After installation, fabrication drawings and operation and maintenance manuals shall be submitted.
7) Spare parts: Spare parts and special tools required for maintenance shall be supplied.
8) Tests and inspections
   (1) Tests and inspections shall be carried out in accordance with KS and applicable regulations, and test reports from testing institutions shall be submitted.
   (2) Costs of tests and inspections shall be borne by the Contractor.

1.12 Witnessing and Inspection of Work
1) Work in concealed or buried locations, or where equipment for special functions is assembled and installed, shall be executed in the presence of the Owner, and color photographs shall be taken and submitted.
2) In addition, work that cannot easily be inspected after completion, or where multiple components are assembled and installed, shall be inspected.
3) Commissioning (by system and overall) shall be carried out in the presence of the Owner.
4) Inspections shall be obtained for each stage of work, and all preparations required for inspection shall be agreed with the Owner in advance.
5) Inspection methods and criteria shall follow the relevant sections of each work.

1.13 Workmanship and Coordination with Other Trades
1) The work shall comply with these specifications, the design documents and all applicable regulations, and shall follow the Owner's instructions.
2) The Contractor shall review the work thoroughly so that the functions indicated in the design documents (including specifications) are fully achieved.
3) Work related to other trades such as architectural and electrical works shall be coordinated in advance so that nothing is omitted, the schedules of other trades are not disrupted, and no defects are caused to other works.
4) Before making openings in floors, walls or any building elements, the Contractor shall consult the Owner and confirm there is no effect on the building structure.
5) Air outlets and ceiling access panels related to other trades shall be coordinated with the ceiling finish plan; shop drawings shall be prepared and approved by the Owner before installation.

1.14 Permits and Applications to Authorities
1) The Contractor shall carry out all permit applications and notifications required for the work and for the use of the building after completion.
2) After completion of permit procedures, all documents issued by authorities and other agencies shall be submitted to the Owner.

1.15 Site Management
1) Site management shall comply with applicable regulations.
2) The Contractor shall supervise the entry of workers and others, maintain discipline and hygiene of workers, and take particular care to prevent fire, theft, injury, accidents in handling hazardous materials, and industrial accidents.
3) No harm shall be caused by noise, vibration or any other nuisance during construction.
4) At least two fire extinguishers (3 kg or more) shall be placed at every work area.

1.16 Progress Reports and Approval
The Contractor shall prepare and submit progress reports stating work progress, manpower, receipt and issue of materials, inspections and other necessary matters, and any other documents the Owner deems necessary.

1.17 Administrative Submittals
The Contractor shall submit the following documents.
1) Progress reports
2) Piping hydrostatic test reports
3) Duct air-tightness test reports
4) Equipment test certificates
5) Commissioning and balancing reports
6) Other necessary documents

1.18 Construction Photographs
Parts to be concealed during or after construction, parts requiring attention for maintenance, parts difficult to verify from outside, and other parts the Owner deems necessary shall be photographed in color, and an album stating date, project name and location shall be submitted.

1.19 Design Changes
1) In principle, design changes shall not be made by the Contractor without the Owner's approval in accordance with the contract conditions.
2) For design changes, the Contractor shall submit the documents requested by the Owner.

1.20 Minor Changes
Where the location or installation method of equipment and materials, or the routing of piping and ductwork, needs to be changed due to site conditions, the reason shall be submitted to the Owner and work shall proceed after the Owner's approval.

1.21 Care of Facilities and Works
1) The Contractor shall manage all materials and equipment received from the Owner at its own cost to prevent soiling, damage, deterioration and loss, and shall compensate for any damage caused by inadequate management.
2) Equipment and facilities under construction or completed shall be managed at the Contractor's cost to prevent soiling, deterioration and loss, and the Contractor shall compensate for any damage caused by inadequate management.

1.22 Cleaning
1) Piping, ductwork and equipment requiring insulation shall be cleaned of rust, plaster and dust before insulation.
2) Piping, ductwork and tanks to be painted shall be cleaned of rust and plaster with a wire brush and wiped with a clean cloth; areas where paint has peeled shall be repainted in the same color to a glossy finish.
3) All waste and scrap generated on site shall be removed from site immediately at the Contractor's cost, and the work area shall be kept tidy at all times.

1.23 Commissioning and Adjustment
1) After completion of all piping works and before commissioning, the Contractor shall flush all piping at least twice to remove foreign matter and ensure proper operation.
2) After commissioning of all piping systems, the Contractor shall clean the strainer screens.
3) Before commissioning duct systems, all dust and foreign matter inside the ducts shall be completely removed before starting the fans; after commissioning, all filters shall be cleaned.
4) After installation of all HVAC systems, overall commissioning and adjustment and TAB shall be carried out; a TAB plan shall be prepared and submitted before TAB.

1.24 Miscellaneous
1) General and common matters of construction not covered herein shall follow the architectural specifications.
2) Where the Contractor uses any patent in this work, the Contractor shall be fully responsible for it.` };

SPEC_EN.items.equip_install = { name: 'Equipment Installation (General)', content: `Equipment Installation (General Requirements)

1. General
These requirements apply to all mechanical equipment and shall be applied together with the material specifications.

1.1 Basic Requirements
(1) Before installation, a work plan shall be submitted to and agreed with the Owner.
(2) All installation locations shall be checked in advance and prepared before installation; any defect occurring before or after installation shall be repaired or replaced at the Contractor's cost.
(3) All pressure vessels shall be designed, fabricated and tested in accordance with KS or ASME Section VIII.
(4) Lifting lugs shall be provided on all heavy HVAC equipment where required for assembly, installation or maintenance.
(5) The maximum noise level of any equipment shall not exceed 85 dBA at 1 m horizontally from the equipment surface and 1.5 m vertically above the floor on which it is installed.

1.2 Precautions During Installation
(1) When lifting and lowering equipment, attention shall be paid to the center of gravity so that no deformation impairing the accuracy or function of the equipment occurs.
(2) Measures shall be taken to prevent and remove harmful dust, rust, oil, etc. that may impair the process characteristics of the equipment or cause foaming of the internal fluid, and their absence shall be confirmed.

2. General Installation Procedure
2.1 Preparation of Foundation Surface
(1) All oil and foreign matter shall be completely removed from the concrete foundation surface.
(2) Temporary leveling blocks, jacks and temporary liners for alignment shall be smooth with well-matched contact surfaces.
(3) Where leveling plates or liners are installed directly on the foundation concrete without removing the mortar surface, the contact surfaces shall be dressed and rubbed together to fit well.
(4) For mortar pad liners, the foundation surface shall be dressed so that the mortar pad adheres well.
(5) Foundation surfaces to be grouted shall be sufficiently treated and smoothed so that the grout adheres uniformly without delamination.

2.2 Arrangement of Liners and Temporary Setting
(1) Oil and foreign matter shall be removed from the equipment base, the liner surfaces in contact with grout, and the foundation surfaces in contact with grout.
(2) The top level of liners shall be set slightly lower than the installation height to allow later adjustment.
(3) When placing cement mortar pads on the foundation, the foundation surface shall be moistened with water.

2.3 Templates and Fixing of Foundation Bolts
(1) Templates and foundation bolts shall be cleaned of oil, rust and foreign matter. The threads of foundation bolts shall be cleaned of rust, coated with lubricant or corrosion inhibitor, and covered to prevent adhesion of dust.
(2) When filling anchor boxes with concrete or mortar after temporary alignment, it shall be confirmed that the bolt holes are free of foreign matter, and water shall be sprinkled sufficiently without ponding.
(3) Mortar shall be compacted with a rod so that foundation bolts do not tilt or deviate from the center of the bolt holes.
(4) Mortar shall be protected and cured at 5℃ or above and shall not be subjected to loads or impact during curing.
(5) Foundation bolts shall be tightened uniformly after the mortar has sufficiently hardened and alignment has been completed, avoiding uneven tightening.

2.4 Grouting of Base
(1) After alignment, the foundation surface to be grouted shall be confirmed free of oil and foreign matter, moistened, and then grouted.
(2) Where drain pipes are embedded in the grout, they shall be wrapped with thick paper or similar during curing.
(3) Where mortar must be filled between the equipment base and foundation, it shall be packed in fully.

3. Precautions for Mortar Work
(1) Mixing and placing of ordinary cement mortar shall be carried out at 5℃ or above.
(2) Mixing and placing of non-shrink cement mortar shall be carried out at 10~30℃.
(3) Non-shrink cement mortar shall be mixed with a mixer, adding about 70% of the required water first and the remainder gradually to obtain good fluidity.
(4) Placing of non-shrink cement mortar shall be completed within 30 minutes after the start of mixing, and the grout shall not be vibrated more than necessary.` };

SPEC_EN.items.pac = { name: 'PAC (Packaged Air Conditioner)', content: `PAC (Packaged Air Conditioner) Installation

1. General
1.1 Scope
Precision air conditioners and packaged air conditioners consist of a fan, compressor, evaporator, air-cooled condenser, heating coil, humidifier, air filter, casing, air mixing section and other accessories, and provide cooling and dehumidifying, heating and humidifying functions. They shall be equipped with an air filter to remove dust and, considering indoor installation, shall be sufficiently treated against vibration and noise to deliver the specified capacity.

1.2 Related Standards
(1) KS B 6369 : Testing methods for packaged air conditioners
(2) KS C 9306 : Packaged air conditioners
(3) KS B 6141 : Air filter units for ventilation
(4) High-Pressure Gas Safety Control Act (Korea)
(5) Energy Use Rationalization Act (Korea)

2. Materials
2.1 Performance
(1) Cooling and heating capacities shall be not less than those indicated on the drawings.
(2) Products shall have a Korean energy efficiency rating of Grade 1 or 2 or higher.
(3) Products shall comply with KS C 9306 (packaged air conditioners).
(4) The maximum allowable refrigerant piping length and height difference shall comply with the manufacturer's specifications.
(5) The maximum noise level shall not exceed 85 dBA at 1 m horizontally from the equipment surface and 1.5 m vertically above the floor on which it is installed.

2.2 Refrigerant
(1) Environmentally friendly refrigerant (R-410A, R-32 or equivalent or better) shall be used.
(2) Refrigerant charge shall follow the manufacturer's specifications.

2.3 Indoor Unit
(1) Type: The indoor unit shall be of the type indicated on the drawings (ceiling cassette, ceiling concealed ducted, wall mounted, etc.).
(2) The body frame shall be channel or bent profile of at least 3 mm thickness, and external panels shall be steel sheet of at least 1.2 mm thickness.
(3) Casing insulation shall be glass fiber of 25 mm or more with non-combustible coating and glass cloth cover to prevent erosion of fibers by the air stream.
(4) The evaporator shall be of cross-fin tube type with seamless copper or copper alloy tubes in accordance with KS.
(5) Airflow control: Automatic and manual airflow control shall be provided.
(6) Filter: Easily removable washable filters shall be installed.
(7) Drain pan: Corrosion-resistant material, with built-in drain pump or gravity drainage.
(8) Motors shall be totally enclosed and weatherproof.
(9) Electric heating coils shall be controlled in stages according to room conditions.
(10) An equipment control panel and local switch shall be provided.

2.4 Outdoor Unit
(1) The location shall follow the drawings, considering ventilation and noise.
(2) The outdoor unit shall be installed where there is no obstruction within 1,500 mm above it; where obstructions exist, the location may be changed or a separate hood installed by agreement.
(3) It shall be installed at least 3 m away from objects generating strong electromagnetic fields.
(4) It shall be installed on an anti-vibration stand and firmly fixed with bolts.
(5) Measures against rainwater ingress shall be taken.

3. Installation
3.1 General
(1) Before installation, a work plan shall be submitted to and agreed with the Owner.
(2) The location shall follow the drawings, and the manufacturer's installation instructions and drawings shall be fully reviewed before installation.
(3) Equipment shall be transported without impact and protected against damage.
(4) Vibration isolators shall be installed in accordance with the manufacturer's specifications and inspected by the Owner before installation.
(5) Foundations shall follow the equipment manufacturer's requirements.
(6) Connections between the unit and ducts shall use non-combustible canvas or flexible connectors.
(7) Connected piping, ducts and accessories shall not hinder operation and shall be sufficiently supported so that their weight is not imposed directly on the unit.

3.2 Indoor Unit Installation
(1) The unit shall be installed where there are no obstructions near the inlet and outlet and cool or warm air can be evenly distributed throughout the room.
(2) Ceiling-mounted units shall be installed where the structure can withstand at least four times the weight of the unit.
(3) The unit shall be firmly fixed to the ceiling slab or structure with insert bolts.
(4) Level installation shall be verified with a spirit level.
(5) Drain piping shall be installed with a slope of 1/50~1/100, and connection to a common drain shall in principle be via a vertical riser.
(6) For units with drain pumps, the drain pipe may rise within the height range indicated on the drawings.

3.3 Outdoor Unit Installation
(1) The unit shall be installed on anti-vibration pads or an anti-vibration stand.
(2) It shall be firmly fixed with anchor bolts.
(3) Adequate clearances indicated on the drawings shall be maintained to avoid mutual interference between outdoor units.
(4) Units shall be installed within the specified piping length and allowable height difference between outdoor and indoor units. Where the distance or height difference exceeds the allowable values, compressor specification changes or other measures shall be taken so that performance is not affected.
(5) Pipe penetrations shall be sealed with urethane foam and finishing material.

3.4 Refrigerant Piping
(1) Refrigerant piping shall be phosphorus-deoxidized copper of 99.8% purity or higher.
(2) Refrigerant piping shall be free of foreign matter and moisture and shall withstand an internal pressure of 2.94 MPa.
(3) Joints shall be brazed, with nitrogen purging during brazing.
(4) Insulation shall be polyethylene foam (PE foam) of 20 mm thickness or more.

3.5 Drain Piping
(1) Drain pipe material shall follow the drawings; PVC pipe is generally used.
(2) Drain piping shall be installed with a slope of 1/50~1/100 to ensure smooth discharge of condensate.
(3) Vents may be provided in the drain piping at suitable intervals.

4. Tests and Inspections
(1) Packaged air conditioners shall be tested and inspected in accordance with KS B 6369.
(2) Air cooling and heating coils shall be air-pressure tested at the factory at working pressure after fabrication. Direct-expansion coils and refrigerant heating coils shall comply with the High-Pressure Gas Safety Control Act (Korea); direct-expansion coils shall be vacuum dried after testing and, if necessary, sealed with nitrogen gas.
(3) Air-tightness test: Pressurize with nitrogen and confirm pressure holding for 24 hours or more (test pressure 4.0 MPa or more).
(4) Vacuum test: Confirm a vacuum of 500 microns or less.
(5) Air filters shall be tested and inspected for dust collection efficiency, pressure drop and dust holding capacity at the specified airflow in accordance with KS B 6141.
(6) The Owner shall inspect whether the work has been done according to the drawings and check operation, vibration, noise and other performance after installation.
(7) The Contractor shall prepare all items required for commissioning and submit the commissioning plan and test checklists for the Owner's approval.
(8) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted. If commissioning fails, the Contractor shall immediately correct the defects and repeat commissioning.
(9) Performance tests of airflow, static pressure and cooling capacity shall be carried out in the presence of the Owner.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.cth = { name: 'Precision Air Conditioner (CRAC)', content: `Precision Air Conditioner Installation

1. General
1.1 Scope
These specifications apply to the installation of precision air conditioners (split type with indoor unit and air-cooled outdoor unit) for rooms requiring constant temperature and humidity throughout the year, such as computer rooms, central control rooms and electrical/telecommunication rooms.

1.2 Related Standards
(1) KS B 6369 : Testing methods for packaged air conditioners
(2) KS B 6141 : Air filter units for ventilation
(3) High-Pressure Gas Safety Control Act (Korea)

2. Materials
2.1 Performance
(1) Cooling, reheating, humidifying and dehumidifying capacities shall be not less than those indicated on the drawings (equipment schedule).
(2) Room temperature and humidity set points and allowable tolerances shall follow the drawings or the Owner's standards, and units shall be capable of continuous 24-hour year-round operation.
(3) Refrigerant shall be as designated by the manufacturer, and the maximum allowable refrigerant piping length and height difference shall comply with the manufacturer's specifications.
(4) Equipment noise shall comply with the noise criteria of Equipment Installation (General).

2.2 Indoor Unit
(1) Type: The unit shall be of the type indicated on the drawings (floor-standing upflow, downflow, etc.).
(2) Components: Fan, evaporator, electric reheater, humidifier, air filter, drain pan and control panel.
(3) Humidifier: Manufacturer's standard type, with water supply and drain connections.
(4) Reheater: Electric heater with staged control and overheat protection.
(5) Filter: Easily removable and cleanable.
(6) Drain pan: Corrosion-resistant material; where indicated on the drawings, a water leak detection sensor shall be installed.
(7) Control panel: Temperature and humidity display, alarms, and external alarm contacts (where linked to the automatic control system).

2.3 Outdoor Unit
(1) Air-cooled condenser with condensing pressure control to cope with varying outdoor conditions.
(2) Installation shall follow the outdoor unit requirements of the PAC specification.

3. Installation
3.1 Installation
(1) Before installation, a work plan shall be submitted to and agreed with the Owner.
(2) The indoor unit shall be installed level, with the service clearances specified by the manufacturer.
(3) Where installed on a raised floor, a floor stand shall be provided under the indoor unit and vibration shall not be transmitted to the floor.
(4) Where indicated on the drawings, a water-stop curb or floor drain shall be provided around the indoor unit against leakage.

3.2 Piping
(1) Refrigerant piping: Follow the refrigerant piping requirements of the PAC specification.
(2) Humidifier water supply: A stop valve and strainer shall be installed; water quality shall meet the manufacturer's requirements.
(3) Condensate and humidifier drain: A trap shall be installed and the pipe routed to the drain with adequate slope. Humidifier drain pipes shall be of heat-resistant material considering hot water discharge.

3.3 Electrical and Controls
(1) A dedicated circuit and earth leakage circuit breaker shall be provided, and the unit shall be earthed.
(2) Automatic restart after power restoration shall be verified.
(3) Where multiple units are installed, duty/standby (backup) operation shall follow the drawings.

4. Tests and Inspections
(1) Air-tightness and vacuum tests of refrigerant piping shall follow the PAC specification.
(2) Operation in each mode (cooling, reheating, humidifying, dehumidifying) and maintenance of set temperature and humidity shall be verified.
(3) High/low temperature, high/low humidity, water leak and filter alarms shall be verified.
(4) The Contractor shall submit the commissioning plan and test checklists for the Owner's approval.
(5) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.sac = { name: 'SAC (System Air Conditioner)', content: `SAC (Multi-Split System Air Conditioner) Installation

1. General
1.1 Scope
These specifications apply to the installation of multi-split system air conditioners (including VRF) connecting multiple indoor units to one outdoor unit.

1.2 Related Standards
(1) KS B 6369 : Testing methods for packaged air conditioners
(2) KS B 6141 : Air filter units for ventilation
(3) High-Pressure Gas Safety Control Act (Korea)

2. Materials
2.1 System Configuration
(1) The number and capacity of indoor units connected to one outdoor unit shall comply with the drawings.
(2) Diversity (simultaneous operation ratio) and piping lengths shall comply with the manufacturer's specifications.
(3) Each indoor unit shall be individually controllable.
(4) Inverter type shall be used in principle for energy saving.

2.2 Indoor Unit Type
(1) Indoor units shall be of the type indicated on the drawings (cassette, ducted, wall mounted, etc.).
(2) The indoor unit requirements of the PAC specification shall apply.

2.3 Control System
(1) Individual remote controllers or a central controller shall be installed.
(2) Scheduled operation shall be provided.
(3) Energy monitoring (optional) may be applied.

3. Installation
3.1 General
The general installation requirements of the PAC specification shall apply.

3.2 Refrigerant Piping
(1) Branches shall be made with branch headers or branch kits.
(2) Refrigerant shall be distributed evenly to each indoor unit after branching.
(3) Piping slopes shall comply with the manufacturer's instructions.
(4) Refrigerant piping material and insulation shall follow the PAC specification.

3.3 Drain Piping
(1) Drains of indoor units shall be discharged individually or combined.
(2) Reverse slope is prohibited; a slope of 1/50~1/100 or more shall be secured.

4. Tests and Inspections
(1) Air-tightness and vacuum tests shall follow the PAC specification.
(2) Simultaneous and individual operation tests of all indoor units shall be carried out.
(3) Air filters shall be tested and inspected in accordance with KS B 6141.
(4) The Contractor shall submit the commissioning plan and test checklists for the Owner's approval.
(5) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.ehp = { name: 'EHP (Electric Heat Pump)', content: `EHP (Electric Heat Pump) Installation

1. General
1.1 Scope
These specifications apply to the installation of electric heat pumps (EHP). Units shall be inverter-type heat pumps for both cooling and heating in principle.

1.2 Related Standards
(1) KS B 6369 : Testing methods for packaged air conditioners
(2) Energy Use Rationalization Act (Korea)
(3) High-Pressure Gas Safety Control Act (Korea)

2. Materials
2.1 Performance
(1) Cooling COP: 3.0 or higher
(2) Heating COP: 3.5 or higher
(3) Low-temperature heating: Products shall be capable of heating operation even at an outdoor temperature of -15℃.
(4) Products shall have a Korean energy efficiency rating of Grade 1 or higher.
(5) The maximum noise level shall not exceed 85 dBA at 1 m horizontally from the equipment surface.

2.2 Defrost
(1) Products shall have a built-in automatic defrost function.
(2) Room temperature shall be maintained during defrost.

2.3 Refrigerant
(1) Environmentally friendly refrigerant (R-410A, R-32 or equivalent) shall be used.

3. Installation
3.1 Outdoor Unit
(1) The unit shall be installed in a well-ventilated location, maintaining clearances from walls.
(2) It shall be installed on an anti-vibration stand and firmly fixed with anchor bolts.
(3) Drainage of defrost water in winter shall be provided.
(4) The unit shall be installed where there is no obstruction within 1,500 mm above it.

3.2 Refrigerant Piping
(1) The refrigerant piping requirements of the PAC specification shall apply.
(2) Pipe insulation shall be installed thoroughly.

3.3 Electrical Wiring
(1) Interconnecting cables between indoor and outdoor units shall comply with the manufacturer's specifications.
(2) Earthing shall be provided.
(3) A dedicated circuit and earth leakage circuit breaker shall be installed.

4. Tests and Inspections
(1) The tests and inspections of the PAC specification shall apply.
(2) Operation tests in each cooling and heating mode shall be carried out.
(3) Defrost operation shall be verified.
(4) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.doas = { name: 'DOAS (Dedicated Outdoor Air System)', content: `DOAS (Dedicated Outdoor Air System) Installation

1. General
1.1 Scope
These specifications apply to the installation of dedicated outdoor air systems (DOAS) that take in and treat 100% outdoor air. The DOAS handles ventilation and dehumidification, while space heating and cooling are handled by separate systems.

1.2 Related Standards
(1) KCS 31 25 15 : Installation of air handling units
(2) Rules on Equipment Standards for Buildings (Korea)
(3) Indoor Air Quality Control Act (Korea)

2. Materials
2.1 Performance
(1) Outdoor airflow shall comply with the drawings.
(2) Energy recovery type (built-in or separate heat exchanger) shall be applied.
(3) Cooling coil: Capacity to cool outdoor air to the required dew point.
(4) Heating coil: Preheating and reheating functions.
(5) Filter: MERV 13 or higher (for PM2.5).
(6) The maximum noise level shall not exceed 85 dBA.

2.2 Casing
(1) Insulated double-panel construction (thermal-bridge free).
(2) Corrosion-resistant material or corrosion-resistant coating.
(3) Access panels for each chamber.

2.3 Coils
(1) Cooling and heating coils: Copper tube with aluminium fins.
(2) Coil face velocity: 2.5 m/s or less.
(3) Drain pan: Stainless steel or FRP.

2.4 Fan
(1) Airfoil or backward-curved fan.
(2) Inverter drive (VVVF) in principle.
(3) Vibration-isolated mounting.
(4) Flexible connectors of non-combustible canvas shall be installed on the fan inlet and outlet.

2.5 Filters
(1) Pre-filter: 25~30% efficiency or higher (count method)
(2) Medium/high efficiency filter: MERV 13 or higher

3. Installation
3.1 Installation
(1) The unit shall be installed in a mechanical room or on the roof on an anti-vibration stand.
(2) Insect screens and louvers shall be installed at the outdoor air intake.
(3) Exhaust outlets shall be located as far as possible from outdoor air intakes.
(4) Coil piping connections shall be flexible.
(5) Access space for service panels shall be secured.

3.2 Duct Connections
(1) Outdoor air, supply, exhaust and return ducts shall be installed separately.
(2) Connections shall be made airtight.
(3) Fire dampers shall be installed where ducts penetrate fire compartments.

3.3 Drain Piping
(1) A trap shall be installed (depth considering static pressure).
(2) A slope of 1/100 or more shall be secured.

4. Tests and Inspections
(1) Airflow measurement and adjustment (TAB) shall be carried out (within ±10% of design airflow).
(2) Heat recovery efficiency shall be measured.
(3) An air-tightness test shall be carried out.
(4) The Contractor shall submit the commissioning plan and test checklists for the Owner's approval.
(5) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.erv = { name: 'Energy Recovery Ventilator (ERV)', content: `Energy Recovery Ventilator Installation

1. General
1.1 Scope
These specifications apply to the installation of energy recovery ventilators that recover heat from exhaust air to pre-cool or pre-heat incoming outdoor air.

1.2 Related Standards
(1) KS B 6879 : Heat recovery ventilators
(2) Rules on Equipment Standards for Buildings (Korea)
(3) Indoor Air Quality Control Act (Korea)

2. Materials
2.1 Performance
(1) Enthalpy exchange efficiency: 70% or higher (cooling)
(2) Sensible heat exchange efficiency: 80% or higher
(3) Airflow: As indicated on the drawings.
(4) Noise: NC-35 or less
(5) Products shall comply with KS B 6879.

2.2 Exchange Element
(1) Enthalpy element: Moisture-permeable material (paper, polymer membrane, etc.).
(2) Antibacterial and anti-mold treated products.
(3) Removable and cleanable element.

2.3 Filters
(1) Supply side: Filter for PM2.5.
(2) Exhaust side: Coarse filter.
(3) Filter replacement intervals shall follow the manufacturer's recommendations.

2.4 Casing
(1) Galvanized steel sheet or equivalent corrosion-resistant material.
(2) Internally insulated.
(3) Easily removable access panels.

3. Installation
3.1 Installation
(1) The unit shall be installed in the ceiling space or mechanical room with vibration-isolating hangers.
(2) An access opening shall be provided for element replacement and filter cleaning.
(3) A drain pan and drainage shall be provided (slope 1/100 or more).
(4) The unit shall be installed level in principle.

3.2 Duct Connections
(1) The four ports (supply, exhaust, outdoor air, return) shall be clearly identified.
(2) Reverse connection is prohibited.
(3) Flexible duct connectors shall be used at each port to isolate vibration.
(4) Insect screens shall be installed at outdoor air intakes and exhaust outlets.

4. Tests and Inspections
(1) Airflow and static pressure shall be measured (within ±10% of design airflow).
(2) Exchange efficiency shall be verified (manufacturer's test report).
(3) Noise shall be measured (NC-35 or less).
(4) The Contractor shall submit the commissioning plan and test checklists for the Owner's approval.
(5) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.ahu = { name: 'Air Handling Unit (AHU)', content: `Air Handling Unit (AHU) Installation

1. General
1.1 Scope
These specifications apply to the fabrication and installation of air handling units (AHU). The type shall be as indicated on the drawings (horizontal, vertical, etc.).

1.2 Related Standards
(1) KCS 31 25 15 : Installation of air handling units
(2) KS B 6331 : Testing methods for fans
(3) KS B 6141 : Air filter units for ventilation

2. Materials
2.1 Casing
(1) Double-panel construction (galvanized steel sheet 1.0 mm or thicker).
(2) Insulation filled (50 mm or more, glass wool or urethane foam).
(3) Thermal-bridge free construction.
(4) Access panels for each chamber.

2.2 Coils
(1) Chilled water and hot water coils: Copper tube with aluminium fins.
(2) Coil face velocity: 2.5 m/s or less.
(3) Drain pan: Stainless steel or FRP.
(4) Pressure measuring ports shall be provided before and after the coils.

2.3 Fan
(1) Type: Airfoil or backward-curved fan.
(2) Statically and dynamically balanced on a balancing machine, with low noise and vibration in operation and the specified performance.
(3) Inverter drive (VVVF) in principle.
(4) Vibration-isolated mounting.
(5) Flexible connectors of non-combustible canvas shall be installed on the fan inlet and outlet.
(6) Motors shall be totally enclosed.

2.4 Filters
(1) Pre-filter: 25~30% efficiency (count method)
(2) Medium efficiency filter: 60~65% efficiency or higher
(3) Pressure drop measuring ports shall be provided before and after the filters.

2.5 Other Accessories
(1) Locations for temperature and air velocity sensors shall be provided.
(2) Outdoor air, return air and exhaust dampers shall be installed (where applicable).
(3) An access door (400×500 mm) shall be provided in the fan suction chamber for maintenance.

3. Installation
3.1 Installation
(1) The unit shall be installed on an anti-vibration stand and fixed with anchor bolts.
(2) Coil piping connections shall be flexible.
(3) Access space for service panels shall be secured (at least 600 mm on each side).
(4) All oil and foreign matter shall be removed from the concrete foundation surface.
(5) Before installation, a work plan shall be submitted to and agreed with the Owner.

3.2 Drain Piping
(1) A trap shall be installed (depth considering static pressure).
(2) A slope of 1/100 or more shall be secured.

4. Tests and Inspections
(1) Fans shall be tested and inspected in accordance with KS B 6331.
(2) Airflow and static pressure shall be measured (within ±10% of design airflow).
(3) Temperature and humidity control performance tests shall be carried out.
(4) Noise shall be measured (not exceeding the specified NC value).
(5) The Contractor shall submit the commissioning plan and test checklists for the Owner's approval.
(6) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.unit_heater = { name: 'Unit Heater', content: `Unit Heater Installation

1. General
1.1 Scope
These specifications apply to the installation of unit heaters using steam or electricity as the heat source.

2. Materials
2.1 Composition
Unit heaters consist of a steam heating coil, propeller fan, air outlet, discharge valve, louvers, return grille, mounting base, and electrical lead wires with a plug connected to the electrical outlet.

2.2 Fan
Unless otherwise specified, unit heaters shall have propeller-type blowing fans, dynamically and statically balanced.

2.3 Coil
Coils shall consist of plate-type aluminium fins mechanically bonded to copper tubes.

2.4 Controls
(1) Unit heaters shall be provided with a thermostat and a manual on/off switch on the unit.
(2) Unit heaters shall be horizontal-discharge, wall-mounted type heated by steam or electricity.

2.5 Casing
The casing shall be hot-dip galvanized steel sheet (SGCC, KS D 3506) of at least 1.2 mm thickness, surface-treated and rust-proofed, and finished with baked enamel for good appearance and corrosion protection.

3. Installation
3.1 Installation
(1) The location shall follow the drawings, and the manufacturer's installation instructions and drawings shall be fully reviewed before installation.
(2) Unit heaters shall be adjustable horizontally or vertically according to installation requirements.
(3) Where fabricated and installed in accordance with the manufacturer's standard specifications, the inspection procedure approved by the Owner shall be followed.
(4) Condensate traps shall be installed on steam piping connections.
(5) Piping and electrical connections shall not hinder operation.

4. Tests and Inspections
(1) After installation, conformity with the drawings shall be inspected and operation, vibration, noise and other performance checked.
(2) The Contractor shall prepare all items required for commissioning and submit the commissioning plan and test checklists for the Owner's approval.
(3) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.radiator = { name: 'Radiator (Hot Water / Steam)', content: `Radiator Installation

1. General
1.1 Scope
These specifications apply to the installation of radiators using steam or hot water.

1.2 Related Standards
(1) KS D 6759 : Cast iron radiators
(2) KS D 6772 : Aluminium radiators
(3) KS B 6405 : Angle valves for radiators
(4) KS B 6403 : Radiator traps for low pressure

2. Materials
2.1 Radiator Body
(1) Radiators shall be designed and fabricated in accordance with KS D 6759 and KS D 6772, with fins sufficiently inserted into the plates.
(2) Radiators shall be made of aluminium.
(3) Radiators shall have a smooth, unblemished surface and good appearance.

2.2 Accessories
(1) Angle valves: In accordance with KS B 6405, chrome-plated with plastic handles.
(2) Air vents shall be installed.
(3) Radiator traps: In accordance with KS B 6403, with easy air discharge.

3. Installation
3.1 Installation
(1) Radiators shall be supplied with supports for floor installation.
(2) The location shall follow the drawings, where room air circulates well.
(3) Clearances from walls: 300 mm or more in front and 50 mm or more at the sides.
(4) Expansion joints shall be applied to piping connections to accommodate thermal expansion.

4. Tests and Inspections
(1) After installation, conformity with the drawings and operating condition shall be inspected.
(2) A water flow test shall be carried out to check for leaks.
(3) Operation of angle valves, air vents and radiator traps shall be verified.
(4) Commissioning shall be carried out in the presence of the Owner and a report submitted.` };

SPEC_EN.items.radiator_elec = { name: 'Electric Radiator', content: `Electric Radiator Installation

1. General
1.1 Scope
These specifications apply to the installation of wall-mounted electric radiators (electric panel heaters) for supplementary heating of toilets, locker rooms, etc.

1.2 Related Standards
(1) Electric Utility Act and Technical Standards for Electrical Installations (Korea)

2. Materials
2.1 Performance
(1) Rated capacity (W) and voltage shall follow the drawings (equipment schedule).
(2) A thermostat and overheat protection device shall be built in.
(3) Products installed in wet areas such as bathrooms shall have at least the degree of water protection indicated on the drawings.
(4) The enclosure shall be of corrosion-resistant material or rust-proof painted.

3. Installation
3.1 Installation
(1) Units shall be firmly fixed to the wall with dedicated brackets.
(2) Mounting height and location shall follow the drawings, where shower water will not directly reach the unit.
(3) Clearances from combustibles and surrounding free space shall follow the manufacturer's specifications.

3.2 Electrical Connection
(1) A dedicated circuit and earth leakage circuit breaker shall be installed.
(2) Earthing shall be provided.

4. Tests and Inspections
(1) Insulation resistance shall be measured.
(2) Operation of the thermostat and overheat protection shall be verified.
(3) Commissioning shall be carried out in the presence of the Owner and a report submitted.` };

SPEC_EN.items.inline_fan = { name: 'Inline Duct Fan', content: `Inline Duct Fan Installation (Fans)

1. General
1.1 Scope
These specifications apply to the installation of inline duct fans inserted in ductwork.

1.2 Related Standards
(1) KS B 6331 : Testing methods for fans
(2) KCS 31 25 15 : Installation of air handling units
(3) Rules on Equipment Standards for Buildings (Korea)

2. Materials
2.1 Performance
(1) Airflow and static pressure: Not less than indicated on the drawings.
(2) Type: Centrifugal or axial as indicated on the drawings.
(3) Noise: NC-35 or less (residential), NC-40 or less (public/commercial)
(4) Statically and dynamically balanced on a balancing machine, with low noise and vibration in operation and the specified performance.
(5) DC or EC motors are recommended.

2.2 Body
(1) Casing: Galvanized or corrosion-protected steel sheet.
(2) Impeller: Aluminium alloy or resin, statically balanced.
(3) The casing shall be steel sheet or equivalent with sufficient strength against deformation and vibration, reinforced at joints by welding or riveting to prevent air leakage and problems during installation or operation.
(4) The impeller shall be steel sheet or equivalent with the required strength, with accurate curvature and sufficient strength to prevent deformation in operation.
(5) Blades shall withstand external conditions and be non-combustible.
(6) Motor: Externally air-cooled or internally ventilated.
(7) Connecting flanges: Sized to suit the connected ducts.
(8) Exhaust fans for special environments such as battery rooms shall be of acid-proof material.

2.3 Accessories
(1) Vibration-isolating hangers: Rubber type.
(2) Flexible duct connectors: Non-combustible canvas on both inlet and outlet.

3. Installation
3.1 Precautions Before Installation
(1) Fans shall be manufactured for continuous safe use and be statically and dynamically balanced.
(2) Fans shall be durable without electrical or mechanical loosening, and easy to clean, install and dismantle.
(3) Fans shall be installed at the locations indicated on the drawings so that vibration is not transmitted to building walls.

3.2 Installation
(1) Fans shall be suspended from the ceiling slab or structure with vibration-isolating hangers.
(2) Horizontal installation in principle (for motor protection).
(3) For ceiling-suspended fans, steel frames or anchor bolts with sufficient strength for the operating weight shall be firmly fixed to the building structure before installing the fan.
(4) Inlet and outlet shall be connected with flexible connectors to isolate vibration.
(5) Access openings shall be provided (inspection possible within 300 mm before and after the fan).
(6) Minimum straight duct: At least 3 times the duct diameter on the inlet side.
(7) Vibration isolators shall be installed in accordance with the manufacturer's standard specifications.

3.3 Wiring
(1) Wiring shall be sized for the motor rated current.
(2) Start/stop switch locations shall comply with the drawings.
(3) Earthing shall be provided.

4. Tests and Inspections
(1) Fans shall be tested and inspected in accordance with KS B 6331.
(2) Direction of rotation shall be verified.
(3) Airflow shall be measured (within ±10% of design airflow).
(4) Running current shall be measured (within rated current).
(5) Noise shall be measured.
(6) Vibration shall be checked.
(7) The Contractor shall submit the commissioning plan and test checklists for the Owner's approval.
(8) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted. If commissioning fails, the Contractor shall immediately correct the defects and repeat commissioning.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.ceiling_fan = { name: 'Ceiling Exhaust Fan', content: `Ceiling Exhaust Fan Installation

1. General
1.1 Scope
These specifications apply to the installation of ceiling-mounted ventilation fans (bathroom fans, toilet fans, kitchen range hood fans, etc.).

1.2 Related Standards
(1) KS C 9301 : Ventilating fans
(2) Rules on Equipment Standards for Buildings (Korea)

2. Materials
2.1 Performance
(1) Airflow: Not less than indicated on the drawings.
(2) Noise: NC-30 or less (residential bathrooms and toilets), NC-35 or less (public)
(3) Products shall comply with KS C 9301.
(4) Energy-saving DC or EC motors are recommended.

2.2 Body
(1) Casing: ABS resin or galvanized steel sheet.
(2) Impeller: Axial (bathrooms, toilets) or centrifugal (kitchens).
(3) A built-in automatic backdraft shutter shall be provided.
(4) Motor: Enclosed, moisture-proof type.
(5) The duct connection shall allow airtight sealing.

3. Installation
3.1 Installation
(1) Fans shall be flush-mounted in or surface-mounted on the ceiling finish.
(2) Motor load support: Fixed directly to the ceiling structure (fixing to the ceiling finish alone is prohibited).
(3) Duct connections shall be sealed with airtight tape.
(4) Level installation shall be verified.

3.2 Duct Connection
(1) Exhaust ducts shall discharge directly to the outside.
(2) Duct bends shall be minimized.
(3) A rain hood shall be installed at the external outlet.

4. Tests and Inspections
(1) Airflow shall be verified.
(2) Shutter operation shall be verified.
(3) Noise shall be verified.
(4) Backdraft prevention shall be verified.
(5) Commissioning shall be carried out in the presence of the Owner.` };

SPEC_EN.items.wall_fan = { name: 'Wall-Mounted Fan', content: `Wall-Mounted Ventilation Fan Installation

1. General
1.1 Scope
These specifications apply to the installation of ventilation fans mounted in walls.

1.2 Related Standards
(1) KS C 9301 : Ventilating fans
(2) Rules on Equipment Standards for Buildings (Korea)

2. Materials
2.1 Performance
(1) Airflow and static pressure: Not less than indicated on the drawings.
(2) Type: Axial propeller fan.
(3) Water protection: IPX4 or higher (where exposed to outdoor air).
(4) Noise: Not exceeding the specified NC value.

2.2 Body
(1) External hood: A louver or hood preventing rain ingress shall be installed.
(2) A built-in backdraft shutter shall be provided.
(3) An insect screen shall be installed.
(4) Casing: Corrosion-resistant material or rust-proof treatment.

2.3 Exhaust fans for special rooms
(1) Exhaust fans for rooms where explosive gases may be generated, such as battery rooms, shall be of explosion-proof type. The explosion-proof specification is subject to confirmation by the electrical discipline.
(2) Exhaust fans for rooms with a gaseous fire suppression system, such as electric rooms, shall be interlocked with the fire suppression system. The interlock method is subject to confirmation by the electrical discipline.

3. Installation
3.1 Installation
(1) Wall penetrations shall be waterproofed (urethane caulking).
(2) The external hood shall be inclined considering rainwater drainage.
(3) Fans shall be firmly fixed with anchor bolts.
(4) After installing sleeves, penetrations shall be sealed with fire-resistant filler (at fire compartment penetrations).

3.2 Electrical Wiring
(1) Waterproof wiring shall be used.
(2) Earthing shall be provided.

4. Tests and Inspections
(1) Direction of rotation shall be verified (exhaust direction).
(2) Shutter operation shall be verified.
(3) Waterproofing shall be verified.
(4) Commissioning shall be carried out in the presence of the Owner.` };

SPEC_EN.items.vent_cap = { name: 'Vent Cap', content: `Vent Cap Installation

1. General
1.1 Scope
These specifications apply to the installation of vent caps at the terminations of ventilation and exhaust ducts on external walls (wall-mounted fans, outdoor air and exhaust openings of energy recovery ventilators, ceiling fan exhausts, etc.).

2. Materials
2.1 Body
(1) Material: Corrosion-resistant material such as stainless steel (STS 304) or aluminium; in coastal or salt-laden areas, the material indicated on the drawings.
(2) Type: Hood type preventing rain ingress, with a built-in insect screen.
(3) Where indicated on the drawings, a backdraft shutter (damper) shall be built in.
(4) Size: Not smaller than the connected duct, securing the effective free area.

3. Installation
3.1 Installation
(1) Vent caps shall be installed sloping downward to the outside so that rainwater does not enter the duct.
(2) External wall penetrations shall be sleeved and waterproofed with sealant, integrated with the external wall finish.
(3) Outdoor air intakes and exhaust outlets shall be located as far apart as possible.
(4) Vent caps shall be firmly fixed to the external wall with anchors or screws.
(5) At fire compartment penetrations, the fire damper requirements of the Ductwork specification shall apply.

4. Tests and Inspections
(1) Waterproofing of external wall penetrations shall be verified.
(2) Insect screens and shutter operation shall be verified.
(3) During commissioning of ventilation fans, smooth exhaust and supply shall be verified.` };

SPEC_EN.items.elec_waterheater = { name: 'Electric Water Heater', content: `Electric Water Heater Installation

1. General
1.1 Scope
These specifications apply to the installation of storage-type electric water heaters with electric heaters.

1.2 Related Standards
(1) KS C 9303 : Electric water heaters
(2) Electric Utility Act and Technical Standards for Electrical Installations (Korea)
(3) Energy Use Rationalization Act (Korea)

2. Materials
2.1 Performance
(1) Capacity: As indicated on the drawings.
(2) Maximum set temperature: 75℃ or higher.
(3) Heat retention: Temperature drop of 0.5℃ per hour or less.
(4) Products shall comply with KS C 9303.

2.2 Body
(1) Tank material: Enamel-lined or stainless steel (STS 304 or better).
(2) Exterior: Formex or painted steel sheet.
(3) Insulation: Polyurethane foam (40 mm or thicker).

2.3 Safety Devices
(1) An overheat protection device shall be installed.
(2) A pressure relief valve shall be installed (automatic discharge above set pressure).
(3) A check valve shall be installed.
(4) Temperature and pressure gauges shall be installed.

3. Installation
3.1 Installation
(1) Heaters shall be firmly fixed to the wall with dedicated anchors or brackets.
(2) Horizontal or vertical installation shall follow the type indicated on the drawings.
(3) Pressure relief valve drain: Piped to a floor drain (with minimum slope).
(4) Access space for maintenance shall be secured.

3.2 Piping Connections
(1) Cold water connection: A check valve and stop valve shall be installed.
(2) Hot water connection: Temperature and pressure gauges where necessary.
(3) A drain valve shall be installed.

3.3 Electrical Connection
(1) A dedicated circuit and earth leakage circuit breaker shall be installed.
(2) Earthing shall be provided.
(3) Connection shall be by waterproof outlet or direct wiring.

4. Tests and Inspections
(1) A leak test (hydrostatic test) shall be carried out.
(2) Temperature setting and overheat protection operation shall be verified.
(3) Pressure relief valve operation shall be verified.
(4) An electrical safety inspection shall be carried out.
(5) Commissioning shall be carried out in the presence of the Owner and a report submitted.` };

SPEC_EN.items.elec_boiler = { name: 'Electric Boiler', content: `Electric Boiler Installation

1. General
1.1 Scope
These specifications apply to the installation of electric boilers using electricity as the heat source.

1.2 Related Standards
(1) Energy Use Rationalization Act (Korea) (boiler inspection criteria)
(2) KS B 6205 : Boiler pressure vessel standard
(3) Electric Utility Act and Technical Standards for Electrical Installations (Korea)

2. Materials
2.1 Performance
(1) Heating capacity: As indicated on the drawings (kW)
(2) Maximum working pressure: 0.3 MPa or higher
(3) Control: Inverter or stepped output control
(4) All pressure vessels shall be designed, fabricated and tested in accordance with KS or ASME Section VIII.

2.2 Body
(1) Body: Pressure vessel construction complying with pressure vessel safety standards.
(2) Expansion tank: Closed type (sized for the system volume).
(3) Insulation: Wool mat of 50 mm or more or equivalent, finished with 0.8 mm color sheet.

2.3 Safety Devices
(1) A safety valve shall be installed.
(2) An overheat protector shall be installed.
(3) A pressure gauge shall be installed.
(4) A thermometer shall be installed.
(5) A water level gauge shall be installed.

2.4 Accessories
(1) Circulation pump: Built-in or separate
(2) Expansion tank
(3) Temperature sensors and control valves
(4) Temperature and pressure gauges, relief valve

3. Installation
3.1 Installation
(1) The boiler shall be installed on an anti-vibration stand in the mechanical room or designated location.
(2) No load shall be applied to the foundation within 10 days after concrete placement.
(3) Maintenance space around the boiler shall be secured (600 mm minimum).
(4) Safety valve discharge pipe: Routed to a safe location.

3.2 Piping Connections
(1) Heating supply and return piping shall be connected.
(2) Make-up water piping shall be connected (from water supply, with ball tap).
(3) Expansion pipe and safety valve discharge pipe shall be provided.
(4) Connected piping shall be sufficiently supported so that its weight is not imposed directly on the boiler.

4. Tests and Inspections
(1) Hydrostatic test: At 1.5 times the maximum working pressure.
(2) Operation test: Verify temperature setting and safety devices.
(3) An electrical safety inspection shall be carried out.
(4) Inspections under the Energy Use Rationalization Act (Korea) shall be carried out and the inspection certificate submitted.
(5) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.cooling_tower = { name: 'Cooling Tower', content: `Cooling Tower Installation

1. General
1.1 Scope
These specifications apply to the installation of cooling towers for cooling condenser water.

1.2 Related Standards
(1) KCS 31 35 10 : Installation of cooling towers
(2) Water Environment Conservation Act (Korea)
(3) Legionella Prevention Guidelines (Ministry of Health and Welfare, Korea)

2. Materials
2.1 Performance
(1) Cooling capacity: As indicated on the drawings (RT or kW).
(2) Entering/leaving water temperature and outdoor wet-bulb temperature: As indicated on the drawings.
(3) Type: Counterflow closed or open type (as indicated on the drawings).
(4) The maximum noise level shall not exceed 85 dBA at 1 m from the equipment surface.

2.2 Body
(1) External casing: FRP or hot-dip galvanized steel sheet.
(2) Fill: Polyvinyl chloride (PVC) or polypropylene (PP).
(3) Fan: Low-noise axial fan of FRP or aluminium alloy.
(4) Basin: Reinforced FRP or stainless steel (STS 304).
(5) Drift eliminators shall be installed.

2.3 Accessories
(1) A ball tap or electronic level control valve shall be installed.
(2) A blowdown valve shall be installed.
(3) An anti-vibration stand shall be installed.
(4) Overflow piping shall be installed.

3. Installation
3.1 Precautions Before Installation
(1) Before installation, orientation, foundation reference lines, foundation bolts, lifting lugs, welds and appearance shall be inspected, and only accepted products shall be installed.
(2) Damage during transport shall be checked, and connecting piping shall be fully reviewed in advance.

3.2 Installation
(1) The tower shall be installed on an anti-vibration stand and leveled.
(2) The location shall be selected considering air intake and discharge directions.
(3) Freeze protection: Insulation or heat tracing shall be installed (where necessary).
(4) The level tolerance of the tank foundation shall be within 3 mm.
(5) Connected piping shall be sufficiently supported so that its weight is not imposed directly on the tower.

3.3 Piping Connections
(1) Condenser water supply and return piping shall be connected.
(2) Make-up water piping shall be connected.
(3) Drain and overflow piping shall be connected.

4. Tests and Inspections
(1) A basin leak test shall be carried out.
(2) Hydrostatic tests of tanks shall be carried out at 1.5 times the design pressure or more.
(3) A cooling performance test (water temperature measurement) shall be carried out.
(4) Noise shall be measured.
(5) The Contractor shall submit the commissioning plan and test checklists for the Owner's approval.
(6) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.water_direct = { name: 'Direct Mains Water Supply', content: `Direct Mains Water Supply Installation

1. General
1.1 Scope
These specifications apply to direct mains water supply systems that supply water directly from the public water main into the building without a storage tank or booster pump, including the service pipe, water meter, and pressure reducing and backflow prevention devices.

1.2 Related Standards
(1) Water Supply Act (Korea)
(2) Service connection standards of the water utility

2. Materials
2.1 Service Connection
(1) Water meters and meter boxes shall be products designated or approved by the water utility.
(2) Stop valves shall be installed before and after the water meter.

2.2 Backflow Prevention
(1) A check valve shall be installed on the downstream side of the water meter.
(2) Where designated by the water utility or the drawings, a backflow preventer of the designated type shall be installed.

2.3 Pressure Reduction
(1) Where the incoming water pressure exceeds the fixture working pressure indicated on the drawings, a pressure reducing valve shall be installed.
(2) The pressure reducing valve shall be provided with a strainer, upstream and downstream pressure gauges, and bypass piping.

2.4 Pipe Materials
Pipe materials and joints shall follow the Piping (General) specification.

3. Installation
3.1 Service Connection
(1) The connection point and pipe size shall follow the drawings and be approved by the water utility.
(2) Before commencement, the water pressure at the connection point shall be measured and reported to the Owner, and it shall be confirmed that the required pressure is available at the highest and most remote fixtures. If insufficient, the Contractor shall consult the Owner.
(3) Burial depth and protection of buried service pipes shall follow the water utility's standards and the drawings, and warning tape shall be installed.

3.2 Piping in the Building
(1) Potable water piping shall not be directly connected (cross-connected) to non-potable piping or equipment.
(2) Water hammer arresters shall be installed in systems with quick-closing fixtures as indicated on the drawings.
(3) Pipe support, slope and insulation shall follow the Piping (General) and Insulation specifications.

4. Tests and Inspections
(1) Hydrostatic tests shall follow the "Water supply (direct)" criteria of the hydrostatic test table in the Piping (General) specification.
(2) Water flow and flushing of the piping shall be carried out.
(3) Operation of the check valve and pressure reducing valve shall be verified.
(4) Water quality tests shall be carried out where required by the water utility or the Owner.` };

SPEC_EN.items.pump = { name: 'Water Supply Pump', content: `Water Supply Pump Installation (Pumps)

1. General
1.1 Scope
These specifications apply to the installation of booster pumps for water supply, chilled/hot water circulation pumps, condenser water circulation pumps, etc.

1.2 Related Standards
(1) KCS 31 35 25 : Installation of pumps
(2) KS B 6301 : Centrifugal, mixed flow and axial flow pumps
(3) Water Supply Act (Korea)

2. Materials
2.1 Performance
(1) Head and flow: As indicated on the drawings.
(2) Efficiency: 70% or higher (at the design operating point).
(3) Type: Inline or horizontal centrifugal pump.
(4) The maximum noise level shall not exceed 85 dBA at 1 m from the equipment surface.

2.2 Body
(1) Casing: Cast iron or stainless steel (for potable water).
(2) Impeller: Bronze or stainless steel.
(3) Shaft seal: Mechanical seal.
(4) Motor: VVVF inverter drive (energy saving) in principle.
(5) Free of deformation and irregularities in fabrication, of sufficient strength, with appropriate bearings.

2.3 Accessories
(1) Suction side: Butterfly valve and Y-strainer shall be installed.
(2) Discharge side: Check valve, gate valve and pressure gauge shall be installed.
(3) An anti-vibration base or flexible coupling shall be installed.

3. Installation
3.1 Precautions Before Installation
Before installation, damage during transport shall be checked, and the casing, bearings, lubrication, motor, foundation bolt positions and piping positions shall be fully reviewed in advance.

3.2 Installation
(1) Pump installation shall proceed in the following order.
    a. Prepare the foundation surface.
    b. Arrange the liners.
    c. Temporarily set the base on the liners and insert the foundation bolts.
    d. Center the base.
    e. Fill the anchor boxes with mortar.
    f. Tighten the foundation bolts after the mortar has hardened.
    g. Place the pump and motor on the foundation, tighten the foundation bolts and adjust the pump.
    h. Grout.
    i. Check the alignment of pump and motor and couple the shafts after piping is completed.
(2) No load shall be applied to the foundation within 10 days after concrete placement.
(3) The pump foundation shall be accurately constructed to be safe against vibration; the surface shall be finished with mortar, level, and accurately matched to the equipment foundation bolts and holes.
(4) Vibration isolators shall be installed in accordance with the manufacturer's standard specifications.
(5) Centering of the base and pump shall be within the tolerances specified for height, position and level.
(6) Leveling shall be done at least at the four corners of the base (axial and perpendicular directions).
(7) After leveling the pump and mortar with wedges, the levelness and verticality of discharge and suction flanges shall be checked. Finally, while checking the shaft coupling centerline, the wedges shall be removed, replaced with liners and the bolts tightened.
(8) As rotating equipment, care shall be taken that no bending or torsional moments are applied.

3.3 Piping Connections
(1) Suction pipe: Upward slope is prohibited to avoid air pockets.
(2) Flexible joints: One each on the suction and discharge sides.
(3) Bypass piping shall be installed (for maintenance).
(4) A drain valve shall be installed.
(5) Piping and fittings connected to the pump shall not hinder operation and shall be supported so that their weight is not imposed directly on the pump.
(6) After piping, it shall be confirmed that no undue external force is applied, and the pump shaft alignment shall be rechecked.

4. Tests and Inspections
(1) Motor run tests shall be carried out without load, confirming normal vibration, noise and temperature.
(2) After the motor run test, the direction of rotation of pump and motor shall be confirmed before coupling the shafts.
(3) A hydrostatic test shall be carried out.
(4) Performance test: Head, flow and current shall be measured.
(5) Vibration and noise shall be measured.
(6) After installation, conformity with the drawings, operation, vibration and noise shall be inspected.
(7) The Contractor shall submit the commissioning plan and test checklists for the Owner's approval.
(8) Commissioning shall be carried out by the Contractor with the manufacturer in the presence of the Owner and a report submitted. If commissioning fails, the Contractor shall immediately correct the defects and repeat commissioning.

5. Finish Painting
Damaged and unpainted parts shall be repainted, always after commissioning.` };

SPEC_EN.items.water_tank = { name: 'Water Storage Tank', content: `Water Storage Tank Installation (Tanks)

1. General
1.1 Scope
These specifications apply to the installation of potable water storage tanks and non-potable water storage tanks.

1.2 Related Standards
(1) Water Supply Act (Korea)
(2) Drinking Water Quality Standards (Ministry of Environment, Korea)
(3) KCS 31 35 30 : Installation of water tanks

2. Materials
2.1 Materials
(1) Potable water: Stainless steel (STS 304 or STS 316L) or FRP (products complying with the Food Sanitation Act (Korea)).
(2) Non-potable water: Reinforced FRP or RC tank.
(3) Internal coating: Products certified for food hygiene safety (potable water).

2.2 Construction
(1) Tanks classified as pressure vessels shall comply with the Energy Use Rationalization Act (Korea) and related standards.
(2) Materials shall be rolled steel for general structure grade 2 (SB 41) or better, and the shapes and dimensions of sections shall be within tolerances.
(3) Panels and supports shall be of sufficient thickness to withstand water pressure and ensure airtightness and watertightness. Stainless steel sheets shall be assembled by TIG welding.
(4) Top manhole: 600 mm diameter or more, lockable and insect-proof.
(5) Vent pipe: With insect and dust screen.
(6) High/low level alarm devices (electrodes or floats) shall be installed.
(7) Overflow piping shall be installed.
(8) A drain valve (for cleaning) shall be installed.
(9) Internal ladders shall be stainless steel.
(10) Corrosion-resistant insect screens shall be fitted at the ends of overflow and vent pipes.

3. Installation
3.1 Precautions Before Installation
(1) Before installation, orientation, foundation reference lines, foundation bolts, lifting lugs, welds and appearance shall be inspected, and only accepted products shall be installed.
(2) The suitability of lifting equipment and tools for the weight shall be checked.
(3) Damage during transport shall be checked, and connecting piping shall be fully reviewed in advance.

3.2 Installation
(1) Tanks shall be fixed with seismic anchors.
(2) Cleaning space around the tank shall be secured (600 mm minimum).
(3) Tank base: Waterproofing and drainage slope shall be provided.
(4) The level tolerance of the tank foundation shall be within 3 mm.
(5) Leveling shall be done at least at the four (or three) corners of the base in axial and perpendicular directions.
(6) Connected piping shall be sufficiently supported so that its weight is not imposed directly on the tank.
(7) Supports and other materials installed inside the tank shall be hygienically harmless to water quality and shall not hinder tank cleaning.

3.3 Piping Connections
(1) Water inlet: A ball tap or solenoid valve shall be installed.
(2) Water outlet: Taken horizontally at 100 mm or more above the bottom (to avoid sediment).

4. Tests and Inspections
(1) Fill test: Water level shall be maintained for 24 hours or more.
(2) Hydrostatic tests of tanks shall be carried out at 1.5 times the design pressure or more.
(3) Pneumatic and hydrostatic tests may be carried out at the factory, with test certificates submitted after the Owner's approval.
(4) Water quality tests shall be carried out (potable water).
(5) Alarm operation shall be verified.
(6) The Contractor shall prepare all items required for the completion inspection and submit the inspection plan and checklists for the Owner's approval.
(7) The completion inspection shall be carried out by the Contractor with the manufacturer in the presence of the Owner and a report submitted.

5. Finish Painting
Damaged and unpainted parts shall be repainted.` };

SPEC_EN.items.piping_general = { name: 'Piping (General)', content: `Piping Works

1. General
1.1 Scope
These specifications apply to mechanical piping works (water supply, hot water, chilled/hot water, condenser water, drains, etc.).

1.2 Related Standards
(1) KCS 31 20 05 : Piping works general
(2) KS D 3507 : Carbon steel pipes for ordinary piping
(3) KS D 3562 : Carbon steel pipes for pressure service
(4) KS D 5301 : Seamless copper and copper alloy tubes
(5) KS M 3404 : Unplasticized polyvinyl chloride (PVC) pipes
(6) ASTM A312 : Stainless steel pipes
(7) Water Supply Act (Korea), Sewerage Act (Korea)

2. Materials
2.1 Pipe Materials and Standards
(1) These specifications apply to HVAC and plumbing (water supply and drainage) piping works.
(2) Pipes and standards for each system shall be as follows.

   System | Standard | Remarks
   --------------------|-----------------------------|-----------
   Steam, condensate | Black carbon steel pipe for pressure service (KS D 3507) |
   Cold water, hot water, hot water return | Stainless steel pipe STS304 for piping (KS D 3576) | Welded (default); 65A and above welded or grooved
    | (Project option) 50A and below: Stainless steel pipe STS304 for ordinary piping (KS D 3595) | Press-fit
   Chilled/hot water | Carbon steel pipe for pressure service (KS D 3562) |
   Soil, waste, vent, wastewater, | Unplasticized PVC pipe (KS M 3404) |
   equipment drains | (PVC pipe VG1, VG2) |

2.2 Pipe Fittings
(1) Stainless steel pipes shall be welded (argon welding) by default; 65A and above shall be welded or grooved. Where specified by the Owner's specifications or the project, 50A and below may be ordinary-piping stainless steel pipe with press-fit joints. Connections to dissimilar pipes shall use unions or flanges, and threaded connections are limited to valve and fixture connections.
(2) Non-asbestos gaskets of 3.2 mm thickness shall be used for flanged connections.
(3) Steel pipes shall be welded.
(4) For steel piping where the branch is smaller than the main, welding fittings shall be used at tee welds.
(5) PVC pipes shall be solvent-cemented.

2.3 Valves and Accessories
(1) Isolation: Gate valves or ball valves.
(2) Flow regulation: Globe valves or butterfly valves.
(3) Backflow prevention: Swing or spring check valves.
(4) Valve material: Brass (DN50 and below), cast iron or cast steel (DN65 and above).
(5) Automatic air vents shall be installed on chilled water piping so that trapped air does not obstruct flow.

2.4 Pipe Supports and Anchors
(1) Supports shall withstand expansion, movement and loads, suit the pipe size and material, and have sufficient strength; where transmission of vibration must be prevented, they shall be fitted with vibration isolators.

3. Installation
3.1 General
(1) Pipe locations shall be arranged considering the piping of other equipment and pipe slopes. Pipe supports and sleeves shall be fixed according to an accurate work schedule.
(2) Pipes shall be cut square without deformation, and seams shall be free of folds and burrs.
(3) Foreign matter shall be removed from inside pipes before jointing, and pipes shall be protected against ingress when work is suspended.
(4) Exposed parts, parts requiring noise control, and fire compartments under building and fire codes shall be filled with code-compliant non-combustible materials.
(5) Insulating (dielectric) kits shall be used for connections between pipes of dissimilar materials.
(6) Before piping, relations with pipes and equipment of other systems shall be reviewed in detail and locations accurately determined considering slopes.
(7) All pipes shall be cut perpendicular to the pipe axis with tools that do not reduce the bore, and cut ends shall be finished smooth without curling or burrs inside and out.
(8) Where corrosion is expected, electrical insulation of dissimilar pipes and anti-corrosion tape shall be used.
(9) Pipes shall be inspected internally and confirmed free of foreign matter before jointing, and protected against ingress during work and when work is suspended.
(10) Gaps around pipes penetrating fire compartments shall be filled with mineral wool or other non-combustible material.
(11) In piping with expansion joints, anchors shall be installed at effective locations relative to the expansion joints.
(12) Piping around equipment shall allow space for operation, inspection and maintenance, with flanges for disconnection where necessary.

3.2 Pipe Supports (Common)
(1) Support and fixing
    - Stresses due to inter-story drift and horizontal acceleration shall be checked, and buckling stresses where necessary.
    - Pipes shall be supported at appropriate intervals with hangers or supports so that they do not sag or vibrate between supports.

<Pipe support spacing>
   Pipe | Description | Spacing
   --------|--------------|-------
   Vertical | Steel | At least 1 per floor
    | PVC, copper | At least 1 per floor
    | Stainless steel | At least 1 per floor
   Horizontal | Steel 20 mm and below | Within 1.8 m
    | Steel 25~40 mm | Within 2.0 m
    | Steel 50~80 mm | Within 3.0 m
    | Steel 100~150 mm | Within 4.0 m
    | Steel 200 mm and above | Within 5.0 m
    | Stainless 20 mm and below | Within 1.0 m
    | Stainless 25~40 mm | Within 1.5 m
    | Stainless 50 mm | Within 2.0 m
    | Stainless 65~100 mm | Within 2.5 m
    | Stainless 125 mm and above | Within 3.0 m
    | PVC 16 mm and below | Within 0.75 m
    | PVC 20~40 mm | Within 1.0 m
    | PVC 50 mm | Within 1.2 m
    | PVC 65~125 mm | Within 1.5 m
    | PVC 150 mm and above | Within 2.0 m

(2) Pipe supports
    - Hangers and riser supports shall suit the pipe size and have sufficient strength for the weight including contents and for pipe expansion and vibration; where vibration transmission must be prevented, they shall be fitted with vibration isolators.
    - Pipe anchors shall be of a strength that prevents the pipe from moving in any direction under stresses from expansion.
    - Common supports for multiple parallel pipes shall be steel sections suited to the number of pipes, with sufficient strength to support the contents and insulation.
    - Where vibration transmission must be prevented, anti-vibration rubber or similar shall be inserted with sufficient support.

3.3 Pipe Slopes
Pipe slopes shall consider air venting and drainage; minimum slopes are as follows.
(1) Steam and condensate: 1/250 or more in the flow direction.
(2) Water supply and hot water: 1/200 or more in the flow direction.
(3) Drains: 1/50 or more for 75 mm and below, 1/100 or more for 100 mm and above.
(4) Vents: Connected to drains so that water droplets do not collect and drain freely without reverse slope.

4. Tests and Inspections
(1) Hydrostatic and fill tests shall be carried out after completion of part or all of the piping. Piping to be insulated, concealed or buried shall be tested before insulation or burial.
(2) Hydrostatic or pressure tests shall be carried out in the presence of the Owner and records submitted.
(3) After hydrostatic testing, piping shall be thoroughly drained to prevent freezing in winter.

<Hydrostatic test criteria>
   System | Test method | Minimum pressure | Minimum duration
   ----------|---------------------|----------|----------
   Water supply (direct) | Hydrostatic | 0.9 MPa | 60 min
   Water supply (elevated tank) | Hydrostatic | 0.75 MPa | 60 min
   Drainage (in building) | Fill test | 0.03 MPa | 30 min
   Drainage (site) | Air test | 0.03 MPa | 15 min` };

SPEC_EN.items.piping_hotwater = { name: 'Hot Water Piping', content: `Hot Water Piping Works

1. General
1.1 Scope
These specifications apply to hot water supply and circulation piping works.

1.2 Related Standards
(1) KS D 5301 : Seamless copper and copper alloy tubes
(2) KS D 3576 : Stainless steel pipes for piping
(3) KS D 3595 : Stainless steel pipes for ordinary piping (where press-fit is used)
(4) Water Supply Act (Korea)

2. Materials
2.1 Pipe Materials
(1) Copper: KS D 5301 shall be used.
(2) Stainless steel: KS D 3576 (for piping, welded) by default; KS D 3595 (ordinary piping) where press-fit joints are used.
(3) Heat-resistant plastic pipes (cross-linked polyethylene, polybutylene): Complying with KS M 3358 or equivalent.

2.2 Hot Water Circulation Pump
(1) Small inline pumps shall be used.
(2) Automatic control linked to the set temperature shall be provided.

3. Installation
3.1 Hot Water Piping
(1) Hot water supply and circulation pipes shall be installed separately.
(2) A circulation system shall be installed for prompt hot water delivery to the most remote fixture.
(3) Measures for thermal expansion shall be taken.
(4) Pipe support spacing shall follow the Piping (General) specification.

3.2 Insulation
(1) All hot water piping shall be insulated (see Insulation specification).
(2) Insulation: Indoor hot water supply and return mains shall be polyethylene foam (Artilon) with Velcro tape finish, with thicknesses per KCS 31 20 05 Table 2.5-3: 25 mm for 15~40A, 40 mm for 50~125A, 50 mm for 150A and above (30, 50, 60 mm when reinforced insulation of +20% is applied under the energy saving plan). Indoor cold water mains shall be Artilon 25 mm with Velcro tape finish. Small fixture connection pipes embedded in walls or floors shall be Artilon 5 mm (or the thickness specified by the Owner), and two insulation materials shall not be applied to the same section. Outside this range (high temperature, large diameter, outdoor), the conditional thicknesses of KCS 31 20 05 shall apply.

4. Tests and Inspections
(1) A hydrostatic test shall be carried out (as for water supply piping, minimum 0.75 MPa).
(2) Hot water delivery temperature and time shall be measured.
(3) Hydrostatic tests shall be carried out in the presence of the Owner and records submitted.` };

SPEC_EN.items.ref_branch = { name: 'Refrigerant Piping & Branch Joints', content: `Refrigerant Piping and Branch Joint Works

1. General
1.1 Scope
These specifications apply to refrigerant piping and branch joints (refnets, branch headers) between outdoor and indoor units of multi-split air conditioners (SAC, EHP, VRF).

1.2 Related Standards
(1) KS D 5301 : Seamless copper and copper alloy tubes
(2) High-Pressure Gas Safety Control Act (Korea)
(3) Equipment manufacturer's installation instructions

2. Materials
2.1 Refrigerant Piping
(1) Refrigerant piping shall be phosphorus-deoxidized copper of 99.8% purity or higher.
(2) Pipe sizes and wall thicknesses shall follow the manufacturer's piping selection tables and the drawings.

2.2 Branch Joints
(1) The equipment manufacturer's dedicated branch joints (Y-type) or branch headers shall be used; site-fabricated tees shall not be used.
(2) Branch joint sizes shall be selected from the manufacturer's tables according to the total capacity of the downstream indoor units.

2.3 Insulation
(1) Gas and liquid pipes shall be insulated separately.
(2) Branch joints shall be insulated with the manufacturer's dedicated insulation covers or with insulation of at least the same thickness as the pipe insulation.

3. Installation
3.1 Branch Joint Installation
(1) Branch joints shall be installed horizontally or vertically in accordance with the manufacturer's instructions, within the allowable inclination.
(2) Straight pipe lengths before and after branch joints shall be not less than the manufacturer's requirements.
(3) Piping length and height difference from the branch to each indoor unit shall be within the manufacturer's limits.
(4) Branch joints shall be located where they can be inspected; where installed in ceilings, access panels shall be provided.

3.2 Jointing
(1) During brazing, the pipe interior shall be purged with nitrogen to prevent oxide scale formation.
(2) Flare joints are limited to indoor unit connections and shall be tightened to the manufacturer's specified torque with a torque wrench.

3.3 Support and Identification
(1) Pipes shall be supported over the insulation with support bands, at spacings per the Piping (General) specification.
(2) Pipes shall be identified by outdoor unit system.

4. Tests and Inspections
(1) Air-tightness and vacuum tests shall follow the PAC specification.
(2) The additional refrigerant charge shall be calculated from the actual piping length using the manufacturer's formula; the charge shall be marked on the outdoor unit and records submitted.
(3) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted.` };

SPEC_EN.items.insulation_general = { name: 'Insulation Works', content: `Insulation Works

1. General
1.1 Scope
These specifications apply to thermal and anti-condensation insulation of piping, ductwork and equipment.

1.2 Related Standards
(1) KCS 31 20 05 : Insulation works
(2) Energy Saving Design Standards for Buildings (Korea)
(3) Building Act (Korea) (non-combustible material criteria)
(4) Act on Installation and Management of Fire Protection Systems (Korea)

2. Materials
2.1 Insulation Types
(1) Glass wool: External insulation of piping and ducts (50K or higher)
(2) Polyethylene foam (PE foam, Artilon): Small-diameter piping (chilled water, refrigerant); plumbing cold water indoor mains (25 mm); hot water supply and return indoor mains (25/40/50 mm by pipe size, 30/50/60 mm with reinforced insulation) with Velcro tape finish; fixture connection pipes embedded in walls or floors (5 mm)
(2-1) Elastomeric (rubber foam) insulation: Where specified by the Owner, e.g., sections with severe condensation
(3) Urethane foam: Chilled water piping, refrigeration piping
(4) Rock wool: Steam piping, condensate piping
(5) Extruded polystyrene foam (Isopink): Air handling units, external duct insulation

2.2 Jacketing
(1) Aluminium jacket: Outdoor exposed piping and equipment (0.5 mm or thicker)
(2) PVC jacket: Indoor piping
(3) Aluminium tape: Joints
(4) Polymer tape: Small-diameter piping finish

2.3 Insulation Thickness and Materials
(1) Insulation by pipe service

   Service | Insulation | Thickness
   ------------------|--------------|------
   Steam piping | Rock wool |
     Pipe size 15~25 mm | | 40t + polymer tape finish
     Pipe size 32~65 mm | | 50t + polymer tape finish
     Pipe size 80~100 mm | | 75t + polymer tape finish
   Condensate piping | Rock wool |
     Pipe size 15~25 mm | | 40t + polymer tape finish
     Pipe size 32~65 mm | | 50t + polymer tape finish
     Pipe size 80~100 mm | | 75t + polymer tape finish
   Cold water, hot water, hot water return | Artilon (PE foam) |
     Cold water indoor mains | | 25t + Velcro tape finish
     Hot water/return 15~40A | | 25t (30t when reinforced) + Velcro tape finish
     Hot water/return 50~125A | | 40t (50t when reinforced) + Velcro tape finish
     Hot water/return 150A and above | | 50t (60t when reinforced) + Velcro tape finish
     Fixture connections embedded in walls/floors | | 5t (or as specified by the Owner; no double insulation on the same section)
     High temperature, large diameter, outdoor | | Conditional thickness per KCS 31 20 05
   Chilled water (DN50 and below) | PE foam | 25 mm or more
   Chilled water (DN65 and above) | Urethane foam | 30 mm or more
   Refrigerant piping | PE foam | 20 mm or more

(2) Duct insulation
    - Artilon 25t + aluminium band + insulation tape
    - Outdoor exposed ducts shall be finished with color sheet casing

2.4 Insulation Finish Colors
(1) Steam, condensate: Light red
(2) Cold water: Blue
(3) Hot water, hot water return: Pink

3. Installation
3.1 General
(1) Where pipes penetrate fire compartments, fire walls or other partitions designated by regulations, the penetrations shall be made with non-combustible materials having the required fire resistance.
(2) In fire-resistant buildings where non-combustible construction is required, non-combustible or semi-non-combustible insulation, jacketing and auxiliary materials shall be used.
(3) Materials shall in principle be inspected before work starts; thickness shall be measured after drying by inserting a needle vertically.
(4) Insulation joints shall be tight without gaps, and longitudinal joints shall not be aligned.
(5) Piping subject to condensation shall be insulated against condensation, and piping at risk of freezing shall be insulated against freezing.
(6) Insulation shall be applied after hydrostatic or air-tightness tests. If insulated before testing, joints shall be left uninsulated.
(7) Temporary structures erected for insulation work shall be removed after completion.
(8) Piping, ductwork and equipment shall be cleaned of rust, plaster and dust before insulation.

3.2 Pipe Insulation
(1) Preformed pipe sections shall be used (PE foam, rock wool segments).
(2) At supports: Load-bearing insulation inserts or protective covers shall be installed.
(3) Flanges and valves: Removable box-type insulation shall be applied.
(4) Joints shall be finished with aluminium tape or polymer tape.

3.3 Duct Insulation
(1) Board insulation shall be adhered to the duct exterior.
(2) Joints shall be finished with aluminium tape.
(3) Fire compartment penetrations: Non-combustible insulation shall be used.

3.4 Items Not Requiring Insulation
(1) Ducts: Outdoor air intake ducts, general exhaust ducts
(2) Equipment: Packaged equipment with internal insulation; outdoor air and exhaust fans and fans within air handling units
(3) Piping, valves and flanges: Buried drain pipes and pipes in concrete, soil, waste and vent piping, fixture accessories and exposed fixture piping

3.5 Fire Compartment Penetrations
(1) Pipes and ducts penetrating fire compartments: Fire-resistant filler or fire dampers shall be installed.
(2) Non-combustible or semi-non-combustible insulation shall be used (in compliance with fire codes).

4. Tests and Inspections
(1) Thickness shall be measured (tape gauge).
(2) Absence of condensation shall be verified (chilled water and refrigerant piping).
(3) Jacketing finish shall be checked.
(4) Samples of insulation and auxiliary materials shall be submitted for the Owner's approval.` };

SPEC_EN.items.duct_general = { name: 'Ductwork', content: `Ductwork

1. General
1.1 Scope
These specifications apply to air conditioning and ventilation ductwork.

1.2 Related Standards
(1) KCS 31 25 30 : Ductwork
(2) KDS 31 25 30 : Duct system design criteria
(3) Rules on Equipment Standards for Buildings (Korea)
(4) Act on Installation and Management of Fire Protection Systems (Korea)

2. Materials
2.1 Duct Materials
(1) The main material for ductwork shall be galvanized steel sheet.
(2) Galvanized steel sheet shall be KS D 3506 Class 1 (SBHG 1) and Class 2 (SBHG 2).
(3) Steel rivets shall be standard.
(4) Bolts and nuts shall comply with KS B 1002 (hexagon bolts) and KS B 1012 (hexagon nuts).
(5) Solder shall in principle comply with KS D 6704 (solder).
(6) Kitchen exhaust ducts: Stainless steel STS 304, t = 1.0 mm or more.

2.2 Duct Sheet Thickness and Joints
(1) Sheet thickness of rectangular ducts shall be as follows (unit: mm).

   Type | Duct long side | Sheet thickness (galvanized steel)
   ------|-------------------|------------------
   Rectangular | 450 and below | 0.5
    | Over 450 to 750 | 0.6
    | Over 750 to 1,500 | 0.8
    | Over 1,500 to 2,250 | 1.0
    | Over 2,250 | 1.2

(2) Reinforcement: Rectangular ducts shall be reinforced between joints by standing seams or steel sections.

2.3 Duct Supports
Duct hangers shall be "C" channels fabricated from galvanized steel sheet (unit: mm).

   Duct long side | C channel | Rod | Max. spacing
   ----------------------|--------------|------|------
   750 and below | 25×25×3 | 9 | 3,000
   Over 750 to 1,500 | 30×30×3 | 9 | 3,000
   Over 1,500 to 2,200 | 40×40×3 | 9 | 3,000
   Over 2,200 | 40×40×5 | 9 | -

2.4 Sound-Absorbing Materials
Sound-absorbing materials shall satisfy the following.
(1) Non-combustible or flame-retardant.
(2) Low water absorption.
(3) No rotting or mold growth.
(4) No dust generation or detachment in the air stream.

2.5 Duct Accessories
(1) Grilles, registers and diffusers
    - Made of aluminium; dampers of registers and diffusers shall allow easy airflow adjustment.
    - Guide vanes of registers and grilles shall be firmly fixed so that they do not sag with age.
    - Diffusers shall be connected with flexible duct hose (double layer); supply air for air conditioning shall be insulated.

(2) Volume control dampers (VD)
    - Casing of 1.5 mm and blades of 1.2 mm or thicker galvanized or steel sheet, to maintain strength and airtightness; one blade per 200 mm of duct height, with 15 mm blade overlap.
    - Damper shafts of galvanized steel rod and bearings of gunmetal (ball bearings where damper width is 1 m or more) or other non-rusting materials, with an open/close position indicator.
    - Low vibration and noise, and low resistance to airflow when open.

(3) Fire dampers (FD)
    - Casing and blades of 1.6 mm or thicker steel sheet, constructed so as not to deform or close due to heat and airflow during smoke exhaust; shafts of steel rod and non-rusting bearings, with an open/close position indicator.
    - Fusible link type (melting at 72℃).

(4) Linear diffusers
    - Made of aluminium with airflow and direction adjustment.
    - Plenums of steel sheet, with volume dampers at duct connections and connected by flame-retardant flexible duct hose.

(5) Flexible ducts
    - Certified non-combustible, with sufficient flexibility, pressure resistance, corrosion resistance and sound absorption; those used for heating and cooling shall have good thermal insulation.
    - Length shall be within 1.5 m and used only at equipment connections.

3. Installation
3.1 Precautions
(1) Internal duct linings for noise control may become sources of dust and shall in principle not be used.
(2) Where high pressure is maintained in the air conditioning system, the strength of filters and related components shall be checked.
(3) Care shall be taken to ensure strength and airtightness of duct access doors; openings shall be operable during operation.
(4) Branch connections shall be made with flanges and bolts or rivets, and shall always be sealed.
(5) Flexible connections shall be used at equipment connections and at wall and floor penetrations for vibration isolation.
(6) Supports considering vibration isolation, or flexible joints before and after penetrations, shall be provided so that vibration of ducts or pipes is not transmitted to the building.
(7) Air outlets shall allow sealing to the ceiling surface.

3.2 Fabrication and Installation
(1) Ducts shall be fabricated mechanically by the self-seam (lock-forming) method (flanged joints may be used where unavoidable due to site conditions).
(2) All air conditioning and ventilation ducts shall be constructed without deformation under internal pressure, with low air resistance, low leakage and low generated noise.
(3) The inner radius of bends shall be not less than the duct width in the radial direction.
(4) Changes of section shall be gradual, with transition angles within 15° and 30°.
(5) Ducts shall be firmly installed with hangers and supports (galvanized supports).
(6) Gaps around ducts penetrating fire compartments and other walls shall be filled with mineral wool or other non-combustible material.
(7) Where dampers are installed for airflow control, access doors (200×200 mm) shall be provided.
(8) An access door (400×500 mm) shall be provided in the fan suction chamber for maintenance.
(9) At duct inlets from fan rooms to ventilation openings, stainless steel mesh (#4) on galvanized angle flanges shall be installed to prevent ingress of foreign matter.

3.3 Fire Damper Installation
(1) Fire dampers shall be installed in all ducts penetrating fire compartments.
(2) Access openings shall be provided after installation (600×600 mm or larger in front of the damper).
(3) The operating check lever shall be accessible.

3.4 Air Outlets and Inlets
(1) Outlets shall be installed level after the ceiling finish.
(2) Clearances from adjacent light fittings and sprinklers shall be maintained.

4. Tests and Inspections
(1) Air-tightness test: Leakage tests of air conditioning and ventilation ducts shall in principle be carried out in accordance with the leakage test method for smoke exhaust ducts under the Fire Inspection Rules (Korea), confirming no air leakage.
(2) Airflow measurement (TAB): Within ±10% of design airflow.
(3) Fusible link operation of fire dampers shall be verified.
(4) The Contractor shall submit the commissioning plan and test checklists for the Owner's approval.` };

SPEC_EN.items.sanitary_general = { name: 'Plumbing Fixtures', content: `Plumbing Fixture Works

1. General
1.1 Scope
These specifications apply to the installation of plumbing fixtures (water closets, urinals, lavatories, bathtubs, etc.) and related accessories.

1.2 Related Standards
(1) KS L 1551 : Sanitary ware
(2) KS B 2331 : Water taps for general use
(3) KS B 1534 : Metal fittings for sanitary ware
(4) Water Supply Act (Korea)

2. Materials
2.1 Sanitary Ware
(1) Sanitary ware shall comply with KS L 1551, be of high quality without cracks, scratches, bubbles, pinholes or spots, with a glossy surface and defects within the tolerances of the KS standard.
(2) The water seal depth of fixture traps shall be 50 mm or more and 100 mm or less, installed on the drain to prevent odors from entering the room.

2.2 Faucets and Accessories
(1) Faucets and accessories shall comply with KS B 2331.
(2) Accessories other than faucets attached to sanitary ware or equivalent products shall comply with KS B 1534.

3. Installation
3.1 Installation
(1) Fixtures for persons with disabilities shall be fitted with grab bars (stainless steel).
(2) Round lavatories shall be installed in marble counters (20 mm).
(3) Air chambers of 300 mm or more shall be installed at the top of risers serving fixtures to prevent noise, vibration and sudden pressure fluctuations when faucets are opened or closed.

4. Tests and Inspections
(1) Installation inspection: Each fixture shall be checked for correct and secure installation.
(2) Water flow test
    - After completion, a water flow test shall be carried out to check for leaks from fixture accessories.
    - Traps and connecting parts shall show no leakage when tested at a water pressure of 0.35 MPa or an air pressure of 0.15 MPa.
(3) Air-tightness test
    - Piping shall be hydrostatically tested before fixtures are installed, and air-tightness tested after fixture installation with traps sealed.
    - After sealing all traps, a smoke or peppermint test shall be carried out under 25 mm water column for 15 minutes or more to check for leakage.
(4) Hydrostatic test
    All openings except the highest shall be sealed, the system filled with water to the highest opening, and tested at a head of 3 m or more for 15 minutes or more to check for leakage.

<Piping hydrostatic test table>
   System | Test method | Minimum pressure | Minimum duration
   -------------|-----------|-----------|----------
   Water supply (direct) | Hydrostatic | 0.9 MPa | 60 min
   Water supply (below elevated tank) | Hydrostatic | 0.75 MPa | 60 min
   Water supply (pumping main) | Hydrostatic | 0.75 MPa | 60 min
   Drainage (soil and waste in building) | Fill test | 0.03 MPa | 30 min
   Drainage (site drains) | Air test | 0.03 MPa | 15 min

   ※ Pressures are measured at the lowest point of the piping.

(5) Function test: Flush valves and faucets shall be adjusted for flow after water is supplied.` };

SPEC_EN.items.ddc = { name: 'Automatic Controls (DDC)', content: `Automatic Control Works

1. General
1.1 Scope
These specifications apply to automatic control systems of mechanical equipment (DDC, thermostats, motorized valves, motorized dampers, etc.).

1.2 Related Standards
(1) KCS 31 60 05 : Automatic control systems
(2) Energy Saving Design Standards for Buildings (Korea)
(3) ASHRAE standards

2. Materials
2.1 Control Method
(1) DDC (Direct Digital Control) shall be used in principle.
(2) Individual equipment control or central control (as indicated on the drawings).
(3) Open communication protocols such as BACnet and MODBUS shall be used.

2.2 Sensors
(1) Temperature sensors: Room, duct, coil entering/leaving temperatures (±0.5℃ accuracy)
(2) Humidity sensors: Room humidity (±3% RH accuracy)
(3) CO2 sensors: For outdoor air control (±50 ppm accuracy)
(4) Pressure sensors: Duct static pressure, differential pressure

2.3 Actuated Devices
(1) Motorized 2-way valves: For chilled/hot water coil control
(2) Motorized 3-way valves: Mixing or diverting
(3) Motorized dampers: Outdoor air, return air and exhaust control
(4) Actuator control: On/off or proportional

3. Installation
3.1 Control Panels
(1) Devices in panels shall be arranged for easy maintenance.
(2) Wiring shall be neatly arranged with clear terminal markings.

3.2 Sensor Installation
(1) Room temperature/humidity sensors: 1.5 m above the floor, away from direct sunlight and drafts.
(2) Duct sensors: In straight duct sections, considering airflow direction.
(3) CO2 sensors: At a representative location of the occupied space.

3.3 Motorized Valves and Dampers
(1) Manual override shall be provided.
(2) Position indication shall be provided.
(3) Fail-safe function (automatic move to a safe position on power failure) shall be provided.

4. Tests and Inspections
(1) Point-to-point (on/off, open/close) checks shall be carried out.
(2) Control sequences shall be verified.
(3) Emergency stop and fail-safe operation shall be verified.
(4) Communication protocol integration tests shall be carried out.
(5) The Contractor shall submit the commissioning plan and test checklists for the Owner's approval.
(6) Commissioning shall be carried out by the Contractor in the presence of the Owner and a report submitted.` };

SPEC_EN.items.metalwork = { name: 'Metal Fabrication and Welding', content: `Metal Fabrication and Welding Works

1. General
1.1 Scope
These specifications apply to metal fabrication and welding associated with mechanical works.

1.2 Related Standards
(1) KS D 3503 : Rolled steels for general structure
(2) KS D 3566 : Carbon steel tubes for general structure
(3) KS D 7004 : Covered electrodes for mild steel
(4) KS D 7005 : Gas welding rods for mild steel
(5) KS D 7006 : Covered electrodes for high tensile strength steel

2. Materials
2.1 Steel
Steel shall comply with KS D 3503 and KS D 3566.

2.2 Bolts
Bolts, nuts and washers shall be KS standard products.

2.3 Welding Materials
Welding materials shall be the following standard products or other good-quality materials suitable for welding, selected according to welding conditions.
(1) KS D 7004 (covered electrodes for mild steel)
(2) KS D 7005 (gas welding rods for mild steel)
(3) KS D 7006 (covered electrodes for high tensile strength steel)

3. Installation
3.1 Metal Fabrication
(1) Marking shall be done accurately using shop drawings, full-size drawings, templates and rules. Chisels, stamps and center punches shall not be used on materials that would be damaged by marks.
(2) Cut surfaces shall be perpendicular to the axis unless otherwise specified. Gas cutting shall be accurate and clean considering shape and dimensions, and finished with a grinder. Mechanical shearing of steel plate shall be limited to 9 mm thickness or less.
(3) Defects and adhering slag on cut surfaces shall be corrected or removed.
(4) Bending shall be done by cold mechanical working or hot working; hot working shall be done at red heat without rapid cooling.
(5) Deformation of materials or assembled members shall be corrected at each stage without impairing the material.

3.2 Bolted Joints
(1) Faying surfaces shall be protected; rust, oil, paint, dust or anything reducing friction shall be removed before assembly.
(2) Faying surfaces shall first be brought into close contact and then bolted.
(3) Where bolt holes do not align after trial assembly, they shall be reamed and the joints cleaned before assembly.
(4) Tightening tools and inspection instruments shall suit the bolt size and be maintained at all times.

3.3 Welding
(1) Moisture, oil, slag, paint and anything harmful to welding shall be removed from the weld surfaces before welding.
(2) All welding processes shall comply with KS.
(3) Welding shall in principle be electric arc welding; oxy-fuel welding may be used with the Owner's approval.
(4) Welding shall be done by certified welders.
(5) Welds shall be free of defects and slag inclusions.
(6) Weld surfaces shall be free of rust, scale and foreign matter.
(7) The welding sequence shall minimize distortion and residual stress.
(8) Preheating shall be applied where necessary considering material, thickness and temperature.
(9) During welding, measures shall be taken against electrical leakage, electric shock, arc flash, and fire from molten metal and arcs.
(10) Welding shall not be done in strong wind or on wet steel, except indoors where these can be prevented.
(11) After welding, slag shall be completely removed from weld surfaces and appropriate rust protection applied where rust may occur.
(12) Areas approximately 200 mm on each side of field welds shall not be painted.` };

SPEC_EN.items.painting = { name: 'Painting Works', content: `Painting Works

1. General
1.1 Scope
These specifications apply to painting of mechanical piping, equipment, ductwork, tanks, etc.

1.2 Related Standards
(1) KS M 5320 : Ready-mixed paints
(2) SSPC (Steel Structures Painting Council) standards

2. Materials
2.1 Paint Materials
Paint materials shall in principle comply with KS standards.

2.2 Painting Schedule

   Item | Surface prep (shop) | Surface prep (field) | Primer | Coats | Finish | Coats
   --------------|------------|-------------|------------------------|--------|--------------------------|------
   Structures exposed to atmosphere | SSPC-SP6 | - | JIS K5623 lead suboxide anti-corrosive paint | 1 | KS M 5335 aluminium paint | 2
   Air conditioning equipment | SSPC-SP2 | - | Manufacturer's standard | - | Manufacturer's standard | -
   Uninsulated piping at ambient temperature | - | SSPC-SP3 | JIS K5622 red lead anti-corrosive paint | 1 | JIS K5516 alkyd resin mixed paint | 2
   Insulated piping | - | SSPC-SP3 | - | - | - | -

* SSPC (Steel Structures Painting Council)

3. Installation
3.1 General
(1) Paint shall in principle be used as mixed, and may be adjusted according to substrate roughness, absorbency and temperature.
(2) Intervals between coats shall be determined according to the type of material and weather conditions.
(3) Anti-corrosion and finish paints for pipes, equipment and tanks in contact or possible contact with potable water shall not affect water quality and shall be hygienically harmless.
(4) Unless otherwise specified, all painting shall follow the paint manufacturer's instructions.
(5) All equipment shall be finish-painted when delivered, and the Contractor shall touch up parts damaged during transport and installation.

3.2 Application
(1) Application methods
    - Brushing: Using brushes suitable for the paint, without brush marks.
    - Spraying: Using spray guns with suitable nozzle type, size and air pressure, without unevenness.
    - Rolling: Using rollers suitable for the surface, for a uniform finish.
(2) Precautions
    - Surfaces shall be free of rust, scale and foreign matter before painting; painting shall be avoided in high humidity or rainy weather.
    - Painting shall be uniform over the whole surface without runs, peeling or defects.
    - Painted parts shall be protected against soiling and damage as necessary.
    - Temperature, humidity and ventilation of the painting area shall suit the paint type and drying conditions.
    - Piping shall be marked with flow direction, lettering and identification colors for easy identification.

3.3 Repair Painting
Repair painting shall be carried out in the following cases.
(1) Where the paint film has not adhered or has shrunk
(2) Where blisters have formed in the paint film
(3) Where parts have not been painted

4. Tests and Inspections
Painting shall be inspected before and after each stage in the presence of the Owner.` };

SPEC_EN.items.antivib_general = { name: 'Vibration Isolation & Seismic Restraint', content: `Vibration Isolation and Seismic Restraint Works

1. General
1.1 Scope
These specifications apply to the prevention of vibration transmission from mechanical equipment and to seismic restraint against earthquakes.

1.2 Related Standards
(1) Seismic design standards for buildings (KDS 41)
(2) Technical Standards of the Mechanical Equipment Act (Korea)
(3) Common requirements for seismic design (KDS 17 10 00)

2. Materials
2.1 Vibration Isolators
(1) Isolation pads: Neoprene or natural rubber (Shore A 30~60).
(2) Spring hangers: Coil spring type (static deflection 25~50 mm).
(3) Isolation bases: With integral or separate isolation mounts.
(4) Flexible joints: At pipe connections, rubber type with stainless steel braid.

2.2 Seismic Restraints
(1) Seismic hangers and brackets: KS or equivalent certified products.
(2) Anchor bolts: Chemical or expansion anchors.
(3) Seismic straps: For fixing piping.

3. Installation
3.1 Vibration Isolation
(1) Rotating equipment (pumps, fans, air handling units): Installed on isolation bases.
(2) Spring hangers: Applied to duct hangers and large pipe hangers.
(3) Pipe flexible joints: One each on the suction and discharge sides at equipment connections.
(4) Vibration isolators shall be installed in accordance with the manufacturer's standard specifications.

3.2 Seismic Restraint
(1) Seismic restraints shall be installed according to the seismic zone classification.
(2) Pipes DN65 and larger: Lateral seismic bracing.
(3) Pipes DN100 and larger: Longitudinal and lateral seismic bracing.
(4) Heavy equipment: Fixed to the foundation or structure with anchor bolts.
(5) Seismic restraints shall allow for pipe expansion, and at least one support shall be installed on each floor to prevent sway of the piping.

4. Tests and Inspections
(1) Installation shall be visually inspected.
(2) Vibration shall be measured during operation (within allowable values).
(3) Fastening of seismic restraints shall be verified.` };

SPEC_EN.items.noise = { name: 'Noise Control', content: `Noise Control Works

1. General
1.1 Scope
These specifications apply to noise control of mechanical equipment.

1.2 Related Standards
(1) Noise and Vibration Control Act (Korea)
(2) Rules on Equipment Standards for Buildings (Korea)
(3) ASHRAE noise criteria

2. Materials
2.1 Silencers
(1) Duct silencers: Absorptive or expansion (plenum) type.
(2) Absorbent: Glass fiber or rock wool (treated against fiber erosion).
(3) Attenuation: Sufficient to achieve the specified NC criteria.

2.2 Acoustic Materials
(1) Damping sheets: To suppress vibration of piping and ducts
(2) Absorptive panels: Mechanical room wall and ceiling finish

2.3 Noise Criteria
(1) Residential spaces: NC-30 or less
(2) Offices: NC-35 or less
(3) Spaces adjacent to mechanical rooms: NC-40 or less
(4) 85 dBA or less at 1 m from the equipment surface

3. Installation
3.1 Silencer Installation
(1) Silencers shall be installed in supply and exhaust ducts of fans and air handling units.
(2) Airflow direction shall be observed and pressure loss minimized.
(3) Internal duct linings for noise control may become sources of dust and shall in principle not be used.

3.2 Sound Insulation
(1) Mechanical room walls and ceilings: Absorptive plus insulating double construction.
(2) Pipe penetrations: Acoustically sealed.
(3) Flexible connections shall be used at equipment connections and at wall and floor duct penetrations for vibration isolation.

4. Tests and Inspections
(1) Noise shall be measured (not exceeding the specified NC value).
(2) Noise during operation shall be checked.` };

SPEC_EN.items.tab_general = { name: 'TAB (Testing, Adjusting and Balancing)', content: `TAB (Test, Adjust, Balance) Works

1. General
1.1 Scope
These specifications apply to testing, adjusting and balancing (TAB) of completed air conditioning and ventilation systems, enabling energy saving and proper management through testing and adjustment of the HVAC systems.

1.2 Related Standards
(1) TAB technical standards of the Society of Air-Conditioning and Refrigerating Engineers of Korea (SAREK)
(2) ASHRAE Guideline 0 : The Commissioning Process
(3) NEBB (National Environmental Balancing Bureau) standards

2. Purpose of TAB
(1) To review and adjust all systems so that they meet the design intent.
(2) To enable energy saving and efficient facility management.

3. TAB Items
(1) System review
(2) Air distribution systems
(3) Water distribution systems
(4) Sound systems
(5) Final report

4. Instruments
(1) Anemometers: Omnidirectional anemometer or pitot tube
(2) Manometers: Duct static pressure
(3) Thermometers and hygrometers
(4) Sound level meter: A-weighted
(5) Flow meters

5. TAB Procedure
5.1 Preliminary Checks
(1) Confirm completion of ductwork and piping and removal of foreign matter
(2) Check filter installation
(3) Initialize damper positions

5.2 Airflow Measurement and Adjustment
(1) Measure total system airflow.
(2) Measure airflow at each outlet and inlet.
(3) Achieve design airflow by adjusting volume dampers (VD).
(4) Tolerance: Within ±10% of design airflow

5.3 Water Flow Measurement and Adjustment
(1) Measure total system flow.
(2) Adjust the balancing valves of each circuit.
(3) Tolerance: Within ±10% of design flow

5.4 Performance Verification
(1) Verify achieved cooling and heating temperatures.
(2) Final check of control sequences.
(3) Measure noise.

6. Reports
(1) Prepare the TAB report (comparison of measured, design and adjusted values).
(2) Record final damper and valve positions.
(3) Submit the commissioning report to the Owner's representative.
(4) After TAB, the Contractor shall submit the final report to the Owner before completion.` };

SPEC_EN.items.louver = { name: 'Louvers and Dampers (MD, MVD, VD)', content: `Louver and Damper (MD, MVD, VD) Installation

1. General
1.1 Scope
These specifications apply to the installation of outdoor air and exhaust air louvers (O.A / E.A LOUVER) on exterior walls and of the motorized dampers (MD), motorized volume dampers (MVD) and volume dampers (VD) installed on their indoor side.

1.2 Related standards
(1) KDS 31 25 30 : 4.4 Outdoor air intake louvers and exhaust louvers
(2) Damper requirements of the Ductwork specification herein

2. Materials
2.1 Louvers
(1) Material: Corrosion-resistant material such as aluminium or stainless steel; in coastal or salt-laden areas, the material indicated on the drawings.
(2) Type: Blade construction preventing rain ingress.
(3) Size: As shown on the drawings, and not less than the face velocity and area criteria of KDS 31 25 30 4.4. Where the free area ratio of the louver is 45% or less, the louver size shall be determined separately taking the free area ratio into account.

2.2 Dampers
(1) MD (motorized damper): Opened and closed by an electric actuator, operated by automatic control or fire suppression system signals.
(2) MVD (motorized volume damper): Electric actuator capable of opening, closing and position adjustment.
(3) VD (volume damper): As specified for volume control dampers (VD) in the Ductwork specification herein.
(4) Damper casing, blade, shaft and bearing materials and the position indicator shall be not less than those of the Ductwork specification herein.
(5) Actuator power supply and signal type shall be coordinated with the electrical and automatic control disciplines.

2.3 Insect screens
(1) An insect screen shall be installed on the indoor side of the volume damper (VD) of each supply air (outdoor air intake) louver.
(2) Insect screens shall be of corrosion-resistant material and installed so that they can be inspected and cleaned.

3. Installation
3.1 Louvers
(1) The joint between the wall opening and the louver frame shall be sealed watertight and finished integrally with the exterior wall.
(2) Outdoor air intake louvers and exhaust louvers shall be spaced as far apart as possible to prevent re-entry of exhaust air.
(3) Louvers shall be fixed securely to the exterior wall with anchors or screws.

3.2 Dampers
(1) Louvers and dampers shall be connected airtight by duct or plenum.
(2) Actuators and position indicators shall be located where they can be inspected; where installed above ceilings, access doors shall be provided.
(3) MDs on supply air louvers and exhaust openings of rooms with a gaseous fire suppression system shall be interlocked with the fire suppression system so as to close on the agent discharge signal. The interlock method is subject to confirmation by the electrical and fire protection disciplines.

4. Tests and inspections
(1) Damper opening/closing operation and position indication shall be checked.
(2) MD and MVD operation by automatic control signals shall be checked, and closure of MDs interlocked with the fire suppression system shall be verified by a simulated discharge signal.
(3) Installation of insect screens and watertightness at wall penetrations shall be checked.` };
