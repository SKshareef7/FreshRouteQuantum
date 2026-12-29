# FreshRoute Quantum - Data Dictionary

## 1. Purpose

This document defines the data entities, fields, formats, validation rules and provenance requirements used by FreshRoute Quantum.

It serves as the reference for database design, data ingestion, validation and optimization.

## 2. Data Categories

The system will work with the following categories:

1. Agricultural production data.
2. Agricultural market data.
3. Storage and infrastructure data.
4. Transportation and logistics data.
5. Produce batch and quality data.
6. Optimization input and output data.

## 3. Agricultural Production Data

| Field | Type | Description | Validation |
|---|---|---|---|
| crop_id | String | Unique crop identifier | Required, unique |
| crop_name | String | Name of the crop | Required |
| district | String | District name | Required |
| production_year | Integer | Year of production data | Valid year |
| cultivated_area | Decimal | Cultivated area | Non-negative |
| production_quantity | Decimal | Total production | Non-negative |
| area_unit | String | Area measurement unit | Must be recorded |
| production_unit | String | Production measurement unit | Must be recorded |
| source | String | Original data source | Required |

## 4. Agricultural Market Data

Expected fields from the AGMARKNET market-price dataset:

| Field | Type | Description | Validation |
|---|---|---|---|
| state | String | State name | Required |
| district | String | District name | Required |
| market | String | Market name | Required |
| commodity | String | Crop or commodity name | Required |
| variety | String | Commodity variety | Optional |
| grade | String | Commodity grade | Optional |
| arrival_date | Date | Market arrival date | Valid date |
| min_price | Decimal | Minimum reported price | Non-negative |
| max_price | Decimal | Maximum reported price | Must be >= min_price |
| modal_price | Decimal | Modal reported price | Non-negative |

Price units and source-specific field definitions must be retained during ingestion.

## 5. Storage and Infrastructure Data

| Field | Type | Description | Validation |
|---|---|---|---|
| facility_id | String | Unique facility identifier | Required, unique |
| facility_name | String | Facility name | Required |
| district | String | District location | Required |
| facility_type | String | Storage or processing type | Required |
| latitude | Decimal | Geographic latitude | Valid coordinates |
| longitude | Decimal | Geographic longitude | Valid coordinates |
| total_capacity | Decimal | Total storage capacity | Non-negative |
| available_capacity | Decimal | Available capacity | Between zero and total capacity |
| capacity_unit | String | Capacity measurement unit | Required |
| operational_status | String | Current operating status | Controlled values |
| source | String | Data source | Required |

Facility suitability for individual crops must be recorded separately. General warehouse capacity must not automatically be treated as suitable for perishable produce.

## 6. Transportation Data

| Field | Type | Description | Validation |
|---|---|---|---|
| route_id | String | Unique route identifier | Required |
| origin_id | String | Origin location identifier | Required |
| destination_id | String | Destination identifier | Required |
| distance_km | Decimal | Route distance | Positive |
| estimated_time | Decimal | Estimated travel duration | Positive |
| transport_mode | String | Transportation type | Required |
| vehicle_capacity | Decimal | Vehicle carrying capacity | Non-negative |
| capacity_unit | String | Capacity measurement unit | Required |
| estimated_cost | Decimal | Transportation cost | Non-negative, if available |

Route estimates must be distinguished from verified transport costs and actual travel times.

## 7. Produce Batch and Quality Data

These fields represent operational data that may require participation from farmers, FPOs or facility operators.

| Field | Type | Description | Validation |
|---|---|---|---|
| batch_id | String | Unique produce batch identifier | Required, unique |
| crop_name | String | Produce type | Required |
| quantity | Decimal | Batch quantity | Positive |
| quantity_unit | String | Measurement unit | Required |
| harvest_date | Date | Harvest date | Valid date |
| harvest_location | String | Origin location | Required |
| quality_grade | String | Observed quality grade | Controlled values |
| estimated_shelf_life | Decimal | Estimated remaining shelf life | Positive |
| shelf_life_unit | String | Time measurement unit | Required |
| storage_requirement | String | Required storage conditions | Required when applicable |

Actual batch records must not be represented as real operational data unless collected from a verified source.

## 8. Data Provenance

Every imported dataset must maintain:

- Original source name.
- Source URL or reference.
- Date of retrieval.
- Original publication or reporting period.
- Original filename.
- Dataset version.
- Import timestamp.
- Data transformation history.
- Validation status.

Original source files must remain unchanged. Cleaning and transformation must produce separate processed datasets.

## 9. Data Validation Rules

- Reject records missing mandatory fields.
- Validate numeric ranges and measurement units.
- Normalize district and crop names without losing original values.
- Detect duplicate records.
- Validate dates and geographic coordinates.
- Check relationships between minimum, maximum and modal prices.
- Identify missing values rather than silently replacing them.
- Record rejected records and reasons.
- Never mix different measurement units without conversion.

## 10. Data Classification

Data must be classified as:

1. Verified public data - obtained from identifiable official or trusted sources.
2. Verified operational data - collected from participating organizations or operators.
3. Estimated data - calculated using documented assumptions.
4. Synthetic data - generated exclusively for development and testing.

Synthetic and estimated data must never be presented as verified real-world observations.

## 11. Data Storage Principles

- Preserve original raw datasets.
- Store cleaned datasets separately.
- Maintain dataset versions.
- Use stable identifiers.
- Avoid duplicate records.
- Record data lineage.
- Restrict access to sensitive operational information.
- Define retention and backup policies.

## 12. Current Implementation Status

Defined:
- Initial agricultural data categories.
- Proposed field definitions.
- Basic validation requirements.
- Data provenance requirements.
- Data classification.

Not yet implemented:
- Database schema.
- Data ingestion pipelines.
- Automated validation.
- Duplicate detection.
- Dataset version management.
- Operational data collection.

Field definitions may be refined after inspecting the actual source datasets.
