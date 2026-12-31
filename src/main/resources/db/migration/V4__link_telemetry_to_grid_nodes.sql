-- Add a new column for the GridNode relationship
ALTER TABLE telemetry
ADD COLUMN grid_node_id BIGINT;

-- Link existing telemetry records to their matching grid nodes
UPDATE telemetry t
SET grid_node_id = g.id
FROM grid_nodes g
WHERE t.node_id = g.node_name;

-- Ensure every telemetry record references a valid grid node
ALTER TABLE telemetry
ALTER COLUMN grid_node_id SET NOT NULL;

-- Create the foreign key relationship
ALTER TABLE telemetry
ADD CONSTRAINT fk_telemetry_grid_node
FOREIGN KEY (grid_node_id)
REFERENCES grid_nodes(id);